/**
 * Frames of other sites, such as a booking calendar, a map or a film. A browser lets nobody copy what they
 * show, so there is no painting them: the real frame itself is laid on the sheet and turned with it. It isn't
 * moved in the page, which would load it anew, but shown above everything as a popover, with a stand-in of its
 * size where it was. The sheet scrolls under the mouse as ever; pressed, the frame comes to the front, to be used.
 */
import type { Frame } from './stage';
import type { Box, Scan } from './read';

export type Held = { frame: HTMLIFrameElement; box: Box; /** How high the piece it is on stands. */ h: number };

/** The frames of a page that was read. */
export const framesOf = ({ ops, solids }: Scan): Held[] =>
  ops.flatMap((op) => {
    if (op.kind !== 'fill' || !op.pane) return [];
    const under = solids.filter((s) => op.x >= s.x - 1 && op.y >= s.y - 1 && op.x + op.w <= s.x + s.w + 1 && op.y + op.h <= s.y + s.h + 1);
    return [{ frame: op.pane, box: op, h: Math.max(0, ...under.map((s) => s.top)) }];
  });

export type P = { x: number; y: number };
type Pane = { frame: HTMLIFrameElement; place: HTMLElement; box: Box; w: number; h: number; ours: Map<string, { value: string; priority: string; mine: string }>; quad: P[]; seen: number; veil: HTMLElement; watch: ResizeObserver };

const places = new WeakMap<Element, HTMLIFrameElement>();
const lifted = new WeakSet<Element>();

/** The frame that an element holds the place of. */
export const heldBy = (element: Element) => places.get(element);
export const isLifted = (element: Element) => lifted.has(element);

/** Whether a frame can be laid on the sheet as it is. */
export const canLift = (frame: HTMLIFrameElement, { w, h }: Box) => frame.ownerDocument === document && 'showPopover' in frame && !frame.hasAttribute('popover') && w >= 160 && h >= 90;

const ease = (t: number) => 1 - (1 - t) ** 3;
const smooth = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
/** The dark at the near and far edge of the room, as the sheet has it, see `FALLOFF`. */
const dark = (up: number) => 1 - smooth(-0.05, 0.17, up) * (1 + (0.78 - 1) * smooth(0.72, 1.05, up));
export const VEIL = `linear-gradient(to top, ${Array.from({ length: 21 }, (_, i) => `rgb(0 0 0 / ${dark(i / 20).toFixed(3)}) ${i * 5}%`).join(', ')})`;

/** What that dark leaves in sight, as a mask. */
export const VEIL_LEFT = `linear-gradient(to top, ${Array.from({ length: 21 }, (_, i) => `rgb(0 0 0 / ${(1 - dark(i / 20)).toFixed(3)}) ${i * 5}%`).join(', ')})`;

/** The CSS matrix that lays a w by h box with its top at y0 onto four points of the screen, clockwise from the top left. */
export function matrix(w: number, y0: number, h: number, [a, b, c, d]: P[]) {
  const [dx1, dx2, dy1, dy2] = [b.x - c.x, d.x - c.x, b.y - c.y, d.y - c.y];
  const [sx, sy] = [a.x - b.x + c.x - d.x, a.y - b.y + c.y - d.y];
  const det = dx1 * dy2 - dx2 * dy1 || 1e-9;
  const g = (sx * dy2 - dx2 * sy) / det;
  const k = (dx1 * sy - sx * dy1) / det;
  // From the unit square, then from the box itself.
  const [m0, m1, m3] = [(b.x - a.x + g * b.x) / w, (b.y - a.y + g * b.y) / w, g / w];
  const [n0, n1, n3] = [(d.x - a.x + k * d.x) / h, (d.y - a.y + k * d.y) / h, k / h];
  return `matrix3d(${[m0, m1, 0, m3, n0, n1, 0, n3, 0, 0, 1, 0, a.x - n0 * y0, a.y - n1 * y0, 0, 1 - n3 * y0].map((v) => v.toFixed(9)).join(',')})`;
}

export class Panes {
  private panes = new Map<HTMLIFrameElement, Pane>();
  private front: Pane | null = null;
  /** How far the one in front has come, 0 to 1. */
  private near = 0;
  private last = 0;
  private shade: HTMLElement;

  constructor(private root: ShadowRoot, /** What stays above them. */ private hud: HTMLElement, private reduced: boolean) {
    this.shade = this.layer('shade');
    this.shade.innerHTML = '<button type="button" class="done">Back to the page</button>';
    this.shade.addEventListener('click', () => this.release());
    this.shade.addEventListener('wheel', () => this.release(), { passive: true });
  }

  private layer(name: string) {
    const layer = document.createElement('div');
    layer.className = name;
    layer.setAttribute('popover', 'manual');
    this.root.append(layer);
    return layer;
  }

  get inFront() {
    return !!this.front;
  }

