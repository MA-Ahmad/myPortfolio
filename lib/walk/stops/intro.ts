import * as THREE from 'three';
import { clamp, smooth } from '../motion';
import { line, words } from './parts';
import { type Layout, StopSet } from './set';

export type IntroContent = { name: string; role: string; avatar: string };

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

/** The avatar pushed out of a round of thousands of pins, as in a pin-art toy. For the camera to go through, the pins move out from the middle and leave a round way. */
export class Intro extends StopSet {
  pitch: number;
  eye: number;
  private rim: THREE.Vector3[];
  /** The way through the pins: where its middle is, and how wide it stands open. */
  private hole = { value: new THREE.Vector3() };
  private middle: number;

  constructor(content: IntroContent, avatar: THREE.Texture, { portrait }: Layout) {
    super();
    this.pitch = portrait ? 0.14 : 0.12;
    this.eye = portrait ? 13 : 8.5;
    const r = 4.5;
    const middle = (this.middle = r + (portrait ? 4.6 : 2.3));
    const face = this.piece(0, 0, 0, middle + r + 1);
    const pins = pinArt(avatar.image as CanvasImageSource, r, this.hole);
    const body = new THREE.Group();
    body.add(pins);
    body.position.y = middle;
    body.rotation.y = -0.18;
    face.add(body);
    this.thing('avatar', body, [pins]);
    this.rim = [-1, 1].flatMap((x) => [-1, 1].map((y) => new THREE.Vector3(x * r, middle + y * r, 0)));
    const front = this.piece(1, 0, 4);
    const letters = signed(front, content, portrait ? 1.5 : 1.35, portrait);
    this.thing('name', letters, letters.children as THREE.Mesh[]);
  }

  protected extraPoints() {
    return [...this.rim];
  }

  through(height: number) {
    this.hole.value.y = height - this.middle;
  }

  part(z: number, rest: number, lane: number) {
    super.part(z, rest, lane);
    const clear = 5;
    const begin = Math.min(clear + 14, rest - 1);
    this.hole.value.z = (lane + 0.8) * smooth(clamp((begin - z) / (begin - clear)));
  }
}

/** Pins `size` apart in a round of radius `r`, each the colour of its spot and as far out as it lies within the figure. */
function pinArt(image: CanvasImageSource, r: number, hole: { value: THREE.Vector3 }) {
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
  // Every pin goes straight out from the middle of the way, just far enough that all of them stay as close together as they were.
  const open: THREE.Material['onBeforeCompile'] = (shader) => {
    shader.uniforms.uHole = hole;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nuniform vec3 uHole;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vec2 spot=instanceMatrix[3].xy-uHole.xy;float from=length(spot);
        transformed.xy+=spot*(sqrt(from*from+uHole.z*uHole.z)/max(from,1e-3)-1.);`);
  };
  const material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.05 });
  material.customProgramCacheKey = () => 'walk-pin';
  material.onBeforeCompile = open;
  const all = new THREE.InstancedMesh(pin, material, spots.length);
  all.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  all.customDepthMaterial.customProgramCacheKey = () => 'walk-pin-depth';
  all.customDepthMaterial.onBeforeCompile = open;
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
