import * as THREE from 'three';
import { COLORS, stroke, svgShapes } from '../kit';
import { type AboutContent, NUQTY } from '../stops/about';
import { type Layout, StopSet } from '../stops/set';
import { type Finish, cast, line, metal, words } from './parts';

type Shape = AboutContent['items'][number]['shape'];

/** The three items' signs as flat shapes, `size` high, their middle at the origin. */
function sign(shape: Shape, size: number): THREE.Shape[] {
  if (shape === 'nuqty') return svgShapes(NUQTY, size).shapes.map((s) => moved(s, -size / 2, size * 0.05));
  if (shape === 'code') {
    const k = size / 16.8;
    const at = (x: number, y: number): [number, number] => [(x - 12) * k, (12 - y) * k];
    return [
      [at(18, 17), at(22.6, 12), at(18, 7)],
      [at(6, 7), at(1.4, 12), at(6, 17)],
      [at(14.4, 3.6), at(9.6, 20.4)]
    ].map((line) => stroke(line as [number, number][], size * 0.125));
  }
  // An envelope: its outline and the fold of its flap.
  const [w, h, t] = [size * 0.62, size * 0.42, size * 0.05];
  const frame = new THREE.Shape([new THREE.Vector2(-w, -h), new THREE.Vector2(w, -h), new THREE.Vector2(w, h), new THREE.Vector2(-w, h)]);
  frame.holes.push(
    new THREE.Path([new THREE.Vector2(-w + t * 2, -h + t * 2), new THREE.Vector2(-w + t * 2, h - t * 4.2), new THREE.Vector2(0, -h * 0.18), new THREE.Vector2(w - t * 2, h - t * 4.2), new THREE.Vector2(w - t * 2, -h + t * 2)]),
    new THREE.Path([new THREE.Vector2(-w + t * 4, h - t * 2), new THREE.Vector2(w - t * 4, h - t * 2), new THREE.Vector2(0, h * 0.14)])
  );
  return [frame];
}
/** `crumbs`: leave out holes smaller than this, like the dots in GitHub's tail, which are only specks this small. */
function moved(shape: THREE.Shape, y: number, crumbs = 0) {
  const { shape: outline, holes } = shape.extractPoints(10);
  const up = (p: THREE.Vector2) => new THREE.Vector2(p.x, p.y + y);
  const out = new THREE.Shape(outline.map(up));
  const big = (h: THREE.Vector2[]) => new THREE.Box2().setFromPoints(h).getSize(new THREE.Vector2()).length() >= crumbs;
  out.holes.push(...holes.filter(big).map((h) => new THREE.Path(h.map(up))));
  return out;
}

/** The metals to choose from, in the order of `names.ts`. */
export const FINISHES: Finish[] = [
  { color: '#ececf2', rough: 0.12 },
  { color: '#85858f', rough: 0.2 },
  { color: '#d2d2d9', rough: 0.45, brushed: 0.35 }
];
/** How high each sign is, so that all three look equally big. */
const HIGH: Record<Shape, number> = { code: 2.9, nuqty: 2.7, mail: 2.2 };

/** The three signs in metal, each over its name, with the title and the social ones as a row in front. */
export class Signs extends StopSet {
  pitch: number;

  constructor({ title, items, keys }: AboutContent, { portrait }: Layout, finish: Finish) {
    super();
    this.pitch = portrait ? 0.3 : 0.17;
    const step = 6;
    const foot = 1.5;
    const pieces = items.map((item, i) => {
      const lift = portrait ? foot + (2 - i) * 4.3 : foot;
      const piece = this.piece(i, portrait ? 0 : (i - 1) * step);
      const high = HIGH[item.shape];
      const m = cast(sign(item.shape, high), 0.62, 0.075, metal(finish, high));
      // All three stand on one middle line.
      m.position.y = lift + 1.45;
      m.rotation.y = portrait ? -0.25 : (1 - i) * 0.2;
      const under = line(item.line, portrait ? 0.52 : 0.44, { color: COLORS.ink });
      under.position.y = lift - 0.6;
      piece.add(m, under);
      this.thing(item.id, m, [m]);
      return piece.parent!;
    });
    const edge = step + 2.35;
    const gap = portrait ? 1.5 : 1.4;
    const size = portrait ? 0.86 : 0.78;
    const row = this.piece(3, portrait ? 0 : edge - (gap * (keys.length - 1) + size) / 2, portrait ? 4.8 : 6);
    keys.forEach((key, i) => {
      const shapes = svgShapes([key.path], size).shapes.map((s) => moved(s, -size / 2));
      // Small, and finely cut: more rounding than this closes up the thin parts.
      const m = cast(shapes, 0.2, 0.005, metal(finish, size));
      m.position.set((i - (keys.length - 1) / 2) * gap, size / 2 + 0.02, 0);
      row.add(m);
      this.thing(key.id, m, [m]);
    });
    const { word, width } = words(title, portrait ? 1.45 : 1.2, 0.4, metal(finish, 2.4));
    const name = this.piece(4, portrait ? 0 : -edge + width / 2, portrait ? 9 : 6);
    name.add(word);

    // On the curved walks the camera goes on through the middle, and they part for it.
    if (portrait) pieces.forEach((p, i) => this.door(i % 2 ? 1 : -1, p));
    else {
      this.door(-1, pieces[0], pieces[1]);
      this.door(1, pieces[2]);
    }
  }
}
