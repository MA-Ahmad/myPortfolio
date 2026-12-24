import * as THREE from 'three';
import { block, extrude, label, lettering, mesh, solid, stroke, svgShapes } from '../kit';
import { type AboutContent, NUQTY } from '../stops/about';
import { type Layout, StopSet } from '../stops/set';
import { coin, ink, steel } from './parts';

type Shape = AboutContent['items'][number]['shape'];

const cream = () => solid({ color: '#d8d3c8', edge: '#fffaf0', metal: 0.15, rough: 0.42 });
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

/** A keycap `w` wide and `d` deep, narrower at the top. */
function cap(w: number, d: number, high: number, material: THREE.Material) {
  const geometry = block(w, high, d, 0.12);
  const at = geometry.getAttribute('position');
  for (let i = 0; i < at.count; i++) {
    const up = at.getY(i) / high;
    at.setX(i, at.getX(i) - Math.sign(at.getX(i)) * 0.16 * up);
    at.setZ(i, at.getZ(i) - Math.sign(at.getZ(i)) * 0.14 * up);
  }
  return mesh(geometry, material);
}
/** Lies on a top face, read from the front. */
const flat = (shapes: THREE.Shape[], depth: number, material: THREE.Material) => {
  const m = mesh(extrude(shapes, depth, 0.012, 8), material);
  m.rotation.x = -Math.PI / 2;
  return m;
};

/** One big keyboard: a wide key for each thing about me, a row of social keys, and a space bar. */
export class Keyboard extends StopSet {
  pitch: number;

  constructor({ title, items, keys }: AboutContent, { portrait }: Layout) {
    super();
    this.pitch = portrait ? 0.5 : 0.42;
    const metal = () => solid({ color: '#26262c', metal: 0.8, rough: 0.32 });
    const across = portrait ? 9.6 : 18.6;
    const rows = portrait ? [3.4, 3.4, 3.4, 1.9, 1.9] : [4.6, 2.1, 2.1];
    const gap = 0.16;
    const deep = rows.reduce((a, b) => a + b, 0) + 0.7;
    const board = this.piece(0);
    const tilt = new THREE.Group();
    tilt.rotation.x = 0.34;
    tilt.position.y = (Math.sin(0.34) * deep) / 2 + 0.35;
    const tray = mesh(block(across + 0.7, 0.7, deep, 0.14), solid());
    tray.position.y = -0.35;
    tilt.add(tray);
    board.add(tilt);
    // What holds it up at the back.
    const legs = mesh(block(across - 1, Math.sin(0.34) * deep - 0.3, 0.7), solid());
    legs.position.z = (-Math.cos(0.34) * deep) / 2 + 1;
    board.add(legs);

    let z = -deep / 2 + 0.35;
    const row = (index: number) => {
      const at = z + rows[index] / 2;
      z += rows[index];
      return at;
    };
    const put = (id: string, x: number, at: number, w: number, d: number, high: number, top: THREE.Object3D[], material = metal()) => {
      const key = new THREE.Group();
      key.position.set(x, 0.04, at);
      const body = cap(w - gap, d - gap, high, material);
      key.add(body, ...top);
      for (const t of top) t.position.y = high + 0.002;
      tilt.add(key);
      this.thing(id, key, [body, ...(top.filter((t) => 'isMesh' in t && !('text' in t)) as THREE.Mesh[])], true);
    };

    const big = (item: AboutContent['items'][number], x: number, at: number, w: number, d: number) => {
      const icon = flat(sign(item.shape, 1.9), 0.14, item.shape === 'nuqty' ? cream() : white());
      const words = label(item.line, { size: portrait ? 0.46 : 0.4, align: portrait ? 'left' : 'center' });
      words.rotation.x = -Math.PI / 2;
      if (portrait) {
        icon.position.set(-w / 2 + 1.75, 0, 0);
        words.position.set(-w / 2 + 3.3, 0, 0);
      } else {
        icon.position.z = -0.5;
        words.position.z = 1.35;
      }
      put(item.id, x, at, w, d, 0.95, [icon, words]);
    };
    if (portrait) items.forEach((item, i) => big(item, 0, row(i), across, rows[i]));
    else {
      const at = row(0);
      items.forEach((item, i) => big(item, (i - 1) * (across / 3), at, across / 3, rows[0]));
    }
    // In portrait the socials are a row of five; on a wide board Tab-like keys fill both ends.
    const at = row(portrait ? 3 : 1);
    const one = portrait ? across / keys.length : 2.6;
    keys.forEach((key, i) => {
      const { shapes } = svgShapes([key.path], 0.86);
      put(key.id, (i - (keys.length - 1) / 2) * one, at, one, rows[1] > 3 ? 1.9 : rows[1], 0.8, [flat(shapes.map((s) => moved(s, -0.43)), 0.08, white())]);
    });
    if (!portrait) {
      const side = (across - one * keys.length) / 2;
      for (const way of [-1, 1]) {
        const blank = cap(side - gap, rows[1] - gap, 0.8, metal());
        blank.position.set(way * (across / 2 - side / 2), 0.04, at);
        tilt.add(blank);
      }
    }
    // The space bar is lit, and says where you are.
    const last = row(portrait ? 4 : 2);
    const space = portrait ? across : 10.4;
    const { geometry, width } = lettering(title, 0.82, 0.12, 0.02);
    const word = mesh(geometry, solid({ color: '#18181b', edge: '#3f3f46', metal: 0.2, rough: 0.5 }));
    word.rotation.x = -Math.PI / 2;
    word.position.set(-width / 2, 0, 0.4);
    const bar = new THREE.Group();
    const body = cap(space - gap, rows[rows.length - 1] - gap, 0.8, solid({ color: '#dcdce0', edge: '#ffffff', metal: 0, rough: 0.45 }));
    word.position.y = 0.8;
    bar.add(body, word);
    bar.position.set(0, 0.04, last);
    tilt.add(bar);
    if (!portrait) {
      const side = (across - space) / 4;
      for (const n of [0, 1, 2, 3]) {
        const blank = cap(side - gap, rows[2] - gap, 0.8, metal());
        blank.position.set(n < 2 ? -across / 2 + side * (n + 0.5) : across / 2 - side * (n - 1.5), 0.04, last);
        tilt.add(blank);
      }
    }
  }
}

