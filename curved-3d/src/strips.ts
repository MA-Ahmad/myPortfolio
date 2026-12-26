import {
  AddEquation, BufferAttribute, BufferGeometry, CanvasTexture, CustomBlending, DoubleSide, GLSL3, type IUniform, LinearFilter, LinearMipmapLinearFilter,
  Mesh, OneFactor, OneMinusSrcAlphaFactor, RawShaderMaterial, type Texture, Vector2, Vector4, type WebGLRenderer
} from 'three';
import { Films, type Film } from './films';
import { type Mover, everyOp, slideOf } from './movers';
import { type Pictures, clean, put, reaches, settle } from './paint';
import { changing, touch } from './patches';
import type { Box, Op, Scan, Solid } from './read';
import { stripFragment, stripVertex } from './shaders';

/** One picture holds this much of a strip at most. */
const CHUNK = 1500;
const PAD = 6;
/** Strips are in motion, so they need not be as sharp as print. */
const SHARP = 2;
const NOTHING_SMALL = 2;
/** A part that changes takes no more than this share of the time, however slow it is to paint. */
const SHARE = 4;
/** One whose drawings are new each time can't be kept up with, and is left to rest. */
const NEWS = 60;
/** The most pictures that move by themselves, and how many points one of them is painted with. */
const MOST = 40;
const FILM = 1.4e6;

let count = 0;
const names = new WeakMap<Element, number>();
const nameOf = (element: Element) => names.get(element) ?? (names.set(element, ++count), count);

type Chunk = { area: Box; map: Texture | null; mesh: Mesh<BufferGeometry, RawShaderMaterial> };
type Strip = { key: string; mover: Mover | null; /** The sliding part it goes along with. */ rides: Mover | null; film: Film | null; box: Box; ops: Op[]; chunks: Chunk[]; fade: Texture | null; stale: boolean; /** For a part read again and again: when it may be next, and how many of its pictures were new. */ next: number; news: number };

/** The sliding parts of a sheet, and whatever the page lays over them. */
export class Strips {
  private all: Strip[] = [];
  private films: Films;
  /** How finely the sheet itself is painted. */
  density = SHARP;

  constructor(
    private renderer: WebGLRenderer,
    private pictures: Pictures,
    private view: () => { width: number; height: number },
    private quiet: boolean
  ) {
    this.films = new Films(pictures);
  }

  /** The pictures of a scan that move by themselves. They are painted here, and on nothing else unless they cover it. */
  pick(scan: Scan) {
    const found = new Map<Op, { bare: boolean }>();
    if (this.quiet) return found;
    const { width, height } = this.view();
    for (const op of everyOp(scan.ops.filter((one) => !one.mover?.again))) {
      if (found.size >= MOST || op.w * op.h > width * height * 1.5 || !this.films.moves(op) || (op.live && !clean(op.live))) continue;
      found.set(op, { bare: !this.films.solid(op) });
    }
    return found;
  }

