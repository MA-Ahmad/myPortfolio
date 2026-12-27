import { DataTexture, FloatType, NearestFilter, RGBAFormat } from 'three';
import { inCarousel } from './carousels';
import { look } from './look';
import { pagesOf, runs } from './movers';
import { patchOf } from './patches';
import type { Box } from './read';

/**
 * What the page sets in motion by itself: a page that slides out and the next that fades in, titles that come up
 * one after the other. Such a part is read as it lies at rest and printed there; while the page has it elsewhere,
 * smaller or fainter, the sheet shows it so, from frame to frame, with nothing read or painted on the way. What
 * is new on the page is painted first and then shown from the start of its way, a moment behind the page.
 */
type Shot = { t: number; l: number; r: number; top: number; b: number; alpha: number };

export type Act = {
  element: HTMLElement;
  shots: Shot[];
  /** When it was last seen to change, and whether the page has it moving by itself or by a script. */
  last: number;
  /** Where it lies on the page at rest, and how solid it is there. Not known until it is read. */
  rest: Shot | null;
  /** It was on its way out and came back: its rest is looked up once more, and the old one holds until then. */
  again?: boolean;
  /** What is painted for it on the sheet, from its middle. */
  room: Box | null;
  /** What it is seen through. */
  clip: Box | null;
  /** Whether the sheet is behind the page with it, as with all that had to be painted first, and how far. */
  late: boolean;
  delay: number;
  /** Turning round at once is only believed if it lasts: a script may put things back for a moment between its own steps. */
  doubt: Shot | null;
  doubts: number;
  /** On its way off the page. */
  leaving: boolean;
  /** Lies in its place, while others are still on their way. */
  done: boolean;
  /** It isn't going anywhere after all, and is left as the page has it. */
  stays: boolean;
  /** Not on the sheet yet. */
  fresh: boolean;
};

/** The most at once; the rest are simply there. */
export const ACTS = 64;
const STILL_MS = 130;
/** One that has not set off by then waits for something else, such as the visitor to scroll there. */
const WAIT_MS = 650;
/** Longer than this nothing comes in or goes; it is a habit of the page. */
const LONG_MS = 4000;
/** How far behind the page the sheet may be. */
const BEHIND_MS = 900;
const CATCH_UP = 0.25;

/** What is being played, for the reader: it lies at its rest there, and what leaves is left out. */
export const acting = new Set<Element>();
export const leaving = new Set<Element>();

const ENDED = 0.01;
const NAMES = ['transform', 'translate', 'scale', 'rotate', 'opacity', 'filter'] as const;
const MOVES = /^(transform|translate|scale|rotate|opacity)$/;

const saysMotion = (style: CSSStyleDeclaration) => NAMES.some((name) => style.getPropertyValue(name));
const keyOf = ({ style }: HTMLElement) => `${style.transform}|${style.translate}|${style.scale}|${style.opacity}`;

export class Acts {
  all: Act[] = [];
  private awake = 0;
  private latest = 0;
  private looked = 0;
  private shown = 0;
  /** How long a frame takes, by and large. */
  private usual = 16;
  private seen = new WeakMap<Element, { key: string; at: number; times: number; alone: number }>();
  private habits = new WeakSet<Element>();
  private texture = new DataTexture(new Float32Array(ACTS * 4 * 4), ACTS, 4, RGBAFormat, FloatType);
  readonly uniforms = { uActs: { value: this.texture }, uActing: { value: 0 } };
  /** What is on the sheet now, each held by those before it. */
  playing: Act[] = [];

  constructor(
    private host: Element,
    private top: () => number,
    private quiet: boolean
  ) {
    this.texture.minFilter = this.texture.magFilter = NearestFilter;
    this.texture.generateMipmaps = false;
  }

  /** Looks out for a while, since the visitor pressed something or another page has come. */
  wake(ms = 1500) {
    this.awake = Math.max(this.awake, performance.now() + ms);
    if (ms > 1000) this.latest = this.awake + 4000;
  }