/** Three great medals standing in a groove, the social links as small ones in front. */
export class Medals extends StopSet {
  pitch: number;

  constructor({ title, items, keys }: AboutContent, { portrait }: Layout) {
    super();
    this.pitch = portrait ? 0.3 : 0.34;
    const r = portrait ? 2.5 : 2.55;
    const step = 6.2;
    items.forEach((item, i) => {
      // On a tall screen they stand one behind the other, the next higher than the last.
      const x = portrait ? 0 : (i - 1) * step;
      const lift = portrait ? (2 - i) * 6 : 0;
      const piece = this.piece(i, x, portrait ? (i - 1) * 2.6 : Math.abs(i - 1) * 0.9);
      const high = 1.1 + lift;
      const foot = mesh(block(portrait ? 6.6 : 5.6, high, 2.2), solid());
      const line = label(item.line, { size: portrait ? 0.5 : 0.4 });
      line.position.set(0, high - 0.55, 1.11);
      const medal = coin(r, 0.62, 0.24);
      const relief = mesh(extrude(sign(item.shape, r * 1.02), 0.3, 0.05, 10), item.shape === 'nuqty' ? cream() : white());
      relief.position.z = 0.55;
      const inside = mesh(extrude(ringOf(r - 0.42, r - 0.5), 0.06, 0.02, 64), medal.parts[0].material as THREE.Material);
      inside.position.z = 0.6;
      const body = new THREE.Group();
      body.add(medal.group, relief, inside);
      body.position.set(0, high + r - 0.32, -0.3);
      body.rotation.y = portrait ? 0 : (1 - i) * 0.2;
      piece.add(foot, line, body);
      this.thing(item.id, body, [...medal.parts, relief, foot]);
    });
    const gap = portrait ? 1.9 : 1.86;
    const rail = this.piece(3, portrait ? 0 : 3.5, portrait ? 11 : 7.4);
    const bench = mesh(block(gap * keys.length + 0.5, 0.42, 1.3), solid());
    rail.add(bench);
    keys.forEach((key, i) => {
      const small = coin(0.8, 0.26, 0.2);
      const icon = mesh(extrude(svgShapes([key.path], 0.8).shapes.map((s) => moved(s, -0.4)), 0.12, 0.008, 6), white());
      icon.position.z = 0.24;
      const body = new THREE.Group();
      body.add(small.group, icon);
      body.position.set((i - (keys.length - 1) / 2) * gap, 0.42 + 0.72, -0.13);
      body.rotation.x = -0.12;
      rail.add(body);
      this.thing(key.id, body, [...small.parts, icon]);
    });
    const { geometry, width } = lettering(title, portrait ? 1.6 : 1.5, 0.5);
    const word = mesh(geometry, ink());
    const name = this.piece(4, portrait ? -width / 2 : -step - 2.8, portrait ? 16.4 : 7.4);
    name.add(word);
  }
}
const ringOf = (outer: number, inner: number) => {
  const shape = new THREE.Shape().absarc(0, 0, outer, 0, Math.PI * 2, false);
  shape.holes.push(new THREE.Path().absarc(0, 0, inner, 0, Math.PI * 2, true));
  return shape;
};

