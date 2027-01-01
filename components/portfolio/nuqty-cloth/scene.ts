import * as THREE from 'three';
import { COLOURS, COLS, ROWS, SHEETS, backFragment, blurFragment, clothFragment, clothVertex, coverVertex, filmFragment, halveFragment, litFragment, litVertex, maskFragment, sparkFragment, sparkVertex } from './shaders';

/**
 * The product card's picture: Nuqty's logo as a solid tile, and a glowing cloth that runs round it
 * and comes apart at its far end. Three steps: where the logo and the cloth are, blurred (the light
 * round them follows from that); the picture itself; then bloom and film.
 */

/** The moment the picture begins at, and the one the posters in `public/nuqty/` show. */
const START = 5.3;
const SEED = 1.3;
const DISTANCE = 8.6;
/** The card's own colour, `#0b0b0d`. */
const CARD = new THREE.Vector3(11, 11, 13).divideScalar(255);

/** The logo's squares: column, row, colour. */
const SQUARES: [number, number, string][] = [
  [2, 0, '#3f9fd0'],
  [3, 0, '#8b6cf5'],
  [2, 1, '#9a50e8'],
  [3, 1, '#5a5fdc'],
  [0, 3, '#3f92d8'],
  [0, 4, '#4488dc'],
  [0, 5, '#5f5fd8'],
  [0, 6, '#3a8fb4'],
  [1, 6, '#b455e0'],
  [2, 6, '#ff70e0'],
  [3, 6, '#ffa848'],
  [4, 6, '#ff9a5a'],
  [5, 6, '#efcf48'],
  [5, 5, '#efcf58'],
  [5, 4, '#ffcf8c']
];
const TILE = 1.06;

/** The cloth's path, its loose end first: over the words, down, then once round the tile. */
const PATH = [
  [-2.75, 0.95, -0.6],
  [-2.85, 0.62, -0.4],
  [-2.5, 0.36, -0.1],
  [-1.95, 0.42, 0.1],
  [-1.42, 0.3, 0.25],
  [-1.08, -0.2, 0.4],
  ...Array.from({ length: 12 }, (_, i) => {
    const a = 2.4 - (3.9 * i) / 11;
    return [Math.cos(a) * 0.8, -0.29 - Math.sin(a) * 0.3, Math.sin(a) * 0.6];
  })
].map(([x, y, z]) => new THREE.Vector3(x, y, z));

type Uniforms = Record<string, THREE.IUniform>;

function rounded(size: number, radius: number) {
  const shape = new THREE.Shape();
  const [a, b] = [size / 2, size / 2 - radius];
  shape.moveTo(-b, -a);
  shape.lineTo(b, -a);
  shape.absarc(b, -b, radius, -Math.PI / 2, 0);
  shape.lineTo(a, b);
  shape.absarc(b, b, radius, 0, Math.PI / 2);
  shape.lineTo(-b, a);
  shape.absarc(-b, b, radius, Math.PI / 2, Math.PI);
  shape.lineTo(-a, -b);
  shape.absarc(-b, -b, radius, Math.PI, Math.PI * 1.5);
  return shape;
}

function slab(size: number, radius: number, depth: number, bevel: number, curveSegments: number) {
  const geometry = new THREE.ExtrudeGeometry(rounded(size, radius), { depth, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 6, curveSegments });
  return geometry.translate(0, 0, -depth / 2);
}

