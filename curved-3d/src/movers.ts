import { acting } from './acts';
import { zoomOf } from './look';
import { type Ride, carried, riding } from './carousels';
import type { Box, Link, Mask, Op, Solid } from './read';

/**
 * A part of the page that slides along inside a window of its own: a row of logos that never stops, or a
 * carousel on its way to the next slide. It is read once, where it would be with no slide at all, and
 * drawn on the sheet as a strip that follows the real one from frame to frame.
 */
export type Mover = {
  element: Element;
  /** The window it is seen through. */
  box: Box;
  /** What fades it out at the ends of that window. */
  masks?: readonly Mask[];
  ops: Op[];
  /** The piece it lies on. */
  on: Solid | null;
  /** Set for a part that changes where it stands (`patches.ts`): reads it as it is this moment. */
  again?: () => { ops: Op[]; x: number; y: number; /** How far it has gone from where it was read. */ dx: number; dy: number };
  /** Where that part itself lies on the sheet, somewhere inside its window. */
  at?: Box;
  /** The slides of a carousel that shows one at a time (`pagesOf`). It is a strip at rest too, so that it answers a press at once. */
  slides?: Element[];
  /** Set for a carousel that is followed wherever the page has it (`carousels.ts`). */
  ride?: Ride;
};

/** The most strips at once: each has a picture of its own. */
export const MOVERS = 20;

const viewOf = (element: Element) => element.ownerDocument.defaultView!;

/** How far an element is moved from its own place, or null when it is turned or scaled as well. */
export function slideOf(element: Element): { x: number; y: number } | null {
  const { transform, translate } = viewOf(element).getComputedStyle(element);
  const by = zoomOf(element);
  const at = { x: 0, y: 0 };
  if (transform && transform !== 'none') {
    const n = /matrix(3d)?\(([^)]+)\)/.exec(transform);
    if (!n) return null;
    const m = n[2].split(',').map(Number);
    const [a, b, c, d, e, f] = n[1] ? [m[0], m[1], m[4], m[5], m[12], m[13]] : m;
    if (Math.abs(a - 1) > 0.001 || Math.abs(d - 1) > 0.001 || Math.abs(b) > 0.001 || Math.abs(c) > 0.001) return null;
    [at.x, at.y] = [e * by, f * by];
  }
  if (translate && translate !== 'none') {
    const { offsetWidth = 0, offsetHeight = 0 } = element as HTMLElement;
    const [x, y = '0'] = translate.split(' ');
    const far = (value: string, size: number) => by * (parseFloat(value) || 0) * (value.endsWith('%') ? size / 100 : 1);
    at.x += far(x, offsetWidth);
    at.y += far(y, offsetHeight);
  }
  return at;
}

/** Elements a script moves a little every frame, found by watching them (`watchSlides`). */
const driven = new Map<Element, number>();
const seen = new WeakMap<Element, { at: string; look: string; since: number; times: number; looked: number }>();
const REST_MS = 500;

/** Takes note of an element whose style was just written. True when it is found to be sliding. */
export function noteSlide(element: Element) {
  const { transform, translate, opacity, filter, scale } = (element as HTMLElement).style ?? {};
  const at = `${transform} ${translate}`;
  // One that fades or grows on the way is more than a slide.
  const look = `${opacity} ${filter} ${scale}`;
  const now = performance.now();
  const known = seen.get(element);
  if (known?.at === at && known.look === look) return false;
  if (!known || now - known.since > REST_MS || known.look !== look) {
    driven.delete(element);
    seen.set(element, { at, look, since: now, times: 1, looked: known && known.look !== look ? now : (known?.looked ?? 0) });
    return false;
  }
  Object.assign(known, { at, since: now, times: known.times + 1 });
  // The last of a word that fades in is all movement, and still no slide.
  if (known.times < 4 || now - known.looked < 600) return false;
  const fresh = !driven.has(element);
  driven.set(element, now);
  return fresh;
}

/** Whether an element's style was written only to move it. */
export const slides = (element: Element) => driven.has(element) || (seen.get(element)?.times ?? 0) > 1;

/** Forgets the ones that have come to rest. True when there were any. */
export function settleSlides() {
  let any = false;
  for (const [element, last] of driven) {
    if (performance.now() - last < REST_MS && element.isConnected) continue;
    driven.delete(element);
    any = true;
  }
  return any;
}

/** Whether an animation runs by the clock; one tied to the scrolling only looks as if it did. */
export const runs = ({ playState, timeline }: Animation) => playState === 'running' && !(timeline && 'source' in timeline) && !(timeline && 'subject' in timeline);

/** Whether a carousel is on its way to another slide. */
export const turning = (mover: Mover) => riding(mover) || onItsWay(mover);
const onItsWay = ({ element, slides }: Mover) => !!slides && element.isConnected && (driven.has(element) || element.getAnimations().some(runs));