/** Three small scenes: a laptop with code on it, the Nuqty mark being built from pixels, and a mailbox. */
export class Scenes extends StopSet {
  pitch: number;

  constructor({ title, items, keys }: AboutContent, { portrait }: Layout) {
    super();
    this.pitch = portrait ? 0.3 : 0.42;
    const wide = 5.7;
    const deep = 4.4;
    items.forEach((item, i) => {
      const piece = this.piece(i, portrait ? 0 : (i - 1) * 6.4, portrait ? (i - 1) * 4.5 : 0);
      // On a tall screen they go up like stairs.
      const high = 0.95 + (portrait ? (2 - i) * 6.2 : 0);
      const stand = mesh(block(wide, high, deep), solid());
      const line = label(item.line, { size: 0.42 });
      line.position.set(0, high - 0.475, deep / 2 + 0.01);
      const body = new THREE.Group();
      body.position.y = high;
      const solids = item.shape === 'code' ? this.laptop() : item.shape === 'nuqty' ? this.pixels() : this.mailbox();
      body.add(...solids);
      piece.add(stand, line, body);
      this.thing(item.id, body, [...solids, stand]);
    });
    const gap = portrait ? 1.5 : 1.7;
    const row = this.piece(3, portrait ? 0 : 5.4, portrait ? 9.6 : 6);
    keys.forEach((key, i) => {
      const cube = mesh(block(1.3, 0.75, 1.3, 0.1), solid({ color: '#26262c', metal: 0.8, rough: 0.32 }));
      const icon = flat(svgShapes([key.path], 0.74).shapes.map((s) => moved(s, -0.37)), 0.08, white());
      icon.position.y = 0.752;
      const body = new THREE.Group();
      body.add(cube, icon);
      // Tipped towards whoever reads them, with the front edge still on the ground.
      const tip = portrait ? 0.5 : 0.25;
      body.rotation.x = tip;
      body.position.set((i - (keys.length - 1) / 2) * gap, Math.sin(tip) * 0.65 - 0.02, 0);
      const back = mesh(block(1.2, Math.sin(tip) * 1.25, 0.4, 0.04), solid());
      back.position.set(body.position.x, 0, -0.42);
      row.add(body, back);
      this.thing(key.id, body, [cube, icon], true);
    });
    const { geometry, width } = lettering(title, 1.6, 0.5);
    this.piece(4, portrait ? -width / 2 : -9.2, portrait ? 15.6 : 6.3).add(mesh(geometry, ink()));
  }

