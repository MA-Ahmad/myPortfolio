import * as THREE from 'three';
import type { Activity } from 'lib/github-contributions';
import { City, PITCH } from './city';
import { COLORS, loadFonts, release, studio } from './kit';
import type { Mode, World } from './modes/mode';
import type { ViewKey } from './modes/names';
import type { SectionKey } from './designs/names';
import { Follow, clamp, damp, moveTime, smooth } from './motion';
import { type Framed, Route, type View, frameSet } from './route';
import { About, type AboutContent } from './stops/about';
import { Contributions } from './stops/contributions';
import { Intro, type IntroContent } from './stops/intro';
import type { StopSet, Thing } from './stops/set';

export type WalkContent = { intro: IntroContent; about: AboutContent; days: Activity[] };

export type WalkOptions = {
  canvas: HTMLCanvasElement;
  content: WalkContent;
  /** Px at the top and bottom that the header and the bar cover, read at every resize. */
  covered: () => { top: number; bottom: number };
  reduced: boolean;
  /** One of the other ways through the walk (`modes/`); without it, the walk itself. */
  view?: ViewKey;
  /** Other designs of one section, each at a stop of its own, to choose from (`designs/`). */
  designs?: SectionKey;
  onLoad: (share: number) => void;
  onStop: (index: number) => void;
  onSelect: (id: string) => void;
  /** WebGL2 is missing or was lost. */
  onFail: () => void;
};

/** Px of wheel travel from one stop to the next. */
const WHEEL = 1000;
/** Quiet time after a scroll before the walk carries on to a stop: short, so it never pauses in between. */
const SETTLE = 130;
/** Share of the way that is enough to carry on instead of going back. */
const ENOUGH = 0.22;
/** Slow turns of a wheel this close together still add up. */
const SAME_SCROLL = 1200;
const KEY = new THREE.Vector3(-9, 17, 13).normalize();
const SHADOW = 15;

const nextFrame = () => new Promise<void>((done) => setTimeout(done, 0));

/**
 * The walk: one scene, one camera on one smooth route, and one number. `progress` (0 at the first
 * stop, 1 at the second …) places the camera and says how far each set has risen; scrolling, keys,
 * buttons and swipes only move its target.
 */
export class Walk {
  count = 3;
  progress = new Follow(-1);
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(36, 1, 0.5, 400);
  private sets: StopSet[] = [];
  private route!: Route;
  private city: City | null = null;
  private key = new THREE.DirectionalLight('#ffffff', 2.6);
  private rim = new THREE.DirectionalLight('#ffffff', 1.2);
  private sky!: THREE.Mesh;
  private floor!: THREE.Mesh;
  private modes: typeof import('./modes') | null = null;
  private bending: typeof import('./modes/bend') | null = null;
  private mode: Mode | null = null;
  /** What the pointer's ray is cast from: a view that bends the ground keeps a camera in the flat world. */
  private seer: THREE.PerspectiveCamera = this.camera;
  private reach = SHADOW;
  /** Where the light stands over the flat ground, for the shadows of a view that bends it. */
  private flatKey = new THREE.DirectionalLight();
  private environment: THREE.WebGLRenderTarget | null = null;
  private avatar: THREE.Texture | null = null;
  private view!: View;
  private eye = new THREE.Vector3();
  private look = new THREE.Vector3();
  private raf = 0;
  private last = 0;
  private time = 0;
  private ready = false;
  private dead = false;
  private current = -1;
  private settle = 0;
  private wheel = { from: 0, to: 0, at: -Infinity };
  private pointer = { x: 0, y: 0, dx: 0, dy: 0, inside: false };
  private lean = { x: 0, y: 0 };
  private ray = new THREE.Raycaster();
  private lit: string | null = null;
  private focused: string | null = null;
  private pressed: string | null = null;
  private drag: { id: number; x: number; y: number; from: number; moved: boolean; lastAt: number; lastP: number; speed: number } | null = null;
  private ratio: number;
  private shadowSize: number;
  private pace = { frames: 0, time: 0, level: 0, late: 0, before: 0, done: false };
  private veil: Veil | null = null;
  private removers: (() => void)[] = [];
  /** Turns the camera round what it looks at, in radians. Only for looking at the sets from the side. */
  orbit = 0;

