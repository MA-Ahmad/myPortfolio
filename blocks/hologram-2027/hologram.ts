import * as THREE from 'three';
import { HALF_H, HALF_W, measureNumber } from './number';
import * as shaders from './shaders';
import { Sound } from './sound';

/**
 * 2027 in sparks, thrown up by a small projector. The projector and the night behind it are pictures
 * rendered in Blender, in two lights: the room's own, and the one the number throws. The beam, the
 * sparks and the film look are live, so the camera stays where the pictures were taken from.
 */

const TAU = Math.PI * 2;
/** The angle it rests at, turned a little to one side. */
const REST = -0.157;
const MAX_TURN = 0.75;
/** Seconds for the number to light up, left to right. */
const LIGHT_UP = 1.9;
// The camera the pictures were taken with.
const TILT = 0.2;
const DISTANCE = 8.6;
const AIM = 1.2;
/** Half of what the pictures show, as tangents. */
const PICTURE_X = 0.67916;
const PICTURE_Y = 0.42447;
/** The most pixels drawn, so that a large 2x screen stays smooth. */
const MAX_PIXELS = 5.2e6;
const EMBERS = 90;
const BURSTS = 3;

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);

/** The same sequence every time (mulberry32). */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Uniforms = Record<string, THREE.IUniform>;

const FULL = `precision highp float; ${shaders.full}`;

/** `glow` adds its light to what is already drawn. */
const material = (vertexShader: string, fragmentShader: string, uniforms: Uniforms, glow = false) =>
  new THREE.RawShaderMaterial({
    glslVersion: THREE.GLSL3,
    vertexShader,
    fragmentShader,
    uniforms,
    depthTest: false,
    depthWrite: false,
    side: THREE.DoubleSide,
    transparent: glow,
    blending: glow ? THREE.CustomBlending : THREE.NoBlending,
    blendEquation: THREE.AddEquation,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneFactor
  });

/** The kinds of spark. Colours go past 1: what is over bleeds light. */
type Spark = {
  kind: number;
  count: number;
  /** Pieces along its streak. */
  bends: number;
  /** Shortest and longest life, in seconds. */
  life: [number, number];
  speed: number;
  /** Seconds of its flight that show at once. */
  trail: number;
  width: number;
  gravity: number;
  head: [number, number, number];
  tail: [number, number, number];
};

const SPARKS: Spark[] = [
  // The hot core that draws the digits.
  { kind: 0, count: 3400, bends: 2, life: [0.07, 0.2], speed: 0.55, trail: 0.075, width: 0.0052, gravity: 0.3, head: [7, 5, 2.7], tail: [3.2, 1.3, 0.35] },
  { kind: 1, count: 2600, bends: 4, life: [0.16, 0.5], speed: 0.72, trail: 0.13, width: 0.0036, gravity: 0.9, head: [4.6, 2.5, 0.9], tail: [2, 0.55, 0.09] },
  // Long arcs that fall away.
  { kind: 2, count: 760, bends: 9, life: [0.5, 1.5], speed: 1.25, trail: 0.34, width: 0.003, gravity: 1.7, head: [3.4, 1.5, 0.42], tail: [1.5, 0.34, 0.05] },
  // Ones that end in a small star.
  { kind: 3, count: 900, bends: 2, life: [0.5, 1.3], speed: 1.15, trail: 0.1, width: 0.0026, gravity: 1.5, head: [5, 3.2, 1.5], tail: [2.4, 1, 0.25] }
];
/** Thrown from where the number is pressed. */
const BURST: Spark = { kind: 4, count: 420, bends: 9, life: [0.5, 1.5], speed: 2.6, trail: 0.16, width: 0.0034, gravity: 2.2, head: [5, 3.1, 1.3], tail: [2, 0.55, 0.08] };

/** A strip across and along, one copy to a spark. */
function strips(count: number, bends: number) {
  const points: number[] = [];
  const index: number[] = [];
  for (let i = 0; i <= bends; i++) {
    points.push(i / bends, -1, i / bends, 1);
    const k = i * 2;
    if (i < bends) index.push(k, k + 1, k + 3, k, k + 3, k + 2);
  }
  const geometry = new THREE.InstancedBufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 2));
  geometry.setIndex(index);
  geometry.instanceCount = count;
  return geometry;
}

