import { BufferAttribute, BufferGeometry, ShapeUtils, Vector2 } from 'three';
import type { Lines } from './build';
import type { Scan } from './scan';
import { type Label, floor } from './scenery';

/**
 * The other set of things beside the sheet (`?shapes=anatomy`): small machines after the Anatomy
 * skill, one per section. Solid parts in near-black, thin lit edges, one bright part each, and a
 * bench under every one of them. Built as real geometry, since they are seen from every side of the
 * bend. Measures are page pixels; x across, y towards the viewer, h off the floor.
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
  upright(o: V3, make: () => void, lean = 0) {
    const [c, s] = [Math.cos(lean), Math.sin(lean)];
    this.inside(o, [1, 0, 0], [0, -s, c], [0, c, s], make);
  }

  /** Lying along x: what was upright now runs across. */
  along(o: V3, make: () => void) {
    this.inside(o, [0, 1, 0], [0, 0, 1], [1, 0, 0], make);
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

  /** A thin face seen from both sides, without an outline. */
  blade(p: V3[], shade = 0.08) {
    const n = unit(cross([p[1][0] - p[0][0], p[1][1] - p[0][1], p[1][2] - p[0][2]], [p[2][0] - p[0][0], p[2][1] - p[0][1], p[2][2] - p[0][2]]));
    this.quad(p, [n, n, n, n], shade, 0);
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

  screw(x: number, y: number, h: number, r = 2.3) {
    this.round(x, y, r, h, h + 0.9, 'lo');
    this.line([[x - r * 0.6, y - r * 0.3, h + 1], [x + r * 0.6, y + r * 0.3, h + 1]], 'mid');
  }

  knurl(x: number, y: number, r: number, from: number, to: number, n: number, tone: Tone = 'lo') {
    for (let i = 0; i < n; i++) {
      const [c, s] = [Math.cos((i / n) * TAU) * (r + 0.05), Math.sin((i / n) * TAU) * (r + 0.05)];
      this.line([[x + c, y + s, from], [x + c, y + s, to]], tone);
    }
  }

  /** Ticks in from the edge of a dial. */
  dial(x: number, y: number, r: number, h: number, n: number, every: number, long = 5) {
    for (let i = 0; i < n; i++) {
      const [c, s] = [Math.cos((i / n) * TAU), Math.sin((i / n) * TAU)];
      const to = r - (i % every ? long * 0.5 : long);
      this.line([[x + c * r, y + s * r, h], [x + c * to, y + s * to, h]], i % every ? 'lo' : 'mid');
    }
  }

  /** A pipe or a cable through points, rounded where it turns. */
  tube(points: V3[], r: number, tone: Tone = 'mid', sides = 10) {
    const path = points.flatMap((p, i): V3[] => {
      if (!i || i === points.length - 1) return [p];
      const [a, b] = [points[i - 1], points[i + 1]];
      const back = Math.hypot(p[0] - a[0], p[1] - a[1], p[2] - a[2]);
      const on = Math.hypot(b[0] - p[0], b[1] - p[1], b[2] - p[2]);
      const cut = Math.min(r * 4, back * 0.45, on * 0.45);
      const [ka, kb] = [cut / back, cut / on];
      return range(7, (k): V3 => {
        const t = k / 6;
        return [0, 1, 2].map((d) => p[d] + (a[d] - p[d]) * ka * (1 - t) ** 2 + (b[d] - p[d]) * kb * t * t) as V3;
      });
    });
    let side: V3 = [0, 0, 0];
    const rings = path.map((p, i) => {
      const [a, b] = [path[Math.max(0, i - 1)], path[Math.min(path.length - 1, i + 1)]];
      const way = unit([b[0] - a[0], b[1] - a[1], b[2] - a[2]]);
      if (!i) side = unit(cross(way, Math.abs(way[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1]));
      const up = unit(cross(side, way));
      side = unit(cross(way, up));
      return range(sides + 1, (k) => {
        const [c, s] = [Math.cos((k / sides) * TAU), Math.sin((k / sides) * TAU)];
        const n = [0, 1, 2].map((d) => side[d] * c + up[d] * s) as V3;
        return { n, p: [p[0] + n[0] * r, p[1] + n[1] * r, p[2] + n[2] * r] as V3 };
      });
    });
    for (let i = 0; i + 1 < rings.length; i++) {
      for (let k = 0; k < sides; k++) {
        const [a, b, c, d] = [rings[i][k], rings[i][k + 1], rings[i + 1][k + 1], rings[i + 1][k]];
        this.quad([a.p, b.p, c.p, d.p], [a.n, b.n, c.n, d.n], tone === 'lit' ? 0.05 : 0, EDGE[tone]);
      }
    }
    for (const end of [rings[0], rings[rings.length - 1]]) this.line(end.slice(0, -1).map((c) => c.p), tone, true);
  }

  spring(x: number, y: number, r: number, from: number, to: number, turns: number, tone: Tone = 'hi') {
    this.tube(range(turns * 14 + 1, (i): V3 => {
      const t = i / (turns * 14);
      return [x + Math.cos(t * turns * TAU) * r, y + Math.sin(t * turns * TAU) * r, from + (to - from) * t];
    }), 1.1, tone, 6);
  }

  label(text: string, p: V3, align: -1 | 0 | 1 = 0) {
    const [x, y, h] = this.page(p);
    this.labels.push({ text, x, y, h, align: (align * this.mirror) as -1 | 0 | 1 });
  }

  /** The heavy plate everything is bolted to: feet, bevel, groove, screws, a ruler and a name plate. */
  plate(w: number, d: number) {
    const [x, y] = [w / 2, d / 2];
    for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      this.round(sx * (x - 14), sy * (y - 14), 7, 0, 2, 'lo');
      this.round(sx * (x - 14), sy * (y - 14), 5.4, 2, 5, 'lo');
    }
    this.slab(0, 0, w, d, 5, TOP, 'mid', 8, 1.6);
    this.line(plan(0, 0, w - 10, d - 10, 5).map(([a, b]): V3 => [a, b, TOP + 0.05]), 'faint', true);
    for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) this.screw(sx * (x - 10), sy * (y - 10), TOP);
    const long = w - 74;
    this.slab(-14, y - 11, long, 7, TOP, TOP + 0.8, 'lo', 1);
    for (let i = 0; i * 4 <= long - 8; i++) {
      const at = -14 - long / 2 + 4 + i * 4;
      this.line([[at, y - 14, TOP + 0.9], [at, y - (i % 5 ? 12 : 9.6), TOP + 0.9]], i % 5 ? 'lo' : 'mid');
    }
    this.slab(x - 32, y - 11, 24, 8, TOP, TOP + 0.8, 'lo', 1);
    for (const [k, l] of [[0, 16], [1, 11], [2, 14]]) this.line([[x - 41, y - 13.4 + k * 2.4, TOP + 0.9], [x - 41 + l, y - 13.4 + k * 2.4, TOP + 0.9]], 'lo');
  }

  /** A knob on its side, sticking out towards the viewer. */
  knob(p: V3, r: number, long: number, tone: Tone = 'mid') {
    this.upright(p, () => {
      this.round(0, 0, r * 0.55, 0, 2.5, 'lo');
      this.round(0, 0, r, 2.5, 2.5 + long, tone, 0.7);
      this.knurl(0, 0, r, 3, 2 + long, Math.round(r * 4));
      this.line([[0, 0, 2.6 + long], [0, r - 1.2, 2.6 + long]], 'hi');
    });
  }
}

