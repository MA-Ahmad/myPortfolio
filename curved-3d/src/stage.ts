import { inWindow, onSheet } from './holds';
import {
  AddEquation, BufferAttribute, BufferGeometry, CanvasTexture, Color, CustomBlending, DoubleSide, EqualStencilFunc, GLSL3, Group, type IUniform,
  IncrementStencilOp, LinearFilter, LinearMipmapLinearFilter, LinearSRGBColorSpace, LineSegments, Mesh, OneFactor, OneMinusSrcAlphaFactor,
  PerspectiveCamera, RawShaderMaterial, Scene, Texture, Vector2, Vector3, Vector4, WebGLRenderer
} from 'three';
import { mayLive } from './alive';
import { carried, topOf, whereOf } from './carousels';
import { framesOf, type Held } from './panes';
import type { Act, Acts } from './acts';
import { Lines, type Packed, Triangles, addSolid, assign, buildCuts, pack } from './build';
import { fetchLate, type Pages } from './pages';
import { type Mover, everyOp, linkBox, turning } from './movers';
import { type Pictures, paint, printCuts, reaches, spoilt } from './paint';
import { Path, type View, shapeFor } from './path';
import { pixelFragment, pixelVertex } from './pixels';
import { type Box, type Cut, type Op, type Rgb, type Scan, type Solid, forgetFonts, held, steady, cutTo, framed } from './read';
import type { Scroller } from './scroller';
import type { Settings } from './settings';
import { actFragment, actVertex, cutFragment, cutVertex, groundFragment, groundVertex, HOVERS, lineFragment, lineVertex, solidFragment, solidVertex, STOPS, TRACK_REACH, trackFragment, trackVertex } from './shaders';
import { type Label, buildShapes } from './shapes';
import { arrivals } from './written';
import { meets } from './twins';
import { Strips, holds as within } from './strips';
import { type Rect, THINGS, Things, measure } from './things';

/** Frames drawn before it bends. */
const FIRST = 4;
const OPEN_MS = 1450;
const CLOSE_MS = 1000;
/** How quickly the sheet catches up with the scroll position. */
const FOLLOW_MS = 85;
/** The head of the progress line glides after that. */
const GLIDE_MS = 170;
/** How far beside a small link a press still counts for it, in pixels of the page. */
const NEAR = 7;
/** How long to wait for pictures before the page bends without them. */
const PATIENCE_MS = 1600;
/** How quickly a piece comes up under the pointer. */
const HOVER_PULL = 15;
/** How long the sheet takes to unroll for a wider page. */
const WIDEN_MS = 520;
/** How long the old picture of a part that changed takes to give way. */
const SWAP_MS = 260;

type Uniforms = Record<string, IUniform>;
export type Hit = { link: number; solid: Solid | null };

/** Everything a frame of the overlay needs to draw in step with the scene. */
export type Frame = { scan: Scan; path: Path; scroll: number; ahead: number; open: number; labels: Label[]; things: Things; hit: Hit; view: View; time: number; /** Whether a good part of the page is on its way. */ acting: boolean; track: { x: number; y: number; done: number } };

/** A length of the page with a picture of its own, painted when it is about to be seen. */
type Tile = Box & {
  from: number;
  to: number;
  background: string;
  doc: Document;
  ops: Op[];
  key: string;
  packed: Packed | null;
  uniforms: Uniforms;
  meshes: { visible: boolean }[];
  map: Texture | null;
  cuts: Texture | null;
  /** What it showed before the page changed, while that fades out. */
  was: Texture | null;
  stale: boolean;
  /** What lies under the parts of the page in motion, while there are any. */
  clean: Texture | null;
};

const NOTHING: Hit = { link: -1, solid: null };
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
/** Sets off softly, while the flat page still fades under it. */
const easeOpen = (t: number) => 1 - Math.pow(1 - Math.pow(t, 1.35), 2.6);

/** Draws the page as a sheet of its own and runs it: opening, following the scroll, and closing. */
export class Stage {
  scan!: Scan;
  path!: Path;
  open = 0;
  hit: Hit = NOTHING;
  /** Longest and total time our own code took in a frame, for the checks. */
  readonly cost = { frames: 0, total: 0, worst: 0, tiles: 0 };
  onFrame: (frame: Frame) => void = () => {};
  onClosed: () => void = () => {};
  /** Where the visitor has scrolled to, and how far they can. */
  position = () => 0;

  private renderer: WebGLRenderer;
  private scene = new Scene();
  private root = new Group();
  private camera = new PerspectiveCamera();
  private view: View = { width: 1, height: 1 };
  private shared: Uniforms;
  private labels: Label[] = [];
  private things = new Things();
  strips: Strips;
  private tiles: Tile[] = [];
  private trash: { dispose(): void }[] = [];
  private frame = 0;
  private last = 0;
  private started = 0;
  private scroll = 0;
  /** The point of the page held at the anchor. */
  private middle = 0;
  private done = 0;
  /** Seconds since the visitor came to the end of the page. */
  private readonly arrived = { value: 0 };
  private track = 0;
  private wanted: 0 | 1 = 0;
  private progress = 0;
  private pointer: { x: number; y: number } | null = null;
  private lean = { x: 0, y: 0 };
  private hovers: { id: number; amount: number; speed: number }[] = [];
  private density = 2;
  private signature = '';
  /** The geometry of what stands up, and of the lines on it, and the prints of what is in motion. */
  private standing: BufferGeometry[] = [];
  private prints: Mesh[] = [];
  private widened = { from: 0, at: -1e4 };
  /** Something set off on the page, or all of it has come to rest. */
  onAct: (what: 'new' | 'done') => void = () => {};
  private dead = false;