  /** Whether something is on its way that a reading would hold up. */
  get busy() {
    return this.playing.length > 0;
  }
  get leaves() {
    return this.playing.some((act) => act.leaving && act.element.isConnected);
  }
  /** Whether a good part of the page is changing. */
  get large() {
    return this.all.some(({ rest, shots }) => {
      const at = rest ?? shots[0];
      return (at.r - at.l) * (at.b - at.top) > innerWidth * innerHeight * 0.2;
    });
  }

  /** An element's style was written. */
  note(element: Element) {
    if (this.quiet || !(element instanceof HTMLElement)) return;
    const now = performance.now();
    const key = keyOf(element);
    const was = this.seen.get(element);
    if (was?.key === key) return;
    const times = was && now - was.at < 220 ? was.times + 1 : 0;
    // One that a script moves again and again without being asked to is part of how the page lives.
    const alone = (was?.alone ?? 0) + (times === 1 && now > this.awake ? 1 : 0);
    this.seen.set(element, { key, at: now, times, alone });
    if (alone > 1) this.habits.add(element);
    if (times > 0 && now < this.awake) this.add(element);
  }

  /** Something was put into the page. */
  enter(nodes: Iterable<Node>) {
    const now = performance.now();
    // What a page puts in on its own account, time and again, is no entrance.
    if (this.quiet || now > this.awake) return;
    this.awake = Math.max(this.awake, Math.min(this.latest, now + 1200));
    for (const node of nodes) {
      if (!(node instanceof HTMLElement) || node === this.host || !node.isConnected) continue;
      for (const element of [node, ...node.querySelectorAll<HTMLElement>('[style]')]) {
        if (!(element instanceof HTMLElement) || !saysMotion(element.style)) continue;
        const { opacity, transform, translate } = getComputedStyle(element);
        const moved = transform !== 'none' || translate !== 'none';
        if (parseFloat(opacity) < 0.6 || (moved && (element.style.willChange || beside(element)))) this.add(element);
      }
    }
  }

  private add(element: HTMLElement) {
    if (this.all.length >= ACTS || acting.has(element) || this.habits.has(element) || !this.fits(element)) return;
    const act: Act = { element, shots: [], last: clock(), rest: null, room: null, clip: null, late: false, delay: 0, doubt: null, doubts: 0, leaving: false, done: false, stays: false, fresh: true };
    const shot = this.shot(element);
    if (!shot) return;
    act.shots.push(shot);
    this.all.push(act);
    acting.add(element);
    this.found.push(act);
  }
  /** Those the sheet hasn't been asked about yet. */
  found: Act[] = [];

  private fits(element: HTMLElement) {
    // Nor is what only decorates the page behind it.
    if (element.closest('[aria-hidden="true"]')) return false;
    if (this.host.contains(element) || element === document.body || element === document.documentElement || inCarousel(element) || patchOf(element)) return false;
    const { width, height, top, bottom } = element.getBoundingClientRect();
    if (width * height < 40 || bottom < -innerHeight || top > innerHeight * 4) return false;
    const style = look(element);
    if (style.display === 'inline' || style.display === 'contents' || pagesOf(element, style)) return false;
    for (let at: Element | null = element; at && at !== document.body; at = at.parentElement) {
      const { position, overflowX } = at === element ? style : getComputedStyle(at);
      // Bars and windows have rules of their own.
      if (position === 'fixed' || position === 'sticky') return false;
      // A row longer than what it is seen through is a carousel, or about to be one.
      if (at !== element && overflowX !== 'visible' && at.clientWidth < innerWidth * 0.95 && element.scrollWidth > at.clientWidth * 1.3) return false;
    }
    return true;
  }

  /** Where the page has it at this moment. */
  private shot(element: Element): Shot | null {
    if (!element.isConnected) return null;
    const box = element.getBoundingClientRect();
    if (!box.width && !box.height) return null;
    const down = this.top();
    let alpha = 1;
    for (let at: Element | null = element; at && at !== document.body; at = at.parentElement) {
      const { opacity } = getComputedStyle(at);
      if (opacity !== '1') alpha *= parseFloat(opacity);
    }
    return { t: clock(), l: box.left, r: box.right, top: box.top + down, b: box.bottom + down, alpha };
  }