function buildLogo() {
  const logo = new THREE.Group();
  const step = TILE * 0.109;
  const face = TILE * 0.063;
  logo.add(new THREE.Mesh(slab(TILE, TILE * 0.225, TILE * 0.09, TILE * 0.018, 24), new THREE.MeshPhysicalMaterial({ color: 0x0a0a0d, roughness: 0.38, metalness: 0.2, clearcoat: 0.7, clearcoatRoughness: 0.34 })));
  const square = slab(step * 0.9, step * 0.14, step * 0.34, step * 0.07, 6);
  for (const [column, row, color] of SQUARES) {
    const mesh = new THREE.Mesh(square, new THREE.MeshPhysicalMaterial({ color, roughness: 0.35, clearcoat: 0.6, emissive: color, emissiveIntensity: 0.55 }));
    mesh.position.set((column - 2.5) * step, (3.15 - row) * step, face + step * 0.25);
    logo.add(mesh);
  }
  // The faint grid of dots the logo is drawn on.
  const dots: number[] = [];
  for (let i = -3.5; i < 4; i++) for (let j = -3.35; j < 4; j++) dots.push(i * step, j * step, face + 0.002);
  const grid = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(dots, 3));
  logo.add(new THREE.Points(grid, new THREE.PointsMaterial({ color: 0x1c1c22, size: TILE * 0.01 })));
  return logo;
}

/** The path as a texture: where each row is, which way is across it and which way is out, carried along without twisting. */
function buildPath(points: THREE.Vector3[]) {
  const n = points.length;
  const data = new Float32Array(n * 3 * 4);
  const along = points.map((_, i) => points[Math.min(n - 1, i + 1)].clone().sub(points[Math.max(0, i - 1)]).normalize());
  const square = (v: THREE.Vector3, to: THREE.Vector3) => v.addScaledVector(to, -v.dot(to)).normalize();
  const from = Math.round(0.66 * ROWS);
  const across: THREE.Vector3[] = [];
  across[from] = square(new THREE.Vector3(0, 1, 0.2), along[from]);
  for (let i = from + 1; i < n; i++) across[i] = square(across[i - 1].clone(), along[i]);
  for (let i = from - 1; i >= 0; i--) across[i] = square(across[i + 1].clone(), along[i]);
  const out = new THREE.Vector3();
  for (let i = 0; i < n; i++) {
    points[i].toArray(data, i * 4);
    across[i].toArray(data, (n + i) * 4);
    out.crossVectors(along[i], across[i]).toArray(data, (2 * n + i) * 4);
  }
  const texture = new THREE.DataTexture(data, n, 3, THREE.RGBAFormat, THREE.FloatType);
  texture.needsUpdate = true;
  return texture;
}

/** The cloth's grid. What runs behind the tile is drawn first, then what runs in front, each stretch whole and in order. */
function buildCloth(points: THREE.Vector3[]) {
  const stretches: number[][] = [];
  for (const front of [false, true]) {
    let stretch: number[] | null = null;
    for (let i = 0; i < ROWS; i++) {
      if (points[i].z > 0 !== front) {
        stretch = null;
        continue;
      }
      if (!stretch) stretches.push((stretch = []));
      stretch.push(i);
    }
  }
  const position: number[] = [];
  const index: number[] = [];
  const row = COLS + 1;
  for (let k = 0; k < SHEETS; k++) for (let i = 0; i <= ROWS; i++) for (let j = 0; j <= COLS; j++) position.push(i, (j / COLS) * 2 - 1, k);
  for (const stretch of stretches) {
    for (let k = 0; k < SHEETS; k++) {
      for (const i of stretch) {
        for (let j = 0; j < COLS; j++) {
          const q = (k * (ROWS + 1) + i) * row + j;
          index.push(q, q + 1, q + row + 1, q, q + row + 1, q + row);
        }
      }
    }
  }
  const geometry = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  geometry.setIndex(index);
  return geometry;
}

function buildSparks(count: number) {
  let state = 7;
  const random = () => (state = (state * 16807) % 2147483647) / 2147483647;
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3));
  geometry.setAttribute('seed', new THREE.BufferAttribute(new Float32Array(count * 4).map(random), 4));
  return geometry;
}