  /** Makes the strips of a scan, keeping the pictures of those that haven't changed. Returns what to add to the sheet. */
  build(scan: Scan, base: Record<string, IUniform>, sign: (ops: Op[]) => string, moving: ReturnType<Strips['pick']>, lifted: Map<Op, Solid>): Mesh[] {
    const before = new Map(this.all.map((strip) => [strip.key, strip]));
    this.all = [];
    const half = scan.width / 2;
    const standing = new Set(scan.solids);
    const raised = new Set(scan.cuts.map((cut) => cut.op));
    scan.ops.forEach((op, i) => {
      const { mover } = op;
      const over = (box: Box, on: Solid | null) => scan.ops.slice(i + 1).filter((other) => !other.mover && !moving.has(other) && other.alpha > 0.02 && !raised.has(other) && reaches(other, box) && !scan.solids.some((s) => s !== on && s.top > (on?.top ?? 0) && other.x >= s.x - 1 && other.y >= s.y - 1 && other.x + other.w <= s.x + s.w + 1 && other.y + other.h <= s.y + s.h + 1));
      if (!mover) {
        if (!moving.has(op)) return;
        // It lies on the highest piece that holds all of it.
        const on = lifted.get(op) ?? scan.solids.reduce<Solid | null>((best, s) => (s.top > (best?.top ?? 0) && op.x > s.x - 2 && op.y > s.y - 2 && op.x + op.w < s.x + s.w + 2 && op.y + op.h < s.y + s.h + 2 ? s : best), null);
        const box = this.film(before, op as Film['op'], null, on, base, half, scan.width);
        const above = box ? over(box, on) : [];
        if (above.length) this.add(before, null, on, box!, above, undefined, base, half, sign);
        return;
      }
      let on = mover.on;
      while (on && !standing.has(on)) on = on.on;
      const x = Math.max(0, mover.box.x);
      const box = { ...mover.box, x, w: Math.min(scan.width, mover.box.x + mover.box.w) - x };
      if (box.w < NOTHING_SMALL || box.h < NOTHING_SMALL) return;
      this.add(before, mover, on, box, mover.ops.filter((one) => !moving.get(one)?.bare), mover.masks, base, half, sign);
      mover.ops.forEach((one, j) => {
        if (!moving.has(one)) return;
        const at = this.film(before, one as Film['op'], mover, on, base, half, scan.width);
        const above = at ? mover.ops.slice(j + 1).filter((other) => !moving.has(other) && other.alpha > 0.02 && reaches(other, one)) : [];
        if (above.length) this.add(before, null, on, box, above, mover.masks, base, half, sign, mover);
      });
      // What the page paints over it has to lie over it here too, unless it stands up by itself.
      const above = over(box, on);
      if (above.length) this.add(before, null, on, box, above, undefined, base, half, sign);
    });
    for (const strip of before.values()) this.drop(strip);
    return this.all.flatMap((strip) => strip.chunks.map((chunk) => chunk.mesh));
  }

  private add(before: Map<string, Strip>, mover: Mover | null, on: Solid | null, box: Box, ops: Op[], masks: Mover['masks'], base: Record<string, IUniform>, half: number, sign: (ops: Op[]) => string, rides = mover) {
    if (!ops.length) return;
    const again = mover?.again;
    const ends = rides && !again ? { x: Math.min(...ops.map((op) => op.x)), y: Math.min(...ops.map((op) => op.y)), r: Math.max(...ops.map((op) => op.x + op.w)), b: Math.max(...ops.map((op) => op.y + op.h)) } : { x: box.x, y: box.y, r: box.x + box.w, b: box.y + box.h };
    // As far along as it could ever be seen, and no further.
    if (rides && !again) [ends.r, ends.b] = [Math.min(ends.r, ends.x + 14000), Math.min(ends.b, ends.y + 6000)];
    const key = `${mover ? 'on' : rides ? `along ${nameOf(rides.element)}` : 'over'} ${Object.values(box)} ${JSON.stringify(masks ?? 0)} ${again ? `part ${nameOf(mover.element)}` : sign(ops)}`;
    const kept = before.get(key);
    before.delete(key);
    const strip: Strip = { key, mover, rides, film: null, box, ops, chunks: [], fade: kept?.fade ?? null, stale: kept?.stale ?? false, next: kept?.next ?? 0, news: kept?.news ?? 0 };
    if (kept) kept.fade = null;
    if (!strip.fade && masks?.length) strip.fade = this.fade(box, masks);
    const uniforms = {
      ...base,
      uBox: { value: new Vector4(box.x - half, box.y, box.w, box.h) },
      uStand: { value: new Vector4(on?.top ?? 0, on?.cy ?? 0, on?.delay ?? 0, on ? on.link : -1) },
      uShift: { value: new Vector2() },
      uFade: { value: strip.fade },
      uFaded: { value: strip.fade ? 1 : 0 },
      uNear: { value: mover ? 0.00003 : 0.00004 }
    };
    const [across, down] = again ? [1, 1] : [Math.max(1, Math.ceil((ends.r - ends.x) / CHUNK)), Math.max(1, Math.ceil((ends.b - ends.y) / CHUNK))];
    const [w, h] = [(ends.r - ends.x) / across, (ends.b - ends.y) / down];
    for (let j = 0; j < down; j++) {
      for (let i = 0; i < across; i++) {
        const area = { x: ends.x + i * w, y: ends.y + j * h, w, h };
        const own = kept?.chunks[strip.chunks.length];
        const map = own?.map ?? null;
        if (own) own.map = null;
        const material = new RawShaderMaterial({
          glslVersion: GLSL3, vertexShader: stripVertex, fragmentShader: stripFragment, side: DoubleSide, transparent: true, depthWrite: false,
          blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, blendSrcAlpha: OneFactor, blendDstAlpha: OneMinusSrcAlphaFactor,
          uniforms: { ...uniforms, uMap: { value: map }, uArea: { value: new Vector4(area.x - half, area.y, area.w, area.h) }, uPad: { value: PAD } }
        });
        const mesh = new Mesh(sheet(box, half), material);
        mesh.frustumCulled = false;
        // Each over the ones before it.
        mesh.renderOrder = 3.5 + Math.min(0.4, this.all.length * 0.002);
        strip.chunks.push({ area, map, mesh });
      }
    }
    this.all.push(strip);
  }

