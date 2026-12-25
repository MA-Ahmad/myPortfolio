import { BufferAttribute, BufferGeometry, ShapeUtils, Vector2 } from 'three';
import type { Lines } from './build';
import type { Scan } from './scan';
import { type Label, floor } from './scenery';

/**
 * The other set of things beside the sheet (`?shapes=anatomy`): one small object per section, each
 * made of a few plain layers. Solid parts in near-black, thin lit edges and one bright part. Built as
 * real geometry, since they are seen from every side of the bend. Measures are page pixels; x across,
 * y towards the viewer, h off the floor.
 */

type V2 = [number, number];
type V3 = [number, number, number];
type Frame = { o: V3; u: V3; v: V3; w: V3 };

const TAU = Math.PI * 2;
const range = <T>(n: number, make: (i: number) => T) => Array.from({ length: n }, (_, i) => make(i));
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a: V3): V3 => {
  const l = Math.hypot(...a) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};

/** How bright an edge is: base and feet low, structure mid, the subject high, one part lit. */
const EDGE = { faint: 0.2, lo: 0.36, mid: 0.58, hi: 0.9, lit: 1.4 };
type Tone = keyof typeof EDGE;

/** Triangles with a facing, a brightness of their own and an outline where they curve out of sight. */
export class Solids {
  position: number[] = [];
  normal: number[] = [];
  /** Face brightness, and how strong the outline of a curved face is (0 for a flat one). */
  look: number[] = [];
  seeds: number[] = [];
  spins: number[] = [];

  geometry() {
    const geometry = new BufferGeometry();
    const set = (name: string, data: number[], size: number) => geometry.setAttribute(name, new BufferAttribute(new Float32Array(data), size));
    set('position', this.position, 3);
    set('normal', this.normal, 3);
    set('look', this.look, 2);
    set('seed', this.seeds, 3);
    set('spin', this.spins, 4);
    return geometry;
  }
}

/** Far too wide to dim one side of what turns, which is what a reach means to the line shader. */
const EVEN = 1e5;
/** Marks a part that rides up and down rather than turning. */
const RIDES = 1e6;

class Bench {
  labels: Label[] = [];
  private at: V3 = [0, 0, 0];
  private mirror = 1;
  private yaw: V2 = [1, 0];
  private frame: Frame = { o: [0, 0, 0], u: [1, 0, 0], v: [0, 1, 0], w: [0, 0, 1] };
  private spin: number[] = [0, 0, 0, 0];

  constructor(
    private lines: Lines,
    private solids: Solids,
    private full: number
  ) {}
  private size = 1;

  /** A spot on the floor; what stands there is turned a little so two of its sides show. */
  place({ x, y, side, delay, scale, years }: Spot, yaw = 0.5) {
    this.size = this.full * scale;
    this.at = [x, y, 0];
    // Turned the other way on the left; only the gauges are mirrored, so nothing reads backwards.
    this.mirror = years ? side : 1;
    this.yaw = [Math.cos(yaw), Math.sin(yaw) * side * this.mirror];
    this.lines.seed = [y, delay, -1];
    this.still();
  }

  still() {
    this.spin = [0, 0, 0, 0];
  }

  /** What is made next turns about the upright through x, y. */
  turning(speed: number, x = 0, y = 0) {
    const p = this.page([x, y, 0]);
    this.spin = [p[0], p[1], speed * this.mirror, EVEN];
  }

  swaying(speed: number, x = 0, y = 0) {
    this.turning(speed, x, y);
    this.spin[3] = -EVEN;
  }

  /** What is made next rides up and down by `far`. */
  riding(far: number, speed: number) {
    this.spin = [speed, 0, far * this.size, RIDES];
  }