/** A dark studio with a few soft lamps, for the tile to mirror. */
function buildStudio(renderer: THREE.WebGLRenderer) {
  const room = new THREE.Scene();
  const LAMPS = [
    [0, 6, 1, 7, 1.6, 2.4],
    [-6, 1.5, 2.5, 0.7, 5, 1.6],
    [6, 1, -1, 0.5, 6, 2.2],
    [2, -5, 3, 5, 0.5, 0.35],
    [-2.5, 3.5, 7, 7, 2.2, 0.55]
  ];
  for (const [x, y, z, w, h, power] of LAMPS) {
    const lamp = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(power, power, power * 1.08), side: THREE.DoubleSide }));
    lamp.position.set(x, y, z);
    lamp.lookAt(0, 0, 0);
    room.add(lamp);
  }
  const generator = new THREE.PMREMGenerator(renderer);
  const target = generator.fromScene(room, 0.03);
  generator.dispose();
  release(room);
  return target;
}

function release(scene: THREE.Object3D) {
  scene.traverse((thing) => {
    if (!(thing instanceof THREE.Mesh || thing instanceof THREE.Points)) return;
    thing.geometry.dispose();
    thing.material.dispose();
  });
}

/** `over`: laid over what is there, `light`: added to it, otherwise it replaces it. */
const raw = (vertexShader: string, fragmentShader: string, uniforms: Uniforms, blend?: 'over' | 'light') =>
  new THREE.RawShaderMaterial({
    glslVersion: THREE.GLSL3,
    vertexShader,
    fragmentShader,
    uniforms,
    depthTest: !!blend,
    depthWrite: false,
    side: THREE.DoubleSide,
    transparent: !!blend,
    blending: blend ? THREE.CustomBlending : THREE.NoBlending,
    blendSrc: THREE.OneFactor,
    blendDst: blend === 'over' ? THREE.OneMinusSrcAlphaFactor : THREE.OneFactor
  });

const pass = (fragment: string, uniforms: Uniforms) => {
  const geometry = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(9), 3));
  const mesh = new THREE.Mesh(geometry, raw(coverVertex, fragment, uniforms));
  mesh.frustumCulled = false;
  return { scene: new THREE.Scene().add(mesh), uniforms };
};
type Pass = ReturnType<typeof pass>;
type Pair = [THREE.WebGLRenderTarget, THREE.WebGLRenderTarget];

export class ClothScene {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  private readonly turning = new THREE.Group();
  private readonly camera = new THREE.PerspectiveCamera(20, 1, 0.1, 50);
  private readonly flat = new THREE.Camera();
  private readonly studio: THREE.WebGLRenderTarget;
  private readonly path: THREE.DataTexture;
  private readonly uniforms: Uniforms;
  private readonly logo = buildLogo();
  private readonly cloth: THREE.Mesh<THREE.BufferGeometry, THREE.Material>;
  private readonly sparks: THREE.Points;
  private readonly clothMask: THREE.Material;
  private readonly logoMask = new THREE.MeshBasicMaterial({ color: 0xff0000 });
  private readonly targets: THREE.WebGLRenderTarget[] = [];
  private readonly picture = this.target(true);
  private readonly mask = this.target(true);
  private readonly masks: Pair[] = [0, 1, 2].map(() => [this.target(), this.target()]);
  private readonly blooms: Pair[] = [0, 1, 2, 3, 4].map(() => [this.target(), this.target()]);
  private readonly back: Pass;
  private readonly halve: Pass;
  private readonly blur: Pass;
  private readonly film: Pass;
  private time = START;
  private lean = { x: 0, y: 0, toX: 0, toY: 0 };