/** The top of every bench. */
const TOP = 13;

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

const circle = (x: number, y: number, r: number, n = 28) => range(n, (i): V2 => [x + Math.cos((i / n) * TAU) * r, y + Math.sin((i / n) * TAU) * r]);

/** Intro: a key switch from a keyboard, taken apart on its guide rods, the cap still being pressed. */
function keySwitch(b: Bench) {
  b.plate(150, 112);
  const rods: V2[] = [[-34, -34], [34, -34], [34, 26], [-34, 26]];
  const y = -4;
  // Bottom housing, with its contacts and pins.
  b.slab(0, y, 58, 58, TOP, TOP + 5, 'lo', 4);
  b.slab(0, y, 50, 50, TOP + 5, TOP + 20, 'mid', 5, 1.5);
  b.ring(0, y, 17, TOP + 20.1, 'mid');
  b.ring(0, y, 13, TOP + 20.1, 'lo');
  b.round(0, y, 4, TOP + 20, TOP + 34, 'mid', 0.8);
  for (const x of [-19, 19]) {
    b.slab(x, y - 12, 4, 12, TOP + 20, TOP + 27, 'mid', 0.6);
    b.slab(x, y + 14, 6, 6, TOP + 20, TOP + 22, 'lo', 1);
  }
  b.spring(0, y, 9, TOP + 22, TOP + 56, 6, 'lit');
  // The plate the switch clips into.
  b.prism(plan(0, y, 92, 78, 5), TOP + 57, TOP + 60, 'mid', { bevel: 0.6, holes: [plan(0, y, 40, 40, 3)] });
  for (const [x, z] of rods) {
    b.round(x, z, 4.4, TOP, TOP + 3, 'lo');
    b.round(x, z, 1.7, TOP + 3, TOP + 118, 'lo');
    b.round(x, z, 3.6, TOP + 60, TOP + 64, 'mid', 0.5);
    b.round(x, z, 3, TOP + 118, TOP + 122, 'mid', 0.8);
  }
  b.riding(-9, 1.5);
  // Stem: a skirt and the cross the cap sits on.
  b.slab(0, y, 26, 22, TOP + 66, TOP + 76, 'hi', 3, 1);
  b.slab(0, y, 14, 4, TOP + 76, TOP + 88, 'hi', 0.6);
  b.slab(0, y, 4, 14, TOP + 76, TOP + 88, 'hi', 0.6);
  // Cap, sloping in to a dished top with the initials on it.
  b.slab(0, y, 60, 60, TOP + 94, TOP + 99, 'hi', 13);
  b.prism(plan(0, y, 60, 60, 13), TOP + 99, TOP + 117, 'hi', { bevel: 10 });
  const top = TOP + 117.1;
  b.line(plan(0, y - 1, 33, 31, 5).map(([a, c]): V3 => [a, c, top]), 'lo', true);
  b.line([[-13, y + 7, top], [-13, y - 7, top], [-7.5, y + 1, top], [-2, y - 7, top], [-2, y + 7, top]], 'lit');
  b.line([[2, y + 7, top], [7.5, y - 7, top], [13, y + 7, top]], 'lit');
  b.line([[4, y + 2, top], [11, y + 2, top]], 'lit');
  b.still();
}

/** Intro: Minar-e-Pakistan, in Lahore, as a model on its stand. */
function minar(b: Bench) {
  b.plate(168, 142);
  const star = (r: number, n: number) => range(n * 2, (i): V2 => [Math.cos((i / n) * Math.PI) * (i % 2 ? r * 0.84 : r), Math.sin((i / n) * Math.PI) * (i % 2 ? r * 0.84 : r)]);
  const y = -6;
  b.inside([0, y, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1], () => {
    b.prism(star(58, 10), TOP, TOP + 5, 'lo', { bevel: 0.8 });
    b.prism(star(49, 10), TOP + 5, TOP + 10, 'mid', { bevel: 0.8 });
    b.prism(star(40, 10), TOP + 10, TOP + 15, 'mid', { bevel: 0.8 });
    // The petals it grows out of, in two rows.
    for (const [n, r, tall, wide, off] of [[10, 31, 28, 15, 0], [10, 24, 44, 11, 0.5]] as const) {
      for (let i = 0; i < n; i++) {
        const a = ((i + off) / n) * TAU;
        const [c, s] = [Math.cos(a), Math.sin(a)];
        b.inside([c * r, s * r, TOP + 15], [-s, c, 0], [-c * 0.22, -s * 0.22, 0.975], [c * 0.975, s * 0.975, 0.22], () => {
          b.prism([[-wide / 2, 0], [wide / 2, 0], [wide * 0.42, tall * 0.55], [0, tall], [-wide * 0.42, tall * 0.55]], -1.4, 1.4, off ? 'mid' : 'hi');
        });
      }
    }
    const h = TOP + 15;
    b.lathe([[0, h], [19, h], [16, h + 26], [13.5, h + 58], [12, h + 96], [11, h + 134], [11, h + 146]], 'hi', { sides: 20 });
    for (let i = 0; i < 20; i++) {
      const [c, s] = [Math.cos((i / 20) * TAU), Math.sin((i / 20) * TAU)];
      b.line([[c * 16.05, s * 16.05, h + 26], [c * 13.55, s * 13.55, h + 58], [c * 12.05, s * 12.05, h + 96], [c * 11.05, s * 11.05, h + 134]], 'faint');
    }
    for (const [up, r] of [[42, 14.8], [78, 12.7], [115, 11.5]]) b.ring(0, 0, r, h + up, 'mid', 20);
    // Two galleries with their railings, then the crown.
    b.lathe([[11, h + 140], [17, h + 147], [17, h + 150], [0, h + 150]], 'hi', { sides: 30 });
    b.ring(0, 0, 16, h + 155, 'mid', 30);
    for (let i = 0; i < 20; i++) b.line([[Math.cos((i / 20) * TAU) * 16, Math.sin((i / 20) * TAU) * 16, h + 150], [Math.cos((i / 20) * TAU) * 16, Math.sin((i / 20) * TAU) * 16, h + 155]], 'lo');
    b.lathe([[9, h + 150], [9, h + 166], [13, h + 170], [13, h + 173], [0, h + 173]], 'hi', { sides: 24 });
    for (let i = 0; i < 8; i++) {
      const [c, s] = [Math.cos((i / 8) * TAU) * 9.1, Math.sin((i / 8) * TAU) * 9.1];
      b.line([[c, s, h + 151], [c, s, h + 165]], 'mid');
    }
    b.lathe([[8, h + 173], [8.6, h + 177], [7.6, h + 182], [5, h + 187], [2, h + 190], [0.8, h + 194], [0, h + 206]], 'lit', { sides: 20 });
  });
  // How tall the real one is, on a rule of its own.
  const foot = TOP;
  b.slab(66, -46, 14, 14, foot, foot + 5, 'mid', 2, 0.6);
  b.slab(66, -46, 5, 3, foot + 5, TOP + 221, 'mid', 0.5);
  for (let i = 0; i <= 14; i++) b.line([[63.6, -44.4, foot + 6 + i * 15.3], [i % 2 ? 66 : 68.4, -44.4, foot + 6 + i * 15.3]], 'mid');
  b.label('70 m', [76, -44, TOP + 120], 1);
}