  /** A picture that moves by itself, in a window of its own. Returns where that is. */
  private film(before: Map<string, Strip>, op: Film['op'], rides: Mover | null, on: Solid | null, base: Record<string, IUniform>, half: number, width: number): Box | null {
    const cut = (from: Box, by: Box) => {
      const [x, y] = [Math.max(from.x, by.x), Math.max(from.y, by.y)];
      return { x, y, w: Math.min(from.x + from.w, by.x + by.w) - x, h: Math.min(from.y + from.h, by.y + by.h) - y };
    };
    const area = op.turn ? { x: op.x - op.w / 4, y: op.y - op.h / 4, w: op.w * 1.5, h: op.h * 1.5 } : op.clips.filter((c) => !c.turn).reduce(cut, { x: op.x, y: op.y, w: op.w, h: op.h });
    const box = cut(rides ? rides.box : area, { x: 0, y: -1e6, w: width, h: 2e6 });
    if (area.w < 8 || area.h < 8 || box.w < 8 || box.h < 8) return null;
    const what = op.live ? `film ${nameOf(op.live)}` : op.src;
    const key = `plays ${what} ${rides ? nameOf(rides.element) : ''} ${Object.values(area)} ${Object.values(box)} ${JSON.stringify([op.r, op.clips, op.masks ?? 0, op.fit, op.filter, op.alpha, op.turn])} ${on ? on.top : 0}`;
    const kept = before.get(key);
    before.delete(key);
    const film: Film = kept?.film ?? { op, next: 0, rest: 0, time: -1, ready: false, cost: 0, paint: () => {} };
    film.op = op;
    const masks = rides?.masks;
    const strip: Strip = { key, mover: null, rides, film, box, ops: [op], chunks: [], fade: kept?.fade ?? null, stale: false, next: 0, news: 0 };
    if (kept) kept.fade = null;
    if (!strip.fade && masks?.length) strip.fade = this.fade(box, masks);
    const map = kept?.chunks[0].map ?? null;
    if (kept) kept.chunks[0].map = null;
    const material = new RawShaderMaterial({
      glslVersion: GLSL3, vertexShader: stripVertex, fragmentShader: stripFragment, side: DoubleSide, transparent: true, depthWrite: false,
      blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, blendSrcAlpha: OneFactor, blendDstAlpha: OneMinusSrcAlphaFactor,
      uniforms: {
        ...base,
        uBox: { value: new Vector4(box.x - half, box.y, box.w, box.h) },
        uStand: { value: new Vector4(on?.top ?? 0, on?.cy ?? 0, on?.delay ?? 0, on ? on.link : -1) },
        uShift: { value: new Vector2() }, uFade: { value: strip.fade }, uFaded: { value: strip.fade ? 1 : 0 }, uNear: { value: 0.00004 },
        uMap: { value: map }, uArea: { value: new Vector4(area.x - half, area.y, area.w, area.h) }, uPad: { value: 0 }
      }
    });
    const mesh = new Mesh(sheet(box, half), material);
    mesh.frustumCulled = false;
    mesh.renderOrder = 3.5 + Math.min(0.4, this.all.length * 0.002);
    const chunk: Chunk = { area, map, mesh };
    strip.chunks.push(chunk);
    // Its edges are cut as finely as the page's even where it is coarse itself.
    const scale = Math.min(SHARP, Math.max(1, this.films.fine(op)), Math.sqrt(FILM / (area.w * area.h)));
    film.paint = (from) => {
      const began = performance.now();
      const canvas = (chunk.map?.image as HTMLCanvasElement | undefined) ?? canvasOf(area, scale);
      const g = pen(canvas, area);
      g.clearRect(area.x, area.y, area.w, area.h);
      put(g, from, scale, this.pictures);
      if (chunk.map) chunk.map.needsUpdate = true;
      else material.uniforms.uMap.value = chunk.map = this.texture(canvas, true);
      film.ready = true;
      const took = performance.now() - began;
      film.cost = film.cost ? film.cost * 0.7 + took * 0.3 : Math.min(took, 6);
    };
    // What it showed when the page was read, until it moves.
    if (!map) film.paint(op);
    this.all.push(strip);
    return box;
  }