  constructor(private options: WalkOptions) {
    const { canvas } = options;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    const phone = window.matchMedia('(pointer: coarse)').matches;
    this.ratio = Math.min(window.devicePixelRatio, 2);
    this.shadowSize = phone ? 1024 : 4096;
    this.renderer.setClearColor(COLORS.haze);
    this.renderer.toneMapping = THREE.LinearToneMapping;
    this.renderer.toneMappingExposure = 1;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.on(canvas, 'webglcontextlost', (e) => {
      e.preventDefault();
      if (!this.dead) options.onFail();
    });
  }

  /** Builds every stop, readies everything on the graphics card, then starts. */
  async start() {
    const { content, onLoad } = this.options;
    const [avatar, , modes, bending] = await Promise.all([
      new THREE.TextureLoader().loadAsync(content.intro.avatar),
      loadFonts(),
      this.options.view ? import('./modes') : null,
      this.options.view ? import('./modes/bend') : null
    ]);
    this.modes = modes;
    this.bending = bending;
    if (this.dead) return avatar.dispose();
    avatar.colorSpace = THREE.SRGBColorSpace;
    avatar.anisotropy = 8;
    this.avatar = avatar;
    this.renderer.initTexture(avatar);
    onLoad(0.25);
    await nextFrame();
    if (this.dead) return;
    this.dress();
    await this.build(onLoad);
    if (this.dead) return;
    this.listen();
    this.ready = true;
    onLoad(1);
    if (this.mode) this.mode.start();
    else {
      this.progress.jump(this.options.reduced ? 0 : -1);
      if (!this.options.reduced) this.progress.to(0, 2.2);
    }
    this.raf = requestAnimationFrame(this.frame);
  }

