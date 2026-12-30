/**
 * The curve itself, seen from the side. A point on the sheet is `s`, its distance in CSS pixels
 * from the point held at the anchor (down the page is positive). `theta` is how far the sheet leans
 * away from the screen there: 0 is parallel to it, as a normal page is, and PI/2 is a floor.
 *
 * The path is sampled into a table that the shaders and the hit testing both read, so a label, a
 * wire and a click always land where the sheet is drawn.
 */

export const SAMPLES = 121;

export type View = { width: number; height: number };

export type Shape = {
  /** Lean at the near end, in radians. */
  lean: number;
  /** How large the sheet is drawn where it leaves the bottom of the screen, and at the far end. */
  near: number;
  far: number;
  /** Where on the screen the anchor sits, as a fraction of its height. */
  anchor: number;
  /** Where the top of the page is on the screen before any scrolling, likewise. */
  head: number;
  /** The camera's distance, in screen heights. */
  distance: number;
};

export type Point = { x: number; y: number; scale: number };

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const smooth = (t: number) => t * t * (3 - 2 * t);

export class Path {
  /** y, z, theta for each sample; the shaders get this array as it is. */
  readonly table = new Float32Array(SAMPLES * 3);
  start = 0;
  step = 1;
  distance = 1;
  /** The part of the sheet on screen once it is bent. */
  top = 0;
  bottom = 0;
  /** How much further along the sheet starts than the flat page does, so its top begins up at `shape.head`. */
  lead = 0;
  /** Lean of the whole sheet towards the mouse, in radians. */
  yaw = 0;
  pitch = 0;

  private lean = new Float32Array(SAMPLES);
  private rest = { y: 0, z: 0 };
  private view: View = { width: 1, height: 1 };
  private spot = { x: 0, y: 0, z: 0 };

  constructor(view: View, shape: Shape) {
    this.fit(view, shape);
  }

  /** Works out the bent sheet for this screen. */
  fit(view: View, shape: Shape) {
    this.view = view;
    const D = (this.distance = view.height * shape.distance);
    const zNear = D * (1 - 1 / shape.near);
    const zFar = D * (1 - 1 / shape.far);

    // Lean along the curve, from the near end (0) to the far end (1).
    const leanAt = (t: number) => shape.lean * (1 - smooth(clamp(t)));
    let rise = 0;
    const N = 400;
    for (let i = 0; i < N; i++) rise += Math.sin(leanAt((i + 0.5) / N)) / N;
    const length = (zNear - zFar) / rise;

    // Walk it once to find where it crosses the anchor and the top of the screen.
    let y = (-view.height / 2) * (1 - zNear / D);
    let z = zNear;
    const ds = length / N;
    const wantAnchor = view.height * (0.5 - shape.anchor);
    let anchorAt = -1;
    let topAt = -1;
    for (let i = 0; i < N * 3 && topAt < 0; i++) {
      const theta = leanAt((i + 0.5) / N);
      y += Math.cos(theta) * ds;
      z -= Math.sin(theta) * ds;
      const screenY = (y * D) / (D - z);
      if (anchorAt < 0 && screenY >= wantAnchor) {
        anchorAt = (i + 1) * ds;
        this.rest = { y, z };
      }
      if (screenY >= view.height / 2) topAt = (i + 1) * ds;
    }
    if (topAt < 0) topAt = N * 3 * ds;
    this.bottom = anchorAt;
    this.top = anchorAt - topAt;

    const from = Math.min(this.top - 160, -view.height * 0.7);
    const to = Math.max(this.bottom + 320, view.height * 0.7);
    this.start = from;
    this.step = (to - from) / (SAMPLES - 1);
    for (let i = 0; i < SAMPLES; i++) {
      this.lean[i] = leanAt((anchorAt - (from + i * this.step)) / length);
    }
    this.bend(1);
    const { yaw, pitch } = this;
    this.yaw = this.pitch = 0;
    this.lead = Math.max(0, -this.unproject(view.width / 2, view.height * shape.head).s - view.height / 2);
    Object.assign(this, { yaw, pitch });
    this.bend(0);
  }

  /** A section is the current one once its top is this far past the anchor. */
  get current() {
    return this.bottom * 0.16;
  }