  /** Moves every strip to where the page has it now, painting what is about to be seen. */
  update(low: number, high: number, moving: boolean) {
    const playing: Film[] = [];
    let ahead = !moving;
    for (const strip of this.all) {
      const { box, mover, rides } = strip;
      const off = Math.max(0, low - box.y - box.h, box.y - high);
      if (off > 500) {
        if (off > 4000 && !strip.film) for (const chunk of strip.chunks) this.empty(chunk);
        for (const chunk of strip.chunks) chunk.mesh.visible = false;
        continue;
      }
      if (mover?.again) {
        // It keeps still for as long as the sheet moves.
        if (moving && strip.chunks[0].map) strip.chunks[0].mesh.visible = true;
        else this.renew(strip);
        continue;
      }
      const shift = (rides?.element.isConnected && slideOf(rides.element)) || null;
      for (const chunk of strip.chunks) {
        const { area, mesh } = chunk;
        const { uniforms } = mesh.material;
        if (shift) uniforms.uShift.value.set(shift.x, shift.y);
        const at = uniforms.uShift.value as Vector2;
        const near = (by: number) => area.x + at.x < box.x + box.w + by && area.x + area.w + at.x > box.x - by && area.y + at.y < box.y + box.h + by && area.y + area.h + at.y > box.y - by;
        if (strip.film) {
          if (strip.stale && strip.film.time < 0) strip.film.paint(strip.film.op);
          mesh.visible = !!chunk.map && near(0);
          if (near(0) && !off) playing.push(strip.film);
          continue;
        }
        const wanted = !chunk.map || strip.stale;
        if (wanted && near(400)) this.paint(strip, chunk);
        else if (wanted && ahead && rides?.slides) {
          // All of a carousel is there before it is asked to move, a little of it in each frame.
          ahead = false;
          this.paint(strip, chunk);
        }
        mesh.visible = !!chunk.map && near(0);
      }
      strip.stale = false;
    }
    // While the sheet moves they keep still.
    if (!moving && playing.length) this.films.update(playing, performance.now());
  }

  /** Paints a part that changes as it is now, if it did. */
  private renew(strip: Strip) {
    const mover = strip.mover!;
    const [chunk] = strip.chunks;
    chunk.mesh.visible = !!chunk.map;
    const began = performance.now();
    if (began < strip.next || !mover.element.isConnected) return;
    if (chunk.map && (strip.news > NEWS || !changing(mover.element))) return;
    const { ops, x, y } = mover.again!();
    const missing = ops.some((op) => op.kind === 'image' && op.src && !this.pictures.known(op.src));
    if (missing) {
      strip.news++;
      void this.pictures.load(ops, 400, () => {}).then(() => touch(mover.element));
      // What was there stays until the new picture is.
      strip.next = began + 30;
      if (chunk.map) return touch(mover.element);
    }
    const { box, at } = mover;
    const wide = { x: box.x - PAD, y: box.y - PAD, w: box.w + PAD * 2, h: box.h + PAD * 2 };
    const scale = Math.min(SHARP, 4096 / wide.w, 4096 / wide.h);
    const canvas = (chunk.map?.image as HTMLCanvasElement | undefined) ?? canvasOf(wide, scale);
    const g = pen(canvas, wide);
    g.clearRect(wide.x, wide.y, wide.w, wide.h);
    g.translate(at!.x - x, at!.y - y);
    for (const op of ops) put(g, op, scale, this.pictures);
    if (chunk.map) chunk.map.needsUpdate = true;
    else chunk.mesh.material.uniforms.uMap.value = chunk.map = this.texture(canvas, true);
    chunk.mesh.visible = true;
    const now = performance.now();
    strip.next = Math.max(strip.next, now + (now - began) * SHARE - 14);
  }

