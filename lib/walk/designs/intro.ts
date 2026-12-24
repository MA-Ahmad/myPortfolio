import * as THREE from 'three';
import { COLORS, advance, block, extrude, label, lettering, mesh, solid } from '../kit';
import type { IntroContent } from '../stops/intro';
import { type Layout, StopSet } from '../stops/set';
import { bars, coin, ink, markLetters, steel, type Bar } from './parts';

/** The M and the A carry a beam with the name on it: a gate the walk goes through. */
export class Gate extends StopSet {
  pitch: number;

  constructor({ name, role }: IntroContent, avatar: THREE.Texture, { portrait }: Layout) {
    super();
    this.pitch = portrait ? 0.16 : 0.13;
    const tall = portrait ? 5.2 : 5.6;
    const { m, a } = markLetters(tall, 2.2);
    const open = portrait ? 2.4 : 4.6;
    const wide = m.width + open + a.width;
    m.group.position.x = -wide / 2 + m.width / 2;
    a.group.position.x = wide / 2 - a.width / 2;
    const legs = this.piece(0);
    legs.add(m.group, a.group);
    this.thing('intro', m.group, m.group.children as THREE.Mesh[]);

    const [first, last] = name.split(' ');
    const lines = portrait ? [last, first] : [name];
    const size = portrait ? 1.75 : 1.5;
    const high = size * 1.5 * lines.length + 0.5;
    const long = Math.max(wide + 1, ...lines.map((line) => lettering(line, size, 0.5).width + 1.4));
    const beam = this.piece(1);
    const slab = mesh(block(long, high, 2.7, 0.08), solid());
    slab.position.y = tall;
    beam.add(slab);
    const words = new THREE.Group();
    lines.forEach((line, i) => {
      const { geometry, width } = lettering(line, size, 0.5);
      const word = mesh(geometry, ink());
      word.position.set(-width / 2, tall + size * 0.5 + i * size * 1.5, 1.33);
      words.add(word);
    });
    beam.add(words);
    this.thing('name', words, [...(words.children as THREE.Mesh[]), slab]);

    // The avatar stands in the middle of the beam.
    const r = portrait ? 2.3 : 2;
    const face = coin(r, 0.6, 0.26, avatar);
    face.group.position.set(0, tall + high + r + 0.12, -0.3);
    const foot = mesh(block(r * 1.7, 0.45, 1.3), solid());
    foot.position.y = tall + high;
    const top = this.piece(2);
    top.add(foot, face.group);
    this.thing('avatar', face.group, face.parts);

    const step = this.piece(3, 0, 3.4);
    const sill = mesh(block(long, portrait ? 0.95 : 0.7, 1.5), solid());
    const line = label(role, { size: portrait ? 0.6 : 0.42, color: COLORS.soft });
    line.position.set(0, portrait ? 0.475 : 0.35, 0.76);
    step.add(sill, line);
  }
}

/** Letters five cells wide and seven high. */
const CELLS: Record<string, string[]> = {
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
  H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
  M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
  U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110']
};

/** A field of low blocks, like a contributions graph, where the tall ones spell the name. */
export class NameInBlocks extends StopSet {
  pitch: number;
  private corners: THREE.Vector3[];