  /** Works inside another frame: `u`, `v` and `w` are where its own axes point. */
  inside(o: V3, u: V3, v: V3, w: V3, make: () => void) {
    const was = this.frame;
    const turn = (d: V3): V3 => {
      const f = was;
      return [0, 1, 2].map((i) => f.u[i] * d[0] + f.v[i] * d[1] + f.w[i] * d[2]) as V3;
    };
    const from = turn(o);
    this.frame = { o: [was.o[0] + from[0], was.o[1] + from[1], was.o[2] + from[2]], u: turn(u), v: turn(v), w: turn(w) };
    make();
    this.frame = was;
  }

  /** Drawn standing up and facing the viewer: across, up, and out of the face. */
  upright(o: V3, make: () => void) {
    this.inside(o, [1, 0, 0], [0, 0, 1], [0, 1, 0], make);
  }

  private page(p: V3): V3 {
    const { o, u, v, w } = this.frame;
    const at = [0, 1, 2].map((i) => o[i] + u[i] * p[0] + v[i] * p[1] + w[i] * p[2]);
    const k = this.size;
    const [c, s] = this.yaw;
    return [this.at[0] + (at[0] * c - at[1] * s) * k * this.mirror, this.at[1] + (at[0] * s + at[1] * c) * k, at[2] * k];
  }

  private facing(n: V3): V3 {
    const { u, v, w } = this.frame;
    const at = [0, 1, 2].map((i) => u[i] * n[0] + v[i] * n[1] + w[i] * n[2]);
    const [c, s] = this.yaw;
    return [(at[0] * c - at[1] * s) * this.mirror, at[0] * s + at[1] * c, at[2]];
  }

  private corner(p: V3, n: V3, face: number, rim: number) {
    const { solids } = this;
    solids.position.push(...this.page(p));
    solids.normal.push(...this.facing(n));
    solids.look.push(face, rim);
    solids.seeds.push(this.lines.seed[0], this.lines.seed[1], -1);
    solids.spins.push(...this.spin);
  }

  private quad(p: V3[], n: V3[], face: number, rim: number) {
    for (const i of [0, 1, 2, 0, 2, 3]) this.corner(p[i], n[i], face, rim);
  }

  line(points: V3[], tone: Tone = 'lo', closed = false) {
    this.lines.spin = this.spin;
    this.lines.path(points.map((p) => this.page(p)), closed, EDGE[tone]);
    this.lines.spin = [0, 0, 0, 0];
  }

  /** A flat face through points in space, with its outline. */
  face(points: V3[], n: V3, tone: Tone, shade = 0) {
    for (let i = 1; i + 1 < points.length; i++) for (const k of [0, i, i + 1]) this.corner(points[k], n, shade, 0);
    this.line(points, tone, true);
  }