  constructor(
    private canvas: HTMLCanvasElement,
    private settings: Settings,
    private scroller: Scroller,
    private pages: Pages,
    private pictures: Pictures,
    private reduced: boolean,
    private acts: Acts
  ) {
    this.renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, stencil: true, powerPreference: 'high-performance' });
    // Colours are written as the page has them, so the flat sheet matches it exactly.
    this.renderer.outputColorSpace = LinearSRGBColorSpace;
    this.renderer.setClearColor(0x000000, 0);
    this.scene.add(this.root);
    this.strips = new Strips(this.renderer, pictures, () => this.view, reduced);
    this.shared = {
      uPath: { value: null },
      uStart: { value: 0 },
      uStep: { value: 1 },
      uScroll: { value: 0 },
      uOpen: { value: 0 },
      uRange: { value: new Vector2() },
      uHover: { value: Array.from({ length: HOVERS }, () => new Vector2(-7, 0)) },
      uScreen: { value: new Vector2(1, 1) },
      uClear: { value: 0 },
      uTime: { value: 0 },
      uDone: { value: 0 },
      uThings: { value: this.things.shown },
      uSince: { value: 0 },
      uTouch: { value: new Vector3() },
      uWide: { value: 0 },
      uClean: { value: null },
      uCleaned: { value: 0 },
      ...acts.uniforms
    };
  }

  /** How far the visitor can scroll: the whole sheet, but for the last screen of it. */
  get most() {
    return Math.max(1, this.scan.height - this.view.height);
  }

  /** Reads the page and gets everything ready to draw. False if there is nothing to read. */
  async load() {
    await Promise.all([document.fonts.ready, this.pages.open(), fetchLate(document, 1500)]);
    forgetFonts(document);
    const { pictures } = this;
    let scan = this.pages.read(this.scroller, pictures);
    if (!scan) return false;
    await pictures.load(everyOp(scan.ops), PATIENCE_MS, this.late);
    const more = await arrivals(PATIENCE_MS);
    if (this.dead) return false;
    // Read once more now it is known which pictures have a shape of their own.
    if (more || everyOp(scan.ops).some((op) => op.kind === 'image' && op.src && !op.src.startsWith('data:image/svg') && (pictures.seeThrough(op.src) || pictures.ground(op.src)))) scan = this.pages.read(this.scroller, pictures) ?? scan;
    // It may hold drawings that had to wait for what is in them.
    await pictures.load(everyOp(scan.ops), PATIENCE_MS, this.late);
    if (this.dead) return false;
    this.build(scan);
    return true;
  }

  /** Reads the page again after it changed under us. True when there was something new, null when `busy` said not to go on. */
  async refresh(force = false, busy = () => false) {
    // While something waits to come in only what is at hand is waited for; the rest is filled in.
    const patience = this.acts.all.length ? 90 : 700;
    let scan = this.read();
    if (await arrivals(patience)) {
      if (busy()) return null;
      scan = this.read();
    }
    if (!scan || this.dead) return false;
    if (!force && sign(scan) === this.signature) {
      // What a link belongs to may be another element by now.
      this.scan.links = scan.links;
      this.follow(scan);
      this.frames = framesOf(scan);
      const same = scan;
      this.scan.ops.forEach((op, i) => (op.element = same.ops[i]?.element));
      this.scan.solids.forEach((solid, i) => (solid.element = same.solids[i]?.element ?? solid.element));
      this.enter();
      return false;
    }
    await this.pictures.load(everyOp(scan.ops), patience, this.late);
    if (this.dead) return false;
    // Told by its shape only now that it is there.
    if (everyOp(scan.ops).filter((op) => op.kind === 'image' && !!op.src && this.pictures.mistaken(op.src)).length && !busy()) scan = this.read() ?? scan;
    // The visitor may have moved on while its pictures came.
    if (busy()) return null;
    this.build(scan);
    this.enter();
    return true;
  }

  /** How long the page last took to read. */
  hard = 0;
  private read() {
    const from = performance.now();
    const found = this.acts.rested(() => this.pages.read(this.scroller, this.pictures));
    this.hard = performance.now() - from;
    return found;
  }

  /** Whether an element of the page, or something in it, is on the sheet. */
  shows(element: Element) {
    return this.scan.ops.some((op) => op.alpha > 0.02 && op.element && element.contains(op.element));
  }

  /** Keeps the sheet as wide as it is, for another page of the site. */
  hold() {
    const { left, width } = this.scan;
    held.at = { left, width, view: this.scroller.width };
  }

  /** Lets it take the width of the page that has arrived. True if that may change anything. */
  loosen() {
    if (!held.at || held.at.loose) return false;
    held.at.loose = true;
    steady.at = null;
    return true;
  }

  /** The page has been read with what was waiting to come in: that sets off now. What was leaving is gone. */
  private enter() {
    const { acts } = this;
    if (!acts.all.length) return;
    acts.clear(acts.all.filter((act) => act.leaving || (act.fresh && (!act.rest || !this.shows(act.element)))));
    acts.play(acts.all.filter((act) => act.fresh), true);
    this.act();
  }

  /** Parts of the page that are on the sheet already set off. */
  set(off: Act[]) {
    this.acts.rested(() => {}, off);
    this.acts.play(off.filter((act) => act.rest), false);
    this.act();
  }

  /** Has everything that is in motion drawn apart from the rest: its print by itself, what stands on it along with it. */
  act() {
    const { acts, scan } = this;
    for (const print of this.prints) {
      this.root.remove(print);
      print.geometry.dispose();
      (print.material as RawShaderMaterial).dispose();
    }
    this.prints = [];
    const half = scan.width / 2;
    const { shift } = scan.parts[0];
    const within = (act: Act, element: Element | undefined) => !!element && act.element.contains(element);
    const lies = ({ rest }: Act): Box => ({ x: rest!.l - scan.left, y: rest!.top + shift, w: rest!.r - rest!.l, h: rest!.b - rest!.top });
    // One on a card that is itself on its way comes along with that.
    const tied = acts.playing.filter((act) => acts.playing.some((other) => {
      if (other === act || !other.element.contains(act.element)) return false;
      const box = lies(act);
      return scan.ops.some((op) => (op.kind === 'fill' || op.kind === 'image') && !op.mover && within(other, op.element) && !within(act, op.element) && op.x <= box.x + 1 && op.y <= box.y + 1 && op.x + op.w >= box.x + box.w - 1 && op.y + op.h >= box.y + box.h - 1);
    }));
    if (tied.length) acts.clear(tied);
    const { playing } = acts;
    const ownerOf = (element: Element | undefined) => {
      for (let i = playing.length - 1; i >= 0; i--) if (within(playing[i], element)) return i;
      return -1;
    };
    for (const geometry of this.standing) assign(geometry, (piece) => (playing.length ? ownerOf(piece.element) : -1));
    this.strips.assign(ownerOf);
    // All that is painted for it, which may stand out of it a little.
    for (const [i, act] of playing.entries()) {
      const box = lies(act);
      let [l, t, r, b] = [box.x, box.y, box.x + box.w, box.y + box.h];
      for (const op of scan.ops) {
        if (op.mover || op.kind === 'shadow' || ownerOf(op.element) !== i) continue;
        [l, t] = [Math.min(l, Math.max(op.x - 2, box.x - OVER)), Math.min(t, Math.max(op.y - 2, box.y - OVER))];
        [r, b] = [Math.max(r, Math.min(op.x + op.w + 2, box.x + box.w + OVER)), Math.max(b, Math.min(op.y + op.h + 2, box.y + box.h + OVER))];
      }
      act.room = { x: l - half, y: t, w: r - l, h: b - t };
    }
    for (const tile of this.tiles) {
      const mine = playing.filter(({ room }) => room!.y < tile.to && room!.y + room!.h > tile.from);
      tile.clean?.dispose();
      tile.clean = null;
      tile.uniforms.uCleaned.value = mine.length ? 1 : 0;
      tile.uniforms.uClean.value = null;
      if (!mine.length) continue;
      const canvas = tile.doc.createElement('canvas');
      const under = tile.ops.filter((op) => ownerOf(op.element) < 0);
      // Where nothing but plain ground lies under them it needn't be fine; else it has to be just as the print is.
      const plain = !under.some((op) => !(op.kind === 'fill' && op.w > scan.width * 0.9) && mine.some(({ room }) => reaches(op, { ...room!, x: room!.x + half })));
      paint(canvas, tile, plain ? 0.5 : this.fine(tile), under, tile.background, this.pictures);
      tile.uniforms.uClean.value = tile.clean = this.texture(canvas, false);
      for (const act of mine) {
        const { x, y, w, h } = act.room!;
        const [from, to] = [Math.max(y, tile.from), Math.min(y + h, tile.to)];
        const on = scan.solids.reduce<Solid | null>((best, s) => (s.top > (best?.top ?? 0) && !within(act, s.element) && ownerOf(s.element) < 0 && x + half >= s.x - 2 && y >= s.y - 2 && x + half + w <= s.x + s.w + 2 && y + h <= s.y + s.h + 2 ? s : best), null);
        const material = new RawShaderMaterial({
          glslVersion: GLSL3, vertexShader: actVertex, fragmentShader: actFragment, side: DoubleSide, transparent: true, depthWrite: false,
          blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, blendSrcAlpha: OneFactor, blendDstAlpha: OneMinusSrcAlphaFactor,
          uniforms: { ...tile.uniforms, uActOf: { value: playing.indexOf(act) }, uStand: { value: new Vector4(on?.top ?? 0, on?.cy ?? 0, on?.delay ?? 0, on ? on.link : -1) } }
        });
        const print = new Mesh(length(x, x + w, from, to), material);
        print.frustumCulled = false;
        print.renderOrder = (on ? 3.2 : 0.6) + playing.indexOf(act) * 0.002;
        this.prints.push(print);
      }
    }
    if (this.prints.length) this.root.add(...this.prints);
  }

  /** Has the carousels go by the elements that make them up now, where the page has made new ones that look the same. */
  private follow(scan: Scan) {
    const now = scan.ops.filter((op) => op.mover?.ride);
    this.scan.ops.filter((op) => op.mover?.ride).forEach(({ mover }, i) => {
      const next = now[i]?.mover;
      if (!next) return;
      const { window, ref, rest, size, alone } = next.ride!;
      mover!.element = next.element;
      Object.assign(mover!.ride!, { window, ref, rest, size, alone });
    });
  }

  /** What stands on carousels, where it is at this moment. */
  private riders() {
    return this.scan.ops.flatMap(({ mover }) => (mover?.ride?.solids ?? []).flatMap((solid) => {
      const at = carried(solid, mover!);
      const { box } = mover!;
      const [x, y] = [Math.max(at.x, box.x), Math.max(at.y, box.y)];
      const [w, h] = [Math.min(at.x + at.w, box.x + box.w) - x, Math.min(at.y + at.h, box.y + box.h) - y];
      return w > 4 && h > 4 ? [{ ...solid, x, y, w, h, top: Math.round(topOf(solid, mover!)) }] : [];
    }));
  }

  /** Reads the page only to remember what is on it now, before it is taken away again. */
  glance() {
    this.pages.read(this.scroller, this.pictures);
  }

  /** A picture that came late has a shape of its own: the page has to be read with it. */
  onShape: () => void = () => {};
  private carryOn = () => {};
  private late = (src: string | HTMLCanvasElement | HTMLVideoElement) => {
    this.strips.late(src);
    if (typeof src === 'string' && this.pictures.mistaken(src)) this.onShape();
    if (this.scan?.ops.some((op) => op.kind === 'image' && (op.src === src || op.live === src) && op.w > this.scan!.width * 0.9)) this.carryOn();
    for (const tile of this.tiles) if (tile.ops.some((op) => (op.kind === 'image' && (op.src === src || op.live === src)) || op.masks?.some((mask) => mask.src === src))) tile.stale = true;
  };

  private build(scan: Scan) {
    const wide = this.scan?.width;
    const before = { tiles: this.tiles, trash: this.trash, objects: [...this.root.children] };
    this.standing = [];
    this.trash = [];
    this.tiles = [];
    this.scan = scan;
    this.signature = sign(scan);
    this.frames = framesOf(scan);
    this.resize();
    const { shared, pictures } = this;
    const half = scan.width / 2;
    const across = scan.width + scan.gutter * 2;
    if (wide && wide !== scan.width && this.open > 0.9 && !this.reduced) this.widened = { from: wide, at: performance.now() };
    const base: Uniforms = { ...shared, uHalf: { value: half }, uGutter: { value: scan.gutter }, uShadow: { value: 0 } };
    const objects: (Mesh | LineSegments)[] = [];

    const near = this.path.near;
    const limit = Math.min(this.renderer.capabilities.maxTextureSize, 3600);
    this.density = Math.min(3, Math.max(1.5, this.renderer.getPixelRatio() * near), limit / across);
    this.strips.density = this.density;

    const cuts = cutTiles(scan);
    // Where the pieces leave no gap to cut through, a picture reaches further, to hold all of its own.
    const holds = ({ from, to }: { from: number; to: number }, y: number, h: number) => y + h / 2 >= from && y + h / 2 < to;
    const reach = cuts.map((t) => {
      const spans = [...scan.solids, ...scan.cuts.map((c) => c.op)].filter((s) => holds(t, s.y, s.h) && s.h < LIMIT);
      return { top: Math.min(t.from, ...spans.map((s) => s.y - 3)), end: Math.max(t.to, ...spans.map((s) => s.y + s.h + 3)) };
    });
    const whole = (y: number, h: number) => cuts.some((t, i) => holds(t, y, h) && y >= reach[i].top && y + h <= reach[i].end);
    scan.solids = scan.solids.filter((s) => whole(s.y, s.h));
    const standing = new Set(scan.solids);
    scan.cuts = scan.cuts.filter((c) => whole(c.op.y, c.op.h) && (!c.on || standing.has(c.on)));

    const lines = new Lines();
    const old = new Map(before.tiles.map((tile) => [tile.key, tile]));
    // What is lifted off the page isn't left printed on it as well.
    const lifted = new Set(scan.cuts.filter((c) => c.op.kind === 'text' || c.over).map((c) => c.op));
    // Nor is what moves by itself, which is painted apart. Where it stood up as a drawing it keeps its height.
    const moving = this.strips.pick(scan);
    const floats = new Map<Op, Solid>();
    for (const { op, on, lift, cy, delay, link } of scan.cuts) if (moving.has(op)) floats.set(op, { ...op, r: 0, lift, base: on?.top ?? 0, top: (on?.top ?? 0) + lift, cy, delay, link, kind: 'image', on, element: document.body });
    scan.cuts = scan.cuts.filter((c) => !floats.has(c.op));
    // Words that stand lower than the film they lie on would be under it: they are painted over it instead.
    const films = scan.ops.flatMap((op, i) => (moving.has(op) && !floats.has(op) && op.w * op.h > 2000 ? [{ i, seen: cutTo(op) }] : []));
    if (films.length) {
      const nth = new Map(scan.ops.map((op, i) => [op, i]));
      for (const { i, seen } of films) {
        const height = scan.solids.reduce((best, s) => (s.top > best && within(s, seen) ? s.top : best), 0);
        const sunk = scan.cuts.filter((c) => c.op.kind === 'text' && (nth.get(c.op) ?? -1) > i && meets(c.op, seen) && (c.on?.top ?? 0) + c.lift < height + 0.5);
        if (!sunk.length) continue;
        const gone = new Set(sunk);
        scan.cuts = scan.cuts.filter((c) => !gone.has(c));
        for (const { op } of sunk) lifted.delete(op);
      }
    }
    for (const [op, { bare }] of moving) if (bare || floats.has(op)) lifted.add(op);
    for (const [i, { from, to, background, doc }] of cuts.entries()) {
      const { top, end } = reach[i];
      const box: Box = { x: 0, y: top - EDGE, w: scan.width, h: end - top + EDGE * 2 };
      const ops = scan.ops.filter((op) => reaches(op, box) && !lifted.has(op));
      const own = scan.cuts.filter((c) => c.op.y + c.op.h / 2 >= from && c.op.y + c.op.h / 2 < to);
      const ground = rgb(background, scan);
      const pale = ground[0] * 0.3 + ground[1] * 0.59 + ground[2] * 0.11 > 0.5;
      const uniforms: Uniforms = {
        ...base,
        uMap: { value: null },
        uCuts: { value: null },
        uGround: { value: new Color().setRGB(...ground) },
        uMapped: { value: 0 },
        uWas: { value: null },
        uMix: { value: 1 },
        uClean: { value: null },
        uCleaned: { value: 0 },
        uDark: { value: pale ? 0.26 : 0.5 },
        uTile: { value: new Vector3(box.w, box.y, box.h) }
      };
      const packed = own.length ? pack(own, Math.min(2000, limit / this.density)) : null;
      const key = `${from} ${to} ${box.y} ${box.h} ${scan.width} ${this.density} ${background} ${told(ops)} ${own.length}`;
      const tile: Tile = { ...box, from, to, background, doc, ops, key, packed, uniforms, meshes: [], map: null, cuts: null, was: null, stale: false, clean: null };
      const kept = old.get(key);
      if (kept && !kept.stale) {
        // Nothing on it changed, so its picture is as good as new.
        [tile.map, tile.cuts] = [kept.map, kept.cuts];
        [kept.map, kept.cuts] = [null, null];
        this.dress(tile);
      } else if (!this.reduced && this.open > 0.9 && !this.acts.all.length && !ops.some((op) => op.mover)) {
        // Changed where it is: the old picture gives way to the new one.
        const last = before.tiles.find((t) => t.map && !t.was && t.from === from && t.to === to && t.w === box.w && t.y === box.y && t.h === box.h && !t.ops.some((op) => op.mover));
        if (last) {
          [tile.was, last.map] = [last.map, null];
          uniforms.uWas.value = tile.was;
          uniforms.uMix.value = 0;
        }
      }
      const add = (geometry: BufferGeometry, vertex: string, fragment: string, using: Uniforms, order: number, more: object = {}) => {
        const mesh = this.mesh(geometry, vertex, fragment, using, order, more);
        objects.push(mesh);
        return mesh;
      };
      add(strip(half + scan.gutter, from, to), groundVertex, groundFragment, uniforms, 0);
      const solids = new Triangles();
      for (const solid of scan.solids) if (solid.y + solid.h / 2 >= from && solid.y + solid.h / 2 < to) addSolid(solids, lines, solid, half, solid.link);
      if (solids.position.length) {
        const geometry = solids.geometry();
        this.standing.push(geometry);
        tile.meshes.push(add(geometry, solidVertex, solidFragment, uniforms, 3));
        // Flattened onto the sheet; the stencil keeps overlapping parts from darkening twice.
        tile.meshes.push(add(geometry, solidVertex, solidFragment, { ...uniforms, uShadow: { value: 1 } }, 1, {
          transparent: true, depthWrite: false, stencilWrite: true, stencilFunc: EqualStencilFunc, stencilRef: 0, stencilZPass: IncrementStencilOp
        }));
      }
      if (packed) {
        const geometry = buildCuts(packed, half, (cut: Cut) => (cut.on && cut.on.link >= 0 ? cut.on.link : cut.link));
        this.standing.push(geometry);
        tile.meshes.push(add(geometry, cutVertex, cutFragment, uniforms, 4, {
          transparent: true, depthWrite: false, blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, blendSrcAlpha: OneFactor, blendDstAlpha: OneMinusSrcAlphaFactor
        }));
      }
      for (const mesh of tile.meshes) mesh.visible = !!tile.map;
      this.tiles.push(tile);
    }

    // The sheet runs on past its top and its end, in the colour the page has there, and off the screen.
    const [topColor, endColor] = [this.edgeColor(scan, 0), this.edgeColor(scan, scan.height - 1)];
    const plain = (color: Rgb): Uniforms => ({ ...base, uMapped: { value: 0 }, uMap: { value: null }, uWas: { value: null }, uMix: { value: 1 }, uTile: { value: new Vector3(1, 0, 1) }, uGround: { value: new Color().setRGB(...color) } });
    const ends = [plain(topColor), plain(endColor)];
    objects.push(this.mesh(strip(half + scan.gutter, -3200, 0), groundVertex, groundFragment, ends[0], 0));
    objects.push(this.mesh(strip(half + scan.gutter, scan.height, scan.height + 3200), groundVertex, groundFragment, ends[1], 0));

    const dot = (color: Rgb) => new Vector3(...(color[0] * 0.3 + color[1] * 0.59 + color[2] * 0.11 > 0.5 ? [0.1, 0.1, 0.12] : [1, 1, 1.03]));
    // The progress line, down the middle of the right-hand gutter.
    this.track = half + (scan.gutter >= 16 ? scan.gutter / 2 : scan.gutter);
    if (this.settings.progress !== false) {
      const stops = scan.sections.map((section) => section.y).slice(0, STOPS);
      while (stops.length < STOPS) stops.push(-9999);
      objects.push(this.mesh(strip(TRACK_REACH, -40, scan.height + 40), trackVertex, trackFragment, { ...base, uDot: { value: dot(scan.ground) }, uTrack: { value: this.track }, uStops: { value: stops }, uLength: { value: scan.height } }, 6, { transparent: true, depthWrite: false }));
    }

    const dots: { value: Vector3 }[] = [];
    // A picture across the top or the foot that comes later than the sheet brings its colour along.
    this.carryOn = () =>
      [this.edgeColor(scan, 0), this.edgeColor(scan, scan.height - 1)].forEach((color, i) => {
        (ends[i].uGround.value as Color).setRGB(...color);
        if (dots[i]) dots[i].value = dot(color);
      });
    const phone = this.view.width < 768;
    if (this.settings.stars !== false) {
      const starlight = (from: number, to: number, size: number, color: Rgb, more: Uniforms, uDot = { value: dot(color) }) => {
        dots.push(uDot);
        // A whole number of cells across the column.
        const uPitch = { value: scan.width / Math.round(scan.width / size) };
        objects.push(this.mesh(strip(half, from, to), pixelVertex, pixelFragment, { ...base, uPitch, uDot, ...more }, 0.5, { transparent: true, depthWrite: false }));
      };
      const k = Math.max(1, 1.2 / near);
      // From one edge of the screen to the page: where that edge is moves with the curve, see `horizon`.
      starlight(-3200, -4, (phone ? 6.5 : 9) * k, topColor, { uTop: this.above, uEnd: { value: -4 } });
      // The same below the end, the other way up: thickest at the bottom of the screen, where the page has run out.
      const after = scan.height + 6;
      starlight(after, scan.height + 3200, (phone ? 5 : 6.5) * k, endColor, { uTop: this.below, uEnd: { value: after }, uSince: this.arrived });
      this.horizon();
    }

    objects.push(...this.strips.build(scan, base, told, moving, floats));
    this.labels = buildShapes(lines, scan, phone, this.settings.shapes);
    this.things.set(measure(lines));
    const drawn = lines.geometry();
    this.standing.push(drawn);
    objects.push(this.mesh(drawn, lineVertex, lineFragment, base, 5, { transparent: true, depthWrite: false }, true));

    // The new sheet is in place before the old one goes, so nothing has to be compiled again.
    this.root.add(...objects);
    this.renderer.compile(this.scene, this.camera);
    this.root.remove(...before.objects);
    this.prints = this.prints.filter((print) => (print.geometry.dispose(), (print.material as RawShaderMaterial).dispose(), false));
    for (const item of before.trash) item.dispose();
    for (const tile of before.tiles) {
      this.strip(tile);
      this.fade(tile);
    }
    this.middleAt();
    void pictures;
    // The first screen is painted before the page bends; the rest as it comes near.
    this.develop(1e9, 0);
  }

  private mesh(geometry: BufferGeometry, vertexShader: string, fragmentShader: string, uniforms: Uniforms, order: number, more: object = {}, line = false) {
    const material = new RawShaderMaterial({ glslVersion: GLSL3, vertexShader, fragmentShader, uniforms, side: DoubleSide, ...more });
    this.trash.push(material, geometry);
    const mesh = line ? new LineSegments(geometry, material) : new Mesh(geometry, material);
    mesh.frustumCulled = false;
    mesh.renderOrder = order;
    return mesh;
  }

  /** The colour of the page along one row, to carry it on past its end. */
  private edgeColor(scan: Scan, y: number): Rgb {
    const canvas = document.createElement('canvas');
    // One row of its picture, as tall as a pixel of that is wide.
    // At the top less will do: a bar for news is seldom taller than a line.
    const h = y > 0 ? scan.width / 24 : Math.min(24, scan.width / 24);
    // Not the very last of it, where a fill ends partway through a pixel.
    const at = y > 0 ? Math.max(0, y + 1 - h * 1.5) : 0;
    paint(canvas, { x: 0, y: at, w: scan.width, h }, 1 / h, scan.ops.filter((op) => (op.kind === 'fill' || (op.kind === 'image' && op.alpha > 0.5)) && !op.mover && (op.w > scan.width * 0.9 || (op.kind === 'fill' && op.w > scan.width * 0.1 && op.paint === (y ? scan.parts.at(-1)! : scan.parts[0]).background)) && op.y <= at + 1 && op.y + op.h >= at + h - 1), (y ? scan.parts.at(-1)! : scan.parts[0]).background, this.pictures);
    if (!canvas.width || !canvas.height) return scan.ground;
    const { data } = canvas.getContext('2d')!.getImageData(0, 0, canvas.width, 1);
    const mean = (from: number) => data.reduce((sum, v, i) => (i % 4 === from ? sum + v : sum), 0) / canvas.width / 255;
    const color: Rgb = [mean(0), mean(1), mean(2)];
    // A picture of many colours runs out into the dark of them, not into the grey they make together.
    const light = Math.max(...color);
    const k = light > 0.12 && light < 0.62 && scan.ops.some((op) => op.kind === 'image' && op.w > scan.width * 0.9 && op.y <= at + 1 && op.y + op.h >= at + h - 1) ? 0.2 : 1;
    return color.map((v) => v * k) as unknown as Rgb;
  }

  private dress(tile: Tile) {
    tile.uniforms.uMap.value = tile.map;
    tile.uniforms.uCuts.value = tile.cuts;
    tile.uniforms.uMapped.value = tile.map ? 1 : 0;
    for (const mesh of tile.meshes) mesh.visible = !!tile.map;
  }

  private fade(tile: Tile) {
    tile.was?.dispose();
    tile.was = tile.uniforms.uWas.value = null;
    tile.uniforms.uMix.value = 1;
  }

  private strip(tile: Tile) {
    tile.clean?.dispose();
    tile.clean = tile.uniforms.uClean.value = null;
    tile.map?.dispose();
    tile.cuts?.dispose();
    tile.map = tile.cuts = null;
  }

  /** When another page of the site came: that one is painted a screen at a time rather than piece by piece. */
  turned = -1e4;
  /** Paints the tiles in view, then those about to be, for no longer than `budget` ms. */
  private develop(budget: number, ahead: number, further = false, all = 0) {
    const { path, middle, tiles } = this;
    const [low, high] = [middle + path.top, middle + path.bottom];
    const far = (tile: Tile) => Math.max(0, low - tile.to, tile.from - high);
    const start = performance.now();
    const wanted = tiles.filter((tile) => (!tile.map || tile.stale) && far(tile) <= ahead).sort((a, b) => far(a) - far(b));
    for (const tile of wanted) {
      this.paint(tile);
      this.painted = performance.now();
      // Another page is there in one go, not one half before the other.
      if (this.painted - start > (all > 0 && far(tile) === 0 ? all : budget)) break;
    }
    // What is long out of sight gives its memory back.
    const kept = tiles.filter((tile) => tile.map);
    const most = (this.view.width < 768 ? 26e6 : 72e6) / (this.density * this.density);
    let sum = kept.reduce((all, tile) => all + tile.w * tile.h, 0);
    if (further && !wanted.length) {
      const next = tiles.filter((tile) => !tile.map || tile.stale).sort((a, b) => far(a) - far(b))[0];
      if (next && sum + next.w * next.h < most * 0.9) {
        this.paint(next);
        this.painted = performance.now();
      }
    }
    if (sum <= most) return;
    for (const tile of kept.sort((a, b) => far(b) - far(a))) {
      if (sum <= most || far(tile) < 300) break;
      sum -= tile.w * tile.h;
      this.strip(tile);
      this.dress(tile);
    }
  }

  private fine = (tile: Tile) => Math.min(this.density, Math.min(this.renderer.capabilities.maxTextureSize, 4096) / tile.h);

  private paint(tile: Tile) {
    this.strip(tile);
    tile.stale = false;
    this.cost.tiles++;
    const { pictures } = this;
    const density = this.fine(tile);
    // Letters are drawn with the fonts of the document they come from.
    let sheet = tile.doc.createElement('canvas');
    paint(sheet, tile, density, tile.ops, tile.background, pictures);
    if (tile.ops.some((op) => op.kind === 'image') && spoilt(sheet) && pictures.weed(tile.ops)) {
      sheet = tile.doc.createElement('canvas');
      paint(sheet, tile, density, tile.ops, tile.background, pictures);
    }
    tile.map = this.texture(sheet, false);
    if (tile.packed) {
      const cuts = tile.doc.createElement('canvas');
      printCuts(cuts, tile.packed, density, pictures);
      tile.cuts = this.texture(cuts, true);
    }
    this.dress(tile);
  }

  private texture(canvas: HTMLCanvasElement, clear: boolean) {
    const texture = new CanvasTexture(canvas);
    texture.generateMipmaps = true;
    texture.minFilter = LinearMipmapLinearFilter;
    texture.magFilter = LinearFilter;
    texture.anisotropy = Math.min(16, this.renderer.capabilities.getMaxAnisotropy());
    texture.flipY = false;
    texture.premultiplyAlpha = clear;
    this.renderer.initTexture(texture);
    // Its pixels are on the graphics card now.
    canvas.width = canvas.height = 0;
    return texture;
  }

  resize() {
    const view = { width: this.canvas.clientWidth || window.innerWidth, height: this.canvas.clientHeight || window.innerHeight };
    this.view = view;
    this.renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    this.renderer.setSize(view.width, view.height, false);
    this.renderer.getDrawingBufferSize(this.shared.uScreen.value as Vector2);
    const shape = shapeFor(view, this.scan.width + this.scan.gutter * 2);
    if (this.path) this.path.fit(view, shape);
    else this.path = new Path(view, shape);
    const { path, camera, shared } = this;
    this.widen(performance.now());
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

  /** Lets the sheet out to the sides, and the camera back, when a wider page has come, and in again for a narrower one. */
  private widen(now: number) {
    const { path, view, scan, shared, widened } = this;
    const k = Math.min(1, (now - widened.at) / WIDEN_MS);
    const by = 1 - (1 - k) ** 3;
    const width = widened.from + (scan.width - widened.from) * by;
    const to = k < 1 ? width : scan.width;
    if (shared.uWide.value === to / 2) return;
    shared.uWide.value = to / 2;
    path.fit(view, shapeFor(view, to + scan.gutter * 2));
    shared.uPath.value = path.table;
    shared.uStart.value = path.start;
    shared.uStep.value = path.step;
    (shared.uRange.value as Vector2).set(path.top, path.bottom);
    this.horizon();
  }

  /** The frames of other sites on it. */
  frames: Held[] = [];
  /** When a tile was last painted. */
  private painted = 0;
  /** When the visitor last scrolled. */
  moved = -1e4;

  private drawn = 0;
  private out = () => {};

  /** Begins to draw; done when the sheet is ready to bend. */
  start() {
    const ready = new Promise<void>((done) => (this.out = done));
    this.wanted = 1;
    this.scroll = this.position();
    this.done = 0;
    this.middleAt();
    this.develop(1e9, 0);
    if (!this.frame) {
      this.last = this.started = performance.now();
      this.frame = requestAnimationFrame(this.tick);
    }
    return ready;
  }

  /** Parts of the screen that the things beside the sheet keep clear of. */
  keepClear(taken: Rect[]) {
    this.things.keepClear(taken);
  }

  close() {
    this.out();
    this.wanted = 0;
  }

  setPointer(point: { x: number; y: number } | null) {
    this.pointer = point;
  }

  /** Where to scroll for section `index` to rest in the upper part of the screen, and be the current one. */
  scrollFor(index: number) {
    const { sections } = this.scan;
    const { lead, current } = this.path;
    const next = sections[index + 1]?.y ?? Infinity;
    const middle = Math.min(sections[index].y + this.view.height * 0.3, next - current - 12);
    // The lead shrinks on the way down, see `tick`.
    return (middle - this.view.height / 2 - lead) / (1 - this.given / this.most);
  }

  /** The part under a point of the screen that scrolls sideways by itself on the page. */
  scrolls(point: { x: number; y: number }): HTMLElement | null {
    const { x, s } = this.path.unproject(point.x, point.y, 0);
    const [px, py] = [x + this.scan.width / 2, s + this.middle];
    const found = this.scan.ops.find(({ mover }) => mover?.ride && px >= mover.box.x && px <= mover.box.x + mover.box.w && py >= mover.box.y && py <= mover.box.y + mover.box.h);
    const window = found?.mover!.ride!.window as HTMLElement | undefined;
    return window && window.scrollWidth > window.clientWidth + 8 && /auto|scroll/.test(getComputedStyle(window).overflowX) ? window : null;
  }

  /** Where a place on the sheet is in that window. */
  private inWindow(y: number) {
    return inWindow(this.scan.holds, y - this.scan.parts[0].shift, this.scroller.top);
  }

  /** Where a point of the screen is in the window of the page underneath. */
  beneath(point: { x: number; y: number }) {
    const { x, s } = this.path.unproject(point.x, point.y, 0);
    return { x: x + this.scan.width / 2 + this.scan.left, y: this.inWindow(s + this.middle) };
  }

  /**
   * The element of the page that shows at a point of the screen, whichever way it has come there, and where in the
   * window of the page that point of it is.
   */
  under(point: { x: number; y: number }): { element: Element; x: number; y: number } | null {
    if (this.open < 0.9) return null;
    const { scan, path } = this;
    const at = (h: number) => {
      const { x, s } = path.unproject(point.x, point.y, h);
      return { x: x + scan.width / 2, y: s + this.middle };
    };
    const { solid } = this.pick(point);
    const p = at(solid?.top ?? 0);
    const holds = ({ x, y, w, h }: Box, q = p) => q.x >= x && q.x <= x + w && q.y >= y && q.y <= y + h;
    // What lets the mouse through on the page, such as a drawing laid over all of it, does so here.
    const shows = (op: Op, q = p) => op.alpha > 0.02 && !!op.element && holds(op, q) && op.clips.every((c) => c.turn || holds(c, q)) && getComputedStyle(op.element).pointerEvents !== 'none';
    let found: Op | null = null;
    for (let i = scan.ops.length - 1; i >= 0 && !found; i--) {
      const op = scan.ops[i];
      const { mover } = op;
      if (!mover) {
        if (shows(op)) found = op;
        continue;
      }
      if (!holds(mover.box)) continue;
      // Back to where it was read.
      const by = whereOf(mover);
      const from = mover.ride?.slides[0] ?? { x: 0, y: 0 };
      const q = { x: (p.x - by.x - from.x) / (by.sx || 1) + from.x, y: (p.y - by.y - from.y) / (by.sy || 1) + from.y };
      found = mover.ops.toReversed().find((one) => shows(one, q)) ?? null;
      if (found) Object.assign(p, q);
    }
    const element = found?.element;
    if (!found || !element?.isConnected || element.ownerDocument !== document) return null;
    // By its place in that element, since what is read may lie elsewhere on the sheet than in the window.
    const range = found.kind === 'text' ? null : element.getBoundingClientRect();
    const plain = { x: p.x + scan.left, y: this.inWindow(p.y) };
    const own = range && Math.abs(range.width - found.w) < 4 && Math.abs(range.height - found.h) < 4;
    const spot = own ? { x: range.left + p.x - found.x, y: range.top + p.y - found.y } : plain;
    // What lies there unseen, such as a link stretched over all of a card, is what the page would have under the mouse.
    const top = document.elementsFromPoint(spot.x, spot.y).find((one) => !one.closest('curved-3d,[data-curved-3d-ignore]'));
    return { element: top && (element.contains(top) || top.contains(element) || top.parentElement?.contains(element)) ? (top.contains(element) && top !== element && !top.matches('a,button') ? element : top) : element, ...spot };
  }

  /** Whether an element is part of a carousel. */
  carries(element: Element) {
    return this.scan.ops.some((op) => op.mover?.slides && op.mover.element.contains(element));
  }

  /** Whether nothing stands up where an element of the page is. */
  flat(element: Element, target = element, lay = true) {
    const { left, top, right, bottom } = element.getBoundingClientRect();
    if (this.scan.ops.some((op) => op.mover?.slides && element.contains(op.mover.element))) return false;
    const down = onSheet(this.scan.holds, this.scroller.top) + this.scan.parts[0].shift;
    const inside = ({ x, y, w, h }: Box) => x + w > left - this.scan.left && x < right - this.scan.left && y + h > top + down && y < bottom + down;
    // What moves itself lies down where the browser draws it; what stands beside it doesn't, and is in its way.
    const own = lay && mayLive(element);
    const moves = target.closest('svg') ?? target;
    const mine = (one: Element | undefined) => own && !!one && element.contains(one) && (one.contains(moves) || moves.contains(one));
    return !this.scan.cuts.some((cut) => inside(cut.op) && !mine(cut.op.element)) && ![...this.scan.solids, ...this.riders()].some((s) => inside(s) && !mine(s.element) && !(s.element && (s.element === element ? framed.has(element) : s.element.contains(element))) && !(s.w > right - left && s.h > bottom - top));
  }

  /** What is under a point of the screen: the tallest piece first, then the sheet itself. */
  pick(point: { x: number; y: number }): Hit {
    if (this.open < 0.9) return NOTHING;
    const { scan, path } = this;
    const half = scan.width / 2;
    const under = (h: number) => {
      const { x, s } = path.unproject(point.x, point.y, h);
      return { x: x + half, y: s + this.middle };
    };
    const ground = under(0);
    const near = [...scan.solids, ...this.riders()].filter((s) => Math.abs(s.y + s.h / 2 - ground.y) < s.h / 2 + 60);
    const heights = [...new Set(near.map((solid) => solid.top))].sort((a, b) => b - a);
    for (const h of heights) {
      const p = under(h);
      const solid = near.find((s) => s.top === h && p.x >= s.x && p.x <= s.x + s.w && p.y >= s.y && p.y <= s.y + s.h);
      if (!solid) continue;
      const link = this.linkAt(p);
      return { link: link >= 0 ? link : solid.link, solid: solid.link >= 0 ? solid : null };
    }
    return { link: this.linkAt(ground), solid: null };
  }

  private linkAt(p: { x: number; y: number }) {
    // The smallest one under the pointer is the one on top.
    let best = -1;
    let least = Infinity;
    this.scan.links.forEach((link, i) => {
      const l = linkBox(link);
      if (l.w * l.h < least && l.w > 0 && p.x >= l.x && p.x <= l.x + l.w && p.y >= l.y && p.y <= l.y + l.h) [best, least] = [i, l.w * l.h];
    });
    if (best >= 0) return best;
    // Small words lie flat and far on the sheet: just beside them is near enough.
    let near = NEAR;
    this.scan.links.forEach((link, i) => {
      const l = linkBox(link);
      if (l.w <= 0 || l.h > 32 || l.w > 200) return;
      const off = Math.hypot(Math.max(l.x - p.x, 0, p.x - l.x - l.w), Math.max(l.y - p.y, 0, p.y - l.y - l.h));
      if (off < near) [best, near] = [i, off];
    });
    return best;
  }

  /** The piece that answers to a link, so pointing at its label or tabbing to it lifts it too. */
  point(link: number) {
    this.hit = { link, solid: this.scan.solids.find((s) => s.link === link && link >= 0) ?? null };
  }

  private middleAt() {
    const reached = Math.min(1, Math.max(0, this.scroll / this.most));
    // It starts further along than the flat page and has given that back by the end.
    this.middle = this.scroll + this.view.height / 2 + (this.path.lead - this.given * reached) * this.open;
    return reached;
  }

  /** How much of its lead the sheet gives back on the way down: a short page not all of it, or it would run backwards. */
  private get given() {
    return Math.min(this.path.lead, this.most * 0.5);
  }

  /** Where the sheet runs off the top of the screen at the start, and off its bottom at the end. */
  private above = { value: -1 };
  private below = { value: 1 };
  private horizon() {
    const { path, view, scan, given } = this;
    this.above.value = Math.min(-44, path.top + view.height / 2 + path.lead);
    this.below.value = Math.max(scan.height + 46, this.most + view.height / 2 + path.lead - given + path.bottom);
  }

  private tick = (now: number) => {
    this.frame = requestAnimationFrame(this.tick);
    const began = performance.now();
    this.acts.follow(now);
    if (this.acts.found.length) this.onAct('new');
    this.widen(began);
    const dt = Math.min(50, now - this.last);
    this.last = now;

    const pace = this.reduced ? 1 : this.wanted ? dt / OPEN_MS : -dt / CLOSE_MS;
    // The first pictures take a graphics card longest, so it lies flat on the page until they are out.
    if (this.drawn < FIRST && ++this.drawn === FIRST) this.out();
    else this.progress = this.reduced ? this.wanted : Math.min(1, Math.max(0, this.progress + (this.drawn < FIRST ? 0 : pace)));
    this.open = this.wanted ? easeOpen(this.progress) : easeInOut(this.progress);
    const target = this.position();
    const follow = this.reduced ? 1 : 1 - Math.exp(-dt / FOLLOW_MS);
    this.scroll += (target - this.scroll) * follow;
    if (Math.abs(target - this.scroll) < 0.05) this.scroll = target;
    const reached = this.middleAt();
    this.done += (reached - this.done) * (this.reduced ? 1 : 1 - Math.exp(-dt / GLIDE_MS));

    const still = this.reduced || !this.pointer;
    const aim = still ? { x: 0, y: 0 } : { x: this.pointer!.x / this.view.width - 0.5, y: this.pointer!.y / this.view.height - 0.5 };
    const settling = 1 - Math.exp(-dt / 260);
    this.lean.x += (aim.x - this.lean.x) * settling;
    this.lean.y += (aim.y - this.lean.y) * settling;
    this.path.yaw = -this.lean.x * 0.07 * this.open;
    this.path.pitch = -this.lean.y * 0.035 * this.open;
    this.root.rotation.set(this.path.pitch, this.path.yaw, 0);

    this.path.bend(this.open);
    const moving = now - this.moved < 140;
    // While the sheet lies still what is further on is painted, one tile at a time, so little is left for the way.
    // Nor is it done while a carousel is on its way, which would be held up.
    const turns = scanTurns(this.scan);
    const ahead = this.progress === 1 && !turns && now - this.moved > 350 && now - this.painted > 90;
    this.develop(this.progress < 1 ? 0 : now - this.turned < 3000 ? 24 : 5, this.progress < 1 || turns ? 0 : this.view.height * (moving ? 0.6 : 1.4), ahead, now - this.turned < 3000 && !moving && !turns ? 140 : 0);
    this.strips.update(this.middle + this.path.top, this.middle + this.path.bottom, now - this.moved < 300);
    if (this.strips.astray(now)) this.onShape();
    // What passes under a pointer that lies still isn't pointed at.
    if (this.pointer && this.wanted) this.hit = moving ? NOTHING : this.pick(this.pointer);
    this.hover(dt);
    for (const tile of this.tiles) {
      if (!tile.was) continue;
      tile.uniforms.uMix.value = Math.min(1, tile.uniforms.uMix.value + dt / SWAP_MS);
      if (tile.uniforms.uMix.value === 1) this.fade(tile);
    }
    this.things.update(this.path, this.middle, this.view, this.open, this.reduced ? 1e6 : dt);

    const { shared } = this;
    shared.uOpen.value = this.open;
    // The drawings beside the sheet turn, unless the visitor asked for less motion.
    if (!this.reduced) shared.uTime.value = (now - this.started) / 1000;
    if (this.open > 0.45) shared.uSince.value = this.reduced ? 99 : shared.uSince.value + dt / 1000;
    // The pixels below the end wait until some of their stretch is in view.
    if (this.open > 0.45 && this.middle + this.path.bottom > this.scan.height + 60) this.arrived.value = this.reduced ? 99 : this.arrived.value + dt / 1000;
    const touch = shared.uTouch.value as Vector3;
    const under = this.pointer && !this.reduced ? this.path.unproject(this.pointer.x, this.pointer.y) : null;
    if (under) touch.set(under.x, under.s + this.middle, touch.z);
    touch.z += ((under ? 1 : 0) - touch.z) * settling;
    shared.uDone.value = this.done * this.scan.height;
    shared.uScroll.value = this.middle;
    if (this.acts.playing.length && this.acts.show(now, this.scan.left + this.scan.width / 2, this.scan.parts[0].shift)) this.onAct('done');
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
      hit: this.hit,
      view: this.view,
      time: now - this.started,
      acting: this.acts.playing.length > 0 && this.acts.large,
      track: { x: this.track, y: this.done * this.scan.height, done: this.done }
    });
    const took = performance.now() - began;
    this.cost.frames++;
    this.cost.total += took;
    this.cost.worst = Math.max(this.cost.worst, took);

    if (!this.wanted && this.progress === 0) {
      cancelAnimationFrame(this.frame);
      this.frame = 0;
      this.onClosed();
    }
  };

  /** Lifts what the pointer is on and lets go of what it left, each on a spring of its own so that nothing jumps. */
  private hover(dt: number) {
    const id = this.hit.link >= 0 ? this.hit.link : -1;
    const free = this.hovers.length < HOVERS;
    if (id >= 0 && free && !this.hovers.some((h) => h.id === id)) this.hovers.push({ id, amount: 0, speed: 0 });
    for (const h of this.hovers) {
      const to = h.id === id ? 1 : 0;
      if (this.reduced) h.amount = to;
      // In small steps, so that a slow frame can't throw it past its end.
      else for (let left = dt / 1000; left > 0; left -= 0.008) {
        const step = Math.min(0.008, left);
        h.speed += ((to - h.amount) * HOVER_PULL * HOVER_PULL - 2 * HOVER_PULL * h.speed) * step;
        h.amount += h.speed * step;
      }
    }
    this.hovers = this.hovers.filter((h) => h.id === id || h.amount > 0.004);
    (this.shared.uHover.value as Vector2[]).forEach((at, i) => at.set(this.hovers[i]?.id ?? -7, this.hovers[i]?.amount ?? 0));
  }

  /** The flat page as the reader painted it, to hold against the real one. */
  async proof(scale: number) {
    const { scan, pictures } = this;
    const canvas = document.createElement('canvas');
    paint(canvas, { x: 0, y: 0, w: scan.width, h: Math.min(scan.height, 16000 / scale) }, scale, everyOp(scan.ops).filter((op) => !op.mover), scan.background, pictures);
    return canvas.toDataURL('image/png');
  }

  dispose() {
    this.dead = true;
    cancelAnimationFrame(this.frame);
    this.root.clear();
    for (const tile of this.tiles) {
      this.strip(tile);
      this.fade(tile);
    }
    this.strips.dispose();
    for (const item of this.trash) item.dispose();
    this.renderer.dispose();
    this.renderer.forceContextLoss();
  }
}