  /** Whether a change to the page is only ours. */
  own(record: MutationRecord) {
    if (lifted.has(record.target as Element) || places.has(record.target as Element)) return true;
    const nodes = [...record.addedNodes, ...record.removedNodes];
    return nodes.length > 0 && nodes.every((node) => places.has(node as Element));
  }

  private set(pane: Pane, name: string, value: string) {
    const { style } = pane.frame;
    const was = pane.ours.get(name);
    if (was) was.mine = value;
    else pane.ours.set(name, { value: style.getPropertyValue(name), priority: style.getPropertyPriority(name), mine: value });
    style.setProperty(name, value, 'important');
    // As the browser writes it, to know later whether the site has set its own since.
    pane.ours.get(name)!.mine = style.getPropertyValue(name);
  }

  private lift(frame: HTMLIFrameElement, box: Box) {
    const own = getComputedStyle(frame);
    const [w, h] = [frame.offsetWidth, frame.offsetHeight];
    const place = document.createElement('div');
    for (const name of ['position', 'top', 'right', 'bottom', 'left', 'float', 'margin', 'flex', 'align-self', 'justify-self', 'order', 'grid-area', 'vertical-align', 'border-radius', 'transform', 'translate', 'scale', 'rotate', 'z-index', 'opacity']) place.style.setProperty(name, own.getPropertyValue(name));
    Object.assign(place.style, { display: own.display === 'inline' ? 'inline-block' : own.display, boxSizing: 'border-box', width: `${w}px`, height: `${h}px`, maxWidth: '100%', pointerEvents: 'none' });
    place.setAttribute('aria-hidden', 'true');
    const keep = ['border-top', 'border-right', 'border-bottom', 'border-left', 'padding', 'background', 'border-radius', 'color', 'color-scheme', 'display'].map((name) => [name, own.getPropertyValue(name)]);
    const pane: Pane = { frame, place, box, w, h, ours: new Map(), quad: [], seen: 0, veil: this.layer('veil'), watch: new ResizeObserver(() => this.measure(pane)) };
    places.set(place, frame);
    lifted.add(frame);
    for (const [name, value] of keep) if (value) this.set(pane, name, value);
    const fixed = { position: 'fixed', top: '0', left: '0', right: 'auto', bottom: 'auto', margin: '0', 'box-sizing': 'border-box', width: `${w}px`, height: `${h}px`, 'min-width': '0', 'max-width': 'none', 'min-height': '0', 'max-height': 'none', 'transform-origin': '0 0', translate: 'none', scale: 'none', rotate: 'none', transition: 'none', animation: 'none', 'pointer-events': 'none', opacity: '0' };
    for (const [name, value] of Object.entries(fixed)) this.set(pane, name, value);
    frame.after(place);
    frame.setAttribute('popover', 'manual');
    try {
      frame.showPopover();
    } catch {
      return this.lower(pane);
    }
    pane.veil.showPopover();
    this.raise();
    pane.watch.observe(frame);
    this.panes.set(frame, pane);
  }

  /** On a phone the button that leads back is over the sheet, so it goes above what is laid on that. */
  private raise() {
    if (this.hud.matches(':popover-open')) this.hud.hidePopover();
    if (!this.hud.hasAttribute('popover')) this.hud.setAttribute('popover', 'manual');
    this.hud.showPopover();
  }

  /** The site sets its frame's height as what is in it grows. */
  private measure(pane: Pane) {
    const { offsetWidth: w, offsetHeight: h } = pane.frame;
    if (this.front === pane || !w || !h || (w === pane.w && h === pane.h)) return;
    [pane.w, pane.h] = [w, h];
    pane.place.style.width = `${w}px`;
    pane.place.style.height = `${h}px`;
  }

  /** Puts a frame back as the site had it. */
  private lower(pane: Pane) {
    const { frame, place, veil, ours, watch } = pane;
    watch.disconnect();
    veil.remove();
    if (frame.matches(':popover-open')) frame.hidePopover();
    frame.removeAttribute('popover');
    for (const [name, { value, priority, mine }] of ours) {
      if (frame.style.getPropertyValue(name) !== mine || !frame.style.getPropertyPriority(name)) continue;
      if (value) frame.style.setProperty(name, value, priority);
      else frame.style.removeProperty(name);
    }
    place.remove();
    lifted.delete(frame);
    this.panes.delete(frame);
  }

  /** The frame under a point of the screen. */
  at({ x, y }: P) {
    for (const [frame, { quad, seen }] of this.panes) {
      if (seen < 0.5 || quad.length < 4) continue;
      if (quad.every((p, i) => (quad[(i + 1) % 4].x - p.x) * (y - p.y) - (quad[(i + 1) % 4].y - p.y) * (x - p.x) >= 0)) return frame;
    }
    return null;
  }