  /** Bends the sheet: 0 is the flat page exactly, 1 the full curve. The far end goes first. */
  bend(amount: number) {
    const { table, step, start } = this;
    const span = step * (SAMPLES - 1);
    const theta = (i: number) => {
      const along = (i * step) / span;
      return this.lean[i] * smooth(clamp(amount * 1.35 - along * 0.35));
    };
    const settle = smooth(clamp(amount));
    const mid = Math.round(-start / step);
    const offset = mid * step + start;
    const base = theta(mid);
    table[mid * 3] = this.rest.y * settle - Math.cos(base) * offset;
    table[mid * 3 + 1] = this.rest.z * settle + Math.sin(base) * offset;
    table[mid * 3 + 2] = base;
    for (const dir of [1, -1]) {
      for (let i = mid + dir; i >= 0 && i < SAMPLES; i += dir) {
        const here = theta(i);
        const lean = (here + table[(i - dir) * 3 + 2]) / 2;
        table[i * 3] = table[(i - dir) * 3] - Math.cos(lean) * step * dir;
        table[i * 3 + 1] = table[(i - dir) * 3 + 1] + Math.sin(lean) * step * dir;
        table[i * 3 + 2] = here;
      }
    }
  }

  /** Where a point `h` above the sheet is in the scene, before the turn towards the mouse. */
  point<T extends { x: number; y: number; z: number }>(x: number, s: number, h: number, out: T): T {
    const at = (s - this.start) / this.step;
    const i = Math.min(SAMPLES - 2, Math.max(0, Math.floor(at)));
    const f = at - i;
    const t = this.table;
    const theta = t[i * 3 + 2] + (t[i * 3 + 5] - t[i * 3 + 2]) * clamp(f);
    out.x = x;
    out.y = t[i * 3] + (t[i * 3 + 3] - t[i * 3]) * f + Math.sin(theta) * h;
    out.z = t[i * 3 + 1] + (t[i * 3 + 4] - t[i * 3 + 1]) * f + Math.cos(theta) * h;
    return out;
  }

  /** Screen position of a point `h` above the sheet, `x` from its middle. */
  project(x: number, s: number, h = 0): Point {
    const p = this.point(x, s, h, this.spot);
    return this.look(p.x, p.y, p.z);
  }

  /** Screen position of a point of the scene. */
  look(x: number, y: number, z: number): Point {
    // The same turn as the scene's own matrix: yaw, then pitch, about the anchor.
    const px = x * Math.cos(this.yaw) + z * Math.sin(this.yaw);
    z = -x * Math.sin(this.yaw) + z * Math.cos(this.yaw);
    const py = y * Math.cos(this.pitch) - z * Math.sin(this.pitch);
    z = y * Math.sin(this.pitch) + z * Math.cos(this.pitch);
    const D = this.distance;
    const scale = D / Math.max(1, D - z);
    return { x: this.view.width / 2 + px * scale, y: this.view.height / 2 - py * scale, scale };
  }

  /** The point of the plane `h` above the sheet under a screen position. */
  unproject(screenX: number, screenY: number, h = 0): { x: number; s: number } {
    let x = 0;
    let s = 0;
    for (let turn = 0; turn < 3; turn++) {
      let lo = this.start;
      let hi = this.start + this.step * (SAMPLES - 1);
      for (let i = 0; i < 24; i++) {
        s = (lo + hi) / 2;
        if (this.project(x, s, h).y < screenY) lo = s;
        else hi = s;
      }
      const middle = this.project(0, s, h);
      const unit = (this.project(100, s, h).x - middle.x) / 100;
      x = (screenX - middle.x) / (unit || 1);
    }
    return { x, s };
  }
}

/** The curve for a screen: a wide floor on a desktop, a steeper and narrower one on a phone. */
export function shapeFor(view: View, sheet: number): Shape {
  const wide = view.width >= 768;
  return {
    lean: (wide ? 67 : 60) * (Math.PI / 180),
    near: wide ? Math.min(1.75, Math.max(1.02, (view.width * 0.86) / sheet)) : 1.12,
    far: wide ? 0.5 : 0.5,
    anchor: wide ? 0.5 : 0.47,
    head: wide ? 0.15 : 0.13,
    distance: wide ? 1.55 : 1.35
  };
}