/** The beam: three cones inside one another, wide and flat where they reach the number. */
function cones() {
  const points: number[] = [];
  const along: number[] = [];
  const sides: number[] = [];
  const index: number[] = [];
  const n = 220;
  [1, 0.72, 0.42].forEach((size, layer) => {
    const first = points.length / 3;
    const l = (layer + 1) / 4;
    for (const top of [0, 1]) {
      const r = mix(0.4, 1.62, top) * size;
      const deep = top ? 0.3 : 1;
      for (let i = 0; i < n; i++) {
        const c = Math.cos((i / n) * TAU);
        const s = Math.sin((i / n) * TAU);
        points.push(c * r, s * r * deep, top ? 1.5 : 0.22);
        along.push(c * l, s * l, top);
        const up = new THREE.Vector3(c * 1.22 * size, s * 0.086 * size, 1.28);
        const out = new THREE.Vector3(-s * r, c * r * deep, 0).cross(up).normalize();
        sides.push(out.x, out.y, out.z);
      }
    }
    for (let i = 0; i < n; i++) {
      const k = (i + 1) % n;
      index.push(first + i, first + k, first + n + k, first + i, first + n + k, first + n + i);
    }
  });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
  geometry.setAttribute('way', new THREE.Float32BufferAttribute(along, 3));
  geometry.setAttribute('side', new THREE.Float32BufferAttribute(sides, 3));
  geometry.setIndex(index);
  return geometry;
}

const target = () =>
  new THREE.WebGLRenderTarget(4, 4, {
    type: THREE.HalfFloatType,
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    depthBuffer: false,
    generateMipmaps: false
  });

export type HologramOptions = {
  /** Folder of the pictures and sounds, ending in a slash. */
  assets: string;
  /** Reduced motion: it does not sway or flicker. */
  calm?: boolean;
  onReady?: () => void;
  onError?: () => void;
};

export class Hologram {
  private renderer: THREE.WebGLRenderer;
  private sound: Sound;
  private calm: boolean;
  private alive = true;
  private random = seeded(2027);
  private distance = measureNumber();

  private camera = new THREE.PerspectiveCamera(20, 1, 0.1, 50);
  private still = new THREE.Camera();
  private scene = new THREE.Scene();
  private trash: { dispose(): void }[] = [];

  private time = { value: 0 };
  private turned = { value: new THREE.Vector2(1, 0) };
  private pixels = { value: new THREE.Vector2(1, 1) };
  /** How far along the number the light has come. */
  private front = { value: -2 };

  private place: THREE.RawShaderMaterial;
  private beam: THREE.RawShaderMaterial;
  private embers: THREE.RawShaderMaterial;
  private bursts: THREE.RawShaderMaterial[];
  private nextBurst = 0;

  private main = target();
  private blurs = [0, 1, 2, 3, 4].map(() => [target(), target()] as const);
  private pick = material(FULL, shaders.pick, { tMap: { value: null }, uStep: { value: new THREE.Vector2() }, uFirst: { value: 1 } });
  private spread = material(FULL, shaders.spread, { tMap: { value: null }, uStep: { value: new THREE.Vector2() } });
  private film = material(FULL, shaders.film, {
    tMap: { value: this.main.texture },
    tA: { value: this.blurs[1][0].texture },
    tB: { value: this.blurs[2][0].texture },
    tC: { value: this.blurs[4][0].texture },
    uTime: this.time
  });
  private screens = new Map<THREE.RawShaderMaterial, THREE.Scene>();

  private lit = 0;
  private yaw = REST;
  private spin = 0;
  private hand: { id: number; x: number; y: number; yaw: number; at: number; far: number } | null = null;

  private raf = 0;
  private last = 0;
  private seen = 0;
  private slow = 0;
  private quality = 1;
  private visible = true;
  private ready = false;
  private resizer: ResizeObserver;
  private watcher: IntersectionObserver;

  /** Throws when the browser has no WebGL. */
  constructor(
    private canvas: HTMLCanvasElement,
    options: HologramOptions
  ) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
    this.renderer.autoClear = false;
    this.renderer.sortObjects = false;
    this.renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    this.calm = !!options.calm;
    this.sound = new Sound(options.assets);

    this.camera.up.set(0, 0, 1);
    this.camera.position.set(0, -Math.cos(TILT) * DISTANCE, AIM + Math.sin(TILT) * DISTANCE);
    this.camera.lookAt(0, 0, AIM);
    this.camera.updateMatrixWorld();

    this.place = material(FULL, shaders.place, {
      tRoom: { value: null },
      tGlow: { value: null },
      tRoomNear: { value: null },
      tGlowNear: { value: null },
      uView: { value: new THREE.Vector2(1, 1) },
      uUpBy: { value: 0 },
      uGlow: { value: 0 },
      uFlash: { value: 0 }
    });
    this.beam = material(`precision highp float; ${shaders.beamV}`, shaders.beam, { uTime: this.time, uColor: { value: new THREE.Color(1, 0.6, 0.3) }, uK: { value: 0 } }, true);
    this.add(new THREE.Mesh(cones(), this.beam));