  /** Follows the page. Called in every frame, before the sheet is drawn. */
  follow(now: number) {
    const before = this.looked;
    this.looked = now;
    if (now < this.awake) {
      for (const animation of document.getAnimations()) {
        const { target, pseudoElement } = (animation.effect ?? {}) as KeyframeEffect;
        if (!(target instanceof HTMLElement) || pseudoElement || acting.has(target) || !runs(animation)) continue;
        const { iterations, endTime } = animation.effect!.getComputedTiming();
        if (iterations === Infinity || Number(endTime) > LONG_MS || Number(endTime) < 60) continue;
        if ((animation.effect as KeyframeEffect).getKeyframes().some((frame) => Object.keys(frame).some((name) => MOVES.test(name)))) this.add(target);
      }
    }
    for (const act of this.all) {
      const last = act.shots[act.shots.length - 1];
      const shot = this.shot(act.element);
      if (!shot) {
        act.leaving = true;
        continue;
      }
      const by = shot.alpha - last.alpha;
      const was = act.shots.length > 1 ? last.alpha - act.shots[act.shots.length - 2].alpha : 0;
      if (Math.abs(by) > 0.3 && by * was < 0 && (act.doubt || act.last > before - 1) && !(act.doubts > 3 && now - act.doubt!.t > 300)) {
        act.doubts++;
        act.doubt ??= shot;
        continue;
      }
      act.doubt = null;
      act.doubts = 0;
      const moved = Math.abs(shot.l - last.l) + Math.abs(shot.r - last.r) + Math.abs(shot.top - last.top) + Math.abs(shot.b - last.b);
      if (moved > 0.05 || Math.abs(shot.alpha - last.alpha) > 0.002) {
        // It stood still until it was last looked at; a busy moment in between is no rest.
        if (before - last.t > 40 && act.shots.length > 1) act.shots.push({ ...last, t: before });
        act.shots.push(shot);
        act.last = now;
        act.done = act.stays = false;
        if (!act.fresh) {
          if (shot.alpha < last.alpha) act.leaving ||= shot.alpha < act.shots[0].alpha * 0.6;
          // It comes back, most likely with something else in it.
          else if (act.leaving && shot.alpha > last.alpha + 0.01) this.found.push(Object.assign(act, { leaving: false, done: false, stays: false, fresh: true, shots: [last, shot], again: true }));
        }
      } else if (act.shots.length === 1) last.t = now;
      if (act.shots.length > 400) act.shots.splice(1, 100);
    }
  }

  /** Where the sheet has one of them now, or null once it lies in its place. */
  private at(act: Act, now: number): Shot | null {
    const { shots, rest, element } = act;
    const last = shots[shots.length - 1];
    const t = now - act.delay;
    if (shots.length > 1 && t < last.t) {
      let i = shots.length - 1;
      while (i > 0 && shots[i - 1].t > t) i--;
      const [a, b] = [shots[Math.max(0, i - 1)], shots[i]];
      return a === b || b.t - a.t < 0.1 ? b : between(a, b, Math.max(0, Math.min(1, (t - a.t) / (b.t - a.t))));
    }
    if (act.leaving) return last;
    const lies = near(last, rest!);
    if (lies && shots.length > 1 && now - act.last > STILL_MS) return null;
    // The next of several waits for its turn for as long as the others are on their way.
    const waits = now - Math.max(...this.all.map((one) => one.last)) < WAIT_MS || (element.isConnected && element.getAnimations().some(runs));
    if (waits && now - shots[0].t < LONG_MS + act.delay) return last;
    // One that goes no further is meant to be where it is, and is read there next.
    if (!lies) this.habits.add(element);
    act.stays = !lies;
    return null;
  }

