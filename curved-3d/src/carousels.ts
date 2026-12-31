import { zoomOf } from './look';
import { type Mover, pagesOf, slideOf } from './movers';
import type { Box, Cut, Solid } from './read';

/**
 * Carousels in which several slides show at once, or whose row is scrolled as any overflowing part of a page is.
 * However such a row is moved (scrolled, transformed, set aside with margins, each slide by itself, scaled or
 * faded on the way), it is read in one fixed place, as if it stood at its start. So nothing about it seems new
 * when it moves, and the sheet is not made again: only where the page has it is looked up in every frame.
 */
export type Ride = {
  /** What it is seen through, and the slide (or first of the row) whose place tells where all of it is. */
  window: Element;
  ref: Element;
  /** Where that one lies in the window as read, and its size then. */
  rest: { x: number; y: number };
  size: { w: number; h: number };
  /** Whether it moves by itself, and may be scaled and faded as well. */
  alone: boolean;
  /** Where its slides are as read. The first is that of `ref`. */
  slides: Box[];
  /** What stands up on them, and the colour of what lies under. */
  solids: Solid[];
  cuts: Cut[];
  ground: string;
  /** When it was last seen to move, when it set off, and where it was. */
  moved: number;
  began: number;
  live: { at: number; x: number; y: number; sx: number; sy: number; alpha: number };
};

/** How a carousel was found to be built. */
export type Row = { window: Element; row: Element; slides: Element[]; down: boolean; native: boolean; alone: boolean };

const NAMED = /carousel|slider|swiper|embla|splide|slick|flickity|keen-|glide__|coverflow/i;
const MOST = 48;
const ALONE = 24;
/** One that goes on for longer than this never rests, and nothing waits for it. */
const ENDLESS_MS = 4000;

/** The windows that were found to be one: they stay one, however they look at the moment. */
const known = new WeakSet<Element>();
/** Parts that scroll down inside the page and have been seen to, and layers that give way to each other. */
const wandered = new WeakSet<Element>();
const stacks = new Set<Element>();
const STACKS = 3;

const viewOf = (element: Element) => element.ownerDocument.defaultView!;
const styled = (element: Element) => viewOf(element).getComputedStyle(element);
const named = (element: Element | null) => !!element && NAMED.test(`${element.getAttribute('class') ?? ''} ${element.getAttribute('aria-roledescription') ?? ''} ${element.getAttribute('data-slot') ?? ''} ${element.tagName}`);
const shown = (element: Element) => [...element.children].filter((child) => {
  const { width, height } = child.getBoundingClientRect();
  return width > 16 && height > 16 && !child.matches('script,style,template');
});

/** Takes note of a part of the page that was scrolled by itself. True when that is news. */
export function noteScroll(element: Element) {
  if (wandered.has(element) || known.has(element)) return false;
  wandered.add(element);
  return true;
}

/** Takes note of something that fades. True when it turns out to be one of several layers that take turns in one place. */
export function noteFade(element: Element) {
  const parent = element.parentElement;
  if (!parent || stacks.has(parent) || parent.childElementCount < 2 || parent.childElementCount > 12) return false;
  const own = element.getBoundingClientRect();
  if (own.width < 200 || own.height < 120 || own.height > viewOf(element).innerHeight * 1.1) return false;
  const layers = [...parent.children].filter((other) => {
    const box = other.getBoundingClientRect();
    return Math.abs(box.left - own.left) < 40 && Math.abs(box.top - own.top) < 40 && Math.abs(box.width - own.width) < 24 && Math.abs(box.height - own.height) < 24;
  });
  for (const old of stacks) if (!old.isConnected) stacks.delete(old);
  // All of them, or it is something laid over a picture.
  if (layers.length < 2 || layers.length < shown(parent).length || stacks.size >= STACKS || !layers.every((layer) => layer.querySelector('img,video,picture') || layer.matches('img,video,picture') || layer.textContent!.trim())) return false;
  if (parent.querySelector('iframe,canvas')) return false;
  stacks.add(parent);
  return true;
}

/** Whether what an element holds are layers in one place of which one shows: slides that fade into one another. */
function stacked(window: Element) {
  const count = window.childElementCount;
  if (count < 2 || count > 12 || stacks.size >= STACKS) return false;
  const layers = shown(window);
  if (layers.length < 2 || layers.some((one) => one.tagName !== layers[0].tagName)) return false;
  const own = layers[0].getBoundingClientRect();
  if (own.width < 200 || own.height < 120 || own.height > viewOf(window).innerHeight * 1.1) return false;
  if (!layers.every((one) => {
    const box = one.getBoundingClientRect();
    return Math.abs(box.left - own.left) < 2 && Math.abs(box.top - own.top) < 2 && Math.abs(box.width - own.width) < 2 && Math.abs(box.height - own.height) < 2;
  })) return false;
  const there = layers.map((one) => parseFloat(styled(one).opacity));
  if (there.filter((v) => v > 0.98).length !== 1 || there.filter((v) => v < 0.02).length !== layers.length - 1) return false;
  const pictured = layers.map((one) => one.matches('img,video,picture') || !!one.querySelector('img,video,picture'));
  // A picture with words that come over it when it is pointed at is no such thing.
  if (pictured.some((one) => one !== pictured[0]) || (!pictured[0] && !layers.every((one) => one.textContent!.trim())) || window.querySelector('iframe,canvas')) return false;
  stacks.add(window);
  return true;
}