  constructor({ name, role }: IntroContent, avatar: THREE.Texture, { portrait }: Layout) {
    super();
    this.pitch = 1;
    const lines = name.toUpperCase().split(' ');
    const step = 0.44;
    const columns = Math.max(...lines.map((l) => l.length)) * 6 + 1;
    const rows = lines.length * 9 + 1;
    const hash = (x: number, z: number) => {
      const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453;
      return s - Math.floor(s);
    };
    const list: Bar[] = [];
    const free = { x: ((columns - 1) / 2) * step - 3.2, z: 4.4 * step + 0.15 };
    for (let row = 0; row < rows; row++) {
      for (let column = 0; column < columns; column++) {
        const x = (column - (columns - 1) / 2) * step;
        const z = (row - (rows - 1) / 2) * step;
        const line = Math.floor(row / 9);
        const letter = CELLS[lines[line]?.[Math.floor((column - 1) / 6)]];
        const on = letter?.[(row % 9) - 1]?.[(column - 1) % 6] === '1' && column > 0;
        // The avatar's plate lies where the shorter word leaves room.
        if (!portrait && !on && line === 1 && column > lines[1].length * 6 + 1) continue;
        const h = hash(column, row);
        list.push(on ? { x, z, h: 0.52 + h * 0.12, level: 4 } : { x, z, h: 0.12 + (h > 0.7 ? (h - 0.7) * 0.4 : 0), level: h > 0.86 ? 1 : 0 });
      }
    }
    const field = bars(list, step * 0.86, step * 0.86);
    this.piece(0, 0, 0, 1.6).add(field);
    const half = { x: (columns / 2) * step, z: (rows / 2) * step };
    this.corners = [-1, 1].flatMap((x) => [-1, 1].flatMap((z) => [0, 1.3].map((y) => new THREE.Vector3(x * half.x, y * 0.5, z * half.z))));

    const r = portrait ? 4.4 : 1.9;
    const plate = coin(r, 0.7, r * 0.1, avatar);
    plate.group.rotation.x = -Math.PI / 2 + 0.3;
    // On a tall screen it has the room above the name.
    if (portrait) plate.group.position.set(0, 1.4, -half.z - r - 0.9);
    else plate.group.position.set(free.x, 0.62, free.z + 0.1);
    const place = this.piece(1);
    place.add(plate.group);
    this.thing('avatar', plate.group, plate.parts);

    const kerb = this.piece(2, 0, half.z + 0.75);
    const front = mesh(block(half.x * 2, 0.8, 1.1), solid());
    const line = label(role, { size: portrait ? 0.62 : 0.52, color: COLORS.soft, align: 'left' });
    line.rotation.x = -Math.PI / 2;
    line.position.set(-half.x + 0.35, 0.805, 0);
    kerb.add(front, line);
  }

  protected extraPoints() {
    return this.corners;
  }
}

/** The desk the work is done at: a laptop with the mark on its screen, a mug, and the name in front. */
export class Desk extends StopSet {
  pitch: number;

