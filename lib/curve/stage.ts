import {
  BufferGeometry,
  CanvasTexture,
  Color,
  GLSL3,
  Group,
  type IUniform,
  LinearFilter,
  LinearMipmapLinearFilter,
  LineSegments,
  Mesh,
  PerspectiveCamera,
  RawShaderMaterial,
  Scene,
  ShaderMaterial,
  LinearSRGBColorSpace,
  type Texture,
  Vector2,
  Vector3,
  Vector4,
  WebGLRenderer,
  DoubleSide,
  EqualStencilFunc,
  IncrementStencilOp,
  BufferAttribute
} from 'three';
import { FACE_FILLS, SHIFT_X, SHIFT_Y, VIEW_W } from 'components/portfolio/mark-isometric';
import { PRODUCT } from 'data/profile';
import { Lines, Triangles, addDay, addLetter, addMark, addModel, addSolid, DAY_HEIGHTS, dayHeight, readModel } from './build';
import { type View, Path, shapeFor } from './path';
import { Pictures, paint } from './paint';
import { pixelFragment, pixelVertex } from './pixels';
import { Solids, buildBeside } from './beside';
import type { Label } from './scenery';
import { Wall, slabFragment, slabVertex, wallDayFragment, wallDayVertex } from './wall';
import { LOGO_ID, Logo, logoEdgeFragment, logoFragment, logoVertex } from './logo';
import type { Activity } from 'lib/github-contributions';
import { type Rect, THINGS, Things, measure } from './things';
import { type Box, type Day, type Scan, type Solid, scanPage } from './scan';
import { groundFragment, groundVertex, lineFragment, lineVertex, machineFragment, machineVertex, solidFragment, solidVertex, STOPS, TRACK_REACH, trackFragment, trackVertex } from './shaders';

const OPEN_MS = 1450;
const CLOSE_MS = 1000;
/** The MA mark is a low slab, a shade lighter than the sheet it is cut from. */
const MARK_LIFT = 12;
/** How quickly the sheet catches up with the page's own scroll position. */
const FOLLOW_MS = 85;
/** The head of the progress line glides after that. */
const GLIDE_MS = 170;

/** Kept between visits, and shared with the warm-up below. */
const pictures = new Pictures();
let model: Promise<ArrayBuffer | null> | null = null;

const loadModel = () =>
  (model ??= fetch(PRODUCT.model)
    .then((response) => (response.ok ? response.arrayBuffer() : null))
    .catch(() => null));

/** Fetches what the sheet is made of ahead of the press, so it can bend at once. */
export function warm() {
  const scan = scanPage();
  if (!scan) return;
  void pictures.load(scan.ops);
  void loadModel();
}

const smooth = (t: number) => {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
};

type Uniforms = Record<string, IUniform>;

/** `calendar`: on the calendar as it lies on the sheet, `wall` on it as it stands, `logo`: on the product's. */
export type Hit = { link: number; day: Day | null; solid: Solid | null; calendar?: boolean; wall?: boolean; logo?: boolean };

/** Everything a frame of the overlay needs to draw in step with the scene. */
export type Frame = { scan: Scan; path: Path; scroll: number; ahead: number; open: number; labels: Label[]; things: Things; wall: Wall | null; logo: Logo | null; hit: Hit; view: View; time: number; track: { x: number; y: number; done: number } };

const NOTHING: Hit = { link: -1, day: null, solid: null };

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOpen = (t: number) => 1 - Math.pow(1 - t, 2.6);

/** Draws the page as a sheet of its own and runs it: opening, following the scroll, and closing. */
export class Stage {
  scan!: Scan;
  path!: Path;
  open = 0;
  hit: Hit = NOTHING;
  onFrame: (frame: Frame) => void = () => {};
  onClosed: () => void = () => {};