/** GitHub: a musical drum with a pin for every day of the year, as long as the day was busy. */
function drum(b: Bench, days: Scan['days']) {
  b.plate(176, 126);
  const y = -8;
  for (const x of [-68, 68]) {
    b.slab(x, y, 18, 26, TOP, TOP + 6, 'lo', 2, 0.8);
    b.slab(x, y, 9, 15, TOP + 6, TOP + 134, 'mid', 1.4);
    for (const s of [-1, 1]) b.screw(x, y + s * 10, TOP + 6, 1.7);
  }
  b.slab(0, y, 152, 17, TOP + 134, TOP + 142, 'mid', 3, 1);
  b.round(0, y, 10, TOP + 142, TOP + 147, 'mid', 1);
  b.round(0, y, 14, TOP, TOP + 7, 'lo');
  for (const x of [-54, -26, 26, 54]) b.screw(x, y, TOP + 142, 1.8);
  // The comb that would play it: one tooth for each weekday.
  b.slab(56, y + 22, 9, 15, TOP, TOP + 112, 'mid', 1.4);
  b.slab(52, y + 22, 20, 24, TOP, TOP + 5, 'lo', 2);
  const row = (i: number) => TOP + 34 + i * 12;
  b.turning(0.16, 0, y);
  b.lathe([[0, TOP + 7], [4, TOP + 7], [4, TOP + 14], [40, TOP + 14], [40, TOP + 20], [36, TOP + 21]], 'mid', { y });
  // The gear that drives it.
  const teeth = 40;
  b.prism(range(teeth * 4, (i): V2 => {
    const a = (i / (teeth * 4)) * TAU;
    const r = i % 4 < 2 ? 46 : 41.5;
    return [Math.cos(a) * r, y + Math.sin(a) * r];
  }), TOP + 14, TOP + 19, 'lo');
  b.lathe([[36, TOP + 21], [36, TOP + 121], [40, TOP + 122], [40, TOP + 127], [5, TOP + 127], [5, TOP + 134]], 'mid', { y, sides: 53 });
  b.dial(0, y, 39, TOP + 127.1, 52, 13, 5);
  const xs = [...new Set(days.map((d) => Math.round(d.x)))].sort((p, q) => p - q);
  const ys = [...new Set(days.map((d) => Math.round(d.y)))].sort((p, q) => p - q);
  for (let i = 0; i < 7; i++) b.ring(0, y, 36.1, row(i), 'faint', 53);
  for (const d of days) {
    const a = (xs.indexOf(Math.round(d.x)) / xs.length) * TAU;
    const h = row(6 - ys.indexOf(Math.round(d.y)));
    if (!d.level) continue;
    const [c, s] = [Math.cos(a), Math.sin(a)];
    b.inside([c * 36, y + s * 36, h], [-s, c, 0], [0, 0, 1], [c, s, 0], () => b.prism(plan(0, 0, 2.6, 5, 0), 0, 0.8 + d.level * 1.7, d.level > 2 ? 'lit' : 'mid', { shade: 0.03 + d.level * 0.09 }));
  }
  b.still();
  for (let i = 0; i < 7; i++) b.slab(48, y + 22, 14, 3.4, row(i) - 0.8, row(i) + 0.8, 'hi', 0.4);
  b.knob([-68, y + 7.5, TOP + 60], 8, 8, 'mid');
  b.knob([-68, y + 7.5, TOP + 96], 5, 6, 'mid');
}

/** Product: Nuqty's mark, cut from one block, on a dividing table. */
function mark(b: Bench) {
  b.plate(160, 130);
  const y = -8;
  b.round(0, y, 52, TOP, TOP + 6, 'lo', 1);
  b.round(0, y, 49, TOP + 6, TOP + 13, 'mid', 1);
  b.knurl(0, y, 49, TOP + 7, TOP + 11.6, 96);
  for (const x of [-60, 60]) {
    b.slab(x, y, 14, 22, TOP, TOP + 10, 'mid', 2, 0.8);
    b.screw(x, y - 5, TOP + 10, 2);
    b.screw(x, y + 5, TOP + 10, 2);
  }
  b.knob([0, y + 48, TOP + 6], 5, 7);
  b.swaying(0.5, 0, y);
  b.round(0, y, 45, TOP + 13, TOP + 18, 'mid', 0.8);
  b.dial(0, y, 43, TOP + 18.1, 72, 6, 6);
  b.ring(0, y, 35, TOP + 18.1, 'lo');
  b.slab(0, y, 58, 22, TOP + 18, TOP + 24, 'mid', 2, 0.8);
  for (const x of [-24, 24]) b.screw(x, y + 7, TOP + 24, 1.8);
  const h = TOP + 24;
  const bent = (points: V2[], r: number) => soften(points, r);
  b.upright([0, y, h], () => {
    b.prism(bent([[-42, 58], [-42, 0], [42, 0], [42, 58], [20, 58], [20, 22], [-20, 22], [-20, 58]], 9), -13, 13, 'lit', { bevel: 1.2, shade: 0.07 });
    b.prism(bent([[-13, 82], [-13, 56], [13, 56], [13, 82]], 7), -13, 13, 'lit', { bevel: 1.2, shade: 0.07 });
  });
  // The pin that carries the upper piece.
  for (const x of [-6, 6]) b.round(x, y, 1.5, h + 22, h + 57, 'mid');
  b.still();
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

/** Football stickers: a ball of thirty-two panels, turning on three rollers. */
function ball(b: Bench) {
  b.plate(150, 126);
  const PHI = (1 + Math.sqrt(5)) / 2;
  const y = -8;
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
  b.round(0, y, 40, TOP, TOP + 5, 'lo', 1);
  b.dial(0, y, 38, TOP + 5.1, 60, 5, 5);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * TAU + 0.52;
    const [c, s] = [Math.cos(a), Math.sin(a)];
    b.round(c * 31, y + s * 31, 5.5, TOP + 5, TOP + 9, 'mid', 0.6);
    b.round(c * 31, y + s * 31, 3, TOP + 9, TOP + 31, 'mid');
    b.lathe([[0, TOP + 29], [3.5, TOP + 30], [5.2, TOP + 33.5], [3.5, TOP + 37], [0, TOP + 38]], 'hi', { x: c * 31, y: y + s * 31, sides: 18 });
  }
  const k = 10.4;
  const middle = TOP + 72;
  b.turning(0.22, 0, y);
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
        .map(({ p }): V3 => [p[0] * k, y + p[1] * k, middle + p[2] * k]);
      b.face(own, n, 'hi', five ? 0.22 : 0.02);
      const centre = [0, 1, 2].map((i) => own.reduce((sum, p) => sum + p[i], 0) / own.length);
      b.line(own.map((p): V3 => [0, 1, 2].map((i) => centre[i] + (p[i] - centre[i]) * 0.86 + n[i] * 0.2) as V3), five ? 'mid' : 'faint', true);
    }
  }
  b.still();
  // An arm with a gauge resting on the seam.
  b.slab(56, y - 28, 16, 16, TOP, TOP + 6, 'mid', 2, 0.8);
  b.round(56, y - 28, 3, TOP + 6, TOP + 134, 'mid');
  b.slab(56, y - 28, 12, 12, TOP + 122, TOP + 131, 'mid', 2, 0.6);
  b.inside([0, 0, TOP + 126], [1, 0, 0], [0, 1, 0], [0, 0, 1], () => b.tube([[52, y - 26, 0], [0, y, 0]], 2, 'mid'));
  b.round(0, y, 6, TOP + 121, TOP + 131, 'hi', 0.8);
  b.round(0, y, 1.6, TOP + 109, TOP + 121, 'lit');
}

