/**
 * Parts of the page drawn by the browser itself, as they are at every moment. Chrome (157 and later) lets a page draw
 * an element onto a canvas it stands in. A part that is animated is put in one without the page noticing: it gets a
 * shadow root in which a canvas holds a slot, so that everything in the part stays the child of what it was the child
 * of, and lies where it lay. Whatever then moves it, be it CSS, a library or a script, is on the sheet in the next
 * frame, with nothing read or painted by us. Where that can't be done the part is read and painted as before.
 */
import { clean, type Pictures, put } from './paint';
import { lentBy } from './borrow';
import type { Op } from './read';

type Pen = CanvasRenderingContext2D & { drawElementImage(element: Element, x: number, y: number, w: number, h: number): unknown };
type Stand = HTMLCanvasElement & { requestPaint(): void; clearElementGeometry?(element: Element): void };

/** Only these may have a shadow root. */
const MAY = /^(ARTICLE|ASIDE|BLOCKQUOTE|DIV|FOOTER|H[1-6]|HEADER|MAIN|NAV|P|SECTION|SPAN)$/;
/** What goes on being as it was for what is laid out inside. */
const LAID = ['flex-direction', 'flex-wrap', 'align-items', 'align-content', 'justify-items', 'justify-content', 'row-gap', 'column-gap', 'grid-template-columns', 'grid-template-rows', 'grid-template-areas', 'grid-auto-flow', 'grid-auto-columns', 'grid-auto-rows'];
const SIDES = ['top', 'right', 'bottom', 'left'] as const;
/** Room for what stands out of it, such as a shadow. */
const ROOM = 32;

const roots = new WeakMap<Element, ShadowRoot>();
/** Parts it didn't work for, and why. */
const refused = new WeakMap<Element, string>();
/** Parts that wait for a film or a picture of theirs: when to try again, and how often that was done. */
const waiting = new WeakMap<Element, { at: number; times: number }>();
const TRIES = 12;
const bursts = new WeakMap<Element, number>();

/** Before this version a page could bring the tab down with it, by a see-through canvas or a graphics card that starts anew. */
const SOUND = 159;
let able: boolean | undefined;
/** Whether this browser can. */
export const canLive = () => {
  if (able !== undefined) return able;
  const version = /Chrom(?:e|ium)\/(\d+)/.exec(navigator.userAgent)?.[1];
  if (version && +version < SOUND) return (able = false);
  const canvas = document.createElement('canvas');
  canvas.setAttribute('content', 'drawable');
  return (able = (canvas as unknown as { content?: string }).content === 'drawable' && 'drawElementImage' in CanvasRenderingContext2D.prototype);
};

/** Whether an element could be drawn live, as far as can be told without trying. */
export function mayLive(element: Element) {
  if (!canLive() || element.ownerDocument !== document || !MAY.test(element.tagName) || refused.has(element)) return false;
  if (element.shadowRoot || (element.localName.includes('-') && !roots.has(element))) return false;
  return !element.querySelector('iframe,object,embed,curved-3d');
}
/** Whether it is too early to try one again. */
export const waits = (element: Element) => performance.now() < (waiting.get(element)?.at ?? 0);
export const refusedFor = (element: Element) => refused.get(element);

/** Drawing something with a hidden back can bring the tab down (seen in 159 on a menu whose words turn over). An icon does no harm. */
const turned = (one: Element) => !(one instanceof SVGElement) && getComputedStyle(one).backfaceVisibility === 'hidden';

/** Where things lie, to hold against how they lie later. */
const places = (element: Element) => {
  const all = [element, ...[...element.getElementsByTagName('*')].filter((one) => !(one as SVGElement).ownerSVGElement).slice(0, 60)];
  const from = element.getBoundingClientRect();
  const next = element.nextElementSibling?.getBoundingClientRect();
  return [[next?.y ?? 0], ...all.map((one) => {
    const { x, y, width, height } = one.getBoundingClientRect();
    return one === element ? [x, y, width, height] : [x - from.x, y - from.y, width, height];
  })];
};
const meets = (a: Op, b: Op) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
const differ = (a: number[][], b: number[][]) => a.length !== b.length || a.some((one, i) => one.some((v, j) => Math.abs(v - b[i][j]) > 0.75));

