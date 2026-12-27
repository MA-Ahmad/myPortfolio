import { BufferAttribute, BufferGeometry } from 'three';
import type { Box, Cut, Op, Solid } from './read';
import { thingId } from './things';

/** A piece, and its vertices from the first to the last. */
export type Run = { of: Op | Solid; from: number; to: number };

/** None of it belongs to a part of the page in motion, until it does (`Stage.act`). */
function owned(geometry: BufferGeometry, runs: Run[]) {
  geometry.setAttribute('act', new BufferAttribute(new Float32Array(geometry.attributes.position.count).fill(-1), 1));
  geometry.userData.runs = runs;
  return geometry;
}

/** Says of each piece which of the parts in motion it goes along with. */
export function assign(geometry: BufferGeometry, ownerOf: (piece: Op | Solid) => number) {
  const act = geometry.attributes.act as BufferAttribute;
  (act.array as Float32Array).fill(-1);
  for (const { of, from, to } of geometry.userData.runs as Run[]) (act.array as Float32Array).fill(ownerOf(of), from, to);
  act.needsUpdate = true;
}

/** Collects triangles in page space: x from the sheet's middle, y down the page, z off the sheet. */
export class Triangles {
  position: number[] = [];
  uv: number[] = [];
  shade: number[] = [];
  seed: number[] = [];
  /** Which vertices belong to which piece. */
  runs: Run[] = [];

  vertex(x: number, y: number, z: number, u: number, v: number, light: number, page: number, seed: readonly number[]) {
    this.position.push(x, y, z);
    this.uv.push(u, v);
    this.shade.push(light, page);
    this.seed.push(seed[0], seed[1], seed[2]);
  }

  geometry() {
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new BufferAttribute(new Float32Array(this.position), 3));
    geometry.setAttribute('uv', new BufferAttribute(new Float32Array(this.uv), 2));
    geometry.setAttribute('shade', new BufferAttribute(new Float32Array(this.shade), 2));
    geometry.setAttribute('seed', new BufferAttribute(new Float32Array(this.seed), 3));
    return owned(geometry, this.runs);
  }
}

/** Collects line segments in the same space. `seed` ties a line to the piece it moves with. */
export class Lines {
  position: number[] = [];
  alpha: number[] = [];
  seeds: number[] = [];
  spins: number[] = [];
  /** The spot a line turns about, how fast, and how far out it reaches (negative to sway); all zero if it stands still. */
  spin: readonly number[] = [0, 0, 0, 0];
  seed: readonly number[] = [-9999, 0, -1];
  strength = 1;
  private things = 0;
  runs: Run[] = [];

  /** What is drawn next belongs to a thing of its own (`things.ts`), standing at `y`. */
  thing(y: number, delay: number) {
    this.seed = [y, delay, thingId(this.things++)];
  }

  segment(a: readonly number[], b: readonly number[], alpha = 1) {
    // Long lines are cut up so they follow the bend.
    const cuts = Math.max(1, Math.ceil(Math.abs(b[1] - a[1]) / 40));
    for (let i = 0; i < cuts; i++) {
      for (const t of [i / cuts, (i + 1) / cuts]) {
        this.position.push(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t);
        this.alpha.push(alpha * this.strength);
        this.seeds.push(this.seed[0], this.seed[1], this.seed[2]);
        this.spins.push(this.spin[0], this.spin[1], this.spin[2], this.spin[3]);
      }
    }
  }

  path(points: readonly (readonly number[])[], closed = false, alpha = 1) {
    for (let i = 0; i + 1 < points.length; i++) this.segment(points[i], points[i + 1], alpha);
    if (closed) this.segment(points[points.length - 1], points[0], alpha);
  }

  geometry() {
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new BufferAttribute(new Float32Array(this.position), 3));
    geometry.setAttribute('alpha', new BufferAttribute(new Float32Array(this.alpha), 1));
    geometry.setAttribute('seed', new BufferAttribute(new Float32Array(this.seeds), 3));
    geometry.setAttribute('spin', new BufferAttribute(new Float32Array(this.spins), 4));
    return owned(geometry, this.runs);
  }
}

/** Light on a wall by the way it faces: brightest towards the viewer, dark on the right. */
const wallLight = (nx: number, ny: number) => 0.44 + 0.2 * ny - 0.18 * nx;