    this.embers = material(`precision highp float; ${shaders.emberV}`, shaders.ember, { uTime: this.time, uH: { value: 1 }, uUp: { value: 0 }, uColor: { value: new THREE.Color(6.5, 3.7, 1.5) } }, true);
    const dust = new THREE.BufferGeometry();
    dust.setAttribute('position', new THREE.BufferAttribute(new Float32Array(EMBERS * 3), 3));
    dust.setAttribute('seed', new THREE.BufferAttribute(new Float32Array(EMBERS * 4).map(() => this.random()), 4));
    this.add(new THREE.Points(dust, this.embers));

    const seeds = this.seeds();
    SPARKS.forEach((spark) => this.addSparks(spark, seeds));
    this.bursts = Array.from({ length: BURSTS }, () => this.addSparks(BURST, seeds));

    this.resizer = new ResizeObserver(() => {
      this.resize();
      if (this.ready) this.draw();
    });
    this.resizer.observe(canvas);
    this.watcher = new IntersectionObserver(([entry]) => {
      this.visible = entry.isIntersecting;
      this.run();
    });
    this.watcher.observe(canvas);
    canvas.addEventListener('pointerdown', this.down);
    canvas.addEventListener('pointermove', this.move);
    canvas.addEventListener('pointerup', this.up);
    canvas.addEventListener('pointercancel', this.up);
    canvas.addEventListener('keydown', this.key);