type Picture = Op & { kind: 'image' };
type Lent = { op: Picture; at: Element; w: number; h: number; under: boolean };

export class Alive {
  /** How large a picture of it is, and where the part itself lies in that, in pixels of the page. */
  w = 0;
  h = 0;
  room = { x: 0, y: 0 };
  /** Goes up with each new picture. */
  version = 0;
  dead = false;
  readonly canvas: Stand;
  private pen: Pen;
  private place: HTMLElement;
  private frame: HTMLElement;
  private inner: HTMLElement;
  private root: ShadowRoot;
  private sizes: ResizeObserver;
  /** Pictures the browser leaves out, painted by us where the page has them: canvases of a graphics card, films and pictures of other domains. */
  private lent: Lent[] = [];
  private was: [number, number];

  private pictures!: Pictures;

  private constructor(private element: HTMLElement, private scale: number) {
    this.was = [element.clientWidth, element.clientHeight];
    this.root = roots.get(element) ?? element.attachShadow({ mode: 'closed' });
    roots.set(element, this.root);
    this.root.innerHTML = '<div><canvas content="drawable"><div drawable><div><slot></slot></div></div></canvas></div>';
    this.place = this.root.firstElementChild as HTMLElement;
    this.canvas = this.root.querySelector('canvas') as Stand;
    this.frame = this.canvas.firstElementChild as HTMLElement;
    this.inner = this.frame.firstElementChild as HTMLElement;
    this.pen = this.canvas.getContext('2d') as Pen;
    this.canvas.addEventListener('paint', this.paint);
    this.sizes = new ResizeObserver(() => this.fit());
  }