  private laptop() {
    const shell = solid({ color: '#2a2a31', metal: 0.8, rough: 0.34 });
    const base = mesh(block(4.2, 0.22, 2.7, 0.08), shell);
    base.position.z = 0.45;
    const caps = solid({ color: '#0f0f12', metal: 0.3, rough: 0.5 });
    const keys = Array.from({ length: 4 }, (_, row) =>
      Array.from({ length: 11 }, (_, i) => {
        const key = mesh(block(0.28, 0.07, 0.28, 0.025, 2), caps);
        key.position.set((i - 5) * 0.34, 0.21, -0.38 + row * 0.34);
        return key;
      })
    ).flat();
    const lean = -0.2;
    const place = (m: THREE.Mesh, x: number, y: number, z: number) => {
      m.rotation.x = lean;
      m.position.set(x, 0.2 + y * Math.cos(lean) - z * Math.sin(lean), -0.85 + y * Math.sin(lean) + z * Math.cos(lean));
      return m;
    };
    const lid = place(mesh(block(4.2, 2.9, 0.2, 0.07), shell), 0, 0, 0);
    const glass = place(mesh(block(3.9, 2.55, 0.03, 0.01), solid({ color: '#0b0b0f', edge: '#26262c', rough: 0.35 })), 0, 0.18, 0.1);
    const code = mesh(extrude(sign('code', 1.5), 0.2, 0.03), white());
    place(code, 0, 1.45, 0.11);
    return [base, lid, glass, code, ...keys];
  }

  private pixels() {
    // The mark is drawn on a grid of six by seven, so it can be laid pixel by pixel.
    const on = (x: number, y: number) => (y < 2 ? x > 1 && x < 4 : y === 6 || (x === 0 && y > 2) || (x === 5 && y > 3));
    const size = 0.56;
    const paint = cream();
    const board = mesh(block(size * 6 + 0.7, size * 7 + 0.6, 0.35, 0.07), steel());
    board.position.z = -0.55;
    const dark = solid({ color: '#1f1f24', edge: '#4a4a52' });
    const cells = Array.from({ length: 42 }, (_, i) => {
      const [x, y] = [i % 6, Math.floor(i / 6)];
      const lit = on(x, y);
      const cell = mesh(block(size - 0.05, size - 0.05, lit ? 0.62 : 0.14, 0.03, 2), lit ? paint : dark);
      cell.position.set((x - 2.5) * size, 0.3 + (6 - y) * size + 0.02, -0.38 + (lit ? 0.31 : 0.07));
      return cell;
    });
    // The last two are still on their way.
    const loose = [0, 1].map((i) => {
      const cell = mesh(block(size - 0.05, size - 0.05, size - 0.05, 0.03, 2), paint);
      cell.position.set(2.15 + i * 0.05, i * (size - 0.04), 1.1 - i * 0.02);
      cell.rotation.y = 0.35 + i * 0.35;
      return cell;
    });
    return [board, ...cells, ...loose];
  }

  private mailbox() {
    const metal = steel();
    const post = mesh(block(0.42, 1.5, 0.42, 0.05), solid());
    const arch = new THREE.Shape().moveTo(-1, 0).lineTo(1, 0).lineTo(1, 1.1).absarc(0, 1.1, 1, 0, Math.PI, false);
    const box = mesh(extrude(arch, 2.9, 0.07, 24), metal);
    box.position.set(0, 1.45, -1.45);
    const small = new THREE.Shape().moveTo(-0.8, 0).lineTo(0.8, 0).lineTo(0.8, 1.08).absarc(0, 1.08, 0.8, 0, Math.PI, false);
    const door = mesh(extrude(small, 0.12, 0.03, 24), metal);
    door.position.set(0, 1.62, 1.44);
    const letter = mesh(extrude(sign('mail', 1.1), 0.1, 0.02), white());
    letter.position.set(0, 2.55, 1.55);
    const arm = mesh(block(0.12, 1.5, 0.22, 0.03), ink());
    arm.position.set(1.12, 2.4, 0.3);
    const flag = mesh(block(0.12, 0.62, 0.95, 0.03), ink());
    flag.position.set(1.12, 3.28, 0.66);
    const all = [post, box, door, letter, arm, flag];
    // Turned a little, so its side and flag show.
    for (const m of all) {
      m.scale.setScalar(1.18);
      m.position.multiplyScalar(1.18).applyAxisAngle(UP, -0.5);
      m.rotation.y = -0.5;
    }
    return all;
  }
}
const UP = new THREE.Vector3(0, 1, 0);

