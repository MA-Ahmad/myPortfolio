import * as THREE from 'three';
import { advance, extrude, lettering, mesh, solid, stroke } from '../kit';
import type { IntroContent } from '../stops/intro';
import { type Layout, StopSet } from '../stops/set';
import { chrome, hoop, ink, line, portrait as picture, still, words } from './parts';

/** The name in front, on one line or two, with the role under it. */
function signed(set: THREE.Group, { name, role }: IntroContent, size: number, tall: boolean) {
  const letters = new THREE.Group();
  const lines = tall ? name.split(' ').reverse() : [name];
  lines.forEach((text, i) => {
    const { word } = words(text, size);
    word.position.y = size * 0.72 + i * size * 1.42;
    letters.add(word);
  });
  const under = line(role, size * 0.4);
  under.position.y = size * 0.28;
  set.add(letters, under);
  return letters;
}

/** The avatar pushed out of a round of thousands of pins, as in a pin-art toy. */
export class PinPortrait extends StopSet {
  pitch: number;
  private rim: THREE.Vector3[];

  constructor(content: IntroContent, avatar: THREE.Texture, { portrait }: Layout) {
    super();
    this.pitch = portrait ? 0.14 : 0.12;
    const r = 4.5;
    const middle = r + (portrait ? 4.6 : 2.3);
    const face = this.piece(0, 0, 0, middle + r + 1);
    const pins = pinArt(avatar.image as CanvasImageSource, r);
    const body = new THREE.Group();
    body.add(pins);
    body.position.y = middle;
    body.rotation.y = -0.18;
    face.add(body);
    this.thing('avatar', body, [pins]);
    this.rim = [-1, 1].flatMap((x) => [-1, 1].map((y) => new THREE.Vector3(x * r, middle + y * r, 0)));
    const front = this.piece(1, 0, 4);
    this.thing('name', signed(front, content, portrait ? 1.5 : 1.35, portrait), []);
  }

  protected extraPoints() {
    return [...this.rim];
  }
}

/** Pins `size` apart in a round of radius `r`, each the colour of its spot and as far out as it lies within the figure. */
function pinArt(image: CanvasImageSource, r: number) {
  const across = 74;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = across;
  const paint = canvas.getContext('2d', { willReadFrequently: true })!;
  paint.imageSmoothingQuality = 'high';
  paint.drawImage(image, 0, 0, across, across);
  const { data } = paint.getImageData(0, 0, across, across);
  const at = (x: number, y: number) => (y * across + x) * 4;
  // The backdrop is one flat colour; whatever is far from it is the figure.
  const back = at(3, across >> 1);
  const figure = Float32Array.from({ length: across * across }, (_, i) => {
    const d = Math.hypot(data[i * 4] - data[back], data[i * 4 + 1] - data[back + 1], data[i * 4 + 2] - data[back + 2]);
    return d > 60 ? 1 : 0;
  });
  // How deep inside the figure each spot is, in pins: this swells it like a cushion.
  const deep = figure.map((v) => (v ? 99 : 0));
  for (const way of [1, -1]) {
    for (let n = 0; n < deep.length; n++) {
      const i = way > 0 ? n : deep.length - 1 - n;
      const x = i % across;
      for (const [near, far] of [[-1, 1], [-across, 1], [-across - 1, 1.41], [-across + 1, 1.41]]) {
        const j = i + near * way;
        const jx = j % across;
        if (j < 0 || j >= deep.length || Math.abs(jx - x) > 1) continue;
        deep[i] = Math.min(deep[i], deep[j] + far);
      }
    }
  }
  const step = (r * 2) / across;
  const spots: { x: number; y: number; out: number; color: THREE.Color }[] = [];
  for (let y = 0; y < across; y++) {
    for (let x = 0; x < across; x++) {
      const px = (x + 0.5 - across / 2) * step;
      const py = (across / 2 - y - 0.5) * step;
      if (Math.hypot(px, py) > r) continue;
      const i = y * across + x;
      const [red, green, blue] = [data[i * 4], data[i * 4 + 1], data[i * 4 + 2]];
      const light = (red * 0.3 + green * 0.59 + blue * 0.11) / 255;
      const swell = 1 - Math.exp(-deep[i] / 7);
      const color = figure[i] ? new THREE.Color().setRGB(red / 255, green / 255, blue / 255, THREE.SRGBColorSpace).multiplyScalar(1.5) : new THREE.Color('#2a2a30');
      spots.push({ x: px, y: py, out: figure[i] ? 0.35 + swell * 1.15 + light * 0.4 : 0, color });
    }
  }
  const thick = step * 0.46;
  const long = 1.5;
  // A pin: a flat round head with a soft edge, darker down its sides so each one stands out.
  const outline = [[0, long], [thick * 0.72, long], [thick, long - thick * 0.3], [thick, 0]].map(([x, y]) => new THREE.Vector2(x, y));
  const pin = new THREE.LatheGeometry(outline.reverse(), 10).rotateX(Math.PI / 2);
  const place = pin.getAttribute('position');
  const shade = new Float32Array(place.count * 3);
  for (let i = 0; i < place.count; i++) shade.fill(place.getZ(i) > long - thick * 0.5 ? 1 : 0.16, i * 3, i * 3 + 3);
  pin.setAttribute('color', new THREE.BufferAttribute(shade, 3));
  const all = new THREE.InstancedMesh(pin, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.05 }), spots.length);
  const m = new THREE.Matrix4();
  spots.forEach((s, i) => {
    all.setMatrixAt(i, m.makeTranslation(s.x, s.y, s.out - long));
    all.setColorAt(i, s.color);
  });
  all.castShadow = true;
  all.frustumCulled = false;
  all.userData.unframed = true;
  return all;
}