const scanTurns = (scan: Scan) => scan.ops.some((op) => op.mover && turning(op.mover));
/** Films and canvases are left out: they change by themselves and hold no text. So is a tilt too slight to see. */
const bare = (key: string, value: unknown) => (key === 'mover' && (value as Mover | undefined)?.again ? (value as Mover).at : key === 'ride' || key === 'live' || key === 'pane' || key === 'slides' || key === 'element' || key === 'on' ? undefined : key === 'turn' && value ? (value as number[]).map((v) => Math.round(v * 100)) : value);
/** What a list of things to paint says, but for what stirs all the time. */
const told = (ops: Op[]) => JSON.stringify(ops.filter((op) => !op.idle), bare);
const sign = (scan: Scan) => `${scan.width} ${scan.height} ${scan.links.length} ${told(scan.ops)}`;

function rgb(color: string, scan: Scan): Rgb {
  if (color === scan.background) return scan.ground;
  const g = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d')!;
  g.fillStyle = color;
  g.fillRect(0, 0, 1, 1);
  const { data } = g.getImageData(0, 0, 1, 1);
  return [data[0] / 255, data[1] / 255, data[2] / 255];
}

/** How far what is painted for a part may stand out of it. */
const OVER = 40;
const EDGE = 24;
const LIMIT = 1100;

