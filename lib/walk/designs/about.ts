import * as THREE from 'three';
import { COLORS, extrude, mesh, solid, stroke, svgShapes } from '../kit';
import { type AboutContent, NUQTY } from '../stops/about';
import { type Layout, StopSet } from '../stops/set';
import { chrome, cream, hoop, line, rod, still, wire, words } from './parts';

type Shape = AboutContent['items'][number]['shape'];

const white = () => solid({ color: '#f2f2f5', edge: '#ffffff', metal: 0.1, rough: 0.4 });

/** The three items' signs as flat shapes, `size` high, their middle at the origin. */
function sign(shape: Shape, size: number): THREE.Shape[] {
  if (shape === 'nuqty') return svgShapes(NUQTY, size).shapes.map((s) => moved(s, -size / 2));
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
function moved(shape: THREE.Shape, y: number) {
  const { shape: outline, holes } = shape.extractPoints(10);
  const up = (p: THREE.Vector2) => new THREE.Vector2(p.x, p.y + y);
  const out = new THREE.Shape(outline.map(up));
  out.holes.push(...holes.map((h) => new THREE.Path(h.map(up))));
  return out;
}

/** One of the three signs made solid, its middle at the origin. */
const icon = (shape: Shape, size: number, depth = size * 0.26) => {
  const m = mesh(extrude(sign(shape, size), depth, size * 0.018, 10), shape === 'nuqty' ? cream() : white());
  m.geometry.translate(0, 0, -depth / 2);
  return m;
};
const social = (path: string, size: number, depth = size * 0.24) => {
  const m = mesh(extrude(svgShapes([path], size).shapes.map((s) => moved(s, -size / 2)), depth, size * 0.012, 8), white());
  m.geometry.translate(0, 0, -depth / 2);
  return m;
};
/** Half as high as `sign` draws each shape, so it can stand on the ground. */
const half = (shape: Shape) => (shape === 'mail' ? 0.42 : 0.5);

/** The three signs themselves, big and bare on the ground, with the social ones as a row in front. */
export class Signs extends StopSet {
  pitch: number;

  constructor({ title, items, keys }: AboutContent, { portrait }: Layout) {
    super();
    this.pitch = portrait ? 0.3 : 0.17;
    items.forEach((item, i) => {
      const size = portrait ? 3.1 : 4;
      const lift = portrait ? 1.3 + (2 - i) * 4.6 : 2;
      const piece = this.piece(i, portrait ? 0 : (i - 1) * 7.6);
      const m = icon(item.shape, size * (item.shape === 'mail' ? 1.05 : 1));
      m.position.y = lift + size * half(item.shape) * (item.shape === 'mail' ? 1.05 : 1);
      m.rotation.y = portrait ? -0.25 : (1 - i) * 0.22;
      const under = line(item.line, 0.58, { color: COLORS.ink });
      under.position.y = lift - 0.85;
      piece.add(m, under);
      this.thing(item.id, m, [m]);
    });
    const gap = portrait ? 1.7 : 1.75;
    const row = this.piece(3, portrait ? 0 : 7.6 - gap * 1.1, portrait ? 5 : 7);
    keys.forEach((key, i) => {
      const m = social(key.path, 0.95);
      m.position.set((i - (keys.length - 1) / 2) * gap, 0.475, 0);
      row.add(m);
      this.thing(key.id, m, [m]);
    });
    const { word, width } = words(title, 1.5);
    this.piece(4, portrait ? 0 : -9.6 + width / 2, portrait ? 9.8 : 7).add(word);
  }
}

/** Set like a poster, every line as wide as the next, and laid out on the ground. */
export class Poster extends StopSet {
  pitch: number;

  constructor({ title, items, keys }: AboutContent, { portrait }: Layout) {
    super();
    this.pitch = portrait ? 1.15 : 1.08;
    const wide = portrait ? 10 : 17;
    const rows: { id: string; text: string }[] = items.flatMap((item) => {
      const cut = item.line.lastIndexOf(' ');
      return portrait && item.line.length > 16 ? [{ id: item.id, text: item.line.slice(0, cut) }, { id: item.id, text: item.line.slice(cut + 1) }] : [{ id: item.id, text: item.line }];
    });
    let z = 0;
    const gap = portrait ? 0.6 : 0.65;
    const lay = (m: THREE.Mesh, high: number) => {
      m.rotation.x = -Math.PI / 2;
      m.position.z = z + high;
    };
    const top = line(title, portrait ? 0.7 : 0.75, { lying: true, align: 'left' });
    top.position.set(-wide / 2, 0.03, -0.85);
    const bodies = new Map<string, { group: THREE.Group; meshes: THREE.Mesh[] }>();
    rows.forEach(({ id, text }, i) => {
      // As high as makes it exactly `wide`; short lines come out big.
      const size = wide / words(text, 1).width;
      const { word } = words(text, size, 0.32, id === 'product' ? cream() : white());
      word.geometry.translate(0, 0, 0.16);
      const drop = /[gjpqy]/.test(text) ? size * 0.26 : 0;
      lay(word, size);
      z += size + drop + gap;
      const piece = this.piece(i);
      if (!i) piece.add(top);
      const own = bodies.get(id) ?? { group: new THREE.Group(), meshes: [] };
      if (!own.meshes.length) piece.add(own.group);
      own.group.add(word);
      own.meshes.push(word);
      bodies.set(id, own);
    });
    bodies.forEach(({ group, meshes }, id) => this.thing(id, group, meshes));
    const piece = this.piece(4);
    const size = portrait ? 1.25 : 1.3;
    const marks = keys.map((key) => {
      const m = social(key.path, size, 0.28);
      m.geometry.translate(0, 0, 0.14);
      m.geometry.computeBoundingBox();
      return { key, m, wide: m.geometry.boundingBox!.max.x * 2 };
    });
    const free = (wide - marks.reduce((sum, m) => sum + m.wide, 0)) / (marks.length - 1);
    let x = -wide / 2;
    for (const { key, m, wide: w } of marks) {
      lay(m, size / 2);
      m.position.x = x + w / 2;
      x += w + free;
      piece.add(m);
      this.thing(key.id, m, [m]);
    }
    const middle = (z + size) / 2;
    for (const p of this.pieces) p.group.parent!.position.z -= middle;
  }
}

/** Everything on two thin rings round the title, the big ones further out. */
export class Orbits extends StopSet {
  pitch: number;
  private rings: { group: THREE.Group; riders: THREE.Object3D[]; speed: number }[] = [];
  private time = 0;
  private still = still();

  constructor({ title, items, keys }: AboutContent, { portrait }: Layout) {
    super();
    this.pitch = portrait ? 0.78 : 0.52;
    const metal = chrome();
    const { word } = words(title, portrait ? 1.2 : 1.7);
    word.position.y = 1;
    this.piece(0).add(word);
    /** `count` things share the ring evenly, the first at angle `start`; it leaves `gap` open on both sides of each. */
    const ring = (order: number, r: number, y: number, count: number, start: number, gap: number) => {
      const piece = this.piece(order);
      const group = new THREE.Group();
      group.position.y = y;
      const share = (Math.PI * 2) / count;
      for (let i = 0; i < count; i++) group.add(hoop(r, 0.045, metal, Math.PI / 2 - start + i * share + gap, share - gap * 2));
      piece.add(group);
      const riders: THREE.Object3D[] = [];
      this.rings.push({ group, riders, speed: order % 2 ? 0.09 : -0.07 });
      return (i: number, m: THREE.Object3D) => {
        const a = start + i * share;
        const rider = new THREE.Group();
        rider.position.set(Math.sin(a) * r, 0, Math.cos(a) * r);
        rider.add(m);
        group.add(rider);
        riders.push(rider);
      };
    };
    const inner = ring(1, portrait ? 3.5 : 5.4, 1.6, keys.length, 0, portrait ? 0.2 : 0.17);
    keys.forEach((key, i) => {
      const m = social(key.path, portrait ? 0.8 : 0.95);
      inner(i, m);
      this.thing(key.id, m, [m]);
    });
    const outer = ring(2, portrait ? 5.7 : 9.6, 2.4, items.length, portrait ? Math.PI : Math.PI / 3, 0.32);
    items.forEach((item, i) => {
      // Each fills a gap in its ring, with its name under it.
      const size = portrait ? 1.8 : 2.3;
      const m = icon(item.shape, size);
      m.position.y = 0.4;
      const body = new THREE.Group();
      const under = line(item.line, portrait ? 0.5 : 0.54, { color: COLORS.ink });
      under.position.y = -size * half(item.shape) - 0.2;
      body.add(m, under);
      // The longest name goes to the back, where a narrow screen has room for it.
      outer(i, body);
      this.thing(item.id, m, [m]);
    });
  }

  update(away: number, dt: number, lit: string | null, pressed: string | null) {
    super.update(away, dt, lit, pressed);
    if (this.still) return;
    // They swing round and back a little way, and always face the front.
    this.time += dt;
    for (const { group, riders, speed } of this.rings) {
      group.rotation.y = Math.sin(this.time * 0.35) * speed * 2.4;
      for (const rider of riders) rider.rotation.y = -group.rotation.y;
    }
  }
}

/** A mobile: everything hangs from thin arms in balance, and sways. */
export class Mobile extends StopSet {
  pitch: number;
  private arms: { group: THREE.Group; phase: number; far: number }[] = [];
  private time = 0;
  private still = still();

  constructor({ title, items, keys }: AboutContent, { portrait }: Layout) {
    super();
    this.pitch = portrait ? 0.08 : 0.07;
    const metal = chrome();
    // It comes down from above.
    const piece = this.piece(0, 0, 0, -45);
    const v = (x: number, y: number) => new THREE.Vector3(x, y, 0);
    /** An arm hung at its middle from (x, y) of `on`. What hangs from its ends is added to the group it gives back. */
    const arm = (on: THREE.Object3D, x: number, y: number, drop: number, left: number, right: number, far = 0.1) => {
      const group = new THREE.Group();
      group.position.set(x, y, 0);
      const bend = 0.5;
      group.add(rod(v(0, 0), v(0, -drop), 0.022, metal));
      group.add(wire(new THREE.CatmullRomCurve3([v(-left, -drop - bend), v(-left / 2, -drop - bend * 0.22), v(0, -drop), v(right / 2, -drop - bend * 0.22), v(right, -drop - bend)]), 0.05, metal));
      on.add(group);
      this.arms.push({ group, phase: this.arms.length * 1.7, far });
      return { group, y: -drop - bend };
    };
    const hang = (on: THREE.Object3D, x: number, y: number, drop: number, item: AboutContent['items'][number], size: number) => {
      const group = new THREE.Group();
      group.position.set(x, y, 0);
      const m = icon(item.shape, size);
      const top = size * half(item.shape);
      // The middle stroke of the code sign and the dot of Nuqty's are what the thread holds.
      m.position.y = -drop - top;
      const under = line(item.line, portrait ? 0.46 : 0.5, { color: COLORS.ink });
      under.position.y = -drop - top * 2 - 0.6;
      group.add(rod(v(0, 0), v(0, -drop - 0.08), 0.022, metal), m, under);
      on.add(group);
      this.arms.push({ group, phase: this.arms.length * 1.7, far: 0.16 });
      this.thing(item.id, m, [m]);
    };
    const row = (on: THREE.Object3D, x: number, y: number, drop: number) => {
      const gap = portrait ? 1.45 : 1.5;
      const wide = ((keys.length - 1) / 2) * gap;
      const { group } = arm(on, x, y, drop, wide, wide, 0.12);
      keys.forEach((key, i) => {
        const at = (i - (keys.length - 1) / 2) * gap;
        const from = -drop - 0.5 * (Math.abs(at) / wide) ** 1.9;
        const long = -drop - 1.25 - from;
        const m = social(key.path, 0.85);
        m.position.set(at, from + long - 0.42, 0);
        group.add(rod(v(at, from), v(at, from + long), 0.018, metal), m);
        this.thing(key.id, m, [m]);
      });
    };
    // The thread it all hangs from goes up out of sight.
    const thread = rod(v(0, 0), v(0, 40), 0.022, metal);
    thread.position.y = portrait ? 18.5 : 12.6;
    thread.userData.unframed = true;
    piece.add(thread);
    const [code, nuqty, mail] = items;
    if (portrait) {
      const high = 18.5;
      const top = arm(piece, 0, high, 1, 2.9, 2.7, 0.05);
      hang(top.group, -2.9, top.y, 0.9, code, 2.4);
      const next = arm(top.group, 2.7, top.y, 5.2, 4.4, 0.5);
      hang(next.group, 0.5, next.y, 0.8, nuqty, 2.4);
      hang(next.group, -4.4, next.y, 1.8, mail, 2.4);
      row(top.group, 0.3, -1, 12.6);
    } else {
      const high = 12.6;
      const top = arm(piece, 0, high, 1.1, 6.6, 5.4, 0.05);
      hang(top.group, -6.6, top.y, 1.5, code, 2.7);
      const next = arm(top.group, 5.4, top.y, 1.1, 4.1, 3.4);
      hang(next.group, -4.1, next.y, 0.6, nuqty, 2.7);
      hang(next.group, 3.4, next.y, 1.4, mail, 2.7);
      row(top.group, -1.9, -1.12, 7.6);
    }
    const { word } = words(title, 1.4);
    this.piece(1, portrait ? 0 : -8.2, portrait ? 2 : 2.5).add(word);
  }

  update(away: number, dt: number, lit: string | null, pressed: string | null) {
    super.update(away, dt, lit, pressed);
    if (this.still) return;
    this.time += dt;
    for (const { group, phase, far } of this.arms) group.rotation.y = Math.sin(this.time * 0.5 + phase) * far;
  }
}