  constructor(readonly canvas: HTMLCanvasElement) {
    const renderer = (this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance' }));
    renderer.autoClear = false;
    renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    this.studio = buildStudio(renderer);
    this.scene.environment = this.studio.texture;
    this.scene.environmentIntensity = 1.5;
    this.scene.add(this.turning);

    const curve = new THREE.CatmullRomCurve3(PATH, false, 'centripetal');
    curve.arcLengthDivisions = 3000;
    const points = curve.getSpacedPoints(ROWS);
    this.path = buildPath(points);
    this.uniforms = {
      tPath: { value: this.path },
      tNear: { value: this.masks[0][0].texture },
      tWide: { value: this.masks[1][0].texture },
      uTime: { value: START },
      uWide: { value: 0.17 },
      uLength: { value: curve.getLength() },
      uTail: { value: 0.46 },
      uSeed: { value: SEED },
      uScale: { value: 1 },
      uSize: { value: new THREE.Vector2(1, 1) },
      uInverse: { value: new THREE.Matrix4() }
    };
    for (const [name, value] of Object.entries(COLOURS)) this.uniforms[name] = { value: new THREE.Vector3(...value) };

    this.cloth = new THREE.Mesh(buildCloth(points), raw(clothVertex, clothFragment, this.uniforms, 'over'));
    this.clothMask = raw(clothVertex, maskFragment, this.uniforms, 'light');
    this.sparks = new THREE.Points(buildSparks(46), raw(sparkVertex, sparkFragment, this.uniforms, 'light'));
    this.cloth.renderOrder = 2;
    this.sparks.renderOrder = 3;
    this.cloth.frustumCulled = this.sparks.frustumCulled = false;
    this.logo.traverse((thing) => {
      if (thing instanceof THREE.Mesh) this.light(thing.material);
    });
    this.turning.add(this.logo, this.cloth, this.sparks);

    const texture = (target: THREE.WebGLRenderTarget) => ({ value: target.texture });
    this.back = pass(backFragment, {
      tMask0: texture(this.masks[0][0]),
      tMask1: texture(this.masks[1][0]),
      tMask2: texture(this.masks[2][0]),
      uAir: this.uniforms.uAir,
      uB: this.uniforms.uB,
      uGlow: { value: new THREE.Vector4() },
      uAspect: { value: 1 }
    });
    this.halve = pass(halveFragment, { tMap: { value: null }, uStep: { value: new THREE.Vector2() }, uBright: { value: 0 } });
    this.blur = pass(blurFragment, { tMap: { value: null }, uStep: { value: new THREE.Vector2() } });
    this.film = pass(filmFragment, {
      tMap: texture(this.picture),
      tBloom0: texture(this.blooms[1][0]),
      tBloom1: texture(this.blooms[2][0]),
      tBloom2: texture(this.blooms[4][0]),
      uCard: { value: CARD },
      uTime: this.uniforms.uTime
    });
  }

  /** Compiles everything away from the main thread where the browser can, so the page doesn't stall on the first frame. */
  async ready() {
    this.renderer.setRenderTarget(this.picture);
    await Promise.all([this.renderer.compileAsync(this.scene, this.camera), ...[this.back, this.halve, this.blur, this.film].map((p) => this.renderer.compileAsync(p.scene, this.flat))]);
  }

  private target(solid = false) {
    const target = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: solid, samples: solid ? 4 : 0 });
    this.targets.push(target);
    return target;
  }

  private light(material: THREE.Material) {
    material.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, this.uniforms);
      shader.vertexShader = shader.vertexShader.replace('#include <common>', `#include <common>${litVertex.head}`).replace('#include <project_vertex>', `#include <project_vertex>${litVertex.body}`);
      shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>${litFragment.head}`).replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>${litFragment.body}`);
    };
  }

  /** Where the cursor is over the picture, both from -1 to 1, or the middle once it has left. */
  point(x: number, y: number) {
    this.lean.toX = x;
    this.lean.toY = y;
  }

  /** `narrow`: the words are under the picture rather than beside it. */
  resize(width: number, height: number, ratio: number, narrow: boolean) {
    const [w, h] = [Math.max(2, Math.round(width * ratio)), Math.max(2, Math.round(height * ratio))];
    const aspect = width / height;
    this.renderer.setSize(w, h, false);
    this.picture.setSize(w, h);
    this.mask.setSize(Math.max(2, w >> 2), Math.max(2, h >> 2));
    // The light spreads as far on a sharp screen as on a plain one.
    const fine = Math.round(Math.log2(h / 420));
    const size = (pair: Pair, shift: number) => pair.forEach((target) => target.setSize(Math.max(2, w >> shift), Math.max(2, h >> shift)));
    this.masks.forEach((pair, i) => size(pair, i + 2 + Math.max(0, fine - 1)));
    this.blooms.forEach((pair, i) => size(pair, i + Math.max(1, fine)));

    // The camera never turns: it slides over to make room for the words.
    const [x, y, half] = narrow ? [0.06, -0.42, Math.max(1.12 / aspect, 1.3)] : [-0.8, 0, 0.95];
    this.camera.position.set(x, y, DISTANCE);
    this.camera.fov = (Math.atan(half / DISTANCE) * 360) / Math.PI;
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
    this.uniforms.uSize.value.set(w, h);
    this.uniforms.uScale.value = (h * DISTANCE) / half;
    if (narrow) this.back.uniforms.uGlow.value.set(0.5, 0.62, 0.3, 0.03);
    else this.back.uniforms.uGlow.value.set(0.72, 0.5, 0.55, 0.045);
    this.back.uniforms.uAspect.value = aspect;
  }

  step(dt: number) {
    const { lean } = this;
    const ease = 1 - Math.exp(-dt * 5);
    this.time += dt;
    lean.x += (lean.toX - lean.x) * ease;
    lean.y += (lean.toY - lean.y) * ease;
    const t = (this.uniforms.uTime.value = this.time);
    this.turning.rotation.set(-0.16 - lean.y * 0.1 + 0.012 * Math.sin(t * 0.5), -0.42 + lean.x * 0.18 + 0.03 * Math.sin(t * 0.37), 0);
  }

  draw() {
    const { renderer, scene, camera, cloth, sparks } = this;
    this.turning.updateMatrixWorld(true);
    this.uniforms.uInverse.value.copy(this.turning.matrixWorld).invert();

    // Where things are, blurred ever wider.
    const own = cloth.material;
    cloth.visible = sparks.visible = false;
    scene.overrideMaterial = this.logoMask;
    renderer.setRenderTarget(this.mask);
    renderer.clear();
    renderer.render(scene, camera);
    scene.overrideMaterial = null;
    cloth.visible = true;
    this.logo.visible = false;
    cloth.material = this.clothMask;
    renderer.render(scene, camera);
    cloth.material = own;
    this.logo.visible = sparks.visible = true;
    this.spread(this.mask, this.masks, 0, [1, 2, 2]);

    renderer.setRenderTarget(this.picture);
    renderer.clear();
    renderer.render(this.back.scene, this.flat);
    renderer.render(scene, camera);

    this.spread(this.picture, this.blooms, 0.6, [1, 1, 1, 1, 1]);
    renderer.setRenderTarget(null);
    renderer.render(this.film.scene, this.flat);
  }

  /** Halves a picture again and again, blurring each size. */
  private spread(source: THREE.WebGLRenderTarget, pairs: Pair[], bright: number, rounds: number[]) {
    const { halve, blur } = this;
    const run = (p: Pass, from: THREE.WebGLRenderTarget, to: THREE.WebGLRenderTarget, x: number, y: number) => {
      p.uniforms.tMap.value = from.texture;
      p.uniforms.uStep.value.set(x / from.width, y / from.height);
      this.renderer.setRenderTarget(to);
      this.renderer.render(p.scene, this.flat);
    };
    let from = source;
    pairs.forEach(([a, b], i) => {
      halve.uniforms.uBright.value = i ? 0 : bright;
      const reach = bright && !i ? 1.5 : 1;
      run(halve, from, a, reach, reach);
      for (let round = 0; round < rounds[i]; round++) {
        run(blur, a, b, 1, 0);
        run(blur, b, a, 0, 1);
      }
      from = a;
    });
  }

  dispose() {
    release(this.scene);
    for (const p of [this.back, this.halve, this.blur, this.film]) release(p.scene);
    for (const target of this.targets) target.dispose();
    this.studio.dispose();
    this.path.dispose();
    this.clothMask.dispose();
    this.logoMask.dispose();
    this.renderer.dispose();
    this.renderer.forceContextLoss();
  }
}