  /** An outline raised from `from` to `to`, its top edge cut back by `bevel`. */
  prism(outline: V2[], from: number, to: number, tone: Tone = 'mid', { bevel = 0, holes = [] as V2[][], shade = tone === 'lit' ? 0.05 : 0 } = {}) {
    const area = ShapeUtils.area(outline.map(([x, y]) => new Vector2(x, y)));
    const ring = area > 0 ? outline : [...outline].reverse();
    const n = ring.length;
    const normals = ring.map((p, i): V2 => {
      const q = ring[(i + 1) % n];
      const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
      return [(q[1] - p[1]) / l, (p[0] - q[0]) / l];
    });
    const soft = ring.map((_, i) => {
      const [a, b] = [normals[(i + n - 1) % n], normals[i]];
      return a[0] * b[0] + a[1] * b[1] > 0.8;
    });
    const mid = ring.map((_, i): V2 => {
      const [a, b] = [normals[(i + n - 1) % n], normals[i]];
      const k = 1 + a[0] * b[0] + a[1] * b[1];
      return [(a[0] + b[0]) / k, (a[1] + b[1]) / k];
    });
    const inner = ring.map((p, i): V2 => [p[0] - mid[i][0] * bevel, p[1] - mid[i][1] * bevel]);
    const at = (p: V2, h: number): V3 => [p[0], p[1], h];
    const rim = EDGE[tone];
    ring.forEach((p, i) => {
      const j = (i + 1) % n;
      const side = (k: number): V3 => (soft[k] ? unit([mid[k][0], mid[k][1], 0]) : [normals[i][0], normals[i][1], 0]);
      const [a, b] = [side(i), side(j)];
      const curved = soft[i] && soft[j] ? rim : 0;
      this.quad([at(p, from), at(ring[j], from), at(ring[j], to - bevel), at(p, to - bevel)], [a, b, b, a], shade, curved);
      if (bevel) {
        const up = (d: V3): V3 => unit([d[0], d[1], 1]);
        this.quad([at(p, to - bevel), at(ring[j], to - bevel), at(inner[j], to), at(inner[i], to)], [up(a), up(b), up(b), up(a)], shade + 0.02, 0);
      }
      if (!soft[i]) this.line([at(p, from), at(p, to - bevel)], tone);
    });
    for (const [h, loop, up] of [[to, inner, 1], [from, ring, -1]] as const) {
      const all = [loop, ...holes].flat();
      const faces = ShapeUtils.triangulateShape(loop.map(([x, y]) => new Vector2(x, y)), holes.map((hole) => hole.map(([x, y]) => new Vector2(x, y))));
      for (const face of faces) for (const k of face) this.corner(at(all[k], h), [0, 0, up], shade, 0);
      this.line(loop.map((p) => at(p, h)), tone, true);
    }
    if (bevel) this.line(ring.map((p) => at(p, to - bevel)), 'lo', true);
    for (const hole of holes) {
      hole.forEach((p, i) => {
        const q = hole[(i + 1) % hole.length];
        const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
        const m: V3 = [(p[1] - q[1]) / l, (q[0] - p[0]) / l, 0];
        this.quad([at(p, from), at(q, from), at(q, to), at(p, to)], [m, m, m, m], shade - 0.02, 0);
      });
      this.line(hole.map((p) => at(p, to)), tone, true);
    }
  }

  slab(x: number, y: number, w: number, d: number, from: number, to: number, tone: Tone = 'mid', r = 2, bevel = 0) {
    this.prism(plan(x, y, w, d, r), from, to, tone, { bevel });
  }

  /** A turned part: radius and height down its profile. */
  lathe(profile: V2[], tone: Tone = 'mid', { x = 0, y = 0, sides = 36, shade = tone === 'lit' ? 0.05 : 0 } = {}) {
    const steps = profile.slice(1).map(([r, h], i): V2 => {
      const [dr, dh] = [r - profile[i][0], h - profile[i][1]];
      const l = Math.hypot(dr, dh) || 1;
      return [dh / l, -dr / l];
    });
    const smooth = (i: number) => i > 0 && i < steps.length && steps[i - 1][0] * steps[i][0] + steps[i - 1][1] * steps[i][1] > 0.82;
    const normal = (knot: number, step: number): V2 => {
      if (!smooth(knot)) return steps[step];
      const [a, b] = [steps[knot - 1], steps[knot]];
      const l = Math.hypot(a[0] + b[0], a[1] + b[1]);
      return [(a[0] + b[0]) / l, (a[1] + b[1]) / l];
    };
    const turn = range(sides + 1, (i): V2 => [Math.cos((i / sides) * TAU), Math.sin((i / sides) * TAU)]);
    const on = ([r, h]: V2, [c, s]: V2): V3 => [x + r * c, y + r * s, h];
    const face = ([r, h]: V2, [c, s]: V2): V3 => [r * c, r * s, h];
    steps.forEach((step, k) => {
      const [p, q] = [profile[k], profile[k + 1]];
      const [a, b] = [normal(k, k), normal(k + 1, k)];
      const rim = Math.abs(step[0]) > 0.02 ? EDGE[tone] : 0;
      for (let i = 0; i < sides; i++) {
        const [s, t] = [turn[i], turn[i + 1]];
        this.quad([on(p, s), on(p, t), on(q, t), on(q, s)], [face(a, s), face(a, t), face(b, t), face(b, s)], shade, rim);
      }
    });
    profile.forEach((p, k) => p[0] > 0.6 && !smooth(k) && this.line(turn.slice(0, -1).map((s) => on(p, s)), tone, true));
  }

