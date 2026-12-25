import {
  AddEquation, BufferAttribute, BufferGeometry, CanvasTexture, CustomBlending, DoubleSide, GLSL3, type IUniform, LinearFilter, LinearMipmapLinearFilter,
  Mesh, OneFactor, OneMinusSrcAlphaFactor, RawShaderMaterial, type Texture, Vector2, Vector4, type WebGLRenderer
} from 'three';
import { type Mover, everyOp, slideOf } from './movers';
import { type Pictures, put, reaches, settle } from './paint';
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

let count = 0;
const names = new WeakMap<Element, number>();
const nameOf = (element: Element) => names.get(element) ?? (names.set(element, ++count), count);

type Chunk = { area: Box; map: Texture | null; mesh: Mesh<BufferGeometry, RawShaderMaterial> };
type Strip = { key: string; mover: Mover | null; box: Box; ops: Op[]; chunks: Chunk[]; fade: Texture | null; stale: boolean; /** For a part read again and again: when it may be next, and how many of its pictures were new. */ next: number; news: number };

/** The sliding parts of a sheet, and whatever the page lays over them. */
export class Strips {
  private all: Strip[] = [];

  constructor(
    private renderer: WebGLRenderer,
    private pictures: Pictures
  ) {}

  /** Makes the strips of a scan, keeping the pictures of those that haven't changed. Returns what to add to the sheet. */
  build(scan: Scan, base: Record<string, IUniform>, sign: (ops: Op[]) => string): Mesh[] {
    const before = new Map(this.all.map((strip) => [strip.key, strip]));
    this.all = [];
    const half = scan.width / 2;
    const standing = new Set(scan.solids);
    const raised = new Set(scan.cuts.map((cut) => cut.op));
    scan.ops.forEach((op, i) => {
      const { mover } = op;
      if (!mover) return;
      let on = mover.on;
      while (on && !standing.has(on)) on = on.on;
      const x = Math.max(0, mover.box.x);
      const box = { ...mover.box, x, w: Math.min(scan.width, mover.box.x + mover.box.w) - x };
      if (box.w < NOTHING_SMALL || box.h < NOTHING_SMALL) return;
      this.add(before, mover, on, box, mover.ops, mover.masks, base, half, sign);
      // What the page paints over it has to lie over it here too, unless it stands up by itself.
      const above = scan.ops.slice(i + 1).filter((other) => !other.mover && other.alpha > 0.02 && !raised.has(other) && reaches(other, box) && !scan.solids.some((s) => s !== on && s.top > (on?.top ?? 0) && other.x >= s.x - 1 && other.y >= s.y - 1 && other.x + other.w <= s.x + s.w + 1 && other.y + other.h <= s.y + s.h + 1));
      if (above.length) this.add(before, null, on, box, above, undefined, base, half, sign);
    });
    for (const strip of before.values()) this.drop(strip);
    return this.all.flatMap((strip) => strip.chunks.map((chunk) => chunk.mesh));
  }

  private add(before: Map<string, Strip>, mover: Mover | null, on: Solid | null, box: Box, ops: Op[], masks: Mover['masks'], base: Record<string, IUniform>, half: number, sign: (ops: Op[]) => string) {
    const again = mover?.again;
    const ends = mover && !again ? { x: Math.min(...ops.map((op) => op.x)), y: Math.min(...ops.map((op) => op.y)), r: Math.max(...ops.map((op) => op.x + op.w)), b: Math.max(...ops.map((op) => op.y + op.h)) } : { x: box.x, y: box.y, r: box.x + box.w, b: box.y + box.h };
    // As far along as it could ever be seen, and no further.
    if (mover && !again) [ends.r, ends.b] = [Math.min(ends.r, ends.x + 14000), Math.min(ends.b, ends.y + 6000)];
    const key = `${mover ? 'on' : 'over'} ${Object.values(box)} ${JSON.stringify(masks ?? 0)} ${again ? `part ${nameOf(mover.element)}` : sign(ops)}`;
    const kept = before.get(key);
    before.delete(key);
    const strip: Strip = { key, mover, box, ops, chunks: [], fade: kept?.fade ?? null, stale: kept?.stale ?? false, next: kept?.next ?? 0, news: kept?.news ?? 0 };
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
        mesh.renderOrder = mover ? 3.5 : 3.6;
        strip.chunks.push({ area, map, mesh });
      }
    }
    this.all.push(strip);
  }

  /** Moves every strip to where the page has it now, painting what is about to be seen. */
  update(low: number, high: number, moving: boolean) {
    for (const strip of this.all) {
      const { box, mover } = strip;
      const off = Math.max(0, low - box.y - box.h, box.y - high);
      if (off > 500) {
        if (off > 4000) for (const chunk of strip.chunks) this.empty(chunk);
        for (const chunk of strip.chunks) chunk.mesh.visible = false;
        continue;
      }
      if (mover?.again) {
        // It keeps still for as long as the sheet moves.
        if (moving && strip.chunks[0].map) strip.chunks[0].mesh.visible = true;
        else this.renew(strip);
        continue;
      }
      const shift = (mover?.element.isConnected && slideOf(mover.element)) || null;
      for (const chunk of strip.chunks) {
        const { area, mesh } = chunk;
        const { uniforms } = mesh.material;
        if (shift) uniforms.uShift.value.set(shift.x, shift.y);
        const at = uniforms.uShift.value as Vector2;
        const near = (by: number) => area.x + at.x < box.x + box.w + by && area.x + area.w + at.x > box.x - by && area.y + at.y < box.y + box.h + by && area.y + area.h + at.y > box.y - by;
        if ((!chunk.map || strip.stale) && near(400)) this.paint(strip, chunk);
        mesh.visible = !!chunk.map && near(0);
      }
      strip.stale = false;
    }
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
    const scale = Math.min(SHARP, 4096 / wide.w, 4096 / wide.h);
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
    texture.anisotropy = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());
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