/** Rows down a rounded rectangle: where it starts and ends at each y, close together at its corners. */
function rows(box: Box, r: number) {
  const out: { y: number; inset: number }[] = [];
  const corner = r > 0.5 ? Math.max(4, Math.min(24, Math.ceil(r / 3))) : 0;
  for (let i = 0; i <= corner && corner; i++) {
    const a = (i / corner) * (Math.PI / 2);
    out.push({ y: r - r * Math.cos(a), inset: r - r * Math.sin(a) });
  }
  if (!corner) out.push({ y: 0, inset: 0 });
  const middle = box.h - 2 * r;
  const cuts = Math.max(1, Math.ceil(middle / 20));
  if (middle > 0.01) for (let i = 1; i <= cuts; i++) out.push({ y: r + (middle * i) / cuts, inset: 0 });
  for (let i = 1; i <= corner; i++) {
    const a = (i / corner) * (Math.PI / 2);
    out.push({ y: box.h - r + r * Math.sin(a), inset: r - r * Math.cos(a) });
  }
  return out;
}

export function addSolid(into: Triangles, lines: Lines, solid: Solid, half: number, id: number) {
  const seed = [solid.cy, solid.delay, id] as const;
  // The foot doesn't answer to the pointer: a hovered piece grows out of what it stands on, and never
  // comes away from it to show its own print underneath.
  const foot = [seed[0], seed[1], -1] as const;
  const list = rows(solid, solid.r);
  const [first, firstLine] = [into.position.length / 3, lines.position.length / 3];
  const x0 = solid.x - half;
  const x1 = x0 + solid.w;
  const { top, base } = solid;
  const cx = solid.x + solid.w / 2;
  const cy = solid.y + solid.h / 2;

  const outline: [number, number][] = [
    ...list.map(({ y, inset }): [number, number] => [x1 - inset, solid.y + y]),
    ...list.toReversed().map(({ y, inset }): [number, number] => [x0 + inset, solid.y + y])
  ];

  for (let i = 0; i + 1 < list.length; i++) {
    const a = list[i];
    const b = list[i + 1];
    const quad = [
      [x0 + a.inset, solid.y + a.y],
      [x0 + b.inset, solid.y + b.y],
      [x1 - b.inset, solid.y + b.y],
      [x1 - a.inset, solid.y + a.y]
    ];
    for (const k of [0, 1, 2, 0, 2, 3]) into.vertex(quad[k][0], quad[k][1], top, quad[k][0], quad[k][1], 1, 1, seed);
  }

  for (let i = 0; i < outline.length; i++) {
    const [ax, ay] = outline[i];
    const [bx, by] = outline[(i + 1) % outline.length];
    const length = Math.hypot(bx - ax, by - ay);
    if (length < 0.01) continue;
    const light = wallLight((by - ay) / length, -(bx - ax) / length);
    // The wall is coloured from just inside the edge, past any border drawn on it.
    const inX = (x: number) => x + Math.sign(cx - half - x) * Math.min(3, Math.abs(cx - half - x));
    const inY = (y: number) => y + Math.sign(cy - y) * Math.min(3, Math.abs(cy - y));
    const corners = [
      [ax, ay, top],
      [ax, ay, base],
      [bx, by, base],
      [bx, by, top]
    ];
    for (const k of [0, 1, 2, 0, 2, 3]) {
      const [x, y, z] = corners[k];
      into.vertex(x, y, z, inX(x), inY(y), light * (z === base ? 0.72 : 1), 1, z === base ? foot : seed);
    }
  }

  lines.seed = seed;
  const large = solid.top - solid.base > 5;
  const rim = (z: number, alpha: number) => lines.path(outline.map(([x, y]) => [x, y, z]), true, alpha);
  rim(top, large ? 0.42 : 0.3);
  if (large) {
    lines.seed = foot;
    rim(base, 0.2);
    lines.seed = seed;
    // Upright edges at the corners nearest the viewer.
    for (const x of [x0 + solid.r * 0.3, x1 - solid.r * 0.3]) {
      lines.segment([x, solid.y + solid.h - solid.r * 0.3, base], [x, solid.y + solid.h - solid.r * 0.3, top], 0.3);
    }
  }
  into.runs.push({ of: solid, from: first, to: into.position.length / 3 });
  lines.runs.push({ of: solid, from: firstLine, to: lines.position.length / 3 });
}