  /** Has an element drawn live from now on. Null if it doesn't lie the same that way, which leaves it as it was. */
  static of(element: HTMLElement, ops: Op[], pictures: Pictures, scale: number): Alive | null {
    if (!mayLive(element)) return null;
    const no = (why: string) => (refused.set(element, why), null);
    const wait = waiting.get(element) ?? { at: 0, times: 0 };
    // What it waits for may come yet, but not for ever.
    const later = (why: string) => {
      if (wait.times >= TRIES) return no(why);
      waiting.set(element, { at: performance.now() + 700, times: wait.times + 1 });
      return null;
    };
    const style = getComputedStyle(element);
    if (/inline$|contents|list-item|table/.test(style.display) || style.columnCount !== 'auto') return no(style.display);
    // Pictures of other domains are left out by the browser, unless they came with leave to be copied.
    const lent: Lent[] = [];
    for (const [i, op] of ops.entries()) {
      if (op.kind !== 'image' || !op.element) continue;
      let at = op.element;
      if (op.live) {
        const own = (op.live.tagName === 'VIDEO' && lentBy(op.live as HTMLVideoElement)) || op.live;
        if (!clean(op.live)) return op.live.tagName === 'VIDEO' ? later('film') : no('canvas');
        if (own.tagName === 'VIDEO' && own === op.live) continue;
        at = own;
      } else {
        if (!/^https?:/.test(op.src) || new URL(op.src).origin === location.origin) continue;
        if (!pictures.get(op.src)) return pictures.known(op.src) ? no('picture') : later('picture');
        if (at.tagName === 'IMG') {
          const img = at as HTMLImageElement;
          if (img.crossOrigin === null) img.crossOrigin = 'anonymous';
          if (!img.complete) return later('picture');
          continue;
        }
      }
      const over = ops.slice(i + 1).some((one) => one.alpha > 0.02 && one.kind !== 'shadow' && meets(one, op) && !(one.kind === 'image' && one.live));
      // With words over it and a ground under it, it has no place where it could be painted afterwards.
      if (over && ops.slice(0, i).some((one) => one.kind === 'fill' && one.element !== element && one.alpha > 0.02 && !/, 0\)$|transparent/.test(one.paint) && meets(one, op))) return no('between');
      const { width, height } = at.getBoundingClientRect();
      lent.push({ op, at, w: width, h: height, under: over });
    }
    if (turned(element)) return no('backface');
    for (const one of element.querySelectorAll<HTMLElement>('*')) {
      const { position } = getComputedStyle(one);
      if (position === 'fixed' || position === 'sticky') return no(position);
      if (turned(one)) return no('backface');
      // What a component draws within itself can't be told, such as a model in 3D, and that the browser leaves out.
      if (one.localName.includes('-') || (one.shadowRoot && !roots.has(one))) return no('component');
    }
    const active = document.activeElement;
    const before = places(element);
    const attempt = (tall: boolean, above = 0, below = 0): Alive | null => {
      const one = new Alive(element, scale);
      one.lent = lent;
      one.pictures = pictures;
      one.lay(style, tall, above, below);
      const now = places(element);
      if (!differ(before, now)) return one;
      one.dispose();
      if (tall || above || below || style.display !== 'block') return null;
      // The space above what is in it, and below, was one with that round it, and has to be again.
      const [up, down] = [(now[2]?.[1] ?? 0) - (before[2]?.[1] ?? 0), before[0][0] - now[0][0] + now[1][1] - before[1][1]];
      return up > 0 || down > 0 ? attempt(false, Math.max(0, up), Math.max(0, down)) : null;
    };
    const one = attempt(false) ?? attempt(true);
    if (active !== document.activeElement) (active as HTMLElement | null)?.focus?.({ preventScroll: true });
    if (!one) return no('lies elsewhere');
    one.sizes.observe(one.inner);
    one.canvas.requestPaint();
    return one;
  }

  private lay(style: CSSStyleDeclaration, tall: boolean, above: number, below: number) {
    const { element, canvas, frame, inner } = this;
    const [width, height] = this.was;
    const box = element.getBoundingClientRect();
    // It must not make the page any wider, nor show where the element cuts off what stands out.
    const room = style.overflowX === 'visible' && style.overflowY === 'visible' ? Math.max(0, Math.min(ROOM, box.left + scrollX, document.documentElement.clientWidth - box.right)) : 0;
    this.room = { x: room, y: room };
    const pad = Object.fromEntries(SIDES.map((side) => [side, parseFloat(style.getPropertyValue(`padding-${side}`)) || 0]));
    const plain = /^(-webkit-)?(flow-root|block|inline-block)$/.test(style.display);
    const all = LAID.map((name) => `${name}:inherit`).join(';');
    this.place.style.cssText = `display:flow-root;flex:none;align-self:flex-start;justify-self:start;grid-area:1/1;position:relative;width:${width}px;height:${height}px;margin:${above - pad.top}px ${-pad.right}px ${below - pad.bottom}px ${-pad.left}px;min-width:0;max-width:none;max-height:none;`;
    canvas.style.cssText = `display:block;position:absolute;left:${-room}px;top:${-room}px;width:${width + room * 2}px;height:${height + room * 2}px;max-width:none;max-height:none;`;
    for (const name of LAID) canvas.style.setProperty(name, plain ? 'normal' : style.getPropertyValue(name));
    frame.style.cssText = `box-sizing:border-box;width:${width + room * 2}px;padding:${room}px;${tall ? `height:${height + room * 2}px;` : ''}${all}`;
    inner.style.cssText = `box-sizing:border-box;margin-top:${-above}px;width:${width}px;${tall ? 'height:100%' : `min-height:${height}px`};padding:${SIDES.map((side) => `${pad[side]}px`).join(' ')};display:${plain ? 'flow-root' : style.display.replace('inline-', '')};${style.position !== 'static' || style.transform !== 'none' ? 'position:relative;' : ''}${style.perspective !== 'none' ? `perspective:${style.perspective};perspective-origin:${style.perspectiveOrigin};` : ''}${style.transformStyle === 'preserve-3d' ? 'transform-style:preserve-3d;' : ''}${all}`;
    this.size(width, height);
    this.over = inner.offsetHeight - height;
  }
  /** How much taller what is in it is than the element, for the space at its ends. */
  private over = 0;

  private size(width: number, height: number) {
    const { canvas, room, scale } = this;
    [this.w, this.h] = [width + room.x * 2, height + room.y * 2];
    canvas.width = Math.max(1, Math.round(this.w * scale));
    canvas.height = Math.max(1, Math.round(this.h * scale));
  }

  /** What is in it has grown or shrunk, and it goes along with that. */
  private fit() {
    const { inner, canvas, room } = this;
    const now = inner.offsetHeight - this.over + room.y * 2;
    if (this.dead || Math.abs(now - this.h) < 1) return;
    canvas.style.height = `${now}px`;
    this.place.style.height = `${now - room.y * 2}px`;
    this.size(this.w - room.x * 2, now - room.y * 2);
    canvas.requestPaint();
  }

  private missed = 0;
  private paint = () => {
    const { pen, canvas, frame, w, h, scale } = this;
    if (this.dead) return;
    pen.setTransform(1, 0, 0, 1, 0, 0);
    pen.clearRect(0, 0, canvas.width, canvas.height);
    try {
      const from = this.lent.length ? frame.getBoundingClientRect() : null;
      this.lend(from, true);
      pen.drawElementImage(frame, 0, 0, w * scale, h * scale);
      // It stays where it is for the mouse and for whoever measures it.
      canvas.clearElementGeometry?.(frame);
      this.lend(from, false);
      this.missed = 0;
    } catch (error) {
      // Nothing to draw yet, or not at the moment: a part that is hidden has nothing until it is back.
      if (!this.element.checkVisibility() || ++this.missed < 20) return void requestAnimationFrame(() => this.again());
      refused.set(this.element, String(error));
      // Not from within its own drawing.
      return void requestAnimationFrame(() => this.dispose());
    }
    this.version++;
  };

  /** Paints those that lie under the rest, or those over it, where the page has them now. */
  private lend(from: DOMRect | null, under: boolean) {
    if (!from) return;
    const { pen, scale, pictures } = this;
    for (const { op, at, w, h, under: low } of this.lent) {
      if (low !== under || !at.isConnected) continue;
      const now = at.getBoundingClientRect();
      if (now.width < 1 || now.height < 1 || w < 1 || h < 1) continue;
      const [sx, sy] = [now.width / w, now.height / h];
      pen.save();
      pen.setTransform(scale * sx, 0, 0, scale * sy, (now.x - from.x) * scale, (now.y - from.y) * scale);
      // From where it was read on the sheet.
      pen.translate(-op.x, -op.y);
      put(pen, op, scale, pictures);
      pen.restore();
    }
  }

  /** One with a canvas in it is a new picture in every frame, whether or not anything else changes. */
  get playing() {
    return this.lent.some(({ op }) => !!op.live);
  }
  again() {
    if (!this.dead) this.canvas.requestPaint();
  }

  private looked = performance.now();
  /** Whether it can't go on, as something has come into it that must not be drawn this way. */
  get unsafe() {
    if (performance.now() - this.looked < 700) return false;
    this.looked = performance.now();
    if (![this.element, ...this.element.querySelectorAll('*')].some(turned)) return false;
    refused.set(this.element, 'backface');
    return true;
  }

  /** Whether what is in it no longer has the room it had. */
  get burst() {
    if (this.inner.scrollWidth <= this.inner.offsetWidth + 1 || getComputedStyle(this.element).overflowX !== 'visible') return false;
    // One that doesn't fit however often it is laid out anew is left to the reader.
    const times = (bursts.get(this.element) ?? 0) + 1;
    bursts.set(this.element, times);
    if (times > 6) refused.set(this.element, 'burst');
    return true;
  }

  dispose() {
    if (this.dead) return;
    this.dead = true;
    this.sizes.disconnect();
    this.canvas.removeEventListener('paint', this.paint);
    this.root.replaceChildren(document.createElement('slot'));
  }
}