/** Ember intro: a burner with its valve and gauge, alight. */
function burner(b: Bench) {
  b.plate(168, 118);
  const [x, y] = [-22, -6];
  b.lathe([[0, TOP], [34, TOP], [34, TOP + 4], [28, TOP + 7], [14, TOP + 10], [11, TOP + 16], [11, TOP + 34], [15, TOP + 37], [15, TOP + 41], [11, TOP + 44], [11, TOP + 54], [22, TOP + 62], [24, TOP + 66], [24, TOP + 72], [19, TOP + 72], [17, TOP + 67], [0, TOP + 67]], 'mid', { x, y });
  for (let i = 0; i < 8; i++) b.screw(x + Math.cos((i / 8) * TAU) * 30.6, y + Math.sin((i / 8) * TAU) * 30.6, TOP + 4, 1.4);
  for (let i = 0; i < 18; i++) b.round(x + Math.cos((i / 18) * TAU) * 21.5, y + Math.sin((i / 18) * TAU) * 21.5, 1.1, TOP + 72, TOP + 73, 'lit');
  for (const r of [5, 10, 14.5]) b.ring(x, y, r, TOP + 67.1, 'lo', 30);
  b.knurl(x, y, 15, TOP + 37.4, TOP + 40.6, 36);
  // Air holes round the collar.
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU + 0.3;
    b.inside([x + Math.cos(a) * 11.1, y + Math.sin(a) * 11.1, TOP + 25], [-Math.sin(a), Math.cos(a), 0], [0, 0, 1], [Math.cos(a), Math.sin(a), 0], () => b.line(circle(0, 0, 3.2, 14).map(([p, q]): V3 => [p, q, 0]), 'mid', true));
  }
  // Gas: a valve block, its knob, a gauge on top and the pipe across.
  b.slab(48, y, 28, 26, TOP, TOP + 4, 'lo', 2);
  b.slab(48, y, 20, 20, TOP + 4, TOP + 30, 'mid', 3, 1);
  b.tube([[39, y, TOP + 20], [x + 11, y, TOP + 20]], 3, 'mid');
  for (const at of [35, x + 14]) b.along([at, y, TOP + 20], () => b.round(0, 0, 5.4, -2.5, 2.5, 'mid', 0.6));
  b.tube([[48, y - 10, TOP + 14], [48, y - 26, TOP + 14], [48, y - 34, TOP + 3.4], [66, y - 38, TOP + 3.4], [80, y - 38, TOP + 3.4]], 2.4, 'mid');
  b.knob([48, y + 10, TOP + 16], 7, 8, 'hi');
  b.round(48, y, 3, TOP + 30, TOP + 40, 'mid');
  b.upright([48, y - 4, TOP + 53], () => {
    b.round(0, 0, 14, 0, 7, 'hi', 0.8);
    b.dial(0, 0, 12, 7.1, 30, 5, 3.6);
    b.line([[-2.4, -2, 7.4], [7, 6, 7.4]], 'lit');
    b.round(0, 0, 1.6, 7, 8, 'hi');
  }, 0.25);
  // The flame: strands wound up to a point, one bundle inside the other.
  b.turning(0.5, x, y);
  for (const [n, scale, twist, tone] of [[26, 1, 1.35, 'mid'], [13, 0.52, -1.7, 'hi']] as const) {
    for (let i = 0; i < n; i++) {
      b.line(range(44, (j): V3 => {
        const t = j / 43;
        const r = 36 * scale * Math.sin(Math.PI * Math.pow(t * 0.86 + 0.14, 0.62)) * (1 - 0.35 * t) * (1 - t ** 5);
        const a = (i / n) * TAU + twist * t * Math.PI;
        return [x + Math.cos(a) * r, y + Math.sin(a) * r, TOP + 73 + t * 108 * (0.45 + scale * 0.55)];
      }), tone);
    }
  }
  b.still();
}

/** Blossom picker: a filter wheel, its lenses set out like petals, and the slider on its arc. */
function wheel(b: Bench) {
  b.plate(164, 138);
  const [x, y] = [-10, -10];
  b.lathe([[0, TOP], [22, TOP], [22, TOP + 5], [9, TOP + 8], [9, TOP + 32], [0, TOP + 32]], 'mid', { x, y });
  b.turning(-0.14, x, y);
  b.round(x, y, 55, TOP + 32, TOP + 38, 'mid', 1);
  b.knurl(x, y, 55, TOP + 33, TOP + 36.6, 110);
  b.ring(x, y, 52.6, TOP + 38.1, 'lo');
  const lens = (cx: number, cy: number, tall: number, tone: Tone, shade: number) => {
    b.lathe([[10.2, TOP + 38], [10.2, TOP + 38 + tall], [8.4, TOP + 38 + tall], [8.4, TOP + 36 + tall], [6, TOP + 38 + tall], [3, TOP + 39.4 + tall], [0, TOP + 39.8 + tall]], tone, { x: cx, y: cy, sides: 26, shade });
  };
  lens(x, y, 26, 'lit', 0.2);
  for (let i = 0; i < 6; i++) lens(x + Math.cos((i / 6) * TAU) * 21, y + Math.sin((i / 6) * TAU) * 21, 16, 'hi', 0.05 + i * 0.022);
  for (let i = 0; i < 12; i++) lens(x + Math.cos((i / 12) * TAU + 0.26) * 41.5, y + Math.sin((i / 12) * TAU + 0.26) * 41.5, 7, 'mid', 0.01 + i * 0.011);
  b.still();
  // The arc of shades beside it, with its slider.
  const arc = (r: number, from: number, to: number) => range(25, (i): V2 => {
    const a = from + ((to - from) * i) / 24;
    return [x + Math.cos(a) * r, y + Math.sin(a) * r];
  });
  b.prism([...arc(74, -0.8, 0.8), ...arc(65, 0.8, -0.8)], TOP + 34, TOP + 39, 'hi', { bevel: 0.5 });
  b.line(arc(69.5, -0.74, 0.74).map(([p, q]): V3 => [p, q, TOP + 39.1]), 'mid');
  for (const a of [-0.65, 0.65]) {
    const [p, q] = [x + Math.cos(a) * 69.5, y + Math.sin(a) * 69.5];
    b.round(p, q, 4.6, TOP, TOP + 3, 'lo');
    b.round(p, q, 2.2, TOP + 3, TOP + 34, 'mid');
  }
  const [p, q] = [x + Math.cos(-0.18) * 69.5, y + Math.sin(-0.18) * 69.5];
  b.round(p, q, 7, TOP + 39, TOP + 44, 'lit', 1);
  b.ring(p, q, 4, TOP + 44.1, 'hi');
}