  private renderer: WebGLRenderer;
  private scene = new Scene();
  private root = new Group();
  private camera = new PerspectiveCamera();
  private view: View = { width: 1, height: 1 };
  private shared: Uniforms;
  private model: ArrayBuffer | null = null;
  private labels: Label[] = [];
  private things = new Things();
  private wall = new Wall();
  /** Whether this page has a calendar to stand up, its days as they lie, and as they stand. */
  private hasWall = false;
  private lying: Mesh[] = [];
  /** The day a finger chose on the wall. */
  private touched = -1;
  private upright: Mesh[] = [];
  /** The product's logo: whether there is one, as it lies on its card, and as it is picked up. */
  readonly logo = new Logo();
  private hasLogo = false;
  private laid: Mesh[] = [];
  private raised: (Mesh | LineSegments)[] = [];
  private trash: { dispose(): void }[] = [];
  private frame = 0;
  private last = 0;
  private started = 0;
  private scroll = 0;
  /** The point of the page held at the anchor. */
  private middle = 0;
  /** How far down the page the visitor is, 0 to 1, where the line runs, and how far the page scrolls. */
  private done = 0;
  /** Seconds since the visitor came to the end of the page. */
  private readonly arrived = { value: 0 };
  private track = 0;
  private most = 1;
  private wanted: 0 | 1 = 0;
  private progress = 0;
  private pointer: { x: number; y: number } | null = null;
  private lean = { x: 0, y: 0 };
  private hovers: { id: number; amount: number }[] = [];
  private dead = false;

