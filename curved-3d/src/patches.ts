import { canLive, mayLive } from './alive';
import { runs } from './movers';
import { isClear } from './read';

/**
 * Small parts of the page that change by themselves again and again where they stand: logos that give way
 * to others, a word that is typed, a dot that beats. Each gets a picture of its own that is read and painted
 * afresh as it changes, so that the rest of the sheet can be left alone.
 */
type Patch = { dirty: boolean; w: number; h: number; last: number; bursts: number };
type Stir = { since: number; last: number; bursts: number; w: number; h: number };

const patches = new Map<Element, Patch>();
const stirs = new WeakMap<Element, Stir>();
/** Regions that turned out to change the page around them. */
const unfit = new WeakSet<Element>();
const PATCHES = 12;
const APART_MS = 260;
const STALE_MS = 20_000;

let quiet = 0;
/** What stirs in the next while was set off by the visitor, and is no habit of the page. */
export const hush = (ms: number) => (quiet = Math.max(quiet, performance.now() + ms));

/** What waits drawn very small to grow as it is scrolled to. The sheet shows it at its full size from the start (`tiny` in `read.ts`). */
export const early = new Set<HTMLElement>();
export const scaleOf = (part: HTMLElement) => parseFloat(/scale\(([\d.]+)/.exec(part.style.transform)?.[1] ?? '1');
/** Whether it still grows there: seen apart now, it would shrink on the sheet and grow once more. */
function grows(region: Element) {
  for (const part of early) {
    if (!part.isConnected || scaleOf(part) >= 0.98) early.delete(part);
    else if (region.contains(part) || part.contains(region)) return true;
  }
  return false;
}

const small = (box: DOMRect, win: Window) => box.width >= 4 && box.height >= 4 && box.height <= Math.max(420, Math.min(640, win.innerHeight * 0.7)) && box.width * box.height <= Math.min(420_000, win.innerWidth * win.innerHeight * 0.35);

function regionOf(target: Element, drawn = false): Element | null {
  const win = target.ownerDocument.defaultView!;
  const html = target.closest('svg')?.parentElement ?? target;
  // What changes may itself be gone in a moment; what holds it stays.
  // A drawing that moves on stays, and so does what holds it.
  let at = drawn ? html : html.parentElement;
  while (at && (at.matches('span,b,i,em,strong,small,a,button') || unfit.has(at) || !at.getClientRects().length)) at = at.parentElement;
  if (!at || at.matches('body,html,main')) return null;
  let box = at.getBoundingClientRect();
  if (!small(box, win)) return null;
  for (let up = drawn ? null : at.parentElement; up && !up.matches('body,html,main,header,nav,section,article,footer,li,a,button'); up = up.parentElement) {
    const wider = up.getBoundingClientRect();
    const { backgroundColor, borderTopWidth, boxShadow } = win.getComputedStyle(up);
    if (!small(wider, win) || wider.height > box.height * 1.25 + 8 || boxShadow !== 'none' || borderTopWidth !== '0px' || !isClear(backgroundColor)) break;
    [at, box] = [up, wider];
  }
  return at;
}

export const patchOf = (element: Element | null): Element | null => {
  for (let at = element; at && patches.size; at = at.parentElement) if (patches.has(at)) return at;
  return null;
};
export const isPatch = (element: Element) => patches.has(element);

/**
 * Something about `target` changed by itself. `known` when it lies in a patch, which will be painted again;
 * `found` when that made one, and the page has to be read for it. `flat` says whether nothing stands up there.
 * Something `drawn` that moves on by itself never lays down what stands beside it, nor does what is `shy`: the answer to the mouse.
 */
export function stir(target: Element | null, flat: (region: Element) => boolean, drawn = false, shy = false): 'known' | 'found' | null {
  if (!target?.isConnected) return null;
  const now = performance.now();
  const within = patchOf(target);
  if (within) {
    const patch = patches.get(within)!;
    const { width, height } = within.getBoundingClientRect();
    if (patch.bursts >= 99 || (Math.abs(width - patch.w) < 1.5 && Math.abs(height - patch.h) < 1.5)) {
      if (now - patch.last > APART_MS) patch.bursts++;
      Object.assign(patch, { dirty: true, last: now });
      return 'known';
    }
    // It pushes what is round it about, so more of the page has to be taken in.
    patches.delete(within);
    unfit.add(within);
    return 'found';
  }
  if (now < quiet) return null;
  const region = regionOf(target, drawn);
  if (!region || grows(region) || (shy && !flat(region))) return null;
  const { width: w, height: h } = region.getBoundingClientRect();
  const was = stirs.get(region);
  if (!was) {
    stirs.set(region, { since: now, last: now, bursts: 1, w, h });
    return null;
  }
  if (Math.abs(was.w - w) > 1.5 || Math.abs(was.h - h) > 1.5) {
    if (was.bursts > 1) unfit.add(region);
    Object.assign(was, { w, h, last: now });
    return null;
  }
  if (now - was.last > APART_MS) Object.assign(was, { bursts: was.bursts + 1, since: now });
  was.last = now;
  if (was.bursts < 2 ? !(now - was.since > 200 && flat(region)) : drawn && !flat(region)) return null;
  if (patches.size >= PATCHES) {
    const [oldest] = [...patches].sort((a, b) => a[1].last - b[1].last)[0];
    if (now - patches.get(oldest)!.last < STALE_MS / 2) return null;
    patches.delete(oldest);
  }
  for (const other of patches.keys()) if (region.contains(other)) patches.delete(other);
  patches.set(region, { dirty: true, w, h, last: now, bursts: was.bursts });
  return 'found';
}

/** What was set in motion in answer to the mouse where something stands up, and when: many of them together are a scene. */
const scene = new Map<Element, number>();
const SCENE = 3;
const fits = ({ width, height }: DOMRect, win: Window) => width >= 4 && height >= 4 && height <= Math.max(640, win.innerHeight * 0.7) && width * height <= Math.max(420_000, win.innerWidth * win.innerHeight * 0.35);

/**
 * The answer of the page to the mouse or a press: whatever it sets in motion there is drawn apart from now on, so that
 * it is seen as it goes. `whole` is what the mouse came upon; what only changes colour is `soft`, and leaves what stands as it is.
 * True when that is news, and the page has to be read for it.
 */
export function answer(target: Element, flat: (region: Element) => boolean, whole: Element | null = null, soft = false): boolean {
  const win = target.ownerDocument.defaultView!;
  const now = performance.now();
  const own = target.closest('svg') ?? target;
  const may = (one: Element | null): one is Element => !!one && !one.matches('body,html,main') && !unfit.has(one) && fits(one.getBoundingClientRect(), win);
  // What holds it, for that stays where it is; else the part itself.
  // A menu that opens out of a bar isn't held by that.
  const at = own.getBoundingClientRect();
  const holds = (one: Element) => {
    const { left, top, right, bottom } = one.getBoundingClientRect();
    return one === own || (at.left > left - 24 && at.right < right + 24 && at.top > top - 24 && at.bottom < bottom + 24);
  };
  let region = [regionOf(target), own.parentElement, own].find((one) => may(one) && holds(one) && flat(one)) ?? null;
  if (!region) {
    if (soft) return false;
    // A part that stands up, or has pieces on it that do, is left to those; but a card on which several things play at once lies flat for that.
    for (const [one, at] of scene) if (now - at > 1500 || !one.isConnected || (whole && !whole.contains(one))) scene.delete(one);
    scene.set(own, now);
    if (scene.size < SCENE) return false;
    for (let at = own.parentElement; at && may(at); at = at.parentElement) {
      if ([...scene.keys()].filter((one) => at!.contains(one)).length < SCENE) continue;
      region = at;
      break;
    }
    if (!region) return false;
    scene.clear();
  }
  if (patches.has(region) || grows(region)) return false;
  const { width: w, height: h } = region.getBoundingClientRect();
  for (const other of patches.keys()) if (other.contains(region)) return false;
  for (const other of patches.keys()) if (region.contains(other)) patches.delete(other);
  if (patches.size >= PATCHES) {
    const [oldest] = [...patches].sort((a, b) => a[1].last - b[1].last)[0];
    if (now - patches.get(oldest)!.last < 700) return false;
    patches.delete(oldest);
  }
  patches.set(region, { dirty: true, w, h, last: now, bursts: 1 });
  return true;
}

/** Parts that go by how far the page is scrolled: how long each has been seen to change while it was, all in all. */
const scrubs = new WeakMap<Element, { last: number; sum: number }>();
const SCRUB_MS = 650;

/** The part of the page round something that goes with the scrolling: as little of it as can be drawn by the browser. */
function around(target: Element): Element | null {
  const win = target.ownerDocument.defaultView!;
  for (let at = (target.closest('svg') ?? target).parentElement; at && !at.matches('body,html,main'); at = at.parentElement) {
    if (unfit.has(at) || !mayLive(at)) continue;
    const { width, height } = at.getBoundingClientRect();
    if (width < 4 || height < 4) continue;
    if (width > win.innerWidth * 1.3 || height > win.innerHeight * 1.6) return null;
    // It may not be what moves itself, nor hold still while the rest goes by.
    if (scrubs.get(at)?.sum || win.getComputedStyle(at).position === 'sticky') continue;
    return at;
  }
  return null;
}

/** An element was written to while the page was scrolled. True when that has gone on for so long that it is drawn apart from now on. */
export function scrub(target: Element): boolean {
  if (!canLive() || patchOf(target)) return false;
  const now = performance.now();
  const known = scrubs.get(target) ?? { last: now, sum: 0 };
  scrubs.set(target, known);
  if (now - known.last < 240) known.sum += now - known.last;
  known.last = now;
  if (known.sum < SCRUB_MS) return false;
  const region = around(target);
  if (!region || grows(region)) return false;
  for (const other of patches.keys()) if (region.contains(other)) patches.delete(other);
  if (patches.size >= PATCHES * 2) return false;
  const { width: w, height: h } = region.getBoundingClientRect();
  patches.set(region, { dirty: true, w, h, last: now, bursts: 99 });
  return true;
}

/** The browser can't draw this one by itself. One that goes with the scrolling is looked for again further out. */
export function wrong(region: Element) {
  if ((patches.get(region)?.bursts ?? 0) < 99) return;
  patches.delete(region);
  unfit.add(region);
}

/** Forgets the ones that stirred once and never again. */
export function prune() {
  for (const [element, { last, bursts }] of patches) if (!element.isConnected || (bursts < 3 && performance.now() - last > STALE_MS)) patches.delete(element);
}

/** Whether it has changed since this was last asked, or is changing now. */
export function changing(element: Element) {
  const patch = patches.get(element);
  const dirty = !patch || patch.dirty;
  if (patch) patch.dirty = false;
  return dirty || element.getAnimations({ subtree: true }).some(runs);
}

export const touch = (element: Element) => {
  const patch = patches.get(element);
  if (patch) patch.dirty = true;
};
