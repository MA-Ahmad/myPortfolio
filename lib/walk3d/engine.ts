import * as THREE from 'three';
import { createWorld, type World, type WorldName } from './worlds';

/**
 * Walks through a page in 3D. The sections are the page's own elements: each is fixed to the
 * screen and given one `matrix3d` that holds the camera, so nothing is cloned, photographed or
 * moved in the DOM, and links keep working. At a stop the matrix is a whole-pixel translation,
 * so the browser draws the text exactly as it does on the flat page. three.js only draws what is
 * around them, through the same camera.
 *
 * Units are CSS pixels. The camera stands `focal` pixels from a section, where it is life size.
 */
export type WalkOptions = {
  /** The page's sections, in order. */
  sections: HTMLElement[];
  /** Holds the canvas and gets the page's scroll length. */
  host: HTMLElement;
  /** Clear space for a fixed header and toolbar. */
  inset: { top: number; bottom: number };
  world: WorldName;
  /** Activity levels 0-4, day by day, for the Commits world. */
  levels: number[];
  reduced: boolean;
  onStop?: (index: number) => void;
};

export type Slab = {
  x: number;
  y: number;
  z: number;
  yaw: number;
  w: number;
  h: number;
  side: number;
};

type Piece = { el: HTMLElement; dx: number; dy: number; dz: number; delay: number };

type Stop = Slab & {
  el: HTMLElement;
  style: string | null;
  pieces: Piece[];
  /** Where the camera stands, and how far it moves down a section taller than the screen. */
  cam: THREE.Vector3;
  top: number;
  pan: number;
  from: number;
  state: 'hidden' | 'rest' | 'moving';
};

const REST = 220; // scroll spent standing still at a stop
const TRAVEL = 1150; // scroll spent between two stops
const FLOOR_GAP = 70;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, v: number) => {
  const k = clamp((v - a) / (b - a));
  return k * k * (3 - 2 * k);
};
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const hash = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

const PIECE_TAGS = /^(img|svg|canvas|video|picture|h1|h2|h3|button)$/i;

/** The parts of a section that fly in on their own: pictures, headings and painted boxes. */
function findPieces(section: HTMLElement): HTMLElement[] {
  const found: HTMLElement[] = [];
  const area = section.offsetWidth * section.offsetHeight;
  const visit = (parent: Element, depth: number) => {
    for (const child of Array.from(parent.children)) {
      if (!(child instanceof HTMLElement || child instanceof SVGElement)) continue;
      const rect = child.getBoundingClientRect();
      if (rect.width < 14 || rect.height < 14) continue;
      const style = getComputedStyle(child);
      if (style.position === 'fixed' || style.visibility === 'hidden' || style.opacity === '0') continue;
      const painted =
        parseFloat(style.borderTopLeftRadius) > 3 &&
        (style.backgroundColor !== 'rgba(0, 0, 0, 0)' || parseFloat(style.borderTopWidth) > 0);
      // Short bits of text, like the two halves of a date, stay with their line.
      const text = rect.width > 120 && Array.from(child.childNodes).some((n) => n.nodeType === 3 && n.textContent?.trim());
      const own = PIECE_TAGS.test(child.tagName) || painted || text;
      if (own && rect.width * rect.height < area * 0.85) {
        // An element that already has a transform keeps it.
        if (style.transform === 'none' && child instanceof HTMLElement) found.push(child);
      } else if (depth < 9) visit(child, depth + 1);
    }
  };
  visit(section, 0);
  return found.length > 40 ? found.filter((_, i) => i % Math.ceil(found.length / 40) === 0) : found;
}

export class Walk {
  private stops: Stop[] = [];
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(50, 1, 20, 12000);
  private slabs = new THREE.Group();
  private world: World | null = null;
  private canvas = document.createElement('canvas');
  private vw = 0;
  private vh = 0;
  private focal = 1100;
  private pos = 0;
  private raf = 0;
  private last = 0;
  private time = 0;
  private current = -1;
  private mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  private settle = 0;
  private born = performance.now();
  private view = new THREE.Matrix4();
  private m = new THREE.Matrix4();
  private hostMin: string;
  private touching = false;
  private ratio = Math.min(window.devicePixelRatio, 2);
  private slow = 0;