  private dress() {
    const { scene, key, rim } = this;
    scene.fog = new THREE.Fog(COLORS.haze, 34, 150);
    this.environment = studio(this.renderer);
    scene.environment = this.environment.texture;
    scene.environmentIntensity = 0.85;
    key.castShadow = true;
    key.shadow.mapSize.setScalar(this.shadowSize);
    key.shadow.radius = 4;
    key.shadow.bias = -0.0004;
    key.shadow.normalBias = 0.03;
    const cam = key.shadow.camera;
    cam.left = cam.bottom = -SHADOW;
    cam.right = cam.top = SHADOW;
    cam.near = 1;
    cam.far = 90;
    cam.updateProjectionMatrix();
    scene.add(key, key.target, rim, rim.target);

    const ground = (this.floor = new THREE.Mesh(
      new THREE.PlaneGeometry(900, 900).rotateX(-Math.PI / 2),
      floor()
    ));
    ground.receiveShadow = true;
    scene.add(ground);

    this.sky = new THREE.Mesh(
      new THREE.SphereGeometry(300, 32, 24),
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
        toneMapped: false,
        uniforms: { low: { value: new THREE.Color(COLORS.haze).convertLinearToSRGB() }, high: { value: new THREE.Color(COLORS.background).convertLinearToSRGB() } },
        vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        // Noise under one step of brightness, so the slow gradient shows no bands.
        fragmentShader: `uniform vec3 low;uniform vec3 high;varying vec3 d;
          float n(vec2 c){return fract(sin(dot(c,vec2(12.9898,78.233)))*43758.5453);}
          void main(){vec3 c=mix(low,high,smoothstep(0.,.34,d.y));gl_FragColor=vec4(c+(n(gl_FragCoord.xy)-.5)/255.,1.);}`
      })
    );
    this.sky.renderOrder = -1;
    scene.add(this.sky);
  }

  private readView(): View {
    const width = this.options.canvas.clientWidth || window.innerWidth;
    const height = this.options.canvas.clientHeight || window.innerHeight;
    const portrait = width / height < 0.85;
    return { width, height, ...this.options.covered(), portrait, fov: portrait ? 44 : 36 };
  }

  private async build(onLoad?: (share: number) => void) {
    const { content } = this.options;
    this.view = this.readView();
    const layout = { portrait: this.view.portrait };
    const { designs } = this.options;
    const makers: (() => StopSet)[] = designs ? (await import('./designs')).makers(designs, content, this.avatar!, layout) : [
      () => new Intro(content.intro, this.avatar!, layout),
      () => new About(content.about, layout),
      () => new Contributions(content.days, layout)
    ];
    this.count = makers.length;
    const sets: StopSet[] = [];
    for (const make of makers) {
      sets.push(make());
      onLoad?.(0.25 + 0.4 * (sets.length / makers.length));
      await nextFrame();
      if (this.dead) return;
    }
    await Promise.all(sets.map(laidOut));
    if (this.dead) return;
    for (const set of this.sets) {
      this.scene.remove(set.group);
      release(set.group);
    }
    this.sets = sets;
    for (const set of sets) {
      set.update(0, 0, null, null);
      set.measure();
      this.scene.add(set.group);
    }
    this.lay();
    await this.warm(onLoad);
  }

  /** Starts the chosen view on the walk as it is laid out now. */
  private enter() {
    const { view, reduced } = this.options;
    if (!view || !this.modes || !this.bending) return;
    if (this.mode) {
      this.scene.remove(this.mode.group);
      release(this.mode.group);
    }
    const { scene, camera, sets, route, floor, progress } = this;
    const world: World = { scene, camera, sets, route, floor, progress, reduced, view: this.view, pointer: this.pointer };
    const mode = (this.mode = this.modes.enter(view, world));
    this.seer = mode.seer ?? camera;
    scene.add(mode.group);
    const fog = scene.fog as THREE.Fog;
    [fog.near, fog.far] = mode.fog;
    camera.fov = mode.fov;
    camera.near = mode.near;
    camera.updateProjectionMatrix();
    this.reach = mode.reach;
    const { shadow } = this.key;
    shadow.camera.left = shadow.camera.bottom = -mode.reach;
    shadow.camera.right = shadow.camera.top = mode.reach;
    shadow.camera.updateProjectionMatrix();
    if (mode.tilt) {
      // Shadows are worked out on the flat ground; only the light itself turns with it.
      const { flatKey } = this;
      shadow.updateMatrices = () => SHADOW_MATRICES.call(shadow, flatKey);
    }
    this.bending.bendable(scene);
    mode.start();
  }
  /** Begins the view again. */
  restart() {
    this.mode?.start();
  }

  /** Frames every stop for the window's shape and lays the route and the city out from that. */
  private lay() {
    const { view, camera, renderer } = this;
    camera.fov = view.fov;
    camera.aspect = view.width / view.height;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(this.ratio);
    renderer.setSize(view.width, view.height, false);
    const curve = this.modes?.CURVES[this.options.view!];
    const framed: Framed[] = this.sets.map((set, i) =>
      curve ? frameFrom(set.points, (view.portrait ? [19, 18, 20] : [6.4, 7.8, 9.6])[i], view) : frameSet(set.points, set.pitch, view)
    );
    // On curved ground the stops stand in one straight line.
    this.route = new Route(framed, view.portrait, curve && inLine(this.sets, framed, view.portrait ? 22 : 20));
    // Fog starts behind what is being looked at, wherever that ends up being.
    const far = Math.max(...framed.map((f) => f.distance));
    const fog = this.scene.fog as THREE.Fog;
    fog.near = far * 1.1;
    fog.far = far * 4.6;
    const clearings = this.sets.map((set, i) => {
      const { position, yaw } = this.route.stops[i];
      set.group.position.copy(position);
      set.group.rotation.y = yaw;
      const radius = Math.max(...set.points.map((p) => Math.hypot(p.x, p.z)));
      return { x: position.x, z: position.z, radius: radius + 1.5 };
    });
    // On a phone the city would stay out of the picture, so on curved ground it comes up close beside the stops.
    const wide = Math.max(...this.sets.flatMap((set, i) => set.points.map((p) => Math.abs(p.x + this.route.stops[i].position.x))));
    const room = curve && { half: curve.half, lane: view.portrait ? wide + 2 : undefined };
    if (this.city) {
      this.scene.remove(this.city.mesh);
      release(this.city.mesh);
    }
    this.city = new City(this.options.content.days.map((d) => d.level), this.route, clearings, this.options.designs ? { x: 0, z: 0, radius: 1e4 } : clearings[2], room);
    // Sides that roll up overhead face the light at a slant, which glares on anything smooth.
    if (curve?.sides) (this.city.mesh.material as THREE.MeshStandardMaterial).roughness = 0.85;
    this.scene.add(this.city.mesh);
    this.scene.updateMatrixWorld(true);
    this.enter();
  }

  /** Compiles every shader and draws every stop once out of sight, so nothing is new when it is first seen. */
  private async warm(onLoad?: (share: number) => void) {
    onLoad?.(0.75);
    await this.renderer.compileAsync(this.scene, this.camera);
    if (this.dead) return;
    const culled: THREE.Object3D[] = [];
    this.scene.traverse((o) => {
      if (o.frustumCulled) culled.push(o);
      o.frustumCulled = false;
    });
    for (let i = 0; i < this.sets.length; i++) {
      if (this.mode) this.conduct(0);
      else this.pose(i, 0);
      this.renderer.render(this.scene, this.camera);
      onLoad?.(0.8 + 0.2 * ((i + 1) / this.sets.length));
      await nextFrame();
      if (this.dead) return;
    }
    for (const o of culled) o.frustumCulled = true;
    // The graphics card is still busy with all that; the first frame shown would wait for it.
    const gl = this.renderer.getContext() as WebGL2RenderingContext;
    const done = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    if (!done) return;
    gl.flush();
    for (let i = 0; i < 100 && !this.dead && gl.clientWaitSync(done, 0, 0) === gl.TIMEOUT_EXPIRED; i++) {
      await new Promise((next) => setTimeout(next, 10));
    }
    gl.deleteSync(done);
  }

  /** The light follows `at`; shadow texels stay put on the ground as it does, so edges don't crawl. */
  private shine(at: THREE.Vector3, eye: THREE.Vector3) {
    const { key, rim } = this;
    const texel = (this.reach * 2) / this.shadowSize;
    SIDE.crossVectors(UP, KEY).normalize();
    RISE.crossVectors(KEY, SIDE);
    const a = Math.round(at.dot(SIDE) / texel) * texel;
    const b = Math.round(at.dot(RISE) / texel) * texel;
    key.target.position.set(0, 0, 0).addScaledVector(SIDE, a).addScaledVector(RISE, b).addScaledVector(KEY, at.dot(KEY));
    key.position.copy(key.target.position).addScaledVector(KEY, 45);
    BACK.copy(at).sub(eye).setY(0).normalize();
    rim.target.position.copy(at);
    rim.position.copy(at).addScaledVector(BACK, 20).addScaledVector(UP, 11);
    rim.position.x += 14;
  }

  /** One frame of a view, which places the camera itself. */
  private conduct(dt: number) {
    const mode = this.mode!;
    const { key, flatKey } = this;
    mode.update(dt);
    this.camera.updateMatrixWorld();
    this.sky.position.copy(this.camera.position);
    this.shine(mode.focus, this.seer.position);
    if (mode.tilt) {
      // Seen from a curve, its shine on the roofs would be too much.
      this.rim.intensity = 0.55;
      flatKey.matrixWorld.setPosition(key.position);
      flatKey.target.matrixWorld.setPosition(key.target.position);
      for (const light of [key, this.rim]) light.position.sub(light.target.position).applyQuaternion(mode.tilt).add(light.target.position);
    }
    const p = this.progress.value;
    const lit = this.focused ?? this.lit;
    this.sets.forEach((set, i) => set.update(mode.away(i - p), dt, lit, this.pressed));
    this.city?.setCalm(mode.tilt ? 0 : smooth(1 - Math.abs(2 - p)));
  }

  /** Puts everything where it belongs at `p`. The scene is a function of this one number. */
  private pose(p: number, dt: number) {
    const { eye, look, camera } = this;
    this.route.read(p, eye, look);
    this.shine(look, eye);

    // Pointer lean and a slow drift, both round what is looked at.
    const drift = this.options.reduced ? 0 : 0.0075;
    const yaw = this.orbit - this.lean.x * 0.03 + Math.sin(this.time * 0.31) * drift;
    const tilt = this.lean.y * 0.014 + Math.sin(this.time * 0.23 + 1) * drift * 0.5;
    ARM.copy(eye).sub(look);
    ARM.applyAxisAngle(UP, yaw);
    SIDE.crossVectors(UP, ARM).normalize();
    ARM.applyAxisAngle(SIDE, tilt);
    camera.position.copy(look).add(ARM);
    camera.lookAt(look);
    camera.updateMatrixWorld();
    this.sky.position.copy(camera.position);
    const lit = this.focused ?? this.lit;
    this.sets.forEach((set, i) => set.update(i - p, dt, lit, this.pressed));
    this.city?.setCalm(this.options.designs ? 0.6 : smooth(1 - Math.abs(2 - p)));
  }

  private frame = (now: number) => {
    this.raf = requestAnimationFrame(this.frame);
    const real = (now - (this.last || now)) / 1000;
    this.last = now;
    this.step(real);
    this.keepUp(real);
  };

  /** One frame, `real` seconds after the last. */
  step(real: number) {
    // After a slow frame the walk carries on from where it was instead of jumping ahead.
    const dt = Math.min(real, 1 / 30);
    this.time += dt;
    this.progress.step(dt);
    this.lean.x = damp(this.lean.x, this.pointer.x, 3, dt);
    this.lean.y = damp(this.lean.y, this.pointer.y, 3, dt);
    if (this.mode) this.conduct(dt);
    else this.pose(this.progress.value, dt);
    if (this.pointer.inside && !this.drag) this.point();
    this.renderer.render(this.scene, this.camera);
    this.veil?.draw(this.renderer, dt);
    const nearest = clamp(Math.round(this.progress.value), 0, this.count - 1);
    if (nearest !== this.current) {
      this.current = nearest;
      this.options.onStop(nearest);
    }
  }

  // Moving

  get moving() {
    return Math.abs(this.progress.velocity) > 0.02;
  }

  /** Counts from where the walk is headed, so two quick presses add up to one longer move. */
  by(stops: number) {
    this.go(Math.round(this.progress.target) + stops);
  }

  go(index: number) {
    const target = clamp(index, 0, this.count - 1);
    window.clearTimeout(this.settle);
    if (this.options.reduced) return this.dissolve(target);
    this.progress.to(target, moveTime(target - this.progress.value));
  }

  private dissolve(target: number) {
    if (target === this.progress.target || !this.ready) return;
    this.renderer.render(this.scene, this.camera);
    this.veil ??= new Veil();
    this.veil.take(this.renderer);
    this.progress.jump(target);
  }

  private scroll(delta: number) {
    if (this.options.reduced) return;
    const { wheel } = this;
    const now = performance.now();
    if (now - wheel.at > SAME_SCROLL || (wheel.to - wheel.from) * delta < 0) wheel.from = wheel.to = this.progress.target;
    // The fading end of a trackpad's glide doesn't hold the walk back from settling.
    const gliding = now - wheel.at < 100 && Math.abs(delta) * WHEEL < 6;
    wheel.at = now;
    wheel.to = clamp(wheel.to + delta, 0, this.count - 1);
    if (gliding) return;
    // Past `ENOUGH` it is one move to the next stop, so scrolling there has a single, even hill too.
    const stop = this.headed();
    const { target } = this.progress;
    const ahead = delta > 0 ? Math.max(target, wheel.to, stop) : Math.min(target, wheel.to, stop);
    if (ahead !== target) this.progress.to(ahead, moveTime(ahead - this.progress.value));
    window.clearTimeout(this.settle);
    this.settle = window.setTimeout(this.drift, SETTLE);
  }
  /** The stop a scroll is on its way to. */
  private headed() {
    const { from, to } = this.wheel;
    const stop = to > from ? Math.floor(to + 1 - ENOUGH) : to < from ? Math.ceil(to - 1 + ENOUGH) : Math.round(to);
    return clamp(stop, 0, this.count - 1);
  }
  private drift = () => {
    const stop = this.headed();
    if (stop !== this.progress.target) this.progress.to(stop, moveTime(1));
  };

  // Pointing

  private on<T extends Event>(at: EventTarget, name: string, run: (e: T) => void, options?: AddEventListenerOptions) {
    at.addEventListener(name, run as EventListener, options);
    this.removers.push(() => at.removeEventListener(name, run as EventListener, options));
  }

  private listen() {
    const { canvas } = this.options;
    this.watch(canvas);
    let wheeled = 0;
    this.on<WheelEvent>(canvas, 'wheel', (e) => {
      e.preventDefault();
      if (e.ctrlKey) return;
      const unit = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? window.innerHeight : 1;
      const delta = (Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX) * unit;
      if (this.options.reduced) {
        if (e.timeStamp - wheeled > 700 && Math.abs(delta) > 8) {
          wheeled = e.timeStamp;
          this.by(Math.sign(delta));
        }
        return;
      }
      this.scroll(clamp(delta, -300, 300) / WHEEL);
    }, { passive: false });
    this.on<PointerEvent>(canvas, 'pointermove', (e) => {
      if (e.pointerType === 'mouse') {
        this.aim(e);
        this.pointer.x = this.pointer.dx;
        this.pointer.y = this.pointer.dy;
        this.pointer.inside = true;
      }
      const d = this.drag;
      if (!d || d.id !== e.pointerId) return;
      const dx = d.x - e.clientX;
      const dy = d.y - e.clientY;
      if (!d.moved && Math.hypot(dx, dy) < 9) return;
      if (!d.moved) {
        d.moved = true;
        this.pressed = null;
      }
      if (this.options.reduced) return;
      // A swipe up or to the left goes on; most of a screen is one stop.
      const travel = Math.abs(dy) > Math.abs(dx) ? dy / (this.view.height * 0.55) : dx / (this.view.width * 0.8);
      const p = clamp(d.from + travel, 0, this.count - 1);
      const span = Math.max(1, e.timeStamp - d.lastAt);
      d.speed = d.speed * 0.6 + ((p - d.lastP) / span) * 0.4;
      d.lastAt = e.timeStamp;
      d.lastP = p;
      this.progress.to(p, 0.7);
    });
    this.on<PointerEvent>(canvas, 'pointerleave', () => {
      this.pointer.inside = false;
      this.pointer.x = this.pointer.y = 0;
      this.light(null);
    });
    this.on<PointerEvent>(canvas, 'pointerdown', (e) => {
      if (e.button !== 0 || this.drag) return;
      this.aim(e);
      const found = this.find();
      this.pressed = found?.id ?? null;
      const touch = e.pointerType !== 'mouse';
      if (touch) this.day(found?.day ?? -1);
      const at = this.progress.target;
      this.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, from: at, moved: false, lastAt: e.timeStamp, lastP: at, speed: 0 };
      window.clearTimeout(this.settle);
      canvas.setPointerCapture(e.pointerId);
    });
    const up = (e: PointerEvent) => {
      const d = this.drag;
      if (!d || d.id !== e.pointerId) return;
      this.drag = null;
      const id = this.pressed;
      this.pressed = null;
      if (d.moved) {
        if (this.options.reduced) {
          const dx = d.x - e.clientX;
          const dy = d.y - e.clientY;
          const way = Math.abs(dy) > Math.abs(dx) ? dy : dx;
          if (Math.abs(way) > 40) this.by(Math.sign(way));
          return;
        }
        // Where the swipe would have carried on to, but never more than one stop from where it began.
        const quick = e.timeStamp - d.lastAt < 80 ? d.speed * 260 : 0;
        const from = Math.round(d.from);
        this.go(clamp(Math.round(d.lastP + quick), from - 1, from + 1));
      } else if (id && e.type === 'pointerup') {
        this.aim(e);
        if (this.find()?.id === id) this.options.onSelect(id);
      }
    };
    this.on(canvas, 'pointerup', up);
    this.on(canvas, 'pointercancel', up);
    this.on<KeyboardEvent>(window, 'keydown', (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      if ((e.target as HTMLElement).closest?.('input,textarea,select,[role=dialog]') || document.querySelector('[role=dialog]')) return;
      const steps: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, PageDown: 1, ArrowLeft: -1, ArrowUp: -1, PageUp: -1, Home: -99, End: 99 };
      if (!steps[e.key]) return;
      e.preventDefault();
      this.by(steps[e.key]);
    });
  }

  /** Lays everything out again when the window changes. */
  private watch(canvas: HTMLCanvasElement) {
    let resized = 0;
    const observer = new ResizeObserver(() => {
      window.clearTimeout(resized);
      resized = window.setTimeout(this.resize, 60);
    });
    observer.observe(canvas);
    this.removers.push(() => {
      observer.disconnect();
      window.clearTimeout(resized);
    });
  }

  private resize = () => {
    if (this.dead) return;
    const view = this.readView();
    const same = this.view.width === view.width && this.view.height === view.height && this.view.top === view.top && this.view.bottom === view.bottom;
    if (same) return;
    const turned = view.portrait !== this.view.portrait;
    this.view = view;
    if (turned) void this.build();
    else this.lay();
  };

  private aim(e: PointerEvent) {
    const box = this.options.canvas.getBoundingClientRect();
    this.pointer.dx = ((e.clientX - box.left) / box.width) * 2 - 1;
    this.pointer.dy = ((e.clientY - box.top) / box.height) * 2 - 1;
  }

  /** What is under the pointer in the stop the camera is at. */
  private find(): { id: string; day: number } | null {
    const p = this.progress.value;
    const set = this.sets[clamp(Math.round(p), 0, this.count - 1)];
    if (!set || Math.abs(p - Math.round(p)) > 0.25) return null;
    this.ray.setFromCamera(new THREE.Vector2(this.pointer.dx, -this.pointer.dy), this.seer);
    const owners = new Map<THREE.Object3D, Thing>();
    for (const t of set.things) for (const m of t.meshes) owners.set(m, t);
    const targets = Array.from(owners.keys());
    if (set instanceof Contributions) targets.push(set.picks);
    const hit = this.ray.intersectObjects(targets, false)[0];
    if (!hit) return null;
    const owner = owners.get(hit.object);
    return owner ? { id: owner.id, day: -1 } : { id: 'contributions', day: hit.instanceId ?? -1 };
  }

  private point() {
    const found = this.find();
    this.light(found && found.day < 0 ? found.id : null, !!found);
    this.day(found?.day ?? -1);
  }
  private light(id: string | null, hand = !!id) {
    this.lit = id;
    this.options.canvas.style.cursor = hand ? 'pointer' : '';
    if (!hand) this.day(-1);
  }
  private day(index: number) {
    const set = this.sets[2];
    if (set instanceof Contributions) set.hover(index, this.camera);
  }

  /** Keyboard focus on a link: goes to its stop and lights its object. */
  focus(id: string | null, stop?: number) {
    this.focused = id;
    if (stop !== undefined && Math.round(this.progress.target) !== stop) this.go(stop);
  }

  // Keeping up

  /** Gives up resolution, then shadow detail, then some of the city, if frames keep arriving late. */
  private keepUp(real: number) {
    const { pace } = this;
    // Long gaps are a hidden tab, not slow graphics.
    if (pace.done || real <= 0 || real > 0.1) return;
    pace.frames++;
    pace.time += real;
    if (pace.time < 1.2) return;
    const took = pace.time / pace.frames;
    const slow = took > 1 / 50;
    // Changing buffers takes a moment, so it waits until the camera is still.
    if (slow && this.moving) return;
    pace.frames = pace.time = 0;
    if (!slow) {
      pace.late = pace.before = 0;
      return;
    }
    // One bad moment is not a slow device.
    if (++pace.late < 3) return;
    const full = Math.min(window.devicePixelRatio, 2);
    // Fewer pixels didn't help, so something else sets the pace (a Mac saving power draws 30 a second).
    if (pace.before && took > pace.before * 0.9 && this.ratio < full) {
      pace.done = true;
      this.ratio = full;
      this.renderer.setPixelRatio(full);
      return;
    }
    pace.late = 0;
    pace.before = took;
    if (this.ratio > 1) {
      this.ratio = Math.max(1, this.ratio - 0.25);
      this.renderer.setPixelRatio(this.ratio);
    } else if (this.shadowSize > 512) {
      this.shadowSize /= 2;
      this.key.shadow.mapSize.setScalar(this.shadowSize);
      this.key.shadow.map?.dispose();
      this.key.shadow.map = null;
    } else if (pace.level < 3) this.city?.thin(1 - ++pace.level * 0.25);
  }

  /** For tests: stops the clock so `step` can be called by hand, and says where the camera is. */
  hold() {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
  }
  get state() {
    return {
      progress: this.progress.value,
      eye: this.eye.toArray(),
      look: this.look.toArray(),
      ratio: this.ratio,
      shadow: this.shadowSize,
      info: { ...this.renderer.info.render, programs: this.renderer.info.programs?.length, ...this.renderer.info.memory }
    };
  }

  destroy() {
    this.dead = true;
    cancelAnimationFrame(this.raf);
    window.clearTimeout(this.settle);
    for (const remove of this.removers) remove();
    this.bending?.straighten();
    release(this.scene);
    for (const set of this.sets) release(set.group);
    this.veil?.dispose();
    this.key.dispose();
    this.environment?.dispose();
    this.avatar?.dispose();
    this.renderer.dispose();
    this.renderer.forceContextLoss();
  }
}