/** The avatar in the air, with the name going slowly round it. */
export class Halo extends StopSet {
  pitch: number;
  private round = new THREE.Group();
  private still = still();
  private corners: THREE.Vector3[];

  constructor({ name, role }: IntroContent, avatar: THREE.Texture, { portrait }: Layout) {
    super();
    this.pitch = portrait ? 0.2 : 0.16;
    const r = portrait ? 3.4 : 3.1;
    const middle = 5;
    const stand = this.piece(0);
    const face = picture(r, avatar, 0.35);
    face.group.position.y = middle;
    stand.add(face.group);
    this.thing('avatar', face.group, face.parts);

    // The same words twice, so the name is always coming round.
    const size = portrait ? 0.95 : 1.15;
    const text = `${name.toUpperCase()}  •  `.replace('•', '\u0000').repeat(2);
    const glyphs = text.split('').map((letter) => ({ letter, wide: letter === '\u0000' ? size * 0.5 : advance(letter, size) + size * 0.13 }));
    const total = glyphs.reduce((sum, g) => sum + g.wide, 0);
    const out = total / (Math.PI * 2);
    const material = ink();
    const letters: THREE.Mesh[] = [];
    const half = glyphs.slice(0, name.length).reduce((sum, g) => sum + g.wide, 0) / 2;
    let along = -half;
    for (const { letter, wide } of glyphs) {
      const a = (along + wide / 2) / out;
      along += wide;
      if (letter === ' ') continue;
      let m: THREE.Mesh;
      if (letter === '\u0000') {
        m = mesh(new THREE.SphereGeometry(size * 0.15, 24, 16), material);
        m.position.y = size / 2;
      } else {
        const { geometry, width } = lettering(letter, size, 0.3);
        m = mesh(geometry.translate(-width / 2, 0, -0.15), material);
      }
      m.position.x = Math.sin(a) * out;
      m.position.z = Math.cos(a) * out;
      m.rotation.y = a;
      m.userData.unframed = true;
      letters.push(m);
    }
    this.round.add(...letters);
    const tilt = new THREE.Group();
    tilt.position.y = middle - 0.7;
    tilt.rotation.set(0.2, 0, -0.1);
    const track = hoop(out, 0.035, chrome());
    track.position.y = -0.28;
    tilt.add(this.round, track);
    const ring = this.piece(1, 0, 0, 9);
    ring.add(tilt);
    this.thing('name', tilt, letters);
    this.corners = [-1, 1].flatMap((x) => [new THREE.Vector3(x * out, middle - 1.2, 0), new THREE.Vector3(x * out, middle + 1.4, 0)]);

    const under = line(role, portrait ? 0.68 : 0.62);
    this.piece(2, 0, out + 0.4).add(under);
  }