  constructor(
    private canvas: HTMLCanvasElement,
    private reduced: boolean,
    private year: Activity[]
  ) {
    this.renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, stencil: true, powerPreference: 'high-performance' });
    // Colours are written as the page has them, so the flat sheet matches it exactly.
    this.renderer.outputColorSpace = LinearSRGBColorSpace;
    this.renderer.setClearColor(0x000000, 0);
    this.scene.add(this.root);
    this.shared = {
      uPath: { value: null },
      uStart: { value: 0 },
      uStep: { value: 1 },
      uScroll: { value: 0 },
      uOpen: { value: 0 },
      uRange: { value: new Vector2() },
      uHover: { value: new Vector4(-1, 0, -1, 0) },
      uScreen: { value: new Vector2(1, 1) },
      uClear: { value: 0 },
      uTime: { value: 0 },
      uDone: { value: 0 },
      uThings: { value: new Float32Array(THINGS) },
      uUp: { value: 0 },
      uDim: { value: 0 },
      /** The logo is held up, and even the lights of the page go down. */
      uHush: { value: 0 },
      uSince: { value: 0 },
      uTouch: { value: new Vector3() }
    };
    this.shared.uThings.value = this.things.shown;
  }

  /** Reads the page and gets everything ready to draw. False if there is nothing to read. */
  async load() {
    const scan = scanPage();
    if (!scan) return false;
    [this.model] = await Promise.all([loadModel(), pictures.load(scan.ops), document.fonts.ready]);
    if (this.dead) return false;
    this.build(scan);
    return true;
  }

  private build(scan: Scan) {
    this.clear();
    this.scan = scan;
    this.resize();
    const { root, shared } = this;
    const half = scan.width / 2;
    const ground = new Color().setRGB(...scan.ground);
    const base: Uniforms = {
      ...shared,
      uHalf: { value: half },
      uGutter: { value: scan.gutter },
      uGround: { value: ground },
      uLine: { value: new Color().setRGB(0.121, 0.121, 0.132) },
      uShadow: { value: 0 },
      uSkew: { value: new Vector2() },
      uInk: { value: new Color().setRGB(0.985, 0.985, 0.985) },
      uInkFlat: { value: new Color().setRGB(0.98, 0.98, 0.98) },
      uMapped: { value: 1 },
      uHatch: { value: 0 },
      uShade: { value: 1 }
    };
    const material = (vertexShader: string, fragmentShader: string, uniforms: Uniforms, more = {}) => {
      const made = new RawShaderMaterial({ glslVersion: GLSL3, vertexShader, fragmentShader, uniforms, side: DoubleSide, ...more });
      this.trash.push(made);
      return made;
    };
    const add = (geometry: BufferGeometry, using: ShaderMaterial, order: number, line = false) => {
      this.trash.push(geometry);
      const mesh = line ? new LineSegments(geometry, using) : new Mesh(geometry, using);
      mesh.frustumCulled = false;
      mesh.renderOrder = order;
      root.add(mesh);
      return mesh;
    };

    this.lying = [];
    this.upright = [];
    this.laid = [];
    this.raised = [];
    const lines = new Lines();
    const density = Math.min(3, Math.max(2, this.renderer.getPixelRatio() * (this.view.width >= 768 ? 1.35 : 1.15)));
    const limit = this.renderer.capabilities.maxTextureSize;
    const anisotropy = Math.min(16, this.renderer.capabilities.getMaxAnisotropy());

    for (const tile of cutTiles(scan)) {
      const scale = Math.min(density, limit / Math.max(tile.w, tile.h));
      const picture = document.createElement('canvas');
      paint(picture, tile, scale, scan.ops, scan.background, pictures);
      const texture: Texture = new CanvasTexture(picture);
      texture.generateMipmaps = true;
      texture.minFilter = LinearMipmapLinearFilter;
      texture.magFilter = LinearFilter;
      texture.anisotropy = anisotropy;
      texture.flipY = false;
      // The canvas is only needed until its pixels are on the graphics card.
      texture.onUpdate = () => {
        picture.width = picture.height = 0;
        texture.onUpdate = null;
      };
      this.trash.push(texture);
      const own: Uniforms = { ...base, uMap: { value: texture }, uTile: { value: new Vector3(tile.w, tile.y, tile.h) } };
      add(strip(half + scan.gutter, tile.from, tile.to), material(groundVertex, groundFragment, own), 0);

      const solids = new Triangles();
      const inside = (y: number) => y >= tile.from && y < tile.to;
      scan.solids.forEach((solid, id) => inside(solid.y + solid.h / 2) && addSolid(solids, lines, solid, half, id));
      if (solids.position.length) {
        const geometry = solids.geometry();
        add(geometry, material(solidVertex, solidFragment, own), 3);
        this.shadow(geometry, own, material, add);
      }
      // The days stand too close together to shade one another without going black.
      const days = new Triangles();
      scan.days.forEach((day, i) => inside(day.y) && addDay(days, day, half, 1000 + i));
      if (days.position.length) this.lying.push(add(days.geometry(), material(solidVertex, solidFragment, own), 3) as Mesh);
    }

    const plain: Uniforms = { ...base, uMapped: { value: 0 }, uMap: { value: null }, uTile: { value: new Vector3(1, 0, 1) } };
    const blank = material(groundVertex, groundFragment, plain);
    add(strip(half + scan.gutter, -3200, 0), blank, 0);
    // It runs on past the footer and off the screen, as it does above the top.
    add(strip(half + scan.gutter, scan.height, scan.height + 3200), blank, 0);

    // The progress line, down the middle of the right-hand gutter.
    this.track = half + (scan.gutter >= 16 ? scan.gutter / 2 : scan.gutter);
    this.most = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const stops = scan.sections.map((section) => section.y).slice(0, STOPS);
    while (stops.length < STOPS) stops.push(-9999);
    const ribbon = strip(TRACK_REACH, -40, scan.height + 40);
    add(ribbon, material(trackVertex, trackFragment, { ...base, uTrack: { value: this.track }, uStops: { value: stops }, uLength: { value: scan.height } }, { transparent: true, depthWrite: false }), 6);

    const letters = new Triangles();
    for (const letter of scan.letters) addLetter(letters, letter, half);
    const card = scan.solids.find((solid) => solid.kind === 'card');
    const cut = letters.geometry();
    add(cut, material(solidVertex, solidFragment, plain), 4);
    this.shadow(cut, plain, material, add);

    this.hasLogo = !!(this.model && scan.logo && card);
    if (this.model && scan.logo && card) {
      const parts = readModel(this.model, scan.logo, half, card);
      this.logo.set(parts);
      const lying = new Triangles();
      addModel(lying, parts, LOGO_ID);
      const geometry = lying.geometry();
      this.laid.push(add(geometry, material(solidVertex, solidFragment, plain), 4) as Mesh);
      this.shadow(geometry, { ...plain, uShade: this.logo.shadow }, material, add);
      const own: Uniforms = { ...base, ...this.logo.uniforms };
      this.raised.push(
        add(this.logo.geometry(parts), material(logoVertex, logoFragment, own, { polygonOffset: true, polygonOffsetFactor: 1.2, polygonOffsetUnits: 2 }), 7),
        add(this.logo.edges(parts), material(logoVertex, logoEdgeFragment, own, { transparent: true, depthWrite: false }), 8, true)
      );
    }

    if (scan.mark) {
      const mark = new Triangles();
      const edges = new Lines();
      addMark(mark, edges, FACE_FILLS, { x: SHIFT_X, y: SHIFT_Y, w: VIEW_W }, scan.mark, half, MARK_LIFT);
      const geometry = mark.geometry();
      // It is drawn at a slant on the page and squares up as the page opens.
      const own: Uniforms = {
        ...plain,
        uSkew: { value: new Vector2(0.14, scan.mark.x + scan.mark.w / 2 - half) },
        uInk: { value: new Color().setRGB(0.17, 0.17, 0.185) },
        // As faint as its drawing on the page to begin with.
        uInkFlat: { value: new Color().setRGB(0.115, 0.115, 0.125) },
        uHatch: { value: 1 }
      };
      add(geometry, material(solidVertex, solidFragment, own), 4);
      this.shadow(geometry, own, material, add);
      add(edges.geometry(), material(lineVertex, lineFragment, own, { transparent: true, depthWrite: false }), 5, true);
    }

    const phoneSize = this.view.width < 768;
    const starlight = (from: number, to: number, size: number, more: Uniforms) => {
      // A whole number of cells across the column.
      const uPitch = { value: scan.width / Math.round(scan.width / size) };
      add(strip(half, from, to), material(pixelVertex, pixelFragment, { ...base, uPitch, ...more }, { transparent: true, depthWrite: false }), 0.5);
    };
    if (scan.mark) {
      const { mark } = scan;
      const top = this.path.top + this.view.height / 2 + this.path.lead;
      // The foot of the letters once they have squared up, and a little more.
      const end = mark.y + (291 - SHIFT_Y) * (mark.w / VIEW_W) + (phoneSize ? 8 : 16);
      starlight(top - 240, end, phoneSize ? 6.5 : 9, { uTop: { value: top }, uEnd: { value: end } });
    }
    // The same below the footer, the other way up: thickest at the bottom of the screen, where the page has run out.
    const last = this.most + this.view.height / 2 + this.path.bottom;
    const after = scan.height + 6;
    // Its cells are finer, as the sheet is so much nearer here.
    if (last - after > 40) starlight(after, last + 240, phoneSize ? 5 : 6.5, { uTop: { value: last }, uEnd: { value: after }, uSince: this.arrived });
    const objects = new Solids();
    this.labels = buildBeside(lines, objects, scan, phoneSize);
    this.things.set(measure(lines, objects));
    // Pushed back a touch, so the lines along their edges are drawn in full.
    add(objects.geometry(), material(machineVertex, machineFragment, base, { polygonOffset: true, polygonOffsetFactor: 1.2, polygonOffsetUnits: 2 }), 3);
    add(lines.geometry(), material(lineVertex, lineFragment, base, { transparent: true, depthWrite: false }), 5, true);
    this.hasWall = this.wall.set(this.year, scan, phoneSize);
    if (this.hasWall) {
      const own: Uniforms = { ...base, ...this.wall.uniforms };
      this.upright.push(
        add(this.wall.slabGeometry(), material(slabVertex, slabFragment, own, { transparent: true }), 7) as Mesh,
        add(this.wall.dayGeometry(this.year, scan), material(wallDayVertex, wallDayFragment, own, { transparent: true }), 8) as Mesh
      );
      if (this.wall.standing) this.fitWall();
    }
    this.renderer.compile(this.scene, this.camera);
  }

  private shadow(
    geometry: BufferGeometry,
    uniforms: Uniforms,
    material: (v: string, f: string, u: Uniforms, more?: object) => RawShaderMaterial,
    add: (g: BufferGeometry, m: ShaderMaterial, order: number) => Mesh | LineSegments
  ) {
    // Flattened onto the sheet; the stencil keeps overlapping parts from darkening twice.
    const using = material(solidVertex, solidFragment, { ...uniforms, uShadow: { value: 1 } }, {
      transparent: true,
      depthWrite: false,
      stencilWrite: true,
      stencilFunc: EqualStencilFunc,
      stencilRef: 0,
      stencilZPass: IncrementStencilOp
    });
    add(geometry, using, 1);
  }

  resize() {
    const view = { width: this.canvas.clientWidth || window.innerWidth, height: this.canvas.clientHeight || window.innerHeight };
    this.view = view;
    this.renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    this.renderer.setSize(view.width, view.height, false);
    this.renderer.getDrawingBufferSize(this.shared.uScreen.value as Vector2);
    const sheet = this.scan.width + this.scan.gutter * 2;
    const shape = shapeFor(view, sheet);
    if (this.path) this.path.fit(view, shape);
    else this.path = new Path(view, shape);
    const { path, camera, shared } = this;
    camera.fov = (Math.atan(view.height / 2 / path.distance) * 360) / Math.PI;
    camera.aspect = view.width / view.height;
    camera.near = path.distance * 0.08;
    camera.far = path.distance * 6;
    camera.position.set(0, 0, path.distance);
    camera.updateProjectionMatrix();
    // The lines of the floor go faint behind the section list, so it stays readable.
    shared.uClear.value = view.width >= 1024 ? (212 / view.width) * (shared.uScreen.value as Vector2).x : 0;
    shared.uPath.value = path.table;
    shared.uStart.value = path.start;
    shared.uStep.value = path.step;
    (shared.uRange.value as Vector2).set(path.top, path.bottom);
  }

  /** Reads the page again after it changed under us (a section opened, the window was resized). */
  async refresh() {
    await this.load();
  }

  start() {
    this.wanted = 1;
    this.scroll = window.scrollY;
    this.done = 0;
    if (!this.frame) {
      this.last = this.started = performance.now();
      this.frame = requestAnimationFrame(this.tick);
    }
  }

  /** Stands the calendar up, or lays it back on the sheet. */
  standWall(on: boolean) {
    if (!this.hasWall || on === this.wall.standing || (on && (this.open < 0.9 || this.logo.up))) return;
    if (on) window.scrollTo({ top: this.fitWall(), behavior: this.reduced ? 'auto' : 'smooth' });
    this.wall.stand(on);
    this.touched = -1;
    this.hit = NOTHING;
  }

  /** Picks the product's logo up off its card, or puts it back. */
  pickUp(on: boolean) {
    if (!this.hasLogo || on === this.logo.held || (on && (this.open < 0.9 || this.wall.up))) return;
    this.logo.pickUp(on);
    this.hit = NOTHING;
  }

  /** How far up the calendar is, 0 to 1. */
  get wallUp() {
    return this.wall.up;
  }

  get standing() {
    return this.wall.standing;
  }

  /** A finger can't hover: a tap on a day of the wall names it. */
  touchWall(point: { x: number; y: number }) {
    this.touched = this.wall.pick(this.path, point);
  }

  private fitWall() {
    const { path, view, scan, most } = this;
    const middleAt = (scroll: number) => scroll + view.height / 2 + path.lead * (1 - Math.min(1, scroll / most));
    return this.wall.fit(path, view, most, scan.width + scan.gutter * 2, view.width >= 1024, middleAt, (middle) => this.scrollOf(middle));
  }

  /** Parts of the screen that the things beside the sheet keep clear of. */
  keepClear(taken: Rect[]) {
    this.things.keepClear(taken);
  }

  close() {
    this.wanted = 0;
  }

  setPointer(point: { x: number; y: number } | null) {
    this.pointer = point;
  }

  /** Where to scroll for section `index` to rest in the upper part of the screen, and be the current one. */
  scrollFor(index: number) {
    const { sections } = this.scan;
    const { current } = this.path;
    const next = sections[index + 1]?.y ?? Infinity;
    const middle = Math.min(sections[index].y + this.view.height * 0.3, next - current - 12);
    return this.scrollOf(middle);
  }

  /** The scroll position that has a point of the page at the anchor. The lead shrinks on the way down, see `tick`. */
  private scrollOf(middle: number) {
    const { lead } = this.path;
    return (middle - this.view.height / 2 - lead) / (1 - Math.min(0.9, lead / this.most));
  }

  /** What is under a point of the screen: the tallest piece first, then the sheet itself. */
  pick(point: { x: number; y: number }): Hit {
    if (this.open < 0.9) return NOTHING;
    const { scan, path, wall } = this;
    if (this.logo.up > 0) return NOTHING;
    if (wall.up > 0) {
      const index = wall.standing && wall.up > 0.85 ? wall.pick(path, point) : -1;
      wall.hot = index;
      return { ...NOTHING, wall: index >= 0 || wall.covers(path, point) };
    }
    const half = scan.width / 2;
    const under = (h: number) => {
      const { x, s } = path.unproject(point.x, point.y, h);
      return { x: x + half, y: s + this.middle };
    };
    const within = (box: Box, p: { x: number; y: number }) => p.x >= box.x && p.x <= box.x + box.w && p.y >= box.y && p.y <= box.y + box.h;
    const heights = [...new Set(scan.solids.map((solid) => solid.top))].sort((a, b) => b - a);
    for (const h of heights) {
      const p = under(h);
      const solid = scan.solids.find((s) => s.top === h && within(s, p));
      if (solid) {
        const link = solid.link >= 0 ? solid.link : this.linkAt(p);
        return { link, day: null, solid, logo: this.hasLogo && link < 0 && solid.kind === 'card' && within(scan.logo!, p) };
      }
    }
    for (const h of DAY_HEIGHTS) {
      const p = under(h);
      const day = scan.days.find((d) => dayHeight(d) === h && within({ ...d, x: d.x - 1, y: d.y - 1, w: d.w + 2, h: d.h + 2 }, p));
      if (day) return { link: -1, day, solid: null, calendar: this.hasWall };
    }
    const p = under(0);
    const link = this.linkAt(p);
    if (!this.hasWall) return { link, day: null, solid: null };
    // From the names of its months down to its legend.
    const top = Math.min(...scan.days.slice(0, 7).map((d) => d.y)) - 24;
    const right = Math.max(scan.width - scan.days[0].x, ...scan.days.slice(-7).map((d) => d.x + d.w));
    const calendar = link < 0 && p.x >= scan.days[0].x && p.x <= right && p.y >= top && p.y <= wall.foot;
    return { link, day: null, solid: null, calendar };
  }

  private linkAt(p: { x: number; y: number }) {
    // The last one found is the one on top.
    return this.scan.links.findLastIndex((l) => p.x >= l.x && p.x <= l.x + l.w && p.y >= l.y && p.y <= l.y + l.h);
  }

  /** The piece that answers to a link, so pointing at its label or tabbing to it lifts it too. */
  point(link: number) {
    const solid = this.scan.solids.find((s) => s.link === link && link >= 0) ?? null;
    this.hit = { link, day: null, solid };
  }

  private tick = (now: number) => {
    this.frame = requestAnimationFrame(this.tick);
    // The first frame can carry a time from before the start.
    const dt = Math.min(50, Math.max(0, now - this.last));
    this.last = now;

    const pace = this.reduced ? 1 : this.wanted ? dt / OPEN_MS : -dt / CLOSE_MS;
    this.progress = this.reduced ? this.wanted : Math.min(1, Math.max(0, this.progress + pace));
    this.open = this.wanted ? easeOpen(this.progress) : easeInOut(this.progress);
    const target = window.scrollY;
    const follow = this.reduced ? 1 : 1 - Math.exp(-dt / FOLLOW_MS);
    this.scroll += (target - this.scroll) * follow;
    if (Math.abs(target - this.scroll) < 0.05) this.scroll = target;

    const reached = Math.min(1, Math.max(0, this.scroll / this.most));
    // It starts further along than the flat page and has given that back by the end.
    this.middle = this.scroll + this.view.height / 2 + this.path.lead * this.open * (1 - reached);
    this.done += (reached - this.done) * (this.reduced ? 1 : 1 - Math.exp(-dt / GLIDE_MS));

    const still = this.reduced || !this.pointer;
    const aim = still ? { x: 0, y: 0 } : { x: this.pointer!.x / this.view.width - 0.5, y: this.pointer!.y / this.view.height - 0.5 };
    const settle = 1 - Math.exp(-dt / 260);
    this.lean.x += (aim.x - this.lean.x) * settle;
    this.lean.y += (aim.y - this.lean.y) * settle;
    // Standing, the calendar can be looked round, and turns a little by itself where there is no mouse.
    const { up } = this.wall;
    const idle = this.reduced ? 0 : 0.05 * up * Math.sin((now - this.started) / 1900);
    this.path.yaw = -this.lean.x * (0.07 + 0.33 * up) * this.open + idle;
    this.path.pitch = -this.lean.y * (0.035 + 0.13 * up) * this.open;
    this.root.rotation.set(this.path.pitch, this.path.yaw, 0);

    this.path.bend(this.open);
    if (this.pointer && this.wanted) this.hit = this.pick(this.pointer);
    if (!this.pointer) this.wall.hot = this.touched;
    this.hover(dt);
    if (!this.wanted) {
      this.wall.stand(false);
      this.logo.pickUp(false);
    }
    this.wall.update(this.path, this.middle, this.view, dt, this.reduced);
    this.logo.update(this.path, this.middle, this.view, dt, this.reduced, this.lean);
    this.shared.uUp.value = this.wall.up;
    // The logo has words under it, so the page goes darker behind that.
    const hush = (this.shared.uHush.value = smooth(this.logo.up / 0.85));
    this.shared.uDim.value = Math.max(0.74 * smooth(this.wall.up / 0.7), 0.94 * hush);
    for (const mesh of this.laid) mesh.visible = this.logo.up === 0;
    for (const mesh of this.raised) mesh.visible = this.logo.up > 0;
    for (const mesh of this.lying) mesh.visible = this.wall.up === 0;
    for (const mesh of this.upright) mesh.visible = this.wall.up > 0;
    this.things.update(this.path, this.middle, this.view, this.open, this.reduced ? 1e6 : dt);

    const { shared } = this;
    shared.uOpen.value = this.open;
    // The sculptures beside the sheet turn, unless the visitor asked for less motion.
    if (!this.reduced) shared.uTime.value = (now - this.started) / 1000;
    if (this.open > 0.45) shared.uSince.value = this.reduced ? 99 : shared.uSince.value + dt / 1000;
    // The pixels below the footer wait until some of their stretch is in view.
    if (this.open > 0.45 && this.middle + this.path.bottom > this.scan.height + 60) {
      this.arrived.value = this.reduced ? 99 : this.arrived.value + dt / 1000;
    }
    const touch = shared.uTouch.value as Vector3;
    const under = this.pointer && !this.reduced ? this.path.unproject(this.pointer.x, this.pointer.y) : null;
    if (under) touch.set(under.x, under.s + this.middle, touch.z);
    touch.z += ((under ? 1 : 0) - touch.z) * settle;
    shared.uDone.value = this.done * this.scan.height;
    shared.uScroll.value = this.middle;
    this.renderer.render(this.scene, this.camera);
    this.onFrame({
      scan: this.scan,
      path: this.path,
      scroll: this.middle,
      // So the list still begins with the first section, though more of the page is in view.
      ahead: this.path.lead * Math.max(0, 1 - this.scroll / (this.view.height * 0.1)),
      open: this.open,
      labels: this.labels,
      things: this.things,
      wall: this.hasWall ? this.wall : null,
      logo: this.hasLogo ? this.logo : null,
      hit: this.hit,
      view: this.view,
      time: now - this.started,
      track: { x: this.track, y: this.done * this.scan.height, done: this.done }
    });

    if (!this.wanted && this.progress === 0) {
      cancelAnimationFrame(this.frame);
      this.frame = 0;
      this.onClosed();
    }
  };

  private hover(dt: number) {
    const { solid, day, logo } = this.hit;
    const id = logo ? LOGO_ID : solid ? this.scan.solids.indexOf(solid) : day ? 1000 + this.scan.days.indexOf(day) : -1;
    if (id >= 0 && (solid && !logo ? this.hit.link >= 0 : true) && !this.hovers.some((h) => h.id === id)) {
      this.hovers.unshift({ id, amount: 0 });
      this.hovers.length = Math.min(2, this.hovers.length);
    }
    for (const h of this.hovers) h.amount += ((h.id === id ? 1 : 0) - h.amount) * (1 - Math.exp(-dt / 70));
    this.hovers = this.hovers.filter((h) => h.id === id || h.amount > 0.01);
    const [a, b] = this.hovers;
    (this.shared.uHover.value as Vector4).set(a?.id ?? -7, a?.amount ?? 0, b?.id ?? -7, b?.amount ?? 0);
  }

  private clear() {
    this.root.clear();
    for (const item of this.trash) item.dispose();
    this.trash = [];
  }

  dispose() {
    this.dead = true;
    cancelAnimationFrame(this.frame);
    this.clear();
    this.renderer.dispose();
    this.renderer.forceContextLoss();
  }
}