/** Pixel progress: blocks fed along a pair of rails by a screw, 64% of the way. */
function progress(b: Bench) {
  b.plate(208, 104);
  const y = -8;
  for (const s of [-1, 1]) {
    b.slab(0, y + s * 25, 176, 7, TOP, TOP + 6, 'mid', 1, 0.6);
    for (let i = 0; i < 6; i++) b.screw(-75 + i * 30, y + s * 25, TOP + 6, 1.4);
  }
  for (const x of [-88, 88]) {
    b.slab(x, y, 9, 64, TOP, TOP + 17, 'mid', 1.6, 0.8);
    for (const s of [-1, 1]) b.screw(x, y + s * 26, TOP + 17, 1.6);
  }
  // The lead screw, its thread and its knob.
  b.along([0, y, TOP + 10], () => {
    b.round(0, 0, 3, -84, 84, 'mid');
    for (let i = 0; i < 56; i++) b.line(range(9, (k): V3 => {
      const a = (k / 8) * Math.PI;
      return [Math.cos(a) * 3.1, Math.sin(a) * 3.1, -83 + i * 3 + k * 0.2];
    }), 'lo');
    b.round(0, 0, 3, 92, 96, 'mid');
    b.round(0, 0, 8, 96, 105, 'hi', 0.8);
    b.knurl(0, 0, 8, 97, 104, 28);
  });
  const cols = 14;
  const lit = 0.64 * cols;
  for (let i = 0; i < cols; i++) {
    const x = -78 + i * 12;
    for (let row = 0; row < 3; row++) {
      const full = i < Math.floor(lit) || (i === Math.floor(lit) && row === 2);
      const z = y - 13 + row * 13;
      if (full) b.slab(x, z, 10.4, 10.4, TOP + 14, TOP + 22 + (i / lit) * 14, i >= Math.floor(lit) - 1 ? 'lit' : 'hi', 1.4, 1);
      else b.slab(x, z, 10.4, 10.4, TOP + 14, TOP + 16, 'lo', 1.4);
    }
  }
  // The pointer over it, on a gantry.
  const at = -84 + 0.64 * 168;
  for (const s of [-1, 1]) {
    b.slab(at, y + s * 25, 13, 11, TOP + 6, TOP + 13, 'mid', 1.4, 0.6);
    b.slab(at, y + s * 25, 5, 5, TOP + 13, TOP + 58, 'mid', 0.8);
  }
  b.slab(at, y, 9, 62, TOP + 58, TOP + 65, 'mid', 1.4, 0.7);
  b.round(at, y, 4, TOP + 46, TOP + 58, 'hi', 0.6);
  b.lathe([[0, TOP + 38], [2.6, TOP + 46]], 'lit', { x: at, y, sides: 14 });
  b.label('64%', [at, y, TOP + 94]);
}

/** Stack: a board for each row of it, on guide posts, each with parts of its own. */
function boards(b: Bench) {
  b.plate(150, 132);
  const y = -6;
  b.round(0, y, 47, TOP, TOP + 5, 'lo', 1);
  b.turning(0.1, 0, y);
  b.round(0, y, 44, TOP + 5, TOP + 10, 'mid', 0.8);
  b.dial(0, y, 43, TOP + 10.1, 72, 6, 4);
  const gap = 23;
  const posts: V2[] = [[-31, -31], [31, -31], [31, 31], [-31, 31]];
  for (const [px, py] of posts) {
    b.round(px, y + py, 1.8, TOP + 10, TOP + 22 + gap * 6, 'mid');
    b.round(px, y + py, 3, TOP + 22 + gap * 6, TOP + 26 + gap * 6, 'hi', 0.8);
  }
  for (let i = 0; i < 6; i++) {
    const h = TOP + 20 + i * gap;
    const last = i === 5;
    for (const [px, py] of posts) {
      b.round(px, y + py, 3.4, h - 5, h, 'lo');
      b.ring(px, y + py, 5, h + 3.1, 'lo');
    }
    b.slab(0, y, 80, 80, h, h + 3, last ? 'lit' : 'hi', 8, 0.5);
    const top = h + 3;
    b.line(plan(0, y, 74, 74, 6).map(([p, q]): V3 => [p, q, top + 0.05]), 'faint', true);
    // A processor, its memory, small parts along one side, contacts along the front.
    const [cx, cy] = [((i * 7) % 13) - 6, ((i * 5) % 11) - 7];
    b.slab(cx, y + cy, 24, 24, top, top + 2.4, 'mid', 1.4);
    b.slab(cx, y + cy, 14, 14, top + 2.4, top + 4, last ? 'lit' : 'mid', 1, 0.4);
    for (let k = 0; k < 3; k++) b.slab(-24 + k * 9 + (i % 2) * 28, y + 27, 6, 11, top, top + 2.2, 'mid', 0.6);
    for (let k = 0; k < 5; k++) b.slab((i % 2 ? -1 : 1) * 32, y - 16 + k * 7, 5, 3, top, top + 2, 'lo', 0.4);
    for (let k = 0; k < 4; k++) {
      const x = cx - 7.5 + k * 5;
      b.line([[x, y + cy - 12, top + 0.1], [x, y - 28 - k, top + 0.1], [x + 9, y - 35, top + 0.1]], 'faint');
    }
    for (let k = 0; k < 15; k++) b.line([[-21 + k * 3, y + 40.1, h + 0.2], [-21 + k * 3, y + 40.1, h + 2.4]], 'mid');
  }
  b.still();
}