  /** Tells the shaders where everything is. True when something has just come to rest. */
  show(now: number, middle: number, shift: number) {
    const { playing } = this;
    const data = this.texture.image.data as Float32Array;
    let ended = false;
    // A frame that took long is made up for by falling a little further behind, not by a leap.
    const past = now - this.shown;
    // On a device that is slow at every frame none of them is a stall.
    const lost = Math.max(0, past - Math.max(34, this.usual * 1.6));
    if (past < 400) this.usual += (past - this.usual) * 0.15;
    this.shown = now;
    // In quiet moments the sheet goes a little faster than the page, until it has caught up with it.
    if (!lost) for (const act of playing) if (act.late && act.shots.length > 2) act.delay = Math.max(0, act.delay - past * CATCH_UP);
    if (lost && lost < 1000)
      for (const act of playing) {
        if (act.late && !act.done) act.delay = Math.min(BEHIND_MS, act.delay + lost);
        // Nor has anything had the chance to set off in that time.
        act.last = Math.min(now, act.last + lost);
      }
    playing.forEach((act, i) => {
      const rest = act.rest!;
      const at = act.done ? null : this.at(act, now);
      if (!at) act.done = true;
      const put = (row: number, ...values: number[]) => data.set(values, (row * ACTS + i) * 4);
      const now_ = at ?? (act.stays ? act.shots[act.shots.length - 1] : rest);
      const room = act.room!;
      put(0, room.x, room.y, room.x + room.w, room.y + room.h);
      put(1, (now_.l + now_.r - rest.l - rest.r) / 2, (now_.top + now_.b - rest.top - rest.b) / 2, (now_.r - now_.l) / Math.max(0.01, rest.r - rest.l), (now_.b - now_.top) / Math.max(0.01, rest.b - rest.top));
      const { clip } = act;
      if (clip) put(2, clip.x - middle, clip.y + shift, clip.x + clip.w - middle, clip.y + clip.h + shift);
      else put(2, -1e6, -1e6, 1e6, 1e6);
      put(3, rest.alpha > 0.01 ? Math.min(1, now_.alpha / rest.alpha) : now_.alpha, (rest.l + rest.r) / 2 - middle, (rest.top + rest.b) / 2 + shift, 0);
    });
    // They leave the stage together: what is still on its way counts on its place among them.
    if (playing.length && playing.every((act) => act.done || (act.leaving && (!act.element.isConnected || now - act.last > 400)))) ended = true;
    this.uniforms.uActing.value = playing.length;
    this.texture.needsUpdate = playing.length > 0;
    return ended;
  }

  /** Takes them on for the sheet as it is now. `delay` for those that had to be painted first. */
  play(acts: Act[], late: boolean) {
    const now = clock();
    for (const act of acts) {
      act.fresh = false;
      act.delay = late ? Math.min(BEHIND_MS, Math.max(0, now - act.shots[0].t)) : 0;
      act.late = late;
    }
    this.playing = [...this.playing.filter((act) => !acts.includes(act)), ...acts].sort((a, b) => (a.element.compareDocumentPosition(b.element) & Node.DOCUMENT_POSITION_PRECEDING ? 1 : -1)).slice(0, ACTS);
    this.found = this.found.filter((act) => !acts.includes(act));
  }

  /** Forgets those that are done, or all of them. */
  clear(which = this.all) {
    const gone = new Set(which);
    for (const { element } of gone) {
      acting.delete(element);
      leaving.delete(element);
    }
    this.all = this.all.filter((act) => !gone.has(act));
    this.found = this.found.filter((act) => !gone.has(act));
    this.playing = this.playing.filter((act) => !gone.has(act));
    if (!this.playing.length) this.uniforms.uActing.value = 0;
  }