const SHADOW_MATRICES = THREE.LightShadow.prototype.updateMatrices;

/** Frames a stop from a given height, so the camera can go from one to the next without rising and sinking. */
function frameFrom(points: THREE.Vector3[], height: number, view: View) {
  let [low, high] = [0.02, 0.8];
  let framed = frameSet(points, high, view);
  for (let i = 0; i < 12; i++) {
    const pitch = (low + high) / 2;
    framed = frameSet(points, pitch, view);
    if (framed.eye.y > height) high = pitch;
    else low = pitch;
  }
  return framed;
}

/** Where each stop goes on curved ground: behind the one before it, with room to see it from. */
function inLine(sets: StopSet[], framed: Framed[], gap: number) {
  const deep = sets.map((s) => ({ front: Math.max(...s.points.map((p) => p.z)), back: Math.min(...s.points.map((p) => p.z)) }));
  let z = 0;
  return deep.map(({ back }, i) => {
    // Far enough on that the ground can curve behind where a stop is seen from, and lie flat from there.
    if (i > 0) z -= framed[i].eye.z + gap;
    const at = z;
    z += back;
    return at;
  });
}

const UP = new THREE.Vector3(0, 1, 0);
const SIDE = new THREE.Vector3();
const RISE = new THREE.Vector3();
const BACK = new THREE.Vector3();
const ARM = new THREE.Vector3();