/**
 * Cuts the page into pictures a graphics card will take. Each cut falls between the pieces that
 * stand up, so no piece is split across two, and each picture reaches a little past its cuts.
 */
function cutTiles(scan: Scan) {
  const [LEAST, MOST] = [260, 620];
  const spans = [...scan.solids.map((s) => [s.y - 3, s.y + s.h + 3]), ...scan.cuts.map((c) => [c.op.y - 3, c.op.y + c.op.h + 3])].sort((a, b) => a[0] - b[0]);
  // Run together where they overlap, so that what is left between them is free.
  const taken: number[][] = [];
  for (const [a, b] of spans) {
    const last = taken[taken.length - 1];
    if (last && a <= last[1]) last[1] = Math.max(last[1], b);
    else taken.push([a, b]);
  }
  const tiles: { from: number; to: number; background: string; doc: Document }[] = [];
  for (const part of scan.parts) {
    let from = part.from;
    while (from < part.to) {
      let to = Math.min(part.to, from + MOST);
      if (part.to - to < 120) to = Math.min(part.to, from + LIMIT);
      const inside = to < part.to && taken.find(([a, b]) => to > a && to < b);
      if (inside) {
        if (inside[0] >= from + LEAST) to = inside[0];
        else if (inside[1] <= from + LIMIT) to = inside[1];
      }
      to = Math.min(part.to, to);
      tiles.push({ from, to, background: part.background, doc: part.doc });
      from = to;
    }
  }
  return tiles;
}

/** A length of the sheet, cut fine enough down the page to bend smoothly. */
const strip = (half: number, from: number, to: number) => length(-half, half, from, to);
function length(left: number, right: number, from: number, to: number) {
  const cuts = Math.max(1, Math.ceil((to - from) / 16));
  const position = new Float32Array(cuts * 18);
  for (let i = 0; i < cuts; i++) {
    const a = from + ((to - from) * i) / cuts;
    const b = from + ((to - from) * (i + 1)) / cuts;
    position.set([left, a, 0, left, b, 0, right, b, 0, left, a, 0, right, b, 0, right, a, 0], i * 18);
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(position, 3));
  return geometry;
}
