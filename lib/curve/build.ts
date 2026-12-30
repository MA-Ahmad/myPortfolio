import { BufferAttribute, BufferGeometry, ShapePath, ShapeUtils, type Shape, Vector2 } from 'three';
import GLYPHS from './glyphs.json';
import type { Box, Day, Letter, Solid } from './scan';
import { thingId } from './things';

/** Collects triangles in page space: x from the sheet's middle, y down the page, z off the sheet. */
export class Triangles {
  position: number[] = [];
  uv: number[] = [];
  shade: number[] = [];
  seed: number[] = [];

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
    return geometry;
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
    return geometry;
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
  const seed = [solid.cy, (solid.x / (half * 2)) * 0.8, id] as const;
  // The foot doesn't answer to the pointer: a hovered piece grows out of what it stands on, and never
  // comes away from it to show its own print underneath.
  const foot = [seed[0], seed[1], -1] as const;
  const list = rows(solid, solid.r);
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
}

const HEIGHTS = [0, 2.5, 5, 9, 14];

export function addDay(into: Triangles, day: Day, half: number, id: number) {
  const top = HEIGHTS[day.level] ?? 0;
  if (!top) return;
  const seed = [day.y + day.h / 2, (day.x / (half * 2)) * 1.6, id] as const;
  const [x0, x1, y0, y1] = [day.x - half, day.x - half + day.w, day.y, day.y + day.h];
  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2;
  const quad = (corners: number[][], light: number, foot = 1) => {
    for (const k of [0, 1, 2, 0, 2, 3]) {
      const [x, y, z] = corners[k];
      into.vertex(x, y, z, cx, cy, light * (z === 0 ? foot : 1), 1, seed);
    }
  };
  quad([[x0, y0, top], [x0, y1, top], [x1, y1, top], [x1, y0, top]], 1);
  quad([[x0, y1, top], [x0, y1, 0], [x1, y1, 0], [x1, y1, top]], 0.66, 0.6);
  quad([[x1, y1, top], [x1, y1, 0], [x1, y0, 0], [x1, y0, top]], 0.4, 0.6);
  quad([[x0, y0, top], [x0, y0, 0], [x0, y1, 0], [x0, y1, top]], 0.5, 0.6);
}

/** The heights days stand at, tallest first. */
export const DAY_HEIGHTS = HEIGHTS.toReversed();

export const dayHeight = (day: Day) => HEIGHTS[day.level] ?? 0;

/** Stands an outline up: a white top, and walls shaded by the way they face. */
function extrude(
  into: Triangles,
  shape: Shape,
  place: (p: Vector2) => [number, number],
  top: number,
  seed: readonly number[],
  depth = 1
) {
  const { shape: outer, holes } = shape.extractPoints(5);
  const contours = [outer, ...holes].map((points) => {
    const clean = points.filter((p, i) => i === 0 || p.distanceTo(points[i - 1]) > 1e-5);
    if (clean.length > 1 && clean[0].distanceTo(clean[clean.length - 1]) < 1e-5) clean.pop();
    return clean;
  });
  const all = contours.flat();
  for (const face of ShapeUtils.triangulateShape(contours[0], contours.slice(1))) {
    for (const i of face) {
      const [x, y] = place(all[i]);
      into.vertex(x, y, top, 0, 0, 1, 0, seed);
    }
  }
  contours.forEach((points, index) => {
    const placed = points.map(place);
    let area = 0;
    placed.forEach(([ax, ay], i) => {
      const [bx, by] = placed[(i + 1) % placed.length];
      area += ax * by - bx * ay;
    });
    // Outlines turn one way and holes the other, whatever the font did.
    const out = (area > 0 ? 1 : -1) * (index === 0 ? 1 : -1);
    placed.forEach(([ax, ay], i) => {
      const [bx, by] = placed[(i + 1) % placed.length];
      const length = Math.hypot(bx - ax, by - ay) || 1;
      const light = depth * wallLight((out * (by - ay)) / length, (-out * (bx - ax)) / length);
      const corners = [[ax, ay, top], [ax, ay, 0], [bx, by, 0], [bx, by, top]];
      for (const k of [0, 1, 2, 0, 2, 3]) {
        const [x, y, z] = corners[k];
        into.vertex(x, y, z, 0, 0, light * (z === 0 ? 0.7 : 1), 0, seed);
      }
    });
  });
}

const shapesOf = new Map<string, Shape[]>();
function glyph(char: string): Shape[] {
  let shapes = shapesOf.get(char);
  if (!shapes) {
    shapes = parse((GLYPHS as Record<string, string>)[char] ?? '');
    shapesOf.set(char, shapes);
  }
  return shapes;
}