    this.resize();
    this.load(options.assets).then(
      () => {
        if (!this.alive) return;
        this.ready = true;
        this.step(1e-4);
        this.draw();
        options.onReady?.();
        this.run();
      },
      () => this.alive && options.onError?.()
    );
  }

  setSound(on: boolean) {
    this.sound.setOn(on);
  }

  dispose() {
    this.alive = false;
    cancelAnimationFrame(this.raf);
    this.resizer.disconnect();
    this.watcher.disconnect();
    this.canvas.removeEventListener('pointerdown', this.down);
    this.canvas.removeEventListener('pointermove', this.move);
    this.canvas.removeEventListener('pointerup', this.up);
    this.canvas.removeEventListener('pointercancel', this.up);
    this.canvas.removeEventListener('keydown', this.key);
    this.sound.dispose();
    this.trash.forEach((thing) => thing.dispose());
    [this.main, ...this.blurs.flat()].forEach((t) => t.dispose());
    [this.place, this.pick, this.spread, this.film].forEach((m) => m.dispose());
    this.renderer.dispose();
  }

  private add(thing: THREE.Mesh<THREE.BufferGeometry, THREE.Material> | THREE.Points<THREE.BufferGeometry, THREE.Material>) {
    thing.frustumCulled = false;
    this.scene.add(thing);
    this.trash.push(thing.geometry, thing.material);
  }

  private addSparks(spark: Spark, seeds: THREE.Texture) {
    const look = material(
      shaders.sparkV,
      shaders.spark,
      {
        uTime: this.time,
        uTurn: this.turned,
        uSize: this.pixels,
        uFront: this.front,
        tSeeds: { value: seeds },
        uKind: { value: spark.kind },
        uLife: { value: new THREE.Vector2(...spark.life) },
        uSet: { value: new THREE.Vector4(spark.speed, spark.trail, spark.width, spark.gravity) },
        uBurst: { value: new THREE.Vector4(0, 0, 0, -99) },
        uHead: { value: new THREE.Color(...spark.head) },
        uTail: { value: new THREE.Color(...spark.tail) }
      },
      true
    );
    this.add(new THREE.Mesh(strips(spark.count, spark.bends), look));
    return look;
  }

  /** Places inside the digits for sparks to start from, more of them near the edge. */
  private seeds() {
    const data = new Float32Array(64 * 64 * 4);
    for (let i = 0; i < 64 * 64; ) {
      const x = (this.random() * 2 - 1) * HALF_W;
      const z = (this.random() * 2 - 1) * HALF_H;
      const d = this.distance(x, z);
      if (d > -0.012 || (d < -0.05 && this.random() < 0.35)) continue;
      data.set([x, (this.random() - 0.5) * 0.05, z, 0], i++ * 4);
    }
    const texture = new THREE.DataTexture(data, 64, 64, THREE.RGBAFormat, THREE.FloatType);
    texture.needsUpdate = true;
    this.trash.push(texture);
    return texture;
  }

  private load(assets: string) {
    const loader = new THREE.TextureLoader();
    const pictures = { tRoom: 'room-far', tGlow: 'glow-far', tRoomNear: 'room-near', tGlowNear: 'glow-near' };
    return Promise.all(
      Object.entries(pictures).map(async ([uniform, file]) => {
        const texture = await loader.loadAsync(`${assets}${file}.webp`);
        if (!this.alive) return;
        this.trash.push(texture);
        this.renderer.initTexture(texture);
        this.place.uniforms[uniform].value = texture;
      })
    );
  }

  private resize() {
    const w = Math.max(1, this.canvas.clientWidth);
    const h = Math.max(1, this.canvas.clientHeight);
    const aspect = w / h;
    this.renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1, Math.sqrt(MAX_PIXELS / (w * h))) * this.quality);
    this.renderer.setSize(w, h, false);
    const { x: W, y: H } = this.renderer.getDrawingBufferSize(this.pixels.value);

    // As close as the number fits, and never wider than the pictures.
    const tan = Math.min(Math.max(0.184, 0.196 / aspect), PICTURE_Y, PICTURE_X / aspect);
    const up = (0.05 * 0.184) / tan;
    this.camera.fov = (Math.atan(tan) * 360) / Math.PI;
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
    this.camera.projectionMatrix.elements[9] = -up;
    this.camera.projectionMatrixInverse.copy(this.camera.projectionMatrix).invert();
    this.place.uniforms.uView.value.set((tan * aspect) / PICTURE_X, tan / PICTURE_Y);
    this.place.uniforms.uUpBy.value = up / 2;
    this.embers.uniforms.uH.value = H / tan;

    // The glow is as wide on a small screen as on a large one.
    this.main.setSize(W, H);
    const k = Math.max(1, Math.round(Math.log2(H / 420)));
    this.blurs.forEach((pair, i) => {
      for (const t of pair) t.setSize(Math.max(2, Math.floor(W / 2 ** (i + k))), Math.max(2, Math.floor(H / 2 ** (i + k))));
    });
  }

  private cover(look: THREE.RawShaderMaterial, to: THREE.WebGLRenderTarget | null) {
    let screen = this.screens.get(look);
    if (!screen) {
      const triangle = new THREE.BufferGeometry();
      triangle.setAttribute('position', new THREE.BufferAttribute(new Float32Array(9), 3));
      const mesh = new THREE.Mesh(triangle, look);
      mesh.frustumCulled = false;
      screen = new THREE.Scene().add(mesh);
      this.screens.set(look, screen);
      this.trash.push(triangle);
    }
    this.renderer.setRenderTarget(to);
    this.renderer.render(screen, this.still);
  }

  private draw() {
    this.cover(this.place, this.main);
    this.renderer.render(this.scene, this.camera);
    let from = this.main;
    this.blurs.forEach(([a, b], i) => {
      this.pick.uniforms.tMap.value = from.texture;
      this.pick.uniforms.uStep.value.set(1 / from.width, 1 / from.height).multiplyScalar(i ? 1 : 1.5);
      this.pick.uniforms.uFirst.value = i ? 0 : 1;
      this.cover(this.pick, a);
      this.spread.uniforms.tMap.value = a.texture;
      this.spread.uniforms.uStep.value.set(1 / a.width, 0);
      this.cover(this.spread, b);
      this.spread.uniforms.tMap.value = b.texture;
      this.spread.uniforms.uStep.value.set(0, 1 / a.height);
      this.cover(this.spread, a);
      from = a;
    });
    this.cover(this.film, null);
  }

  private step(dt: number) {
    const t = (this.time.value += dt);
    this.lit = Math.min(1, this.lit + dt / LIGHT_UP);
    // Let go of, it turns back to face us.
    if (!this.hand) {
      const rest = REST + (this.calm ? 0 : Math.sin(t * 0.45) * 0.075);
      this.spin += ((rest - this.yaw) * 9 - this.spin * 4.2) * dt;
      this.yaw += this.spin * dt;
    }
    this.turned.value.set(Math.cos(this.yaw), Math.sin(this.yaw));
    this.front.value = mix(-1.5, 2.2, this.lit);
    const lit = ease(this.lit);
    const flicker = this.calm ? 0.9 : 0.86 + 0.14 * Math.sin(t * 31) * Math.sin(t * 17.3) + 0.1 * Math.sin(t * 7.1);
    this.place.uniforms.uGlow.value = lit * flicker;
    this.place.uniforms.uFlash.value = (1 - lit) * 0.35;
    this.beam.uniforms.uK.value = 0.5 * flicker * mix(0.35, 1, lit);
    this.embers.uniforms.uUp.value = lit;
    this.sound.level(lit);
  }

  private run() {
    cancelAnimationFrame(this.raf);
    this.last = 0;
    if (!this.visible) this.sound.level(0);
    if (this.alive && this.ready && this.visible) this.raf = requestAnimationFrame(this.frame);
  }

  private frame = (now: number) => {
    this.raf = requestAnimationFrame(this.frame);
    const ms = this.last ? now - this.last : 0;
    this.last = now;
    if (ms <= 0 || ms > 400) return;
    this.step(Math.min(0.05, ms / 1000));
    this.draw();
    this.keepPace(ms);
  };

  /** Gives up sharpness only once it has been slow for seconds. */
  private keepPace(ms: number) {
    this.seen++;
    this.slow = ms > 22 ? this.slow + 1 : Math.max(0, this.slow - 0.5);
    if (this.seen < 60 || this.slow < 90 || this.quality <= 0.5) return;
    this.quality = Math.max(0.5, this.quality - 0.17);
    this.slow = 0;
    this.resize();
  }

  /** Where the pointer is on the number, if it is on it: `z` from its middle. */
  private touch(event: PointerEvent) {
    const box = this.canvas.getBoundingClientRect();
    const { origin, direction } = ((ray) => {
      ray.setFromCamera(new THREE.Vector2(((event.clientX - box.left) / box.width) * 2 - 1, 1 - ((event.clientY - box.top) / box.height) * 2), this.camera);
      return ray.ray;
    })(new THREE.Raycaster());
    const c = Math.cos(this.yaw);
    const s = Math.sin(this.yaw);
    const t = (origin.x * s - origin.y * c) / (direction.y * c - direction.x * s);
    const x = (origin.x + direction.x * t) * c + (origin.y + direction.y * t) * s;
    const z = origin.z + direction.z * t - shaders.CENTRE;
    return Math.abs(x) < HALF_W && Math.abs(z) < HALF_H && this.distance(x, z) < 0.1 ? { x, z } : null;
  }

  private burst(x: number, z: number) {
    if (this.lit < 1) return;
    const at = this.bursts[this.nextBurst].uniforms.uBurst.value as THREE.Vector4;
    at.set(x * Math.cos(this.yaw), x * Math.sin(this.yaw), z + shaders.CENTRE, this.time.value);
    this.nextBurst = (this.nextBurst + 1) % BURSTS;
    this.sound.burst(x);
  }

  private down = (event: PointerEvent) => {
    if (event.button || this.hand) return;
    this.canvas.setPointerCapture(event.pointerId);
    this.hand = { id: event.pointerId, x: event.clientX, y: event.clientY, yaw: this.yaw, at: performance.now(), far: 0 };
    this.spin = 0;
  };

  private move = (event: PointerEvent) => {
    const hand = this.hand;
    if (!hand || hand.id !== event.pointerId) return;
    const dx = event.clientX - hand.x;
    hand.far = Math.max(hand.far, Math.hypot(dx, event.clientY - hand.y));
    if (hand.far < 5) return;
    const want = hand.yaw + (dx * 3.2) / Math.min(this.canvas.clientWidth, 1100);
    // Past the end it still gives, less and less.
    const over = Math.abs(want) - MAX_TURN;
    const yaw = over > 0 ? Math.sign(want) * (MAX_TURN + over / (1 + over * 2.4)) : want;
    const now = performance.now();
    this.spin = ((yaw - this.yaw) / Math.max(0.008, (now - hand.at) / 1000)) * 0.5 + this.spin * 0.5;
    hand.at = now;
    this.yaw = yaw;
  };

  private up = (event: PointerEvent) => {
    const hand = this.hand;
    if (!hand || hand.id !== event.pointerId) return;
    this.hand = null;
    if (performance.now() - hand.at > 90) this.spin = 0;
    if (hand.far >= 5 || event.type !== 'pointerup') return;
    const at = this.touch(event);
    if (at) this.burst(at.x, at.z);
  };

  private key = (event: KeyboardEvent) => {
    if (event.key === 'ArrowLeft') this.spin -= 2;
    else if (event.key === 'ArrowRight') this.spin += 2;
    else if (event.key === ' ' || event.key === 'Enter') this.burst((Math.random() - 0.5) * 2.2, 0.1);
    else return;
    event.preventDefault();
  };
}