  /** A plain cylinder with its ends closed. */
  round(x: number, y: number, r: number, from: number, to: number, tone: Tone = 'mid', bevel = 0) {
    const top: V2[] = bevel ? [[r, to - bevel], [r - bevel, to], [0, to]] : [[r, to], [0, to]];
    this.lathe([[0, from], [r, from], ...top], tone, { x, y, sides: r < 4 ? 14 : r < 12 ? 22 : 40 });
  }

  /** A circle drawn on a level face. */
  ring(x: number, y: number, r: number, h: number, tone: Tone = 'lo', n = r < 5 ? 14 : 48) {
    this.line(range(n, (i): V3 => [x + Math.cos((i / n) * TAU) * r, y + Math.sin((i / n) * TAU) * r, h]), tone, true);
  }

  label(text: string, p: V3, align: -1 | 0 | 1 = 0) {
    const [x, y, h] = this.page(p);
    this.labels.push({ text, x, y, h, align: (align * this.mirror) as -1 | 0 | 1 });
  }

  /** What each of them stands on: one thin plate. */
  plate(w: number, d: number) {
    this.slab(0, 0, w, d, 0, TOP, 'mid', 14, 1);
  }

  /** Level layers one over another, breathing apart a little and together again. */
  layers(count: number, gap: number, draw: (i: number, h: number) => void, from = TOP + 14) {
    for (let i = 0; i < count; i++) {
      this.riding(((i + 1) / count) * 5, 0.9);
      draw(i, from + i * gap);
    }
    this.still();
  }

  /** The same outline standing up several times over, one in front of another. */
  leaves(count: number, gap: number, h: number, draw: (i: number) => void) {
    for (let i = 0; i < count; i++) this.upright([0, (i - (count - 1) / 2) * gap, h], () => draw(i));
  }
}

/** The top of the plate under each of them. */
const TOP = 5;

/** A rounded rectangle about x, y. */
function plan(x: number, y: number, w: number, d: number, r: number, steps = 4): V2[] {
  const k = Math.min(r, w / 2, d / 2);
  if (k < 0.2) return [[x - w / 2, y - d / 2], [x + w / 2, y - d / 2], [x + w / 2, y + d / 2], [x - w / 2, y + d / 2]];
  return [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]].flatMap(([sx, sy, q]) =>
    range(steps + 1, (i): V2 => {
      const a = ((q + i / steps) * Math.PI) / 2;
      return [x + sx * (w / 2 - k) + Math.cos(a) * k, y + sy * (d / 2 - k) + Math.sin(a) * k];
    })
  );
}

/** Corners of an outline rounded off. */
function soften(corners: V2[], r: number, steps = 5): V2[] {
  return corners.flatMap(([x, y], i) => {
    const [px, py] = corners[(i + corners.length - 1) % corners.length];
    const [nx, ny] = corners[(i + 1) % corners.length];
    const [a, b] = [Math.hypot(px - x, py - y), Math.hypot(nx - x, ny - y)].map((l) => Math.min(r, l / 2) / l);
    return range(steps + 1, (k): V2 => {
      const t = k / steps;
      const [u, v] = [(1 - t) ** 2, t * t];
      return [x + (px - x) * a * u + (nx - x) * b * v, y + (py - y) * a * u + (ny - y) * b * v];
    });
  });
}

/** Intro: a key from a keyboard in three layers, the cap still being pressed. */
function keySwitch(b: Bench) {
  b.plate(112, 112);
  b.slab(0, 0, 66, 66, TOP + 12, TOP + 26, 'mid', 9, 1.5);
  b.round(0, 0, 9, TOP + 26, TOP + 50, 'mid', 1);
  b.riding(-8, 1.5);
  b.slab(0, 0, 46, 46, TOP + 42, TOP + 47, 'mid', 8, 1);
  b.slab(0, 0, 72, 72, TOP + 62, TOP + 68, 'hi', 15);
  b.prism(plan(0, 0, 72, 72, 15), TOP + 68, TOP + 88, 'hi', { bevel: 11 });
  const top = TOP + 88.1;
  b.line([[-15, 8, top], [-15, -8, top], [-8.5, 1, top], [-2, -8, top], [-2, 8, top]], 'lit');
  b.line([[2, 8, top], [8.5, -8, top], [15, 8, top]], 'lit');
  b.line([[4.4, 2.5, top], [12.6, 2.5, top]], 'lit');
  b.still();
}