  /** A picture has come in that some of them show. */
  late(src: unknown) {
    for (const strip of this.all) if (everyOp(strip.ops).some((op) => (op.kind === 'image' && (op.src === src || op.live === src)) || op.masks?.some((mask) => mask.src === src))) strip.stale = true;
  }

  private paint(strip: Strip, chunk: Chunk) {
    this.empty(chunk);
    const { area } = chunk;
    const wide = { x: area.x - PAD, y: area.y - PAD, w: area.w + PAD * 2, h: area.h + PAD * 2 };
    // A carousel is at rest most of the time, and is read then: as sharp as the sheet it lies on.
    const scale = Math.min(strip.rides?.slides ? this.density : SHARP, 4096 / wide.w, 4096 / wide.h);
    const canvas = canvasOf(wide, scale);
    const g = pen(canvas, wide);
    for (const op of strip.ops) if (reaches(op, wide)) put(g, op, scale, this.pictures);
    chunk.map = this.texture(canvas);
    chunk.mesh.material.uniforms.uMap.value = chunk.map;
  }

  private fade(box: Box, masks: NonNullable<Mover['masks']>) {
    const scale = Math.min(1, 700 / box.w, 700 / box.h);
    const canvas = canvasOf(box, scale);
    const plain = { ...box, kind: 'fill', paint: '#fff', r: [0, 0, 0, 0], clips: [], masks, alpha: 1, turn: null, filter: '', blend: '' } as Op;
    put(pen(canvas, box), plain, scale, this.pictures);
    return this.texture(canvas);
  }

  private texture(canvas: HTMLCanvasElement, again = false) {
    const texture = new CanvasTexture(canvas);
    texture.generateMipmaps = true;
    texture.minFilter = LinearMipmapLinearFilter;
    texture.magFilter = LinearFilter;
    texture.anisotropy = Math.min(16, this.renderer.capabilities.getMaxAnisotropy());
    texture.flipY = false;
    texture.premultiplyAlpha = true;
    this.renderer.initTexture(texture);
    if (!again) canvas.width = canvas.height = 0;
    return texture;
  }

  private empty(chunk: Chunk) {
    chunk.map?.dispose();
    chunk.map = null;
  }

  private drop(strip: Strip) {
    strip.fade?.dispose();
    for (const chunk of strip.chunks) {
      this.empty(chunk);
      chunk.mesh.geometry.dispose();
      chunk.mesh.material.dispose();
    }
  }

  dispose() {
    this.all.forEach((strip) => this.drop(strip));
    this.all = [];
  }
}

function canvasOf(box: Box, scale: number) {
  return Object.assign(document.createElement('canvas'), { width: Math.max(1, Math.round(box.w * scale)), height: Math.max(1, Math.round(box.h * scale)) });
}

function pen(canvas: HTMLCanvasElement, box: Box) {
  const g = canvas.getContext('2d')!;
  settle(g);
  g.setTransform(canvas.width / box.w, 0, 0, canvas.height / box.h, 0, 0);
  g.translate(-box.x, -box.y);
  return g;
}

/** The window of a strip, cut fine enough down the page to bend with it. */
function sheet(box: Box, half: number) {
  const cuts = Math.max(1, Math.ceil(box.h / 16));
  const [l, r] = [box.x - half, box.x + box.w - half];
  const position = new Float32Array(cuts * 18);
  for (let i = 0; i < cuts; i++) {
    const [a, b] = [box.y + (box.h * i) / cuts, box.y + (box.h * (i + 1)) / cuts];
    position.set([l, a, 0, l, b, 0, r, b, 0, l, a, 0, r, b, 0, r, a, 0], i * 18);
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(position, 3));
  return geometry;
}