/** What moves on a page right now: what slides along, what stirs where it is without end, and the colours that others are on their way to. */
export function sliding(doc: Document) {
  const slides = new Set<Element>();
  const idle = new Set<Element>();
  const ends = new Map<Element, Record<string, string>>();
  for (const animation of doc.getAnimations?.() ?? []) {
    const effect = animation.effect as KeyframeEffect | null;
    // What comes in or goes is read where it will lie (`acts.ts`).
    if (!runs(animation) || !effect?.target || effect.pseudoElement || acting.has(effect.target)) continue;
    const frames = effect.getKeyframes();
    if ('transitionProperty' in animation) {
      for (const [name, value] of Object.entries(frames[frames.length - 1] ?? {})) if (/color$|^boxShadow$/i.test(name)) ends.set(effect.target, { ...ends.get(effect.target), [name]: String(value) });
      // What fades to nothing or to its full strength counts as there already, so that two panels taking turns are never read on top of one another.
      const fade = parseFloat(String(frames[frames.length - 1]?.opacity ?? ''));
      if (fade < 0.02 || fade > 0.98) ends.set(effect.target, { ...ends.get(effect.target), opacity: String(fade) });
    }
    const moves = frames.some((frame) => 'transform' in frame || 'translate' in frame);
    const plain = !frames.some((frame) => 'scale' in frame || 'rotate' in frame || /scale|rotate|skew/.test(String(frame.transform ?? '')));
    const lasting = effect.getComputedTiming().iterations === Infinity;
    // Something that comes in once is on its way to its place; only what is carried across a window counts.
    if (moves && plain && (lasting || 'transitionProperty' in animation)) slides.add(effect.target);
    else if (lasting) idle.add(effect.target);
  }
  for (const element of driven.keys()) if (element.ownerDocument === doc && !acting.has(element)) slides.add(element);
  return { slides, idle, ends };
}

type Pages = { window: Element; slides: Element[] };

/**
 * What a carousel that shows one slide at a time moves to show the next: either the row its slides are in, or
 * each slide by itself. Null for anything else, a row of several small cards among them.
 */
export function pagesOf(element: Element, style: CSSStyleDeclaration): Pages | null {
  if (style.transform === 'none' && style.translate === 'none') return null;
  const win = viewOf(element);
  let window: Element | null = element.parentElement;
  for (let i = 0; i < 3 && window && !/hidden|clip/.test(win.getComputedStyle(window).overflow); i++) window = window.parentElement;
  if (!window || window.matches('body,html,main') || !/hidden|clip/.test(win.getComputedStyle(window).overflow)) return null;
  const room = window.getBoundingClientRect();
  if (room.width < 160 || room.height < 60 || (room.height > win.innerHeight * 0.95 && room.width > win.innerWidth * 0.95)) return null;
  const whole = (box: DOMRect) => box.width > room.width * 0.8 && box.width < room.width * 1.1 && box.height < room.height * 1.1;
  const along = (boxes: DOMRect[]) => {
    const [x, y] = [Math.max(...boxes.map((b) => b.right)) - Math.min(...boxes.map((b) => b.left)), Math.max(...boxes.map((b) => b.bottom)) - Math.min(...boxes.map((b) => b.top))];
    return x > room.width * 1.7 || (y > room.height * 1.7 && boxes.every((b) => b.height > room.height * 0.8));
  };
  const laid = (parent: Element) => [...parent.children].filter((child) => child.getClientRects().length && child.getBoundingClientRect().height > 20);
  for (const [within, own] of [[element, true], [element.parentElement!, false]] as const) {
    const slides = laid(within);
    if (slides.length < 2 || slides.length > (own ? 24 : 8) || (!own && !slides.every((slide) => win.getComputedStyle(slide).transform !== 'none'))) continue;
    const boxes = slides.map((slide) => slide.getBoundingClientRect());
    if (boxes.every(whole) && along(boxes)) return { window, slides };
  }
  return null;
}

/** Every op of a scan, those on its movers too. */
export const everyOp = (ops: Op[]): Op[] => (ops.some((op) => op.mover) ? ops.flatMap((op) => (op.mover ? [op, ...op.mover.ops] : [op])) : ops);

/** Where on a sheet a link is now. */
export function linkBox(link: Link): Box {
  if (!link.mover) return link;
  const { box, ride } = link.mover;
  if (ride) {
    const at = carried(link, link.mover);
    const [x, y] = [Math.max(box.x, at.x), Math.max(box.y, at.y)];
    return { x, y, w: Math.max(0, Math.min(box.x + box.w, at.x + at.w) - x), h: Math.max(0, Math.min(box.y + box.h, at.y + at.h) - y) };
  }
  const by = slideOf(link.mover.element) ?? { x: 0, y: 0 };
  const [x, y] = [Math.max(box.x, link.x + by.x), Math.max(box.y, link.y + by.y)];
  return { x, y, w: Math.max(0, Math.min(box.x + box.w, link.x + by.x + link.w) - x), h: Math.max(0, Math.min(box.y + box.h, link.y + by.y + link.h) - y) };
}