/** Stack: a processor under its cooler, the fan running. */
function cooler(b: Bench) {
  b.plate(158, 128);
  const y = -6;
  b.slab(0, y, 104, 88, TOP + 4, TOP + 7, 'mid', 3);
  for (const [px, py] of [[-46, -38], [46, -38], [46, 38], [-46, 38]]) {
    b.round(px, y + py, 3, TOP, TOP + 4, 'lo');
    b.screw(px, y + py, TOP + 7, 2);
  }
  const top = TOP + 7;
  for (let i = 0; i < 4; i++) b.slab(-41 + i * 5, y + 4, 3, 50, top, top + 11, 'mid', 0.5);
  for (let i = 0; i < 6; i++) b.round(41, y - 26 + i * 10, 3, top, top + 8, 'mid', 0.6);
  // Socket, package, and the plate the pipes run through.
  b.slab(2, y, 46, 46, top, top + 4, 'mid', 2);
  for (let i = 0; i < 12; i++) b.line([[-19 + i * 3.8, y + 23.1, top + 0.3], [-19 + i * 3.8, y + 23.1, top + 3.7]], 'mid');
  b.slab(2, y, 34, 34, top + 4, top + 8, 'lit', 2, 1);
  b.slab(2, y, 38, 32, top + 8, top + 18, 'hi', 1.6, 0.8);
  const fins = 13;
  const from = top + 40;
  for (let i = 0; i < 4; i++) {
    const z = y - 12 + i * 8;
    const out = 25 + (i % 2) * 6;
    for (const s of [-1, 1]) b.tube([[2 + s * 10, z, top + 13], [2 + s * out, z, top + 13], [2 + s * out, z, from + fins * 4.4 + 4]], 2.3, 'hi');
  }
  for (let i = 0; i < fins; i++) b.slab(2, y, 78, 52, from + i * 4.4, from + i * 4.4 + 1.1, 'mid', 1);
  // The fan on top: a frame, a motor on its arms, and the blades.
  const f = from + fins * 4.4 + 5;
  b.prism(plan(2, y, 80, 80, 6), f, f + 13, 'mid', { bevel: 0.8, holes: [circle(2, y, 36, 44)] });
  for (const [px, py] of [[-34, -34], [34, -34], [34, 34], [-34, 34]]) b.screw(2 + px, y + py, f + 13, 1.9);
  for (const a of [0.4, 1.97, 3.54, 5.11]) b.tube([[2 + Math.cos(a) * 8, y + Math.sin(a) * 8, f + 2], [2 + Math.cos(a) * 36, y + Math.sin(a) * 36, f + 2]], 1.2, 'lo', 6);
  b.turning(1.5, 2, y);
  b.round(2, y, 11, f + 3, f + 12, 'hi', 1);
  b.ring(2, y, 7, f + 12.1, 'mid');
  b.line([[2, y + 2, f + 12.1], [2, y + 6.4, f + 12.1]], 'lit');
  for (let i = 0; i < 9; i++) {
    const blade = (r: number, t: number): V3 => {
      const a = (i / 9) * TAU + (r / 34) * 0.45 + t * 0.52;
      return [2 + Math.cos(a) * r, y + Math.sin(a) * r, f + 4 + t * 6.5];
    };
    const steps = 5;
    for (let k = 0; k < steps; k++) {
      const [p, q] = [10.5 + (k / steps) * 23.5, 10.5 + ((k + 1) / steps) * 23.5];
      b.blade([blade(p, 0), blade(q, 0), blade(q, 1), blade(p, 1)]);
    }
    b.line([...range(steps + 1, (k) => blade(10.5 + (k / steps) * 23.5, 0)), ...range(steps + 1, (k) => blade(34 - (k / steps) * 23.5, 1))], 'hi', true);
  }
  b.still();
  b.tube([[42, y + 34, f + 5], [52, y + 34, f + 5], [54, y + 34, top + 14], [54, y + 34, TOP + 0.4]], 1.3, 'mid', 8);
}

/** Experience: a height gauge for each job, its slide set at the years spent there. */
function gauge(b: Bench, years: number) {
  b.plate(112, 92);
  const [x, y] = [-14, -10];
  const year = 34;
  const tall = 28 + years * year;
  const zero = TOP + 14;
  b.slab(x, y, 38, 34, TOP, TOP + 12, 'mid', 4, 1.4);
  for (const [px, py] of [[-14, -12], [14, -12], [14, 12], [-14, 12]]) b.screw(x + px, y + py, TOP + 12, 1.8);
  b.slab(x, y, 17, 7, TOP + 12, zero + tall + 8, 'mid', 1);
  b.slab(x, y, 21, 11, zero + tall + 8, zero + tall + 13, 'mid', 2, 0.8);
  // Its scale: ten to the year.
  const front = y + 3.6;
  b.line([[x + 1, front, zero], [x + 1, front, zero + years * year]], 'lo');
  for (let i = 0; i <= years * 10; i++) {
    const h = zero + (i / 10) * year;
    b.line([[x + 1, front, h], [x + (i % 10 ? (i % 5 ? 3.4 : 5) : 8), front, h]], i % 10 ? 'lo' : 'hi');
  }
  b.round(x - 14, y, 1.7, TOP + 12, zero + tall + 10, 'mid');
  for (let i = 0; i < tall / 3; i++) b.ring(x - 14, y, 1.8, TOP + 14 + i * 3, 'lo', 10);
  // The slide, its window, its clamp and the arm that marks the height.
  const h = zero + years * year;
  b.prism([[x - 20, y - 8], [x + 13, y - 8], [x + 13, y + 8], [x - 20, y + 8]], h - 15, h + 7, 'lit', { bevel: 1.2, holes: [[[x - 9.4, y - 4.2], [x + 9.4, y - 4.2], [x + 9.4, y + 4.2], [x - 9.4, y + 4.2]]], shade: 0.05 });
  b.upright([x, y + 8.1, h - 4], () => {
    b.line(plan(0, 0, 17, 13, 2).map(([p, q]): V3 => [p, q, 0]), 'mid', true);
    for (let i = 0; i < 9; i++) b.line([[-6 + i * 1.5, 0, 0.1], [-6 + i * 1.5, i % 4 ? 2 : 4, 0.1]], 'mid');
    b.line([[-8.5, 0, 0.1], [8.5, 0, 0.1]], 'lit');
  });
  b.slab(x + 28, y, 32, 8, h - 6, h, 'hi', 1, 0.8);
  b.prism([[x + 44, y - 3], [x + 62, y - 0.8], [x + 62, y + 0.8], [x + 44, y + 3]], h - 3, h, 'lit');
  b.along([x + 13, y, h - 11], () => b.round(0, 0, 3.6, 0, 6, 'mid', 0.6));
  b.slab(x, y, 24, 14, h - 34, h - 25, 'mid', 1.4, 0.8);
  b.round(x - 14, y + 1, 4.4, h - 24, h - 16, 'mid', 0.5);
  b.knurl(x - 14, y + 1, 4.4, h - 23, h - 17, 20);
  b.label(`${years} ${years === 1 ? 'year' : 'years'}`, [x + 66, y, h - 1], 1);
}

