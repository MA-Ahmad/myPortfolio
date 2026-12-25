import { BufferAttribute, BufferGeometry, ShapeUtils, Vector2 } from 'three';
import type { Lines } from './build';
import type { Scan } from './scan';
import { GITHUB_MARK } from './github-mark';
import { type Label, Pen, blossom, drum, floor, layers, mark, pixels, seeds, tower } from './scenery';

/**
 * The other set of things beside the sheet (`?shapes=anatomy`): three plain solid objects, and the
 * line drawings and sculptures from `scenery.ts` that were kept, between them. Solid parts in near-black, thin lit edges and
 * one bright part. Built as real geometry, since they are seen from every side of the bend. Measures
 * are page pixels; x across, y towards the viewer, h off the floor.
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
  private yaw: V2 = [1, 0];
  private frame: Frame = { o: [0, 0, 0], u: [1, 0, 0], v: [0, 1, 0], w: [0, 0, 1] };
  private spin: number[] = [0, 0, 0, 0];

  constructor(
    private lines: Lines,
    private solids: Solids,
    private size: number
  ) {}

  /** A spot on the floor; what stands there is turned a little so two of its sides show. */
  place({ x, y, side, delay }: Spot, yaw = 0.5) {
    this.at = [x, y, 0];
    // Turned the other way on the left, not mirrored, so nothing reads backwards.
    this.yaw = [Math.cos(yaw), Math.sin(yaw) * side];
    this.lines.thing(y, delay);
    this.still();
  }

  still() {
    this.spin = [0, 0, 0, 0];
  }

  /** What is made next turns about the upright through x, y. */
  turning(speed: number, x = 0, y = 0) {
    const p = this.page([x, y, 0]);
    this.spin = [p[0], p[1], speed, EVEN];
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
    return [this.at[0] + (at[0] * c - at[1] * s) * k, this.at[1] + (at[0] * s + at[1] * c) * k, at[2] * k];
  }

  private facing(n: V3): V3 {
    const { u, v, w } = this.frame;
    const at = [0, 1, 2].map((i) => u[i] * n[0] + v[i] * n[1] + w[i] * n[2]);
    const [c, s] = this.yaw;
    return [(at[0] * c - at[1] * s), at[0] * s + at[1] * c, at[2]];
  }

  private corner(p: V3, n: V3, face: number, rim: number) {
    const { solids } = this;
    solids.position.push(...this.page(p));
    solids.normal.push(...this.facing(n));
    solids.look.push(face, rim);
    solids.seeds.push(...this.lines.seed);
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
  prism(outline: V2[], from: number, to: number, tone: Tone = 'mid', { bevel = 0, holes = [] as V2[][], shade = tone === 'lit' ? 0.05 : 0, wall = shade } = {}) {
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
      this.quad([at(p, from), at(ring[j], from), at(ring[j], to - bevel), at(p, to - bevel)], [a, b, b, a], wall, curved);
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
    this.labels.push({ text, x, y, h, align, thing: -10 - this.lines.seed[2] });
  }

  /** What each of them stands on: one thin plate. */
  plate(w: number, d: number) {
    this.slab(0, 0, w, d, 0, TOP, 'mid', 14, 1);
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

/** GitHub: its mark, standing. */
function github(b: Bench) {
  b.plate(124, 72);
  b.swaying(0.5);
  b.upright([0, -8, TOP + 55], () => b.prism(GITHUB_MARK.map(([x, y]): V2 => [x * 58, y * 58]), 0, 13, 'hi', { bevel: 0.8, shade: 0.55, wall: 0.04 }));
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

type Spot = { x: number; y: number; side: -1 | 1; delay: number };

/** Stands each of them at its section, with room round it. */
export function buildAnatomy(lines: Lines, solids: Solids, scan: Scan, phoneSize: boolean): Label[] {
  const edge = scan.width / 2 + scan.gutter;
  const out = edge + (phoneSize ? 74 : 190);
  lines.spin = [0, 0, 0, 0];
  floor(lines, scan, edge, phoneSize);
  const bench = new Bench(lines, solids, phoneSize ? 0.58 : 1.02);
  const pen = new Pen(lines, phoneSize ? 0.62 : 1.12);
  const at = (key: string, part: number, side: -1 | 1, make: (spot: Spot) => void, shift = 0) => {
    const section = scan.sections.find((s) => s.key === key);
    if (section) make({ x: side * (out + (phoneSize ? 0 : shift)), y: section.y + section.h * part, side, delay: side > 0 ? 0.3 : 0 });
  };
  const solid = (draw: (b: Bench) => void, yaw?: number) => (spot: Spot) => {
    bench.place(spot, yaw);
    draw(bench);
  };
  // The sculptures of hairlines from the first set.
  const drawn = (draw: (p: Pen) => void) => ({ x, y, side, delay }: Spot) => {
    pen.place(x, y, side, delay);
    draw(pen);
  };
  at('intro', 0.3, -1, solid(keySwitch));
  at('github', 0.95, 1, solid(github, 0.22));
  at('product', 0.5, -1, drawn(mark));
  at('blocks', 0.27, -1, solid(ball), 34);
  at('blocks', 0.76, 1, drawn(pixels), 14);
  at('blocks', 0.83, -1, drawn(blossom));
  at('stack', 0.64, -1, drawn(layers));
  at('stack', 0.24, 1, drawn((p) => {
    drum(p, -30, 0);
    drum(p, 44, -26);
  }));
  scan.jobs.forEach((job, i) => {
    // One either side in turn, so no two stand in each other's way.
    const side = i % 2 ? -1 : 1;
    drawn((p) => tower(p, Number(job.years), i + side))({ x: side * (out + (i || phoneSize ? 0 : 56)), y: job.y - (i ? 0 : 60), side, delay: 0.15 });
  });
  at('education', 1, 1, drawn(seeds));
  return [...bench.labels, ...pen.labels];
}