/** Matt black, with the city's empty lots just showing, so the ground passes by as the camera moves. */
function floor() {
  const material = new THREE.MeshLambertMaterial({ color: '#111114' });
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vLot;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>\nvLot=position.xz/${PITCH.toFixed(2)};`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vLot;')
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        vec2 lot=abs(fract(vLot+.5)-.5);vec2 px=max(fwidth(vLot),1e-4);
        vec2 inside=smoothstep(.4+px,.4-px,lot);
        diffuseColor.rgb*=1.+.45*inside.x*inside.y*(1.-smoothstep(.25,.8,max(px.x,px.y)));`
      );
  };
  return material;
}

/** Waits until all of a set's text is laid out and its letters are on the graphics card. */
function laidOut(set: StopSet) {
  const waits: Promise<void>[] = [];
  set.group.traverse((o) => {
    const text = o as THREE.Object3D & { sync?: (done: () => void) => void };
    if (text.sync) waits.push(new Promise((done) => text.sync!(done)));
  });
  return Promise.all(waits);
}

/** With reduced motion: the last picture, fading away over the new stop. */
class Veil {
  private scene = new THREE.Scene();
  private camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  // Copies the screen's own values straight back, so it is a shader without any colour handling.
  private material = new THREE.ShaderMaterial({
    transparent: true,
    depthTest: false,
    depthWrite: false,
    uniforms: { picture: { value: null as THREE.FramebufferTexture | null }, opacity: { value: 0 } },
    vertexShader: 'varying vec2 at;void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: 'uniform sampler2D picture;uniform float opacity;varying vec2 at;void main(){gl_FragColor=vec4(texture2D(picture,at).rgb,opacity);}'
  });
  private left = 0;

  constructor() {
    this.scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.material));
  }
  take(renderer: THREE.WebGLRenderer) {
    const size = renderer.getDrawingBufferSize(new THREE.Vector2());
    this.material.uniforms.picture.value?.dispose();
    const texture = new THREE.FramebufferTexture(size.x, size.y);
    renderer.copyFramebufferToTexture(texture);
    this.material.uniforms.picture.value = texture;
    this.left = 1;
  }
  draw(renderer: THREE.WebGLRenderer, dt: number) {
    if (this.left <= 0) return;
    this.left -= dt / 0.4;
    this.material.uniforms.opacity.value = smooth(this.left);
    renderer.autoClear = false;
    renderer.render(this.scene, this.camera);
    renderer.autoClear = true;
  }
  dispose() {
    this.material.uniforms.picture.value?.dispose();
    release(this.scene);
  }
}