/** A signpost in the middle of the city: one arm for each thing, small signs for the social links. */
export class Signpost extends StopSet {
  pitch: number;

  constructor({ title, items, keys }: AboutContent, { portrait }: Layout) {
    super();
    this.pitch = portrait ? 0.12 : 0.1;
    const arms = this.piece(0);
    const high = 1.75;
    const step = 2.15;
    const low = 3.5;
    const tall = low + step * 3 + 0.4;
    const post = mesh(disc6(0.32, tall), steel());
    post.rotation.x = -Math.PI / 2;
    const foot = mesh(disc6(1.9, 0.5), solid());
    foot.rotation.x = -Math.PI / 2;
    const foot2 = mesh(disc6(1.2, 0.4), solid());
    foot2.rotation.x = -Math.PI / 2;
    foot2.position.y = 0.5;
    arms.add(post, foot, foot2);
    items.forEach((item, i) => {
      const way = i % 2 ? -1 : 1;
      const size = portrait ? 0.54 : 0.6;
      const wide = portrait ? 9.4 : 10.8;
      const back = portrait ? -4.4 : -2.4;
      const h = high / 2;
      // Pointed at the far end, notched at the near one.
      const outline = [[back, -h], [back + wide - 0.95, -h], [back + wide, 0], [back + wide - 0.95, h], [back, h]].map(([x, y]) => new THREE.Vector2(x * way, y));
      const arm = mesh(extrude(new THREE.Shape(way > 0 ? outline : outline.reverse()), 0.5, 0.07), solid());
      const icon = mesh(extrude(sign(item.shape, 1.12), 0.16, 0.025), item.shape === 'nuqty' ? cream() : white());
      icon.position.set((back + 1.15) * way, 0, 0.48);
      const line = label(item.line, { size, align: way > 0 ? 'left' : 'right' });
      line.position.set((back + 2.2) * way, 0, 0.51);
      const body = new THREE.Group();
      body.add(arm, icon, line);
      body.position.set(0, low + (2 - i) * step + high / 2, 0.3);
      body.rotation.y = way * (portrait ? 0.07 : 0.12);
      arms.add(body);
      this.thing(item.id, body, [arm, icon]);
    });
    const { geometry, width } = lettering(title, 1.45, 0.5);
    const word = mesh(geometry, ink());
    word.position.set(-width / 2, tall + 0.3, -0.25);
    const shelf = mesh(block(width + 0.7, 0.3, 1), solid());
    shelf.position.y = tall;
    arms.add(shelf, word);
    // Five small signs hang from a bar across the post.
    const gap = 1.62;
    const rod = mesh(block(gap * keys.length + 0.3, 0.2, 0.3, 0.05), steel());
    rod.position.set(0, low - 0.42, 0.5);
    arms.add(rod);
    keys.forEach((key, i) => {
      const plate = mesh(extrude(roundedSquare(1.36, 0.22), 0.3, 0.05), solid({ color: '#26262c', metal: 0.8, rough: 0.32 }));
      const icon = mesh(extrude(svgShapes([key.path], 0.72).shapes.map((s) => moved(s, -0.36)), 0.1, 0.012, 6), white());
      icon.position.z = 0.29;
      const body = new THREE.Group();
      body.add(plate, icon);
      body.position.set((i - (keys.length - 1) / 2) * gap, low - 1.16, 0.4);
      arms.add(body);
      this.thing(key.id, body, [plate, icon]);
    });
  }
}
const disc6 = (r: number, depth: number) => extrude(new THREE.Shape().absarc(0, 0, r, 0, Math.PI * 2, false), depth, 0.06, 48);
function roundedSquare(size: number, r: number) {
  const s = size / 2;
  return new THREE.Shape()
    .moveTo(-s + r, -s).lineTo(s - r, -s).absarc(s - r, -s + r, r, -Math.PI / 2, 0, false)
    .lineTo(s, s - r).absarc(s - r, s - r, r, 0, Math.PI / 2, false)
    .lineTo(-s + r, s).absarc(-s + r, s - r, r, Math.PI / 2, Math.PI, false)
    .lineTo(-s, -s + r).absarc(-s + r, -s + r, r, Math.PI, Math.PI * 1.5, false);
}