/** Whether a change on the page is only a carousel's own doing. */
export function inCarousel(element: Element) {
  for (let at: Element | null = element; at; at = at.parentElement) if (known.has(at) || stacks.has(at)) return true;
  return false;
}

/** The carousel an element is the window of, if it is one. `moving` is what slides at this moment. */
export function carouselOf(window: Element, style: CSSStyleDeclaration, moving: Set<Element>): Row | null {
  if (stacks.has(window) || stacked(window)) {
    const slides = shown(window);
    if (slides.length > 1) return { window, row: window, slides, down: false, native: false, alone: true };
  }
  const [cutX, cutY] = [style.overflowX, style.overflowY].map((v) => v !== 'visible');
  if ((!cutX && !cutY) || window.matches('html,body,main,pre,code,textarea,select,input,table,svg,button,a')) return null;
  const { clientWidth, clientHeight, scrollWidth, scrollHeight } = window;
  if (clientWidth < 120 || clientHeight < 40) return null;
  const room = window.getBoundingClientRect();
  const view = viewOf(window);
  if (room.height > view.innerHeight * 1.2) return null;
  const across = /auto|scroll/.test(style.overflowX) && scrollWidth > clientWidth + 8;
  const downward = !across && /auto|scroll/.test(style.overflowY) && scrollHeight > clientHeight + 8 && wandered.has(window);
  const native = across || downward;
  const sure = native || known.has(window);
  const [w, h] = [room.width, room.height];

  let row: Element = window;
  for (let i = 0; i < 6; i++) {
    const own = shown(row);
    // Arrows and dots laid over the slides are no slides.
    const flow = own.filter((child) => styled(child).position !== 'absolute');
    const kids = flow.length ? flow : own;
    if (!kids.length) return null;
    const boxes = kids.map((kid) => kid.getBoundingClientRect());
    const [left, right] = [Math.min(...boxes.map((b) => b.left)), Math.max(...boxes.map((b) => b.right))];
    const [top, bottom] = [Math.min(...boxes.map((b) => b.top)), Math.max(...boxes.map((b) => b.bottom))];
    const beside = boxes.filter((b) => Math.min(b.bottom, boxes[0].bottom) - Math.max(b.top, boxes[0].top) > Math.min(b.height, boxes[0].height) * 0.5).length > kids.length * 0.8;
    const below = boxes.filter((b) => Math.abs(b.left - boxes[0].left) < 24).length > kids.length * 0.8;
    const wide = kids.length > 1 && beside && cutX && right - left > w + 8;
    const tall = kids.length > 1 && !wide && below && cutY && bottom - top > h + 8;
    if ((wide || tall) && (!native || wide === across)) {
      if (kids.length > MOST || boxes.some((b) => b.width < 40 || b.height < 24)) return null;
      const whole = boxes.every((b) => (wide ? b.width > w * 0.8 : b.height > h * 0.8));
      if (!sure) {
        if (row.getAnimations().some((one) => one.effect?.getComputedTiming().iterations === Infinity)) return null;
        // One slide at a time is a carousel of the other kind (`pagesOf`).
        if (whole || (tall && !whole)) return null;
        const chain = [row, ...kids];
        const goes = chain.some((one) => moving.has(one));
        const eased = goes && chain.some((one) => one.getAnimations().length);
        if (goes && !eased) return null;
        const slid = chain.some((one) => {
          const by = slideOf(one);
          return !by || Math.abs(by.x) + Math.abs(by.y) > 1;
        });
        const marked = named(window) || named(row) || named(window.parentElement) || named(window.closest('[aria-roledescription]')) || /transform/.test(styled(row).willChange);
        if (!eased && !slid && !marked) return null;
      }
      if (window.querySelector('iframe') || pagesOf(row, styled(row))) return null;
      const looks = kids.map((kid) => {
        const own = styled(kid);
        return `${own.transform} ${own.translate} ${own.scale} ${own.rotate} ${own.opacity}`;
      });
      const alone = !native && kids.length <= ALONE && looks.some((one) => one !== looks[0]);
      known.add(window);
      return { window, row, slides: kids, down: !wide, native, alone };
    }
    // What holds the row, among whatever else is in there.
    const [most] = [...kids].sort((a, b) => b.scrollWidth * b.scrollHeight - a.scrollWidth * a.scrollHeight);
    if (kids.length > 1 && most.getBoundingClientRect().height < (bottom - top) * 0.7) return null;
    row = most;
  }
  return null;
}

