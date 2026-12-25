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
  again?: () => { ops: Op[]; x: number; y: number };
  /** Where that part itself lies on the sheet, somewhere inside its window. */
  at?: Box;
};

/** The most strips at once: each has a picture of its own. */
export const MOVERS = 14;

const viewOf = (element: Element) => element.ownerDocument.defaultView!;

/** How far an element is moved from its own place, or null when it is turned or scaled as well. */
export function slideOf(element: Element): { x: number; y: number } | null {
  const { transform, translate } = viewOf(element).getComputedStyle(element);
  const at = { x: 0, y: 0 };
  if (transform && transform !== 'none') {
    const n = /matrix(3d)?\(([^)]+)\)/.exec(transform);
    if (!n) return null;
    const m = n[2].split(',').map(Number);
    const [a, b, c, d, e, f] = n[1] ? [m[0], m[1], m[4], m[5], m[12], m[13]] : m;
    if (Math.abs(a - 1) > 0.001 || Math.abs(d - 1) > 0.001 || Math.abs(b) > 0.001 || Math.abs(c) > 0.001) return null;
    [at.x, at.y] = [e, f];
  }
  if (translate && translate !== 'none') {
    const { offsetWidth = 0, offsetHeight = 0 } = element as HTMLElement;
    const [x, y = '0'] = translate.split(' ');
    const by = (value: string, size: number) => (parseFloat(value) || 0) * (value.endsWith('%') ? size / 100 : 1);
    at.x += by(x, offsetWidth);
    at.y += by(y, offsetHeight);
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

/** What moves on a page right now: what slides along, and what stirs where it is without end. */
export function sliding(doc: Document) {
  const slides = new Set<Element>();
  const idle = new Set<Element>();
  for (const animation of doc.getAnimations?.() ?? []) {
    const effect = animation.effect as KeyframeEffect | null;
    if (!runs(animation) || !effect?.target || effect.pseudoElement) continue;
    const frames = effect.getKeyframes();
    const moves = frames.some((frame) => 'transform' in frame || 'translate' in frame);
    const plain = !frames.some((frame) => 'scale' in frame || 'rotate' in frame || /scale|rotate|skew/.test(String(frame.transform ?? '')));
    const lasting = effect.getComputedTiming().iterations === Infinity;
    // Something that comes in once is on its way to its place; only what is carried across a window counts.
    if (moves && plain && (lasting || 'transitionProperty' in animation)) slides.add(effect.target);
    else if (lasting) idle.add(effect.target);
  }
  for (const element of driven.keys()) if (element.ownerDocument === doc) slides.add(element);
  return { slides, idle };
}

/** Every op of a scan, those on its movers too. */
export const everyOp = (ops: Op[]): Op[] => (ops.some((op) => op.mover) ? ops.flatMap((op) => (op.mover ? [op, ...op.mover.ops] : [op])) : ops);

/** Where on a sheet a link is now. */
export function linkBox(link: Link): Box {
  if (!link.mover) return link;
  const by = slideOf(link.mover.element) ?? { x: 0, y: 0 };
  const { box } = link.mover;
  const [x, y] = [Math.max(box.x, link.x + by.x), Math.max(box.y, link.y + by.y)];
  return { x, y, w: Math.max(0, Math.min(box.x + box.w, link.x + by.x + link.w) - x), h: Math.max(0, Math.min(box.y + box.h, link.y + by.y + link.h) - y) };
}