/** Intro: Minar-e-Pakistan, in Lahore. */
function minar(b: Bench) {
  b.plate(132, 132);
  for (const [i, r] of [50, 41, 32].entries()) b.round(0, 0, r, TOP + i * 6, TOP + i * 6 + 6, 'mid', 0.8);
  const h = TOP + 18;
  // The petals it grows out of.
  for (let i = 0; i < 10; i++) {
    const [c, s] = [Math.cos((i / 10) * TAU), Math.sin((i / 10) * TAU)];
    b.inside([c * 23, s * 23, h], [-s, c, 0], [-c * 0.22, -s * 0.22, 0.975], [c * 0.975, s * 0.975, 0.22], () => {
      b.prism([[-6.5, 0], [6.5, 0], [5.4, 18], [0, 32], [-5.4, 18]], -1.2, 1.2, 'hi');
    });
  }
  b.lathe([[0, h], [17, h], [14.5, h + 26], [12.5, h + 58], [11.2, h + 96], [10.4, h + 142]], 'hi');
  b.lathe([[10.4, h + 142], [17, h + 149], [17, h + 152], [0, h + 152]], 'hi');
  b.lathe([[9, h + 152], [9, h + 168], [13, h + 172], [13, h + 175], [0, h + 175]], 'hi');
  b.lathe([[8, h + 175], [8.6, h + 179], [7.6, h + 184], [5, h + 189], [2, h + 192], [0.8, h + 196], [0, h + 208]], 'lit', { sides: 24 });
}

/** GitHub: a layer for each month of the year, as wide as the month was busy. The busiest is lit. */
function months(b: Bench, days: Scan['days']) {
  b.plate(140, 140);
  const xs = days.map((d) => d.x);
  const [from, to] = [Math.min(...xs), Math.max(...xs)];
  const busy = range(12, () => 0);
  for (const d of days) busy[Math.min(11, Math.floor(((d.x - from) / (to - from || 1)) * 12))] += d.level;
  const most = Math.max(...busy, 1);
  b.layers(12, 12, (i, h) => {
    const w = 56 + 56 * (busy[i] / most);
    b.slab(0, 0, w, w, h, h + 4, busy[i] === most ? 'lit' : 'hi', w * 0.2, 0.6);
  });
}

/** Product: Nuqty's mark, cut into slices. */
function mark(b: Bench) {
  b.plate(140, 104);
  const count = 5;
  b.swaying(0.5);
  b.leaves(count, 13, TOP + 14, (i) => {
    const tone: Tone = i === count - 1 ? 'lit' : 'mid';
    b.prism(soften([[-48, 66], [-48, 0], [48, 0], [48, 66], [23, 66], [23, 25], [-23, 25], [-23, 66]], 10), 0, 5, tone, { bevel: 0.6 });
    b.prism(soften([[-15, 94], [-15, 64], [15, 64], [15, 94]], 8), 0, 5, tone, { bevel: 0.6 });
  });
  b.still();
}