/** How many copies of a word stand one above the other: enough that they read as solid. */
const LAYERS = 9;
/** Room round each piece in its picture, for strokes that lean out of their box. */
const ROOM = 0.16;

/** Where a cut-out stands. */
export const roomOf = (cut: Cut) => cut.box ?? cut.op;

export type Placed = { cut: Cut; x: number; y: number; pad: number };
export type Packed = { items: Placed[]; w: number; h: number };

/** Sets a tile's cut-outs side by side in rows, for one picture to hold them all. */
export function pack(cuts: Cut[], widest: number): Packed {
  const items = cuts
    .map((cut) => ({ cut, x: 0, y: 0, pad: cut.op.kind === 'text' ? Math.ceil(cut.op.h * ROOM) + 2 : 2 }))
    .sort((a, b) => roomOf(b.cut).h - roomOf(a.cut).h);
  const w = Math.min(widest, Math.max(256, ...items.map((i) => roomOf(i.cut).w + i.pad * 2 + 2), Math.sqrt(items.reduce((sum, i) => sum + (roomOf(i.cut).w + i.pad * 2) * (roomOf(i.cut).h + i.pad * 2), 0)) * 1.3));
  let [x, y, row] = [1, 1, 0];
  for (const item of items) {
    const [iw, ih] = [roomOf(item.cut).w + item.pad * 2, roomOf(item.cut).h + item.pad * 2];
    if (x + iw + 1 > w && x > 1) [x, y, row] = [1, y + row + 1, 0];
    [item.x, item.y] = [x, y];
    x += iw + 1;
    row = Math.max(row, ih);
  }
  return { items, w: Math.ceil(w), h: Math.ceil(y + row + 1) };
}

/** The standing copies of each cut-out, lowest first so that they cover one another in turn. */
export function buildCuts(packed: Packed, half: number, idOf: (cut: Cut) => number, spanOf?: (cut: Cut) => number[]) {
  const spans: number[] = [];
  const position: number[] = [];
  const uv: number[] = [];
  const seed: number[] = [];
  const slab: number[] = [];
  const runs: Run[] = [];
  for (let layer = -1; layer < LAYERS; layer++) {
    const up = layer < 0 ? -1 : (layer + 1) / LAYERS;
    for (const { cut, x, y, pad } of packed.items) {
      const op = roomOf(cut);
      // It is only its print, over a soft shadow.
      const low = cut.low;
      if (cut.lift < 2.6 && !low && layer >= 0 && layer % 3 !== 2) continue;
      if (low && layer >= 0 && layer < LAYERS - 1) continue;
      const [x0, x1] = [op.x - pad - half, op.x + op.w + pad - half];
      const tall = op.h + pad * 2;
      const rows = Math.max(1, Math.ceil(tall / 22));
      const base = cut.on?.top ?? 0;
      const id = idOf(cut);
      const first = position.length / 3;
      for (let r = 0; r < rows; r++) {
        const [a, b] = [(tall * r) / rows, (tall * (r + 1)) / rows];
        for (const [px, py] of [[0, a], [0, b], [1, b], [0, a], [1, b], [1, a]]) {
          position.push(px ? x1 : x0, op.y - pad + py, cut.lift);
          uv.push((x + (px ? op.w + pad * 2 : 0)) / packed.w, (y + py) / packed.h);
          seed.push(cut.cy, cut.delay, id);
          slab.push(base, low ? (layer < 0 ? -2 : 2) : up);
          if (spanOf) spans.push(...spanOf(cut));
        }
      }
      runs.push({ of: cut.op, from: first, to: position.length / 3 });
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(position), 3));
  geometry.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2));
  geometry.setAttribute('seed', new BufferAttribute(new Float32Array(seed), 3));
  geometry.setAttribute('slab', new BufferAttribute(new Float32Array(slab), 2));
  if (spanOf) geometry.setAttribute('span', new BufferAttribute(new Float32Array(spans), 4));
  return owned(geometry, runs);
}
