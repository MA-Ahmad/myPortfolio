import type { Path, View } from './path';

/**
 * When the things beside the sheet are there and when they are not. Each one is a box on the floor;
 * while its place on the screen is taken (by the section list, or the button above it) it is gone,
 * and it comes back slowly, as a whole, the further it gets from there.
 */

export type Rect = { x0: number; y0: number; x1: number; y1: number };
/** A thing's own box, in page pixels: how far it reaches across, down the page and up. */
export type Bounds = Rect & { h: number };
type Vertices = { position: number[]; seeds: number[]; spins: number[] };

/** As many as the shaders have room for. */
export const THINGS = 32;
/** What a vertex carries in `seed.z` for the thing it belongs to; anything above this belongs to none. */
export const thingId = (index: number) => -10 - index;

/** The room it needs before it starts to show, in screen pixels. */
const CLEAR = 8;
/** How much further it goes until it shows in full: from the list, as a share of the screen's height, and from the small button. */
const SLOWLY = 0.15;
const QUICKLY = 34;
/** Over this much of the screen's height it goes out again at the top. */
const LEAVING = 0.17;
/** It takes this long to follow, so a jump down the page doesn't make it blink. */
const FOLLOW_MS = 220;

/** Finds the box round everything drawn for each thing, wherever its turning and riding take it. */
export function measure(...lists: Vertices[]): Bounds[] {
  const found: Bounds[] = [];
  for (const { position, seeds, spins } of lists) {
    for (let i = 0; i * 3 < position.length; i++) {
      const index = -10 - seeds[i * 3 + 2];
      if (index < 0) continue;
      const box = (found[index] ??= { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity, h: 0 });
      const [px, py, pz] = [position[i * 3], position[i * 3 + 1], position[i * 3 + 2]];
      const [sx, sy, far, reach] = [spins[i * 4], spins[i * 4 + 1], spins[i * 4 + 2], spins[i * 4 + 3]];
      const rides = reach > 500000;
      const turns = reach !== 0 && !rides;
      const r = turns ? Math.hypot(px - sx, py - sy) : 0;
      const [x, y] = turns ? [sx, sy] : [px, py];
      box.x0 = Math.min(box.x0, x - r);
      box.x1 = Math.max(box.x1, x + r);
      box.y0 = Math.min(box.y0, y - r);
      box.y1 = Math.max(box.y1, y + r);
      box.h = Math.max(box.h, pz + (rides ? Math.max(0, far) : 0));
    }
  }
  return found;
}

/** How far apart two boxes are; below zero they overlap. */
const gap = (a: Rect, b: Rect) => Math.max(a.x0 - b.x1, b.x0 - a.x1, a.y0 - b.y1, b.y0 - a.y1);

const smooth = (from: number, to: number, value: number) => {
  const t = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

/** A shorter stay than this, in page pixels, isn't worth coming up for. */
const STAY = 240;
/** How finely the way along the curve is looked over. */
const STEP = 10;

export class Things {
  /** How much of each is there, 0 to 1; the shaders get this array as it is. */
  readonly shown = new Float32Array(THINGS).fill(1);
  /** Where each is on the screen now. */
  readonly boxes: (Rect | null)[] = [];
  private bounds: Bounds[] = [];
  /** The one stretch of the curve each is up for: how far along it is, from and to. */
  private stays: [from: number, to: number][] = [];
  private taken: Rect[] = [];
  private fresh = true;

  set(bounds: Bounds[]) {
    this.bounds = bounds.slice(0, THINGS);
    this.boxes.length = this.stays.length = 0;
    this.fresh = true;
  }

  /** What they keep clear of, in screen pixels. */
  keepClear(taken: Rect[]) {
    this.taken = taken;
    this.stays.length = 0;
  }

  /** Its box on the screen when its middle is `s` along the curve, and how free that place is. */
  private at(bounds: Bounds, s: number, path: Path, view: View) {
    const deep = (bounds.y1 - bounds.y0) / 2;
    const box = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
    for (const x of [bounds.x0, bounds.x1]) {
      for (const along of [s - deep, s + deep]) {
        for (const h of [0, bounds.h]) {
          const p = path.project(x, along, h);
          box.x0 = Math.min(box.x0, p.x);
          box.x1 = Math.max(box.x1, p.x);
          box.y0 = Math.min(box.y0, p.y);
          box.y1 = Math.max(box.y1, p.y);
        }
      }
    }
    // Nor does it stand half off the side of the screen.
    const side = Math.min(box.x0, view.width - box.x1);
    let free = smooth(0, view.height * LEAVING, box.y1);
    for (const rect of this.taken) {
      const far = rect.y1 - rect.y0 > 100 ? view.height * SLOWLY : QUICKLY;
      free = Math.min(free, smooth(CLEAR, CLEAR + far, gap(box, rect)));
    }
    free *= view.width >= 1024 ? smooth(-30, 4, side) : smooth(-2, 10, side);
    return { box, free };
  }

  /** Whether a thing would stand wholly on the screen, with some air at its side. */
  fits(bounds: Bounds, middle: number, path: Path, view: View) {
    const { box, free } = this.at(bounds, (bounds.y0 + bounds.y1) / 2 - middle, path, view);
    return free > 0.95 && box.x1 < view.width - 22 && box.y1 < view.height * 0.86;
  }

  /**
   * Follows each along the bent sheet for where it is free. Passing the corner of the button it could
   * show, go and show again; it gets the longest of those stretches only.
   */
  private plan(path: Path, view: View, open: number) {
    const { yaw, pitch } = path;
    path.yaw = path.pitch = 0;
    path.bend(1);
    const start = path.top - 300;
    this.stays = this.bounds.map((bounds): [number, number] => {
      const free: number[] = [];
      for (let s = start; s <= path.bottom + 300; s += STEP) {
        const place = this.at(bounds, s, path, view);
        free.push(place.box.y1 > 0 && place.box.y0 < view.height ? place.free : 0);
      }
      let best = [0, 0];
      for (let i = 0; i < free.length; i++) {
        let end = i;
        while (free[end] > 0.3) end++;
        if (end - i > best[1] - best[0]) best = [i, end];
        i = end;
      }
      if ((best[1] - best[0]) * STEP < STAY) return [0, 0];
      // Out to where it has gone altogether, or would begin to come up again.
      while (best[0] > 0 && free[best[0]] > 0 && free[best[0] - 1] <= free[best[0]]) best[0]--;
      while (best[1] < free.length - 1 && free[best[1]] > 0 && free[best[1] + 1] <= free[best[1]]) best[1]++;
      return [start + best[0] * STEP, start + best[1] * STEP];
    });
    Object.assign(path, { yaw, pitch });
    path.bend(open);
  }

  update(path: Path, middle: number, view: View, open: number, dt: number) {
    if (this.stays.length !== this.bounds.length) this.plan(path, view, open);
    const follow = this.fresh ? 1 : 1 - Math.exp(-dt / FOLLOW_MS);
    this.fresh = false;
    this.bounds.forEach((bounds, i) => {
      const s = (bounds.y0 + bounds.y1) / 2 - middle;
      const [from, to] = this.stays[i];
      if (s <= from || s >= to) {
        this.boxes[i] = null;
        this.shown[i] = 0;
        return;
      }
      const { box, free } = this.at(bounds, s, path, view);
      this.boxes[i] = box;
      // It eases up, but gives way at once: however fast the page moves, never on top of the list.
      this.shown[i] = Math.min(free, this.shown[i] + (free - this.shown[i]) * follow);
    });
  }
}