/** Football stickers: a ball of thirty-two panels. */
function ball(b: Bench) {
  b.plate(116, 116);
  const PHI = (1 + Math.sqrt(5)) / 2;
  const turn = (list: V3[], [p, q, r]: V3) => list.push([p, q, r], [q, r, p], [r, p, q]);
  const points: V3[] = [];
  const fives: V3[] = [];
  const sixes: V3[] = [];
  for (const i of [1, -1]) {
    for (const j of [1, -1]) {
      turn(points, [0, i, j * 3 * PHI]);
      turn(fives, [0, i, j * PHI]);
      turn(sixes, [0, i / PHI, j * PHI]);
      for (const k of [1, -1]) {
        turn(points, [i, j * (2 + PHI), k * 2 * PHI]);
        turn(points, [i * PHI, j * 2, k * (2 * PHI + 1)]);
        sixes.push([i, j, k]);
      }
    }
  }
  b.round(0, 0, 30, TOP, TOP + 7, 'mid', 1);
  const k = 10.8;
  const middle = TOP + 60;
  b.turning(0.22);
  for (const [faces, five] of [[fives, true], [sixes, false]] as const) {
    for (const d of faces) {
      const n = unit(d);
      const reach = Math.max(...points.map((p) => p[0] * n[0] + p[1] * n[1] + p[2] * n[2]));
      const u = unit(cross(n, Math.abs(n[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1]));
      const v = cross(n, u);
      const own = points
        .filter((p) => p[0] * n[0] + p[1] * n[1] + p[2] * n[2] > reach - 0.01)
        .map((p) => ({ p, a: Math.atan2(p[0] * v[0] + p[1] * v[1] + p[2] * v[2], p[0] * u[0] + p[1] * u[1] + p[2] * u[2]) }))
        .sort((p, q) => p.a - q.a)
        .map(({ p }): V3 => [p[0] * k, p[1] * k, middle + p[2] * k]);
      b.face(own, n, 'hi', five ? 0.3 : 0.02);
    }
  }
  b.still();
}

/** Ember intro: a flame in four layers, the smallest in front and lit. */
function flame(b: Bench) {
  b.plate(116, 104);
  // One side from the foot up to the tip, bent over a little, and back down the other.
  const outline = (k: number): V2[] => {
    const side = (s: number) => range(25, (i): V2 => {
      const t = i / 24;
      const r = 42 * Math.sin(Math.PI * Math.pow(t, 0.62)) * (1 - 0.3 * t);
      return [(s * r + 13 * Math.sin(t * Math.PI * 1.5) * t) * k, t * 136 * k];
    });
    return [...side(1), ...side(-1).reverse().slice(1, -1)];
  };
  b.swaying(0.6);
  b.leaves(4, 13, TOP + 12, (i) => b.prism(outline(1 - i * 0.2), 0, 4, i === 3 ? 'lit' : i ? 'hi' : 'mid', { shade: i * 0.035 }));
  b.still();
}

/** Blossom picker: three layers of petals over one another, and the middle one lit. */
function blossom(b: Bench) {
  b.plate(140, 140);
  const petals = (n: number, r: number, deep: number, off: number) => range(n * 14, (i): V2 => {
    const a = (i / (n * 14)) * TAU;
    const far = r - deep + deep * Math.sqrt(Math.abs(Math.sin((a * n) / 2 + off)));
    return [Math.cos(a) * far, Math.sin(a) * far];
  });
  b.layers(3, 19, (i, h) => {
    b.prism(petals(8, 58 - i * 15, 13 - i * 3, i * 0.8), h, h + 5, i ? 'hi' : 'mid', { shade: i * 0.04 });
  });
  b.riding(6.4, 0.9);
  b.round(0, 0, 11, TOP + 71, TOP + 77, 'lit', 1);
  b.still();
}

/** Pixel progress: a row of bars, 64% of them up. */
function progress(b: Bench) {
  b.plate(196, 74);
  const count = 14;
  for (let i = 0; i < count; i++) {
    const x = (i - (count - 1) / 2) * 12.4;
    const up = i < 9;
    b.slab(x, 0, 9, 46, TOP, up ? TOP + 12 + i * 4 : TOP + 3, i === 8 ? 'lit' : up ? 'hi' : 'lo', 2, up ? 1 : 0);
  }
  b.label('64%', [(8 - (count - 1) / 2) * 12.4, 0, TOP + 72]);
}

/** Stack: a layer for each row of it. */
function stack(b: Bench) {
  b.plate(124, 124);
  b.layers(6, 22, (i, h) => b.slab(0, 0, 92, 92, h, h + 6, i === 5 ? 'lit' : 'hi', 14, 1));
}

/** Stack: a processor, its layers lifted off one another. */
function chip(b: Bench) {
  b.plate(132, 132);
  const sizes = [100, 76, 52, 28];
  b.layers(4, 23, (i, h) => {
    b.slab(0, 0, sizes[i], sizes[i], h, h + 7, i === 3 ? 'lit' : i ? 'hi' : 'mid', 6, 1);
    if (i) return;
    // Its contacts, all the way round.
    for (let k = 0; k < 7; k++) {
      for (const s of [-1, 1]) {
        b.slab((k - 3) * 12, s * 54, 4, 8, h + 2, h + 4, 'mid', 0);
        b.slab(s * 54, (k - 3) * 12, 8, 4, h + 2, h + 4, 'mid', 0);
      }
    }
  });
}

/** Experience: a layer for each year at the job. */
function tenure(b: Bench, years: number) {
  b.plate(104, 104);
  const gap = 24;
  const count = Math.max(1, Math.round(years));
  b.layers(count, gap, (i, h) => b.round(0, 0, 36, h, h + 9, i === count - 1 ? 'lit' : 'hi', 1.4));
  b.label(`${years} ${years === 1 ? 'year' : 'years'}`, [52, 0, TOP + 18 + (count - 1) * gap], 1);
}

/** Education: a lecture hall, its rows rising round the floor. */
function hall(b: Bench) {
  b.plate(144, 132);
  const arc = (r: number, back: boolean) => range(33, (i): V2 => {
    const a = Math.PI * (0.94 + 1.12 * ((back ? 32 - i : i) / 32));
    return [Math.cos(a) * r, 18 + Math.sin(a) * r];
  });
  for (let i = 0; i < 4; i++) {
    const r = 24 + i * 11.5;
    b.prism([...arc(r + 9, false), ...arc(r, true)], TOP, TOP + 10 + i * 14, i === 3 ? 'hi' : 'mid', { bevel: 0.8 });
  }
  b.round(0, 22, 9, TOP, TOP + 7, 'lit', 1);
}

/** Education: a burst of rays from a hub. */
function burst(b: Bench) {
  b.plate(104, 104);
  const middle = TOP + 92;
  b.round(0, 0, 2.6, TOP, middle, 'mid');
  b.turning(0.14);
  b.lathe(range(17, (i): V2 => {
    const a = -Math.PI / 2 + (i / 16) * Math.PI;
    return [Math.cos(a) * 15, middle + Math.sin(a) * 15];
  }), 'hi');
  const count = 150;
  for (let i = 0; i < count; i++) {
    const up = 1 - ((i + 0.5) / count) * 1.84;
    const out = Math.sqrt(1 - up * up);
    const a = i * 2.39996;
    const d: V3 = [Math.cos(a) * out, Math.sin(a) * out, up];
    const on = (t: number): V3 => [d[0] * t, d[1] * t, middle + d[2] * t];
    const far = 56 + 7 * Math.sin(i * 1.7);
    b.line([on(15), on(far - 5)], 'lo');
    b.line([on(far - 5), on(far)], 'lit');
  }
  b.still();
}

/** Projects: a phone in four layers: back, battery, screen, and what is on it. */
function phone(b: Bench) {
  b.plate(112, 132);
  const tall = 136;
  const h = TOP + 10 + tall / 2;
  b.leaves(3, 30, h, (i) => b.prism(plan(0, 0, 68, tall, 12, 6), 0, 5, i === 2 ? 'hi' : 'mid', { bevel: 0.8 }));
  b.upright([0, 46, h], () => {
    for (let i = 0; i < 3; i++) b.slab(0, 40 - i * 40, 52, 32, 0, 3, i ? 'hi' : 'lit', 6, 0.5);
  });
}

/** Projects: a page lying flat, its panels lifted off it. */
function page(b: Bench) {
  b.plate(178, 142);
  b.layers(3, 30, (i, h) => {
    if (!i) {
      b.slab(0, 0, 150, 114, h, h + 5, 'mid', 9, 0.8);
      b.line([[-75, -39, h + 5.1], [75, -39, h + 5.1]], 'mid');
      for (const x of [-65, -57, -49]) b.ring(x, -48, 2.4, h + 5.1, 'hi');
    } else if (i === 1) {
      b.slab(-34, 9, 62, 78, h, h + 4, 'hi', 6, 0.6);
      b.slab(36, -11, 58, 38, h, h + 4, 'hi', 6, 0.6);
      b.slab(36, 30, 58, 36, h, h + 4, 'hi', 6, 0.6);
    } else b.slab(36, 30, 58, 36, h, h + 4, 'lit', 6, 0.6);
  });
}

type Spot = { key: string; x: number; y: number; side: -1 | 1; delay: number; years: number; scale: number };

/** Where each of them stands: beside its section, a job's beside the job. */
function spots(scan: Scan, edge: number, phoneSize: boolean): Spot[] {
  const out = edge + (phoneSize ? 74 : 190);
  const at = (key: string, name: string, part: number, side: -1 | 1, shift = 0, scale = 1): Spot[] => {
    const section = scan.sections.find((s) => s.key === name);
    return section ? [{ key, x: side * (out + shift), y: section.y + section.h * part, side, delay: side > 0 ? 0.3 : 0, years: 0, scale }] : [];
  };
  return [
    ...at('intro-left', 'intro', 0.3, -1, 10),
    ...at('intro-right', 'intro', 0.5, 1, 10),
    ...at('github', 'github', 0.95, 1, 6),
    ...at('product', 'product', 0.5, -1),
    ...at('stickers', 'blocks', 0.3, -1),
    ...at('ember', 'blocks', 0.34, 1),
    ...at('blossom', 'blocks', 0.8, -1),
    ...at('pixels', 'blocks', 0.74, 1, 14, 0.94),
    ...at('stack-left', 'stack', 0.42, -1),
    ...at('stack-right', 'stack', 0.34, 1, 0, 0.92),
    ...scan.jobs.map((job, i): Spot => {
      const side = i % 2 ? -1 : 1;
      return { key: 'job', x: side * out, y: job.y, side, delay: 0.15, years: Number(job.years), scale: 0.94 };
    }),
    ...at('education-left', 'education', 0.62, -1),
    ...at('education-right', 'education', 0.76, 1, 6, 0.9),
    ...at('projects-left', 'projects', 1.36, -1, -100, 0.7),
    ...at('projects-right', 'projects', 0.98, 1, -34, 0.78)
  ];
}

/** Stands each of them at its section. */
export function buildAnatomy(lines: Lines, solids: Solids, scan: Scan, phoneSize: boolean): Label[] {
  const edge = scan.width / 2 + scan.gutter;
  lines.spin = [0, 0, 0, 0];
  floor(lines, scan, edge, phoneSize);
  const bench = new Bench(lines, solids, phoneSize ? 0.58 : 1.02);
  const machines: Record<string, (spot: Spot) => void> = {
    'intro-left': () => keySwitch(bench),
    'intro-right': () => minar(bench),
    github: () => months(bench, scan.days),
    product: () => mark(bench),
    stickers: () => ball(bench),
    ember: () => flame(bench),
    blossom: () => blossom(bench),
    pixels: () => progress(bench),
    'stack-left': () => stack(bench),
    'stack-right': () => chip(bench),
    job: ({ years }) => tenure(bench, years),
    'education-left': () => hall(bench),
    'education-right': () => burst(bench),
    'projects-left': () => phone(bench),
    'projects-right': () => page(bench)
  };
  for (const spot of spots(scan, edge, phoneSize)) {
    bench.place(spot, spot.key.startsWith('projects') ? 0.34 : 0.5);
    machines[spot.key](spot);
  }
  return bench.labels;
}