  constructor(private options: WalkOptions) {
    const { host } = options;
    this.hostMin = host.style.minHeight;
    this.canvas.className = 'walk3d-canvas';
    this.canvas.setAttribute('aria-hidden', 'true');
    host.prepend(this.canvas);
    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true });
    this.renderer.setClearColor('#09090b');
    this.scene.add(this.slabs);

    this.stops = options.sections.map((el) => ({
      el,
      style: el.getAttribute('style'),
      pieces: [],
      cam: new THREE.Vector3(),
      top: 0,
      pan: 0,
      from: 0,
      state: 'moving',
      x: 0,
      y: 0,
      z: 0,
      yaw: 0,
      w: 0,
      h: 0,
      side: 1
    }));
    for (const stop of this.stops) {
      const width = Math.min(stop.el.offsetWidth, options.sections[0].offsetWidth);
      const pieces = findPieces(stop.el);
      const box = stop.el.getBoundingClientRect();
      stop.w = Math.round(width);
      stop.pieces = pieces.map((el, i) => {
        const r = el.getBoundingClientRect();
        const cx = (r.left + r.width / 2 - box.left) / box.width - 0.5;
        const cy = (r.top + r.height / 2 - box.top) / box.height - 0.5;
        // Lines of text mostly come forward, so they don't cross each other on the way in.
        const loose = r.width > 160 && r.height < 90 ? 0.25 : 1;
        return {
          el,
          dx: (cx * 260 + (hash(i) - 0.5) * 120) * loose,
          dy: (cy * 200 + (hash(i + 50) - 0.5) * 120) * loose,
          dz: 90 + hash(i + 90) * 420,
          delay: hash(i + 7) * 0.45
        };
      });
    }
    document.documentElement.setAttribute('data-walk3d', '');
    for (const stop of this.stops) {
      stop.el.setAttribute('data-walk3d-stop', '');
      stop.el.style.width = `${stop.w}px`;
    }
    this.measure();
    this.setWorld(options.world);

    window.scrollTo(0, 0);
    window.addEventListener('resize', this.onResize);
    window.addEventListener('scroll', this.onScroll, { passive: true });
    window.addEventListener('pointermove', this.onPointer, { passive: true });
    window.addEventListener('touchstart', this.onTouch, { passive: true });
    window.addEventListener('touchend', this.onTouchEnd, { passive: true });
    window.addEventListener('keydown', this.onKey);
    this.observer = new ResizeObserver(() => {
      if (this.stops.some((s) => s.el.offsetHeight !== s.h)) this.measure();
    });
    for (const stop of this.stops) this.observer.observe(stop.el);
    this.raf = requestAnimationFrame(this.frame);
  }
  private observer: ResizeObserver;

  /** Lays the stops out along the path. Runs again when a section or the window changes size. */
  private measure() {
    this.vw = document.documentElement.clientWidth;
    this.vh = window.innerHeight;
    const { inset } = this.options;
    const narrow = this.vw < 700;
    this.focal = narrow ? 900 : clamp(this.vh * 1.25, 900, 1400);
    const gap = narrow ? 1700 : this.focal * 1.2 + 900;
    const room = this.vh - inset.top - inset.bottom;
    // The camera looks straight ahead, so a section centred between the bars sits a little off centre.
    const shift = (inset.top - inset.bottom) / 2;
    let from = 0;
    this.stops.forEach((s, i) => {
      s.h = s.el.offsetHeight;
      s.side = i % 2 ? -1 : 1;
      s.yaw = -s.side * (narrow ? 0.3 : 0.4);
      s.x = s.side * (s.w / 2 + (narrow ? 90 : 190));
      s.z = -i * gap;
      s.y = Math.max(FLOOR_GAP + s.h / 2, narrow ? 300 : 340);
      s.pan = Math.max(0, s.h - room + 24);
      s.top = s.pan ? s.y + s.h / 2 + 12 - room / 2 : s.y;
      s.cam.set(
        s.x + Math.sin(s.yaw) * this.focal,
        s.top + shift,
        s.z + Math.cos(s.yaw) * this.focal
      );
      s.from = from;
      from += REST + s.pan + TRAVEL;
      s.state = 'moving';
    });
    const length = from - TRAVEL + this.vh;
    this.options.host.style.minHeight = `${length}px`;
    this.camera.fov = (2 * Math.atan(this.vh / 2 / this.focal) * 180) / Math.PI;
    this.camera.aspect = this.vw / this.vh;
    this.camera.updateProjectionMatrix();
    this.renderer.setPixelRatio(this.ratio);
    this.renderer.setSize(this.vw, this.vh, false);
    this.buildSlabs();
    if (this.world) this.setWorld(this.world.name);
  }

  /** The body behind each section: a dark block with lit edges and a soft light around it. */
  private buildSlabs() {
    dispose(this.slabs);
    for (const s of this.stops) {
      const group = new THREE.Group();
      const depth = 26;
      // Its front is covered by the section itself; only the sides ever show.
      const side = new THREE.MeshBasicMaterial({ color: '#34343a' });
      const lid = new THREE.MeshBasicMaterial({ color: '#4a4a52' });
      const dark = new THREE.MeshBasicMaterial({ color: '#0c0c0f' });
      const body = new THREE.Mesh(new THREE.BoxGeometry(s.w, s.h, depth), [side, side, lid, dark, dark, dark]);
      body.position.z = -depth / 2 - 1;
      const pad = 420;
      const glow = new THREE.Mesh(
        new THREE.PlaneGeometry(s.w + pad * 2, s.h + pad * 2),
        new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          uniforms: { size: { value: new THREE.Vector2(s.w, s.h) }, pad: { value: pad } },
          vertexShader: `varying vec2 p;varying float up;void main(){p=position.xy;up=(modelMatrix*vec4(position,1.)).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
          fragmentShader: `uniform vec2 size;uniform float pad;varying vec2 p;varying float up;
            float n(vec2 c){return fract(sin(dot(c,vec2(12.9898,78.233)))*43758.5453);}
            void main(){vec2 q=max(abs(p)-size*.5,0.);float d=length(q)/pad;float a=pow(max(0.,1.-d),3.)*.15*smoothstep(-10.,260.,up);
            gl_FragColor=vec4(vec3(.86,.88,1.)*max(0.,a+(n(gl_FragCoord.xy)-.5)/255.*step(.002,a)),1.);}`
        })
      );
      glow.position.z = -depth - 2;
      group.add(glow, body);
      group.position.set(s.x, s.y, s.z);
      group.rotation.y = s.yaw;
      this.slabs.add(group);
    }
  }

  setWorld(name: WorldName) {
    if (this.world) {
      this.scene.remove(this.world.group);
      dispose(this.world.group);
    }
    const path: THREE.Vector3[] = [];
    const point = new THREE.Vector3();
    for (let i = 0; i < this.stops.length - 1; i++) {
      for (let k = 0; k < 24; k++) {
        this.walkPose(i, k / 24, point);
        path.push(point.clone());
      }
    }
    path.push(this.stops[this.stops.length - 1].cam.clone());
    this.world = createWorld(name, { slabs: this.stops, path, levels: this.options.levels, narrow: this.vw < 700 });
    this.scene.add(this.world.group);
  }

  /** The camera between stop `i` and the next one, `k` from 0 to 1. Returns its yaw. */
  private walkPose(i: number, k: number, out: THREE.Vector3) {
    const a = this.stops[i];
    const b = this.stops[Math.min(i + 1, this.stops.length - 1)];
    const u = smooth(0, 1, k) * 0.55 + k * k * k * (k * (6 * k - 15) + 10) * 0.45;
    const v = 1 - u;
    const ay = a.cam.y - a.pan;
    const ax1 = -a.side * 330;
    const bx1 = -a.side * 260;
    const span = a.cam.z - b.cam.z;
    const c0 = v * v * v;
    const c1 = 3 * v * v * u;
    const c2 = 3 * v * u * u;
    const c3 = u * u * u;
    out.set(
      c0 * a.cam.x + c1 * ax1 + c2 * bx1 + c3 * b.cam.x,
      lerp(ay, b.cam.y, u),
      c0 * a.cam.z + c1 * (a.cam.z - span * 0.3) + c2 * (b.cam.z + span * 0.32) + c3 * b.cam.z
    );
    // Eye level drops towards the path on the way, and rises again to the next section.
    const mid = Math.sin(u * Math.PI) ** 2;
    out.y = lerp(out.y, Math.min(out.y, 380), mid * 0.8);
    return lerp(a.yaw, b.yaw, smooth(0.02, 0.82, u));
  }

  stopAt(index: number) {
    const s = this.stops[clamp(index, 0, this.stops.length - 1)];
    window.scrollTo({ top: s.from + (index ? REST * 0.5 : 0), behavior: this.options.reduced ? 'auto' : 'smooth' });
  }

  get index() {
    return Math.max(0, this.current);
  }

  private locate(p: number) {
    let i = 0;
    while (i < this.stops.length - 1 && p >= this.stops[i + 1].from) i++;
    const s = this.stops[i];
    const into = p - s.from;
    const rest = REST + s.pan;
    if (into <= rest || i === this.stops.length - 1) {
      return { i, k: 0, pan: clamp(into - REST / 2, 0, s.pan) };
    }
    return { i, k: clamp((into - rest) / TRAVEL), pan: s.pan };
  }

  private frame = (now: number) => {
    this.raf = requestAnimationFrame(this.frame);
    const dt = Math.min(0.06, (now - (this.last || now)) / 1000);
    this.last = now;
    this.time += dt;
    this.keepUp(dt);
    const target = clamp(window.scrollY, 0, this.options.host.offsetHeight);
    this.pos = this.options.reduced ? target : lerp(this.pos, target, 1 - Math.exp(-dt * 7));
    if (Math.abs(target - this.pos) < 0.4) this.pos = target;
    const mouse = this.mouse;
    mouse.x = lerp(mouse.x, mouse.tx, 1 - Math.exp(-dt * 4));
    mouse.y = lerp(mouse.y, mouse.ty, 1 - Math.exp(-dt * 4));

    const at = this.locate(this.pos);
    const cam = this.camera;
    let yaw: number;
    if (at.k > 0) {
      yaw = this.walkPose(at.i, at.k, cam.position);
      if (!this.options.reduced) cam.position.y += Math.sin(at.k * Math.PI * 6) * 5 * Math.sin(at.k * Math.PI);
    } else {
      const s = this.stops[at.i];
      cam.position.copy(s.cam);
      cam.position.y -= Math.round(at.pan);
      yaw = s.yaw;
    }
    const roll = at.k > 0 ? Math.sin(at.k * Math.PI) * this.stops[at.i].side * -0.018 : 0;
    cam.rotation.set(0, yaw, roll, 'YXZ');
    cam.updateMatrixWorld();
    this.view.copy(cam.matrixWorld).invert();
    this.place(at);

    // The scenery leans with the mouse; the sections hold still so they stay sharp.
    const lean = this.options.reduced ? 0 : 1;
    const back = cam.position.clone();
    cam.position.x += mouse.x * 26 * lean * Math.cos(yaw);
    cam.position.z -= mouse.x * 26 * lean * Math.sin(yaw);
    cam.position.y -= mouse.y * 14 * lean;
    const intro = smooth(0, 1.6, (now - this.born) / 1000);
    this.world?.update({ time: this.time, camera: back, intro, stop: at.i + at.k });
    this.slabs.position.copy(cam.position).sub(back);
    cam.updateMatrixWorld();
    this.renderer.render(this.scene, cam);
    cam.position.copy(back);

    const nearest = at.k > 0.5 ? at.i + 1 : at.i;
    if (nearest !== this.current) {
      this.current = nearest;
      this.options.onStop?.(nearest);
    }
  };

  /** Draws the scenery at a lower resolution where the graphics can't keep up. Text isn't affected. */
  private keepUp(dt: number) {
    // Longer gaps are a hidden tab or a hiccup, not a slow frame.
    if (dt > 0.024 && dt < 0.06) this.slow++;
    else this.slow = Math.max(0, this.slow - 1);
    if (this.slow < 40 || this.ratio <= 1) return;
    this.slow = 0;
    this.ratio = Math.max(1, this.ratio - 0.5);
    this.renderer.setPixelRatio(this.ratio);
    this.renderer.setSize(this.vw, this.vh, false);
  }

  private place(at: { i: number; k: number; pan: number }) {
    const { vw, vh, focal, m } = this;
    const local = new THREE.Vector3();
    this.stops.forEach((s, i) => {
      const style = s.el.style;
      const away = i - (at.i + at.k);
      local.set(s.x, s.y, s.z).applyMatrix4(this.view);
      // Behind the camera, or too far to make out.
      const depth = -local.z;
      const show = away > -1.01 && away < 3.2 && depth > -200;
      if (!show) {
        if (s.state !== 'hidden') {
          style.visibility = 'hidden';
          s.state = 'hidden';
        }
        return;
      }
      if (i === at.i && at.k === 0) {
        // Life size and square on: a plain whole-pixel offset, so text is as sharp as on the page.
        const x = Math.round((vw - s.w) / 2);
        const y = Math.round(vh / 2 - (s.y + s.h / 2 - this.camera.position.y));
        style.transform = `translate(${x}px, ${y}px)`;
        if (s.state !== 'rest') {
          style.visibility = 'visible';
          style.opacity = '';
          style.zIndex = '30';
          style.willChange = '';
          s.el.removeAttribute('data-walk3d-moving');
          s.el.inert = false;
          for (const p of s.pieces) p.el.style.transform = '';
          s.state = 'rest';
        }
        return;
      }
      if (s.state !== 'moving' || !s.el.hasAttribute('data-walk3d-moving')) {
        s.el.setAttribute('data-walk3d-moving', '');
        style.visibility = 'visible';
        style.willChange = 'transform';
        s.el.inert = true;
        s.state = 'moving';
      }
      // CSS y points down, and CSS perspective puts the eye at z = focal.
      m.makeTranslation(vw / 2, vh / 2, 0)
        .multiply(PERSPECTIVE.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, -1 / focal, 1))
        .multiply(STEP.makeTranslation(0, 0, focal))
        .multiply(FLIP)
        .multiply(this.view)
        .multiply(STEP.makeRotationY(s.yaw).setPosition(s.x, s.y, s.z))
        .multiply(FLIP)
        .multiply(STEP.makeTranslation(-s.w / 2, -s.h / 2, 0));
      style.transform = `matrix3d(${m.elements.map((v) => +v.toFixed(7)).join(',')})`;
      const fade = away < 0 ? 1 - smooth(0.42, 0.62, -away) : 1 - smooth(2.1, 3, away);
      style.opacity = fade > 0.995 ? '' : fade.toFixed(3);
      style.zIndex = String(20 - Math.round(away * 4));
      // Parts of the next section drift in and land as the camera arrives.
      const land = away <= 0 ? 0 : away;
      for (const p of s.pieces) {
        const k = away <= 0 ? 0 : smooth(0.06, 0.62, land - p.delay * 0.45);
        p.el.style.transform = k < 0.001
          ? ''
          : `translate3d(${(p.dx * k).toFixed(1)}px, ${(p.dy * k).toFixed(1)}px, ${(p.dz * k).toFixed(1)}px)`;
      }
    });
  }

  private onResize = () => this.measure();
  private onScroll = () => {
    window.clearTimeout(this.settle);
    this.settle = window.setTimeout(this.rest, 420);
  };
  /** Left between two stops, the walk finishes on its own at the nearer one. */
  private rest = () => {
    if (this.touching) return;
    const at = this.locate(window.scrollY);
    if (at.k === 0) return;
    if (at.k > 0.4) this.stopAt(at.i + 1);
    else {
      const s = this.stops[at.i];
      window.scrollTo({ top: s.from + s.pan + REST * 0.7, behavior: this.options.reduced ? 'auto' : 'smooth' });
    }
  };
  private onTouch = () => (this.touching = true);
  private onTouchEnd = () => {
    this.touching = false;
    this.onScroll();
  };
  private onPointer = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    this.mouse.tx = (e.clientX / this.vw) * 2 - 1;
    this.mouse.ty = (e.clientY / this.vh) * 2 - 1;
  };
  private onKey = (e: KeyboardEvent) => {
    if (e.metaKey || e.ctrlKey || e.altKey || (e.target as HTMLElement).closest?.('input,textarea,[role=dialog]')) return;
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    this.stopAt(this.index + step);
  };

  destroy() {
    cancelAnimationFrame(this.raf);
    window.clearTimeout(this.settle);
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('pointermove', this.onPointer);
    window.removeEventListener('touchstart', this.onTouch);
    window.removeEventListener('touchend', this.onTouchEnd);
    window.removeEventListener('keydown', this.onKey);
    this.observer.disconnect();
    document.documentElement.removeAttribute('data-walk3d');
    for (const s of this.stops) {
      for (const p of s.pieces) p.el.style.transform = '';
      s.el.removeAttribute('data-walk3d-stop');
      s.el.removeAttribute('data-walk3d-moving');
      s.el.inert = false;
      if (s.style === null) s.el.removeAttribute('style');
      else s.el.setAttribute('style', s.style);
    }
    this.options.host.style.minHeight = this.hostMin;
    if (this.world) dispose(this.world.group);
    dispose(this.slabs);
    this.renderer.dispose();
    this.canvas.remove();
    window.scrollTo(0, 0);
  }
}

const FLIP = new THREE.Matrix4().makeScale(1, -1, 1);
const PERSPECTIVE = new THREE.Matrix4();
const STEP = new THREE.Matrix4();

function dispose(group: THREE.Group) {
  group.traverse((o) => {
    const mesh = o as THREE.Mesh;
    mesh.geometry?.dispose();
    for (const material of [mesh.material ?? []].flat()) material.dispose();
  });
  group.clear();
}