/** Outlines come with y up, filled where they turn clockwise, as TrueType draws them. */
function parse(data: string): Shape[] {
  const path = new ShapePath();
  for (const [, op, rest] of data.matchAll(/([MLQC])([^MLQC]*)/g)) {
    const n = rest.trim().split(/[ ,]+/).map(Number);
    if (op === 'M') path.moveTo(n[0], n[1]);
    else if (op === 'L') path.lineTo(n[0], n[1]);
    else if (op === 'Q') path.quadraticCurveTo(n[0], n[1], n[2], n[3]);
    else path.bezierCurveTo(n[0], n[1], n[2], n[3], n[4], n[5]);
  }
  return data ? path.toShapes() : [];
}

export function addLetter(into: Triangles, letter: Letter, half: number) {
  const seed = [letter.cy, (letter.x / (half * 2)) * 1.4, -1] as const;
  for (const shape of glyph(letter.char)) {
    extrude(into, shape, (p) => [letter.x - half + p.x * letter.size, letter.baseline - p.y * letter.size], letter.lift, seed, 0.5);
  }
}

/** The MA mark, from the faces of its drawing on the page, with a fine line round its top. */
export function addMark(into: Triangles, lines: Lines, faces: string[], view: { x: number; y: number; w: number }, box: Box, half: number, lift: number) {
  const k = box.w / view.w;
  faces.forEach((face, i) => {
    const n = face.match(/-?[\d.]+/g)!.map(Number);
    const path = new ShapePath();
    // Turned over like a glyph, so the same outline reader takes it.
    path.moveTo(n[0], -n[1]);
    for (let j = 2; j < n.length; j += 2) path.lineTo(n[j], -n[j + 1]);
    const place = (p: Vector2): [number, number] => [(p.x - view.x) * k + box.x - half, (-p.y - view.y) * k + box.y];
    const seed = [box.y + box.h / 2, i * 0.35, -1];
    lines.seed = seed;
    for (const shape of path.toShapes()) {
      extrude(into, shape, place, lift, seed);
      const outline = shape.getPoints().map((p) => [...place(p), lift]);
      lines.path(outline, true, 0.42);
      outline.forEach(([x, y]) => lines.segment([x, y, 0], [x, y, lift], 0.22));
    }
  });
}

/** The product's logo as it lies on its card: about its own middle, y up the page, in the page's pixels. */
export type ModelParts = {
  position: Float32Array;
  normal: Float32Array;
  light: Float32Array;
  /** Its middle on the page (x from the sheet's middle, z up from it), the middle of its card, and how wide it is. */
  x: number;
  y: number;
  z: number;
  cy: number;
  size: number;
};
const MODEL_DEPTH = 30;

/** Reads the one mesh out of the product's own .glb, sized for its card. */
export function readModel(file: ArrayBuffer, box: Box, half: number, card: Solid): ModelParts {
  const view = new DataView(file);
  const jsonLength = view.getUint32(12, true);
  const json = JSON.parse(new TextDecoder().decode(new Uint8Array(file, 20, jsonLength)));
  const body = 20 + jsonLength + 8;
  const read = (index: number) => {
    const accessor = json.accessors[index];
    const from = body + (json.bufferViews[accessor.bufferView].byteOffset ?? 0) + (accessor.byteOffset ?? 0);
    const size = accessor.type === 'SCALAR' ? 1 : 3;
    const slice = file.slice(from, from + accessor.count * size * 4);
    return accessor.componentType === 5126 ? new Float32Array(slice) : new Uint32Array(slice);
  };
  const mesh = json.meshes[0].primitives[0];
  const points = read(mesh.attributes.POSITION);
  const normals = read(mesh.attributes.NORMAL);
  const index = read(mesh.indices);
  const { min, max } = json.accessors[mesh.attributes.POSITION];
  const size = Math.min(box.w, box.h) * 0.56;
  const scale = size / Math.max(max[0] - min[0], max[1] - min[1]);
  const [mx, my] = [(min[0] + max[0]) / 2, (min[1] + max[1]) / 2];
  const position = new Float32Array(index.length * 3);
  const normal = new Float32Array(index.length * 3);
  const light = new Float32Array(index.length);
  index.forEach((i, k) => {
    const [nx, ny, nz] = [normals[i * 3], normals[i * 3 + 1], normals[i * 3 + 2]];
    const up = points[i * 3 + 1] - my;
    position.set([(points[i * 3] - mx) * scale, up * scale, ((points[i * 3 + 2] - min[2]) / (max[2] - min[2]) - 0.5) * MODEL_DEPTH], k * 3);
    normal.set([nx, ny, nz], k * 3);
    light[k] = nz > 0.7 ? 0.14 + 0.1 * (0.5 - up / (max[1] - min[1])) : 0.09 + 0.2 * Math.max(0, -ny) - 0.03 * nx;
  });
  return { position, normal, light, x: box.x - half + box.w / 2, y: box.y + box.h / 2, z: card.top + MODEL_DEPTH / 2, cy: card.cy, size };
}

export function addModel(into: Triangles, { position, light, x, y, z, cy }: ModelParts, id: number) {
  const seed = [cy, 0.5, id] as const;
  light.forEach((shade, k) => into.vertex(x + position[k * 3], y - position[k * 3 + 1], z + position[k * 3 + 2], 0, 0, shade, 0, seed));
}