  constructor({ name, role }: IntroContent, avatar: THREE.Texture, { portrait }: Layout) {
    super();
    this.pitch = portrait ? 0.56 : 0.34;
    const laptop = this.piece(0, portrait ? 0 : -1.6, 0);
    const w = 10.4;
    const deep = 6.4;
    const shell = solid({ color: '#2a2a31', metal: 0.8, rough: 0.34 });
    const base = mesh(block(w, 0.42, deep, 0.12), shell);
    base.position.z = 1.2;
    const keys: THREE.Mesh[] = [];
    const cap = solid({ color: '#121215', metal: 0.3, rough: 0.5 });
    const pitch = 0.66;
    for (let row = 0; row < 5; row++) {
      // The last row is the space bar with a few keys on both sides.
      const widths = row === 4 ? [1, 1, 1, 1.4, 5, 1.4, 1, 1, 1] : row === 2 ? [1.7, ...Array(10).fill(1), 1.7] : Array(14).fill(1);
      const total = widths.reduce((x, y) => x + y, 0) * pitch;
      let x = -total / 2;
      for (const width of widths) {
        const key = mesh(block(width * pitch - 0.1, 0.13, pitch - 0.1, 0.05, 2), cap);
        key.position.set(x + (width * pitch) / 2, 0.4, -1.1 + row * pitch);
        x += width * pitch;
        keys.push(key);
      }
    }
    const pad = mesh(block(3.4, 0.05, 1.5, 0.02), solid({ color: '#202026', metal: 0.6, rough: 0.4 }));
    pad.position.set(0, 0.41, 3.2);
    laptop.add(base, ...keys, pad);

    const lid = new THREE.Group();
    lid.position.set(0, 0.42, -1.95);
    lid.rotation.x = -0.2;
    const tall = 6.6;
    const back = mesh(block(w, tall, 0.32, 0.1), shell);
    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(w - 0.6, tall - 0.6),
      new THREE.MeshStandardMaterial({ color: '#0b0b0f', roughness: 0.35, metalness: 0.2 })
    );
    screen.position.set(0, tall / 2, 0.165);
    lid.add(back, screen);
    const { m, a } = markLetters(2.9, 0.5, 0.24);
    const gap = 0.45;
    const wide = m.width + gap + a.width;
    m.group.position.set(-wide / 2 + m.width / 2, 2.15, 0.42);
    a.group.position.set(wide / 2 - a.width / 2, 2.15, 0.42);
    const prompt = label('$ whoami', { size: 0.42, color: COLORS.soft, align: 'left' });
    prompt.position.set(-w / 2 + 0.75, tall - 0.8, 0.17);
    const answer = label(role, { size: 0.42, align: 'left' });
    answer.position.set(-w / 2 + 0.75, 1.15, 0.17);
    const cursor = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.46), new THREE.MeshBasicMaterial({ color: '#d4d4d8' }));
    cursor.position.set(-w / 2 + 0.95 + role.length * 0.212, 1.15, 0.17);
    lid.add(m.group, a.group, prompt, answer, cursor);
    laptop.add(lid);
    this.thing('intro', laptop, [back, base, ...(m.group.children as THREE.Mesh[]), ...(a.group.children as THREE.Mesh[])]);

    // The avatar as a framed coin on the desk, and a mug.
    const beside = this.piece(1, portrait ? 3 : 6.4, portrait ? 7.4 : -0.6);
    const r = portrait ? 1.7 : 2.1;
    const face = coin(r, 0.5, 0.24, avatar);
    face.group.position.y = r + 0.22;
    face.group.rotation.set(-0.12, -0.22, 0);
    const foot = mesh(block(r * 1.5, 0.35, 1.4), solid());
    foot.rotation.y = -0.22;
    beside.add(foot, face.group);
    this.thing('avatar', face.group, face.parts);

    const cup = this.piece(1, portrait ? -2.6 : 8.9, portrait ? 7.6 : 3);
    const wall = [
      new THREE.Vector2(0, 0), new THREE.Vector2(0.78, 0), new THREE.Vector2(0.86, 0.08), new THREE.Vector2(0.88, 1.72),
      new THREE.Vector2(0.84, 1.8), new THREE.Vector2(0.76, 1.8), new THREE.Vector2(0.72, 1.72), new THREE.Vector2(0.72, 1.4), new THREE.Vector2(0, 1.4)
    ];
    const lathe = (points: THREE.Vector2[]) => {
      const geometry = new THREE.LatheGeometry(points, 48);
      const at = geometry.getAttribute('position');
      // The rim is its bright edge.
      geometry.setAttribute('edge', new THREE.BufferAttribute(Float32Array.from({ length: at.count }, (_, i) => (at.getY(i) > 1.73 ? 1 : 0)), 1));
      return geometry;
    };
    const mug = mesh(lathe(wall), solid({ color: '#1c1c21', metal: 0.2, rough: 0.35 }));
    const ear = new THREE.TorusGeometry(0.46, 0.12, 12, 32, Math.PI);
    ear.setAttribute('edge', new THREE.BufferAttribute(new Float32Array(ear.getAttribute('position').count), 1));
    const handle = mesh(ear, solid({ color: '#1c1c21', metal: 0.2, rough: 0.35 }));
    handle.rotation.z = -Math.PI / 2;
    handle.position.set(0.86, 0.92, 0);
    cup.add(mug, handle);

    const lines = portrait ? name.split(' ').reverse() : [name];
    const size = portrait ? 1.5 : 1.15;
    const words = lines.map((line) => lettering(line, size, 0.45));
    const front = this.piece(2, 0, portrait ? 13.4 : 7);
    const letters = new THREE.Group();
    words.forEach(({ geometry, width }, i) => {
      const word = mesh(geometry, ink());
      word.position.set(-width / 2, i * size * 1.4, 0);
      letters.add(word);
    });
    front.add(letters);
    this.thing('name', letters, letters.children as THREE.Mesh[]);
  }
}