  protected extraPoints() {
    return [...this.corners];
  }

  update(away: number, dt: number, lit: string | null, pressed: string | null) {
    super.update(away, dt, lit, pressed);
    if (!this.still) this.round.rotation.y -= dt * 0.16;
  }
}

/** One long strip, folded into an M and an A. The avatar rests in the fold of the M. */
export class Fold extends StopSet {
  pitch: number;

  constructor(content: IntroContent, avatar: THREE.Texture, { portrait }: Layout) {
    super();
    this.pitch = portrait ? 0.4 : 0.24;
    const k = portrait ? 0.82 : 1;
    const high = 6.4 * k;
    const w = 0.62 * k;
    const points = [[-7.4, -0.3], [-6, high / k], [-3.4, 1.5], [-0.8, high / k], [1.3, 0.2], [4, high / k], [6.7, -0.3]].map(([x, y]) => [x * k, y * k] as [number, number]);
    const metal = solid({ color: '#cfcfd6', edge: '#ffffff', metal: 0.25, rough: 0.36 });
    const strip = mesh(extrude(stroke(points, w), 2.6 * k, 0.05), metal);
    strip.position.z = -1.3 * k;
    const bar = mesh(extrude(stroke([[2.35 * k, 2.1 * k], [5.65 * k, 2.1 * k]], w * 0.8), 2 * k, 0.05), metal);
    bar.position.z = -1 * k;
    const body = new THREE.Group();
    body.add(strip, bar);
    body.rotation.y = -0.28;
    const r = 1.45 * k;
    const face = picture(r, avatar, 0.4);
    face.group.position.set(-3.4 * k, 1.5 * k + r + 1.95 * k, 0.4 * k);
    body.add(face.group);
    this.piece(0).add(body);
    this.thing('intro', body, [strip, bar]);
    this.thing('avatar', face.group, face.parts);
    const front = this.piece(1, 0, portrait ? 13.5 : 9);
    this.thing('name', signed(front, content, portrait ? 1.35 : 1.15, portrait), []);
  }
}

/** The name drawn out far into the distance, with the avatar rising behind it. */
export class LongLetters extends StopSet {
  pitch: number;

  constructor({ name, role }: IntroContent, avatar: THREE.Texture, { portrait }: Layout) {
    super();
    this.pitch = portrait ? 0.3 : 0.26;
    const size = portrait ? 1.9 : 1.8;
    const long = 15;
    const lines = portrait ? name.split(' ').reverse() : [name];
    const letters = new THREE.Group();
    const lit: THREE.Mesh[] = [];
    const place = this.piece(1);
    lines.forEach((text, i) => {
      const material = ink();
      material.vertexColors = true;
      const { word } = words(text, size, long, material);
      // Bright at the front, going dark on the way back.
      const at = word.geometry.getAttribute('position');
      const shade = new Float32Array(at.count * 3);
      const facing = word.geometry.getAttribute('normal');
      for (let v = 0; v < at.count; v++) shade.fill(facing.getZ(v) > 0.3 ? 1.7 : at.getZ(v) > 0 ? 0.045 : 0.006, v * 3, v * 3 + 3);
      word.geometry.setAttribute('color', new THREE.BufferAttribute(shade, 3));
      word.position.set(0, size * 0.62 + i * size * 1.55, -long / 2);
      word.receiveShadow = false;
      lit.push(word);
      letters.add(word);
    });
    place.add(letters);
    this.thing('name', letters, lit);
    const r = portrait ? 5 : 5.2;
    const moon = this.piece(0, 0, -long - 1);
    const face = picture(r, avatar, 0.3);
    face.group.position.y = r + (portrait ? 3.4 : 0.6);
    moon.add(face.group);
    this.thing('avatar', face.group, face.parts);
    this.piece(2, 0, 0.2).add(line(role, portrait ? 0.62 : 0.56));
  }
}