type Tile = Box & { from: number; to: number };

/**
 * Cuts the page into pictures a graphics card will take. Each cut falls between the pieces that
 * stand up, so no piece is split across two, and each picture reaches a little past its cuts.
 */
function cutTiles(scan: Scan): Tile[] {
  const MOST = 760;
  const EDGE = 24;
  const tiles: Tile[] = [];
  const crosses = (y: number) =>
    [...scan.solids, ...scan.days].filter((s) => y > s.y - 3 && y < s.y + s.h + 3).reduce((top, s) => Math.min(top, s.y - 4), Infinity);
  let from = 0;
  while (from < scan.height) {
    let to = Math.min(scan.height, from + MOST);
    for (let i = 0; i < 20 && to < scan.height; i++) {
      const above = crosses(to);
      if (above === Infinity) break;
      to = above;
    }
    if (to <= from + 40) to = Math.min(scan.height, from + MOST);
    tiles.push({ from, to, x: 0, y: from - EDGE, w: scan.width, h: to - from + EDGE * 2 });
    from = to;
  }
  return tiles;
}

/** A length of the sheet, cut fine enough down the page to bend smoothly. */
function strip(half: number, from: number, to: number) {
  const cuts = Math.max(1, Math.ceil((to - from) / 16));
  const position = new Float32Array(cuts * 18);
  for (let i = 0; i < cuts; i++) {
    const a = from + ((to - from) * i) / cuts;
    const b = from + ((to - from) * (i + 1)) / cuts;
    position.set([-half, a, 0, -half, b, 0, half, b, 0, -half, a, 0, half, b, 0, half, a, 0], i * 18);
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(position, 3));
  return geometry;
}