  /** Brings a frame to the front, flat and in reach. */
  bring(frame: HTMLIFrameElement, view = { width: window.innerWidth, height: window.innerHeight }) {
    const pane = this.panes.get(frame);
    if (!pane || this.front) return;
    this.front = pane;
    this.shade.showPopover();
    this.shade.classList.add('on');
    // What is shown last is on top.
    frame.hidePopover();
    frame.showPopover();
    this.set(pane, 'pointer-events', 'auto');
    // One much taller than the screen is shown a screen at a time.
    const k = this.fit(pane, view);
    if (pane.h * k > view.height - 88) this.set(pane, 'height', `${(view.height - 88) / k}px`);
  }

  /** How large a frame is shown in front. */
  private fit({ w, h }: Pane, view: { width: number; height: number }) {
    const across = Math.min(1.15, (view.width - (view.width < 768 ? 16 : 96)) / w);
    return Math.max(Math.min(across, (view.height - 150) / h), view.width < 768 ? across : Math.min(across, 0.8));
  }

  release() {
    if (!this.front) return;
    this.set(this.front, 'height', `${this.front.h}px`);
    this.set(this.front, 'pointer-events', 'none');
    this.shade.classList.remove('on');
    this.leaving = true;
  }
  private leaving = false;

  /** Lays every frame where the sheet is now. */
  draw({ scan, path, scroll, open, view }: Frame, held: Held[]) {
    const now = performance.now();
    const dt = Math.min(50, now - this.last);
    this.last = now;
    if (!held.length && !this.panes.size) return;
    const found = new Map(held.map((one) => [one.frame, one]));
    for (const pane of [...this.panes.values()]) if (!pane.frame.isConnected || !pane.place.isConnected || !found.has(pane.frame)) {
      if (this.front === pane) {
        this.front = null;
        this.leaving = false;
        this.near = 0;
        this.shade.classList.remove('on');
        this.shade.hidePopover();
      }
      this.lower(pane);
    }
    if (this.front) {
      this.near = this.reduced ? (this.leaving ? 0 : 1) : Math.min(1, Math.max(0, this.near + (this.leaving ? -dt / 260 : dt / 380)));
      if (this.leaving && this.near === 0) {
        this.front = null;
        this.leaving = false;
        this.shade.hidePopover();
      }
    }
    for (const [frame, { box, h }] of found) {
      if (open === 1 && !this.panes.has(frame) && frame.isConnected) this.lift(frame, box);
      const pane = this.panes.get(frame);
      if (!pane) continue;
      pane.box = box;
      const front = this.front === pane;
      // Only what is about the screen is laid out: a curve has no one plane, and the rest is far behind the eye.
      const from = Math.max(box.y, scroll + path.top - 60);
      const to = Math.min(box.y + box.h, scroll + path.bottom + 60);
      const near = to - from > 8;
      const shown = front || (near && open > 0.98) ? 1 : 0;
      pane.seen = this.reduced ? shown : shown > pane.seen ? Math.min(1, pane.seen + dt / 260) : open < 1 ? Math.max(0, pane.seen - dt / 120) : shown;
      this.set(pane, 'opacity', pane.seen.toFixed(3));
      this.set(pane, 'visibility', pane.seen > 0 ? 'visible' : 'hidden');
      pane.veil.style.visibility = pane.seen > 0 && !front ? 'visible' : 'hidden';
      if (!near && !front) continue;
      const [y0, y1] = near ? [from, to] : [box.y, box.y + box.h];
      const at = (x: number, y: number) => path.project(x - scan.width / 2, y - scroll, h);
      let quad: P[] = [at(box.x, y0), at(box.x + box.w, y0), at(box.x + box.w, y1), at(box.x, y1)];
      const [part, tall] = [((y0 - box.y) / box.h) * pane.h, ((y1 - y0) / box.h) * pane.h];
      if (front) {
        const k = this.fit(pane, view);
        const [x, y] = [(view.width - pane.w * k) / 2, Math.max(72, (view.height - pane.h * k) / 2 + 22)];
        const flat = [[0, part], [pane.w, part], [pane.w, part + tall], [0, part + tall]];
        const t = ease(this.near);
        quad = quad.map((p, i) => ({ x: p.x + (x + flat[i][0] * k - p.x) * t, y: p.y + (y + flat[i][1] * k - p.y) * t }));
      }
      pane.quad = quad;
      this.set(pane, 'transform', matrix(pane.w, part, tall, quad));
      pane.veil.style.clipPath = `polygon(${quad.map((p) => `${p.x.toFixed(1)}px ${p.y.toFixed(1)}px`).join(',')})`;
      pane.veil.style.opacity = pane.seen.toFixed(3);
    }
  }

  /** Puts everything back as it was. */
  dispose() {
    for (const pane of [...this.panes.values()]) this.lower(pane);
    this.front = null;
    this.leaving = false;
    this.near = 0;
    this.shade.classList.remove('on');
    if (this.shade.matches(':popover-open')) this.shade.hidePopover();
  }
}