/** Education: a microscope. */
function microscope(b: Bench) {
  b.plate(150, 138);
  const y = -14;
  b.prism(soften([[-30, y + 44], [-34, y - 34], [34, y - 34], [30, y + 44]], 10), TOP, TOP + 11, 'mid', { bevel: 1.6 });
  // Lamp, and the light it sends up.
  b.lathe([[0, TOP + 11], [15, TOP + 11], [15, TOP + 15], [11, TOP + 18], [11, TOP + 21], [8, TOP + 21], [8, TOP + 19], [0, TOP + 20.5]], 'hi', { y: y + 20 });
  // The limb: one curved piece, from the foot up and over.
  b.inside([0, y, TOP + 11], [0, 1, 0], [0, 0, 1], [1, 0, 0], () => {
    const outer: V2[] = [[-32, 0], [-34, 40], [-30, 76], [-20, 98], [2, 110], [18, 110]];
    const inner: V2[] = [[18, 96], [4, 94], [-8, 82], [-14, 62], [-16, 36], [-12, 0]];
    const curve = (list: V2[]) => list.flatMap((p, i) => {
      if (i + 1 >= list.length) return [p];
      const [a, c, d] = [list[Math.max(0, i - 1)], list[i + 1], list[Math.min(list.length - 1, i + 2)]];
      return range(5, (k): V2 => {
        const t = k / 5;
        return [0, 1].map((n) => 0.5 * (2 * p[n] + (c[n] - a[n]) * t + (2 * a[n] - 5 * p[n] + 4 * c[n] - d[n]) * t * t + (3 * p[n] - a[n] - 3 * c[n] + d[n]) * t ** 3)) as V2;
      });
    });
    b.prism([...curve(outer), ...curve(inner)], -9, 9, 'mid', { bevel: 1 });
  });
  for (const [h, r, long] of [[34, 11, 9], [34, 6.5, 14], [52, 5, 6]]) {
    for (const s of [-1, 1]) b.inside([s * 9, y - 24, TOP + h], [0, 1, 0], [0, 0, 1], [s, 0, 0], () => {
      b.round(0, 0, r, 0, long, 'hi', 0.8);
      b.knurl(0, 0, r, 1, long - 1, Math.round(r * 4));
    });
  }
  // Stage, slide and clips.
  const st = TOP + 48;
  b.slab(0, y - 10, 16, 14, st - 12, st, 'mid', 1);
  b.prism(plan(0, y + 19, 60, 50, 5), st, st + 5, 'mid', { bevel: 0.8, holes: [circle(0, y + 20, 7, 24)] });
  b.slab(0, y + 20, 44, 14, st + 5, st + 6.4, 'lit', 0.6);
  b.ring(0, y + 20, 4.5, st + 6.5, 'hi');
  for (const s of [-1, 1]) {
    b.round(s * 24, y + 2, 2.4, st + 5, st + 8, 'mid');
    b.slab(s * 20, y + 11, 3, 20, st + 7, st + 8, 'hi', 0.8);
  }
  b.round(0, y + 20, 11, st - 12, st - 2, 'mid', 0.8);
  // Turret and its three objectives.
  const head = TOP + 107;
  b.lathe([[0, head - 14], [13, head - 13], [17, head - 7], [17, head - 1], [0, head - 1]], 'hi', { y: y + 20 });
  b.knurl(0, y + 20, 17, head - 6.5, head - 1.5, 44);
  b.lathe([[0, st + 11], [2.4, st + 11], [4.4, st + 17], [6, st + 18], [6, head - 13], [0, head - 13]], 'lit', { y: y + 20, sides: 24 });
  for (const s of [-1, 1]) {
    b.inside([s * 9, y + 14, head - 10], [0.82, 0, s * 0.57], [0, 1, 0], [s * 0.57, 0, -0.82], () => {
      b.lathe([[0, 0], [5, 0], [5, 13], [3, 17], [1.8, 20], [0, 20]], 'mid', { sides: 20 });
      b.ring(0, 0, 5.1, 9, 'mid', 20);
    });
  }
  // The head, and the eyepiece leaning back to the viewer.
  b.round(0, y + 20, 14, head, head + 15, 'mid', 1.4);
  b.inside([0, y + 22, head + 12], [1, 0, 0], [0, 0.82, -0.57], [0, 0.57, 0.82], () => {
    b.lathe([[0, 0], [8, 0], [8, 30], [10.5, 32], [10.5, 40], [9, 42], [6, 42], [6, 40], [0, 40]], 'hi', { sides: 28 });
    b.ring(0, 0, 8.1, 8, 'mid', 28);
    b.ring(0, 0, 8.1, 24, 'mid', 28);
    b.knurl(0, 0, 10.5, 33, 39, 32);
  });
}

/** Education: a burst of rays from a hub, held on a stand. */
function burst(b: Bench) {
  b.plate(132, 112);
  const y = -8;
  const middle = TOP + 108;
  b.lathe([[0, TOP], [27, TOP], [27, TOP + 4], [21, TOP + 7], [8, TOP + 11], [5, TOP + 18], [5, TOP + 48], [8, TOP + 50], [8, TOP + 56], [5, TOP + 58], [3, TOP + 72], [3, middle - 14]], 'mid', { y });
  b.knurl(0, y, 8, TOP + 50.5, TOP + 55.5, 26);
  for (let i = 0; i < 6; i++) b.screw(Math.cos((i / 6) * TAU) * 24, y + Math.sin((i / 6) * TAU) * 24, TOP + 4, 1.4);
  b.knob([0, y + 5, TOP + 34], 5, 7);
  b.turning(0.14, 0, y);
  const r = 16;
  b.lathe(range(17, (i): V2 => {
    const a = -Math.PI / 2 + (i / 16) * Math.PI;
    return [Math.cos(a) * r, middle + Math.sin(a) * r];
  }), 'hi', { y });
  const count = 170;
  for (let i = 0; i < count; i++) {
    const up = 1 - ((i + 0.5) / count) * 1.84;
    const out = Math.sqrt(1 - up * up);
    const a = i * 2.39996;
    const d: V3 = [Math.cos(a) * out, Math.sin(a) * out, up];
    const far = 54 + 7 * Math.sin(i * 1.7);
    const on = (t: number): V3 => [d[0] * t, y + d[1] * t, middle + d[2] * t];
    b.line([on(r), on(far)], 'lo');
    const u = unit(cross(d, [0.3, 0.2, 0.9]));
    const v = cross(d, u);
    // Each ends in a small bead.
    const bead = (t: number, w: number, k: number): V3 => {
      const [c, s] = [Math.cos((k / 3) * TAU) * w, Math.sin((k / 3) * TAU) * w];
      const p = on(t);
      return [p[0] + u[0] * c + v[0] * s, p[1] + u[1] * c + v[1] * s, p[2] + u[2] * c + v[2] * s];
    };
    for (let k = 0; k < 3; k++) for (const end of [far - 2, far + 2.4]) b.blade([bead(far, 1.5, k), bead(far, 1.5, k + 1), on(end), on(end)], 0.7);
  }
  b.still();
}