  /**
   * Sets everything on its way where it is going for as long as `read` takes, and notes where that is. One that
   * is on the sheet already was read before it set off, so for that it is the start of its way.
   */
  rested<T>(read: () => T, off: Act[] | null = null): T {
    if (!this.all.length) return read();
    const start = !!off;
    const which = off ? this.all.filter((act) => off.some((one) => act.element.contains(one.element))) : this.all;
    const back: (() => void)[] = [];
    if (!off) {
      leaving.clear();
      for (const { element, leaving: gone } of this.all) if (gone) leaving.add(element);
    }
    for (const { element } of which) {
      if (!element.isConnected) continue;
      const own = element.getAnimations().filter((animation) => {
        const timing = animation.effect?.getComputedTiming();
        return timing && timing.iterations !== Infinity && runs(animation);
      });
      for (const animation of own) {
        const was = animation.currentTime;
        animation.currentTime = start ? 0 : Number(animation.effect!.getComputedTiming().endTime) - ENDED;
        back.push(() => (animation.currentTime = was));
      }
      // Its own transition would set off anew if this were touched.
      if (own.some((animation) => 'transitionProperty' in animation) || !saysMotion(element.style)) continue;
      const was = element.getAttribute('style');
      const { style } = element;
      const rest: [string, string][] = [['transition', 'none']];
      for (const name of NAMES) if (style.getPropertyValue(name)) rest.push([name, name === 'opacity' ? '1' : 'none']);
      for (const [name, value] of rest) style.setProperty(name, value, 'important');
      back.push(() => {
        const put = () => (was === null ? element.removeAttribute('style') : element.setAttribute('style', was));
        put();
        style.setProperty('transition', 'none', 'important');
        element.getBoundingClientRect();
        put();
      });
    }
    try {
      const out = read();
      for (const act of off ?? this.all) {
        if (act.rest && !act.again) continue;
        act.again = false;
        act.rest = this.shot(act.element);
        act.clip = this.clipOf(act.element);
      }
      return out;
    } finally {
      for (const put of back) put();
    }
  }

  private clipOf(element: Element): Box | null {
    let box: { l: number; t: number; r: number; b: number } | null = null;
    for (let at = element.parentElement; at && at !== document.body; at = at.parentElement) {
      const { overflowX, overflowY } = getComputedStyle(at);
      if (overflowX === 'visible' && overflowY === 'visible') continue;
      const rect = at.getBoundingClientRect();
      // What holds the whole page cuts nothing off that the edge of the sheet doesn't.
      if (rect.width > innerWidth * 0.97) continue;
      const own: { l: number; t: number; r: number; b: number } = box ?? { l: -1e6, t: -1e6, r: 1e6, b: 1e6 };
      const down = this.top();
      if (overflowX !== 'visible') [own.l, own.r] = [Math.max(own.l, rect.left), Math.min(own.r, rect.right)];
      if (overflowY !== 'visible') [own.t, own.b] = [Math.max(own.t, rect.top + down), Math.min(own.b, rect.bottom + down)];
      box = own;
    }
    return box && { x: box.l, y: box.t, w: box.r - box.l, h: box.b - box.t };
  }

  dispose() {
    this.clear();
    this.texture.dispose();
  }
}

/** Whether it was put in beside the window, from where it can only come in. */
const beside = (element: Element) => {
  const { left, right } = element.getBoundingClientRect();
  return left >= innerWidth * 0.98 || right <= innerWidth * 0.02;
};
/** The time the page's animations are at, which after a busy moment is behind the clock on the wall. */
const clock = () => Number(document.timeline.currentTime ?? performance.now());
const between = (a: Shot, b: Shot, k: number): Shot => ({
  t: a.t + (b.t - a.t) * k, l: a.l + (b.l - a.l) * k, r: a.r + (b.r - a.r) * k, top: a.top + (b.top - a.top) * k, b: a.b + (b.b - a.b) * k, alpha: a.alpha + (b.alpha - a.alpha) * k
});
const near = (a: Shot, b: Shot) => Math.abs(a.l - b.l) + Math.abs(a.r - b.r) + Math.abs(a.top - b.top) + Math.abs(a.b - b.b) < 1.5 && Math.abs(a.alpha - b.alpha) < 0.02;