/** Sets a slide straight while it is read: one that is turned or grown would be read that way. Returns what puts it back. */
export function straighten(slide: Element): () => void {
  if (slideOf(slide)) return () => {};
  const { style } = slide as HTMLElement;
  const was = slide.getAttribute('style');
  for (const [name, value] of [['transition', 'none'], ['transform', 'none'], ['scale', 'none'], ['rotate', 'none']]) style.setProperty(name, value, 'important');
  return () => {
    // Back to where it was first, or it would set off for there.
    if (was === null) slide.removeAttribute('style');
    else slide.setAttribute('style', was);
    style.setProperty('transition', 'none', 'important');
    slide.getBoundingClientRect();
    if (was === null) slide.removeAttribute('style');
    else slide.setAttribute('style', was);
  };
}

/** Where a slide lies in its window as it is read: at the start of the way it moves along. */
export function restOf({ window, native, down, slides }: Row, ref: Element) {
  const [room, at] = [window.getBoundingClientRect(), ref.getBoundingClientRect()];
  const here = { x: at.left - room.left, y: at.top - room.top };
  if (stacks.has(window)) return here;
  if (!native) return down ? { x: here.x, y: 0 } : { x: 0, y: here.y };
  void slides;
  const by = zoomOf(window);
  return { x: here.x + window.scrollLeft * by, y: here.y + window.scrollTop * by };
}

const STILL = { x: 0, y: 0, sx: 1, sy: 1, alpha: 1 };

/** Where the page has a sliding part at this moment, against where it was read. */
export function whereOf(mover: Mover): { x: number; y: number; sx: number; sy: number; alpha: number } {
  const { ride } = mover;
  if (!ride) return { ...STILL, ...(mover.element.isConnected && slideOf(mover.element)) };
  const now = performance.now();
  const { live, window, ref, rest, size } = ride;
  if (now - live.at < 3 || !ref.isConnected) return live;
  const [room, at] = [window.getBoundingClientRect(), ref.getBoundingClientRect()];
  live.at = now;
  if (!at.width || !at.height) {
    live.alpha = 0;
    return live;
  }
  const next = { x: at.left - room.left - rest.x, y: at.top - room.top - rest.y, sx: 1, sy: 1, alpha: 1 };
  if (ride.alone) {
    const [sx, sy] = [at.width / size.w, at.height / size.h];
    if (Math.abs(sx - 1) > 0.004) next.sx = sx;
    if (Math.abs(sy - 1) > 0.004) next.sy = sy;
    const { opacity, visibility } = styled(ref);
    next.alpha = visibility === 'visible' ? parseFloat(opacity) : 0;
  }
  if (Math.abs(next.x - live.x) + Math.abs(next.y - live.y) > 0.2 || Math.abs(next.alpha - live.alpha) > 0.01 || Math.abs(next.sx - live.sx) > 0.002) {
    if (now - ride.moved > 400) ride.began = now;
    ride.moved = now;
  }
  return Object.assign(live, next);
}

/** Whether a carousel is on its way at this moment. */
export const riding = ({ ride }: Mover) => !!ride && performance.now() - ride.moved < 170 && performance.now() - ride.began < ENDLESS_MS;

/** Where something read on a slide is at this moment. */
export function carried({ x, y, w, h }: Box, mover: Mover): Box {
  const live = whereOf(mover);
  const from = mover.ride?.slides[0] ?? { x: 0, y: 0 };
  return { x: from.x + (x - from.x) * live.sx + live.x, y: from.y + (y - from.y) * live.sy + live.y, w: w * live.sx, h: h * live.sy };
}

const smooth = (from: number, to: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

/** The piece at the bottom of what one stands on, as far as it is on the slides itself. */
export function footOf(solid: Solid): Solid {
  let at = solid;
  while (at.on?.ride) at = at.on;
  return at;
}

/** How far up a piece on a slide stands: down on the sheet where the window cuts through it. The shaders say the same (`RIDE`). */
export function upOf(solid: Solid, mover: Mover) {
  const at = carried(footOf(solid), mover);
  const { box } = mover;
  const [w, h] = [Math.min(at.x + at.w, box.x + box.w) - Math.max(at.x, box.x), Math.min(at.y + at.h, box.y + box.h) - Math.max(at.y, box.y)];
  const { sx, alpha } = whereOf(mover);
  return smooth(0.6, 0.95, (Math.max(0, w) * Math.max(0, h)) / (at.w * at.h || 1)) * smooth(0.9, 0.995, sx) * smooth(0.6, 0.98, alpha);
}

/** How high such a piece reaches now, from the sheet. */
export const topOf = (solid: Solid, mover: Mover) => {
  const base = mover.on?.top ?? 0;
  return base + (solid.top - base) * upOf(solid, mover);
};