/** Projects: a phone taken apart along two rails: back, battery and board, screen, glass. */
function phone(b: Bench) {
  b.plate(158, 146);
  for (const x of [-26, 26]) {
    b.slab(x, -8, 6, 112, TOP, TOP + 5, 'mid', 1, 0.6);
    for (const y of [-58, 42]) b.slab(x, y, 11, 7, TOP, TOP + 9, 'mid', 1.4, 0.6);
  }
  const W = 66;
  const H = 136;
  const layer = (y: number, thick: number, tone: Tone, draw: () => void) => {
    for (const x of [-26, 26]) {
      b.slab(x, y, 12, 12, TOP + 5, TOP + 10, 'mid', 1.4, 0.6);
      b.screw(x, y + 3.4, TOP + 10, 1.2);
    }
    b.upright([0, y - thick / 2, TOP + 10 + H / 2], () => {
      b.prism(plan(0, 0, W, H, 11, 6), 0, thick, tone, { bevel: 0.7 });
      b.inside([0, 0, thick], [1, 0, 0], [0, 1, 0], [0, 0, 1], draw);
    });
  };
  layer(-52, 5, 'mid', () => {
    b.line(plan(0, 0, W - 5, H - 5, 9, 6).map(([p, q]): V3 => [p, q, 0.1]), 'lo', true);
    b.ring(0, -6, 17, 0.1, 'lo');
    b.slab(-17, 48, 24, 26, 0, 3, 'mid', 6, 0.6);
    for (const q of [54, 42]) b.round(-17, q, 4.4, 3, 5, 'hi', 0.5);
  });
  layer(-20, 3, 'mid', () => {
    b.slab(12, -8, 30, 76, 0, 4, 'hi', 3, 0.7);
    b.line([[2, 22, 4.1], [22, 22, 4.1]], 'lo');
    b.slab(-19, 0, 20, 112, 0, 1.6, 'mid', 2);
    for (const [q, s] of [[38, 14], [16, 11], [-4, 13], [-28, 9]]) b.slab(-19, q, s, s, 1.6, 4, 'mid', 1, 0.4);
    for (let i = 0; i < 6; i++) b.slab(-26 + (i % 2) * 14, -42 - Math.floor(i / 2) * 5, 5, 2.6, 1.6, 3, 'lo', 0.4);
    b.slab(12, 48, 28, 20, 0, 3.4, 'mid', 3, 0.5);
    b.tube([[2, -48, 2], [2, -56, 2], [-10, -56, 2]], 1.2, 'mid', 8);
    b.round(16, -57, 6, 0, 3.4, 'mid', 0.5);
  });
  layer(34, 3, 'lit', () => {
    b.line(plan(0, 0, W - 6, H - 6, 8, 6).map(([p, q]): V3 => [p, q, 0.1]), 'mid', true);
    b.slab(0, 57, 18, 5, 0, 0.8, 'mid', 2.4);
    for (let i = 0; i < 3; i++) {
      b.slab(0, 34 - i * 31, 50, 26, 0, 1.6, 'hi', 4, 0.4);
      b.slab(-16, 34 - i * 31, 12, 12, 1.6, 2.6, 'hi', 3);
      b.line([[-5, 38 - i * 31, 1.7], [15 + (i % 2) * 5, 38 - i * 31, 1.7]], 'hi');
      b.line([[-5, 31 - i * 31, 1.7], [9, 31 - i * 31, 1.7]], 'mid');
    }
    b.line([[-10, -61, 0.2], [10, -61, 0.2]], 'hi');
  });
}

/** Projects: a page held in a frame, its panels standing off it, clamped at both sides. */
function windowFrame(b: Bench) {
  b.plate(196, 112);
  const y = -12;
  for (const x of [-78, 78]) {
    b.slab(x, y, 18, 30, TOP, TOP + 7, 'mid', 2, 1);
    for (const s of [-1, 1]) b.screw(x, y + s * 11, TOP + 7, 1.7);
    b.slab(x, y, 8, 11, TOP + 7, TOP + 150, 'mid', 1.4);
    b.slab(x, y, 11, 14, TOP + 150, TOP + 154, 'mid', 2, 0.8);
    for (const h of [44, 122]) {
      b.slab(x * 0.95, y + 1, 18, 17, TOP + h, TOP + h + 11, 'mid', 2, 0.8);
      b.knob([x, y + 9.5, TOP + h + 5.5], 4.4, 5);
    }
  }
  b.upright([0, y - 3, TOP + 86], () => {
    b.prism(plan(0, 0, 138, 108, 7, 6), 0, 6, 'lit', { bevel: 1 });
    b.slab(0, 43, 130, 13, 6, 8, 'hi', 3, 0.4);
    for (const x of [-58, -51, -44]) b.round(x, 43, 2.3, 8, 9.4, 'hi');
    b.slab(8, 43, 74, 7, 8, 9, 'mid', 3);
    // A picture with its hills, lines of text, a button, three cards.
    b.slab(-31, 10, 60, 44, 6, 9, 'hi', 3, 0.5);
    b.prism([[-57, -8], [-42, 13], [-33, 2], [-22, 18], [-5, -8]], 9, 10.6, 'mid');
    b.round(-13, 23, 4.4, 9, 10.6, 'hi');
    for (const [i, w] of [50, 56, 38].entries()) b.slab(8 + w / 2, 27 - i * 8, w, 3.4, 6, 7.6, 'mid', 1.4);
    b.slab(22, -4, 28, 10, 6, 10, 'lit', 4, 0.6);
    for (let i = 0; i < 3; i++) {
      b.slab(-42 + i * 42, -35, 37, 26, 6, 8.6, 'hi', 3, 0.5);
      b.slab(-51 + i * 42, -30, 10, 9, 8.6, 9.6, 'mid', 2);
      b.line([[-42 + i * 42, -30, 8.7], [-28 + i * 42, -30, 8.7]], 'mid');
      b.line([[-56 + i * 42, -42, 8.7], [-34 + i * 42, -42, 8.7]], 'lo');
    }
  });
  b.tube([[58, y - 6, TOP + 50], [58, y - 22, TOP + 48], [58, y - 26, TOP + 2], [96, y - 26, TOP + 2]], 1.7, 'mid', 8);
}

type Spot = { key: string; x: number; y: number; side: -1 | 1; delay: number; years: number; scale: number };

/** Where each machine stands: beside its section, a job's beside the job. */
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
    ...at('education-right', 'education', 0.62, 1, 0, 0.95),
    ...at('projects-left', 'projects', 0.55, -1),
    ...at('projects-right', 'projects', 0.98, 1, -34, 0.78)
  ];
}

/** Stands every machine at its section. */
export function buildAnatomy(lines: Lines, solids: Solids, scan: Scan, phoneSize: boolean): Label[] {
  const edge = scan.width / 2 + scan.gutter;
  lines.spin = [0, 0, 0, 0];
  floor(lines, scan, edge, phoneSize);
  const bench = new Bench(lines, solids, phoneSize ? 0.58 : 1.02);
  const machines: Record<string, (spot: Spot) => void> = {
    'intro-left': () => keySwitch(bench),
    'intro-right': () => minar(bench),
    github: () => drum(bench, scan.days),
    product: () => mark(bench),
    stickers: () => ball(bench),
    ember: () => burner(bench),
    blossom: () => wheel(bench),
    pixels: () => progress(bench),
    'stack-left': () => boards(bench),
    'stack-right': () => cooler(bench),
    job: ({ years }) => gauge(bench, years),
    'education-left': () => microscope(bench),
    'education-right': () => burst(bench),
    'projects-left': () => phone(bench),
    'projects-right': () => windowFrame(bench)
  };
  for (const spot of spots(scan, edge, phoneSize)) {
    bench.place(spot, spot.key.startsWith('projects') ? 0.34 : 0.5);
    machines[spot.key](spot);
  }
  return bench.labels;
}