/** One great minted coin: the avatar in the middle, the name and the role struck round its rim. */
export class Coin extends StopSet {
  pitch: number;

  constructor({ name, role }: IntroContent, avatar: THREE.Texture, { portrait }: Layout) {
    super();
    this.pitch = portrait ? 0.3 : 0.12;
    const r = 5.4;
    const inner = 3.25;
    const stand = this.piece(0);
    const great = coin(r, 1.1, 0.3, avatar, inner);
    const body = new THREE.Group();
    body.add(great.group);
    const letters: THREE.Mesh[] = [];
    // Words follow the rim: `over` runs along the top, the other along the bottom, both upright to read.
    const strike = (text: string, size: number, over: boolean, loose: number) => {
      const glyphs = text.split('').map((letter) => ({ letter, wide: advance(letter, size) + loose }));
      const total = glyphs.reduce((sum, g) => sum + g.wide, 0);
      const at = (inner + 0.14 + r - 0.3) / 2;
      const radius = over ? at - size / 2 : at + size / 2;
      let along = -total / 2;
      const material = over ? ink() : solid({ color: '#8b8b95', edge: '#ffffff', rough: 0.4, metal: 0.3 });
      for (const { letter, wide } of glyphs) {
        const turn = (along + wide / 2) / at;
        along += wide;
        if (letter === ' ') continue;
        const { geometry, width } = lettering(letter, size, 0.3);
        geometry.translate(-width / 2, 0, 0);
        const m = mesh(geometry, material);
        const angle = over ? Math.PI / 2 - turn : -Math.PI / 2 + turn;
        m.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 1.08);
        m.rotation.z = over ? -turn : turn;
        letters.push(m);
      }
    };
    strike(name.toUpperCase(), 0.8, true, 0.1);
    strike(role.toUpperCase(), 0.54, false, 0.09);
    body.add(...letters);
    // A dot between the two words on either side, as on real coins.
    for (const side of [-1, 1]) {
      const dot = mesh(extrude(new THREE.Shape().absarc(0, 0, 0.17, 0, Math.PI * 2, false), 0.22, 0.04, 24), ink());
      const a = side > 0 ? -0.05 : Math.PI + 0.05;
      dot.position.set((Math.cos(a) * (inner + r - 0.16)) / 2, (Math.sin(a) * (inner + r - 0.16)) / 2, 1.08);
      body.add(dot);
    }
    body.position.set(0, r + 0.55, -0.55);
    body.rotation.y = -0.16;
    stand.add(body);
    this.thing('avatar', body, [...great.parts, ...letters]);

    // It rests between the M and the A.
    const { m, a } = markLetters(portrait ? 2.6 : 3.6, 1.5, 0.28);
    const out = portrait ? 3 : r + 0.6;
    const beside = this.piece(1, 0, portrait ? 8.4 : 1.6);
    m.group.position.x = -out - (portrait ? 0 : m.width / 2 - 0.6);
    a.group.position.x = out + (portrait ? 0 : a.width / 2 - 0.4);
    beside.add(m.group, a.group);
    this.thing('intro', m.group, m.group.children as THREE.Mesh[]);
    const cradle = mesh(
      extrude(new THREE.Shape().moveTo(-4, 0).lineTo(4, 0).lineTo(3.35, 1.45).absarc(0, r + 0.55, r + 0.02, -0.98, -Math.PI + 0.98, true).lineTo(-3.35, 1.45), 2.2, 0.06, 40),
      steel()
    );
    cradle.position.z = -1.3;
    stand.add(cradle);
  }
}
