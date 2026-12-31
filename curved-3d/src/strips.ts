import {
  AddEquation, BufferAttribute, BufferGeometry, CanvasTexture, Color, CustomBlending, DoubleSide, EqualStencilFunc, GLSL3, IncrementStencilOp, type IUniform,
  LinearFilter, LinearMipmapLinearFilter, LineSegments, Mesh, OneFactor, OneMinusDstColorFactor,
  OneMinusSrcAlphaFactor,
  OneMinusSrcColorFactor,
  ZeroFactor, RawShaderMaterial, type Texture, Vector2, Vector4, type WebGLRenderer
} from 'three';
import { Lines, type Packed, Triangles, addSolid, buildCuts, pack } from './build';
import { carried, footOf, topOf, whereOf } from './carousels';
import { Films, type Film } from './films';
import { type Mover, everyOp } from './movers';
import { type Pictures, clean, printCuts, put, putAll, reaches, settle } from './paint';
import { Alive, mayLive, refusedFor, waits } from './alive';
import { changing, touch, wrong } from './patches';
import { type Box, type Cut, type Op, type Scan, type Solid, cutTo, inverse, ledge } from './read';
import { cutFragment, cutVertex, lineFragment, lineVertex, solidFragment, solidVertex, stripFragment, stripVertex } from './shaders';

/** One picture holds this much of a strip at most. */
const CHUNK = 1500;
/** And this much of a carousel, whose lengths end between two slides: a little at a time while the sheet moves. */
const LENGTH = 800;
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
const FILM = 2.2e6;
/** What painting one may take, in ms, for it to go on while the sheet moves. */
const EASY = 2.5;
/** How many points a part drawn by the browser has at most. */
const LIVE = 9e6;

let count = 0;
const names = new WeakMap<Element, number>();
const nameOf = (element: Element) => names.get(element) ?? (names.set(element, ++count), count);

type Chunk = {
  /** What is painted on it, for a carousel: a length that didn't change keeps its picture though another did. */
  key: string;
  area: Box;
  map: Texture | null;
  mesh: Mesh<BufferGeometry, RawShaderMaterial>;
  /** What stands up on this length of a carousel, and the picture of its words and drawings. */
  up: (Mesh | LineSegments)[];
  packed: Packed | null;
  cuts: Texture | null;
};
type Strip = { key: string; mover: Mover | null; /** The sliding part it goes along with. */ rides: Mover | null; film: Film | null; /** The piece of a carousel it lies on, where that may go down. */ foot: Solid | null; box: Box; ops: Op[]; chunks: Chunk[]; fade: Texture | null; stale: boolean; /** For a part read again and again: when it may be next, and how many of its pictures were new. */ next: number; news: number; /** Since when a part that changes stands somewhere else than where it was read. */ away?: number; /** Such a part drawn by the browser itself. */ live?: Alive | null; /** Drawn in the opposite of what lies under it. */ inverted: boolean; /** What of it was last drawn, and what lies under that: the ground of the part itself. */ drawn?: number; under?: HTMLCanvasElement };

/** What is blended with what lies under it needs that to be right: by itself it would cover it. */
const blended = (op: Op) => !!op.blend || !!op.group;

/** What is drawn in the opposite of its ground as a whole, for itself. */
const plainly = (op: Op): Op => (inverse(op) ? { ...op, blend: '', group: undefined } : op);

/** The sliding parts of a sheet, and whatever the page lays over them. */
export class Strips {
  private all: Strip[] = [];
  private films: Films;
  /** How finely the sheet itself is painted. */
  density = SHARP;
  /** What the sheet has beside the page. A picture from edge to edge goes on over it. */
  private gutter = 0;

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
  build(scan: Scan, base: Record<string, IUniform>, sign: (ops: Op[]) => string, moving: ReturnType<Strips['pick']>, lifted: Map<Op, Solid>): (Mesh | LineSegments)[] {
    const before = new Map(this.all.map((strip) => [strip.key, strip]));
    this.all = [];
    const half = scan.width / 2;
    // In a scene that goes by sideways the next film along is cut off by the edge like everything else.
    this.gutter = scan.scene ? 0 : scan.gutter;
    const standing = new Set(scan.solids);
    const raised = new Set(scan.cuts.map((cut) => cut.op));
    const places = new Map<Element, number>();
    scan.ops.forEach((op, i) => op.element && !places.has(op.element) && places.set(op.element, i));
    const first = (element: Element) => places.get(element) ?? Infinity;
    scan.ops.forEach((op, i) => {
      const { mover } = op;
      const over = (box: Box, on: Solid | null, fit = (one: Op) => !blended(one)) => scan.ops.slice(i + 1).filter((other) => !other.mover && !moving.has(other) && fit(other) && other.alpha > 0.02 && !raised.has(other) && reaches(other, box) && !scan.solids.some((s) => s !== on && s.top > (on?.top ?? 0) && other.x >= s.x - 1 && other.y >= s.y - 1 && other.x + other.w <= s.x + s.w + 1 && other.y + other.h <= s.y + s.h + 1));
      if (!mover) {
        if (!moving.has(op)) return;
        // It lies on the highest piece that holds all of it that shows: one may be larger than the card that cuts it to size.
        const seen = cutTo(op);
        const on = lifted.get(op) ?? scan.solids.reduce<Solid | null>((best, s) => (s.top > (best?.top ?? 0) && holds(s, seen) ? s : best), null);
        const box = this.film(before, op as Film['op'], null, on, base, half, scan.width);
        const above = box ? over(box, on) : [];
        if (above.length) this.add(before, null, on, box!, above, undefined, base, half, sign);
        const turned = box ? over(box, on, inverse).map(plainly) : [];
        if (turned.length) this.add(before, null, on, box!, turned, undefined, base, half, sign, null, null, true);
        return;
      }
      let on = mover.on;
      while (on && !standing.has(on)) on = on.on;
      // One that wanders about on the page by itself goes over the cards it was laid over, not in under them.
      if (!mover.ride && !on && mover.box.w * mover.box.h < scan.width * 1600) {
        // By its own size, not by the room it is given to grow in.
        const under = ledge(mover.at ?? mover.box, scan.solids, (solid) => first(solid.element) < i, 1);
        if (under) on = { ...under, top: under.top + 0.6, link: -1 };
      }
      const x = Math.max(0, mover.box.x);
      const box = { ...mover.box, x, w: Math.min(scan.width, mover.box.x + mover.box.w) - x };
      if (box.w < NOTHING_SMALL || box.h < NOTHING_SMALL) return;
      const { ride } = mover;
      if (ride) ride.cuts = ride.cuts.filter((cut) => !moving.has(cut.op));
      // What stands up as itself isn't printed on the sheet as well.
      const up = new Set(ride?.cuts.filter((cut) => cut.op.kind === 'text').map((cut) => cut.op));
      // Set in the opposite of its ground, a part that changes is so as well.
      const turned = !!mover.again && inverse(op);
      this.add(before, mover, on, box, (turned ? mover.ops.map(plainly) : mover.ops).filter((one) => !moving.get(one)?.bare && !up.has(one)), mover.masks, base, half, sign, mover, null, turned);
      mover.ops.forEach((one, j) => {
        if (!moving.has(one)) return;
        const card = ride?.solids.reduce<Solid | null>((best, s) => (s.top > (best?.top ?? 0) && holds(s, cutTo(one)) ? s : best), null) ?? null;
        const at = this.film(before, one as Film['op'], mover, card ?? on, base, half, scan.width, card);
        const above = at ? mover.ops.slice(j + 1).filter((other) => !moving.has(other) && !up.has(other) && other.alpha > 0.02 && reaches(other, one)) : [];
        if (above.length) this.add(before, null, card ?? on, box, above, mover.masks, base, half, sign, mover, card);
      });
      // What the page paints over it has to lie over it here too, unless it stands up by itself.
      if (ride && scan.ops.slice(i + 1).some((other) => other.mover?.ride?.window === ride.window)) return;
      const above = over(box, on);
      // Clear of the tallest card that passes under it.
      const tall = ride ? scan.ops.reduce<Solid | null>((best, { mover: one }) => (one?.ride?.window === ride.window ? one.ride.solids : []).reduce((most, s) => (s.top > (most?.top ?? 0) ? s : most), best), null) : null;
      if (above.length) this.add(before, null, tall ? { ...tall, link: -1 } : on, box, above, undefined, base, half, sign);
    });
    for (const strip of before.values()) this.drop(strip);
    return this.all.flatMap((strip) => strip.chunks.flatMap((chunk) => [chunk.mesh, ...chunk.up]));
  }

  private add(before: Map<string, Strip>, mover: Mover | null, on: Solid | null, box: Box, ops: Op[], masks: Mover['masks'], base: Record<string, IUniform>, half: number, sign: (ops: Op[]) => string, rides = mover, foot: Solid | null = null, inverted = false) {
    if (!ops.length) return;
    const again = mover?.again;
    const ends = rides && !again ? { x: Math.min(...ops.map((op) => op.x)), y: Math.min(...ops.map((op) => op.y)), r: Math.max(...ops.map((op) => op.x + op.w)), b: Math.max(...ops.map((op) => op.y + op.h)) } : { x: box.x, y: box.y, r: box.x + box.w, b: box.y + box.h };
    // As far along as it could ever be seen, and no further.
    if (rides && !again) [ends.r, ends.b] = [Math.min(ends.r, ends.x + 14000), Math.min(ends.b, ends.y + 6000)];
    const ride = mover?.ride;
    const key = `${ride ? `rides ${nameOf(rides!.element)} ${ride.solids.length} ${ride.cuts.length}` : mover ? 'on' : rides ? `along ${nameOf(rides.element)}` : inverted ? 'turned' : 'over'} ${Object.values(box)} ${JSON.stringify(masks ?? 0)} ${again ? `part ${nameOf(mover.element)}` : sign(ops)}`;
    const kept = before.get(key);
    before.delete(key);
    const strip: Strip = { key, mover, rides, film: null, foot, box, ops, inverted, chunks: [], fade: kept?.fade ?? null, stale: kept?.stale ?? false, next: kept?.next ?? 0, news: kept?.news ?? 0, live: kept?.live };
    if (kept) kept.live = null;
    if (kept) kept.fade = null;
    if (!strip.fade && masks?.length) strip.fade = this.fade(box, masks);
    const uniforms = {
      ...base,
      uBox: { value: new Vector4(box.x - half, box.y, box.w, box.h) },
      uStand: { value: new Vector4(on?.top ?? 0, on?.cy ?? 0, on?.delay ?? 0, on ? on.link : -1) },
      ...placeOf(rides, half),
      uFade: { value: strip.fade },
      uFaded: { value: strip.fade ? 1 : 0 }, uActOf: { value: -1 },
      uNear: { value: mover ? (again ? 0.00012 : 0.00003) : 0.00004 }
    };
    const [across, down] = again ? [1, 1] : [Math.max(1, Math.ceil((ends.r - ends.x) / CHUNK)), Math.max(1, Math.ceil((ends.b - ends.y) / CHUNK))];
    const [w, h] = [(ends.r - ends.x) / across, (ends.b - ends.y) / down];
    const areas = ride ? lengths(ride.slides, ends) : Array.from({ length: down * across }, (_, n) => ({ x: ends.x + (n % across) * w, y: ends.y + Math.floor(n / across) * h, w, h }));
    {
      for (const [n, area] of areas.entries()) {
        const name = ride ? `${Object.values(area)} ${this.density} ${sign(ops.filter((op) => reaches(op, wider(area))))} ${sign(ride.cuts.map((cut) => cut.op).filter((op) => reaches(op, area)))}` : '';
        const own = kept?.chunks[n] ?? (ride ? [...before.values()].flatMap((old) => (old.rides?.ride?.window === ride.window ? old.chunks : [])).find((one) => one.key === name && one.map) : undefined);
        const map = own?.map ?? null;
        const cuts = own?.cuts ?? null;
        if (own) own.map = own.cuts = null;
        const material = new RawShaderMaterial({
          glslVersion: GLSL3, vertexShader: stripVertex, fragmentShader: stripFragment, side: DoubleSide, transparent: true, depthWrite: false,
          blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, blendSrcAlpha: OneFactor, blendDstAlpha: OneMinusSrcAlphaFactor,
          ...(inverted ? { blendSrc: OneMinusDstColorFactor, blendDst: OneMinusSrcColorFactor, blendSrcAlpha: ZeroFactor, blendDstAlpha: OneFactor } : {}),
          uniforms: { ...uniforms, uMap: { value: map }, uArea: { value: new Vector4(area.x - half, area.y, area.w, area.h) }, uPad: { value: PAD } }
        });
        const mesh = new Mesh(sheet(box, half), material);
        mesh.frustumCulled = false;
        // Each over the ones before it.
        mesh.renderOrder = 3.5 + Math.min(0.4, this.all.length * 0.002);
        const chunk: Chunk = { key: name, area, map, mesh, up: [], packed: null, cuts };
        if (ride) this.raise(chunk, mover, half, areas);
        strip.chunks.push(chunk);
      }
    }
    this.all.push(strip);
  }

  /** A picture that moves by itself, in a window of its own. Returns where that is. */
  private film(before: Map<string, Strip>, op: Film['op'], rides: Mover | null, on: Solid | null, base: Record<string, IUniform>, half: number, width: number, foot: Solid | null = null): Box | null {
    const cut = (from: Box, by: Box) => {
      const [x, y] = [Math.max(from.x, by.x), Math.max(from.y, by.y)];
      return { x, y, w: Math.min(from.x + from.w, by.x + by.w) - x, h: Math.min(from.y + from.h, by.y + by.h) - y };
    };
    const area = op.turn ? { x: op.x - op.w / 4, y: op.y - op.h / 4, w: op.w * 1.5, h: op.h * 1.5 } : op.clips.filter((c) => !c.turn).reduce(cut, { x: op.x, y: op.y, w: op.w, h: op.h });
    const box = cut(rides ? rides.box : area, rides ? { x: 0, y: -1e6, w: width, h: 2e6 } : { x: -this.gutter, y: -1e6, w: width + this.gutter * 2, h: 2e6 });
    if (area.w < 8 || area.h < 8 || box.w < 8 || box.h < 8) return null;
    const what = op.live ? `film ${nameOf(op.live)}` : op.src;
    const key = `plays ${what} ${rides ? nameOf(rides.element) : ''} ${Object.values(area)} ${Object.values(box)} ${JSON.stringify([op.r, op.clips, op.masks ?? 0, op.fit, op.filter, op.alpha, op.turn])} ${on ? on.top : 0}`;
    const kept = before.get(key);
    before.delete(key);
    const film: Film = kept?.film ?? { op, next: 0, rest: 0, time: -1, ready: false, cost: 0, paint: () => {} };
    film.op = op;
    const masks = rides?.masks;
    const strip: Strip = { key, mover: null, rides, film, foot, box, ops: [op], inverted: false, chunks: [], fade: kept?.fade ?? null, stale: false, next: 0, news: 0 };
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
        ...placeOf(rides, half), uFade: { value: strip.fade }, uFaded: { value: strip.fade ? 1 : 0 }, uActOf: { value: -1 }, uNear: { value: 0.00004 },
        uMap: { value: map }, uArea: { value: new Vector4(area.x - half, area.y, area.w, area.h) }, uPad: { value: 0 }
      }
    });
    const mesh = new Mesh(sheet(box, half), material);
    mesh.frustumCulled = false;
    mesh.renderOrder = 3.5 + Math.min(0.4, this.all.length * 0.002);
    const chunk: Chunk = { key: '', area, map, mesh, up: [], packed: null, cuts: null };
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
    if (!map) {
      film.paint(op);
      // A canvas may be empty between two frames, so it is painted once more as it is drawn, even if it never changes.
      if (op.live?.tagName === 'CANVAS') film.ready = false;
    }
    this.all.push(strip);
    return box;
  }

  /** Moves every strip to where the page has it now, painting what is about to be seen. */
  update(low: number, high: number, moving: boolean) {
    const playing: Film[] = [];
    let ahead = !moving;
    let painted = false;
    for (const strip of this.all) {
      const { box, mover, rides } = strip;
      const off = Math.max(0, low - box.y - box.h, box.y - high);
      if (off > 500) {
        if (off > 4000 && !strip.film) for (const chunk of strip.chunks) this.empty(chunk);
        for (const chunk of strip.chunks) show(chunk, false);
        continue;
      }
      if (mover?.again) {
        if (this.lives(strip)) continue;
        // It keeps still for as long as the sheet moves.
        if (moving && strip.chunks[0].map) strip.chunks[0].mesh.visible = true;
        else this.renew(strip);
        continue;
      }
      const at = rides?.element.isConnected ? whereOf(rides) : null;
      const from = rides?.ride?.slides[0] ?? { x: 0, y: 0 };
      for (const chunk of strip.chunks) {
        const { area, mesh } = chunk;
        const { uniforms } = mesh.material;
        const place = uniforms.uPlace.value as Vector4;
        if (at) {
          place.set(at.x, at.y, at.sx, at.sy);
          uniforms.uAlpha.value = at.alpha;
          if (strip.foot) uniforms.uStand.value.x = topOf(strip.foot, rides!);
        }
        const now = { x: from.x + (area.x - from.x) * place.z + place.x, y: from.y + (area.y - from.y) * place.w + place.y, w: area.w * place.z, h: area.h * place.w };
        const clear = uniforms.uAlpha.value < 0.004;
        const near = (by: number) => !(clear && !by) && now.x < box.x + box.w + by && now.x + now.w > box.x - by && now.y < box.y + box.h + by && now.y + now.h > box.y - by;
        if (strip.film) {
          if (strip.stale && strip.film.time < 0) strip.film.paint(strip.film.op);
          mesh.visible = !!chunk.map && near(0);
          if (near(0) && !off) playing.push(strip.film);
          continue;
        }
        const wanted = !chunk.map || strip.stale;
        // One that is only near waits for a frame with nothing else to paint.
        if (wanted && near(400) && (near(0) || !painted)) {
          painted = true;
          this.paint(strip, chunk);
        }
        else if (wanted && ahead && rides?.slides) {
          // All of a carousel is there before it is asked to move, a little of it in each frame.
          ahead = false;
          this.paint(strip, chunk);
        }
        show(chunk, !!chunk.map && near(0));
      }
      strip.stale = false;
    }
    // While the sheet moves only those go on that take next to nothing to paint.
    const now = performance.now();
    const on = moving ? playing.filter((film) => film.ready && film.cost < EASY) : playing;
    if (on.length) this.films.update(on, now);
  }

  /** Shows a part that changes as the browser itself draws it at this moment, where it can. */
  private lives(strip: Strip) {
    const mover = strip.mover!;
    const [chunk] = strip.chunks;
    const { element } = mover;
    // It was read once, so that it is known what is in it, and had its pictures fetched.
    if (!chunk.map || !element.isConnected || this.passing()) return !!strip.live && !strip.live.dead && !!chunk.map;
    if (strip.live && (strip.live.unsafe || strip.live.burst)) {
      strip.live.dispose();
      strip.live = null;
    }
    if (!strip.live || strip.live.dead) {
      if (strip.live?.dead || !mayLive(element) || !(element instanceof HTMLElement)) return refusedFor(element) && wrong(element), false;
      if (waits(element)) return false;
      const { ops, dx, dy } = mover.again!();
      if (Math.hypot(dx, dy) > 0.5) return false;
      strip.live = Alive.of(element, ops, this.pictures, Math.min(SHARP, Math.sqrt(LIVE / Math.max(1, element.offsetWidth * element.offsetHeight))));
      if (!strip.live) return false;
      strip.drawn = 0;
      const own = ops.filter((op) => op.element === element && op.kind !== 'text');
      strip.under = undefined;
      if (own.length) {
        const { box, at } = { box: strip.box, at: mover.at! };
        const wide = wider(box);
        const under = (strip.under = canvasOf(wide, Math.min(SHARP, 4096 / wide.w, 4096 / wide.h)));
        const g = pen(under, wide);
        const from = mover.again!();
        g.translate(at.x - from.x, at.y - from.y);
        putAll(g, own, SHARP, this.pictures);
      }
    }
    const { live } = strip;
    if (live.playing) live.again();
    chunk.mesh.visible = true;
    if (!live.version || live.version === strip.drawn) return !!live.version;
    strip.drawn = live.version;
    const wide = wider(strip.box);
    const canvas = chunk.map.image as HTMLCanvasElement;
    const g = pen(canvas, wide);
    g.clearRect(wide.x, wide.y, wide.w, wide.h);
    if (strip.under) g.drawImage(strip.under, wide.x, wide.y, wide.w, wide.h);
    const border = element as HTMLElement;
    g.drawImage(live.canvas, mover.at!.x + border.clientLeft - live.room.x, mover.at!.y + border.clientTop - live.room.y, live.w, live.h);
    chunk.map.needsUpdate = true;
    return true;
  }

  /** Paints a part that changes as it is now, if it did. */
  private renew(strip: Strip) {
    const mover = strip.mover!;
    const [chunk] = strip.chunks;
    chunk.mesh.visible = !!chunk.map;
    const began = performance.now();
    if (began < strip.next || !mover.element.isConnected) return;
    // Gone past from top to bottom, a page folds its menu up and the like, which is not for the sheet.
    if (chunk.map && this.passing()) return;
    if (chunk.map && (strip.news > NEWS || !changing(mover.element))) return;
    if (!this.flips.has(mover.element)) {
      // The pictures it is made to move with, one shown at a time, are all fetched before their turn comes.
      this.flips.add(mover.element);
      const all = [...mover.element.querySelectorAll('img')].filter((one) => one.complete && one.currentSrc).slice(0, 80);
      if (all.length > 1) void this.pictures.load(all.map((one) => ({ kind: 'image', src: one.currentSrc }) as Op), 0, () => {});
    }
    const fresh = mover.again!();
    const { x, y, dx, dy } = fresh;
    const ops = strip.inverted ? fresh.ops.map(plainly) : fresh.ops;
    const missing = ops.some((op) => op.kind === 'image' && op.src && !this.pictures.known(op.src));
    if (missing) {
      strip.news++;
      void this.pictures.load(ops, 400, () => {}).then(() => touch(mover.element));
      // What was there stays until the new picture is.
      strip.next = began + 30;
      if (chunk.map) return touch(mover.element);
    }
    const { at } = mover;
    // One that also walks about is taken along, and found again where it comes to rest.
    const place = chunk.mesh.material.uniforms.uPlace.value as Vector4;
    if (Math.hypot(dx - place.x, dy - place.y) > 0.3) {
      place.set(dx, dy, 1, 1);
      strip.away = Math.hypot(place.x, place.y) > 6 ? began : 0;
    }
    // As much of it as the sheet has room for, like the piece it is shown on.
    const { box } = strip;
    const wide = { x: box.x - PAD, y: box.y - PAD, w: box.w + PAD * 2, h: box.h + PAD * 2 };
    const scale = Math.min(SHARP, 4096 / wide.w, 4096 / wide.h);
    const canvas = (chunk.map?.image as HTMLCanvasElement | undefined) ?? canvasOf(wide, scale);
    const g = pen(canvas, wide);
    g.clearRect(wide.x, wide.y, wide.w, wide.h);
    g.translate(at!.x - x, at!.y - y);
    putAll(g, ops, scale, this.pictures);
    if (chunk.map) chunk.map.needsUpdate = true;
    else chunk.mesh.material.uniforms.uMap.value = chunk.map = this.texture(canvas, true);
    chunk.mesh.visible = true;
    const now = performance.now();
    strip.next = Math.max(strip.next, now + (now - began) * SHARE - 14);
  }

  /** Whether something in an element is drawn by the browser. */
  livesIn(element: Element) {
    return this.all.some(({ live, mover }) => !!live && !live.dead && element.contains(mover!.element));
  }

  /** Whether the page underneath is being gone past out of sight. */
  passing = () => false;
  private flips = new WeakSet<Element>();

  /** Whether a part that changes has walked off, and come to rest elsewhere: it may lie over other cards there. */
  astray(now: number) {
    const gone = this.all.filter(({ away }) => away && now - away > 450);
    for (const strip of gone) strip.away = 0;
    return gone.length > 0;
  }

  /** Says of each strip which of the parts in motion it goes along with (`Stage.act`). */
  assign(ownerOf: (element: Element | undefined) => number) {
    for (const { mover, rides, ops, chunks } of this.all) {
      const own = ownerOf((mover ?? rides)?.element ?? ops[0]?.element);
      for (const { mesh } of chunks) mesh.material.uniforms.uActOf.value = own;
    }
  }

  /** A picture has come in that some of them show. */
  late(src: unknown) {
    for (const strip of this.all) if (everyOp(strip.ops).some((op) => (op.kind === 'image' && (op.src === src || op.live === src)) || op.masks?.some((mask) => mask.src === src))) strip.stale = true;
  }

  private paint(strip: Strip, chunk: Chunk) {
    this.empty(chunk);
    const wide = wider(chunk.area);
    // A carousel is at rest most of the time, and is read then: as sharp as the sheet it lies on.
    const scale = Math.min(strip.rides?.slides ? this.density : SHARP, 4096 / wide.w, 4096 / wide.h);
    const canvas = canvasOf(wide, scale);
    const g = pen(canvas, wide);
    putAll(g, strip.ops.filter((op) => reaches(op, wide)), scale, this.pictures);
    chunk.map = this.texture(canvas);
    chunk.mesh.material.uniforms.uMap.value = chunk.map;
    if (!chunk.packed) return;
    const drawn = document.createElement('canvas');
    printCuts(drawn, chunk.packed, this.density, this.pictures);
    chunk.cuts = this.texture(drawn);
    for (const { material } of chunk.up) if ((material as RawShaderMaterial).uniforms.uCuts) (material as RawShaderMaterial).uniforms.uCuts.value = chunk.cuts;
  }

  /** Stands up what is raised on one length of a carousel, to go along with it. */
  private raise(chunk: Chunk, mover: Mover, half: number, areas: Box[]) {
    const ride = mover.ride!;
    const { area, mesh, cuts } = chunk;
    const mine = (one: Box) => areas.findIndex((a) => one.x + one.w / 2 < a.x + a.w && one.y + one.h / 2 < a.y + a.h) === areas.indexOf(area);
    const solids = ride.solids.filter(mine);
    const drawn = ride.cuts.filter((cut) => mine(cut.op));
    const pale = brightness(ride.ground);
    // The very same values as those of the print, so that all of it moves as one.
    const uniforms: Record<string, IUniform> = {
      ...mesh.material.uniforms, uSolid: mesh.material.uniforms.uAlpha, uBase: { value: mover.on?.top ?? 0 }, uUnder: { value: pale.color }, uDark: { value: pale.light > 0.5 ? 0.26 : 0.5 },
      uShadow: { value: 0 }, uWas: { value: null }, uMix: { value: 1 }, uTile: { value: new Vector4(1, 0, 1, 0) }, uCuts: { value: cuts }
    };
    const spanOf = (box: Box) => [box.x - half, box.y, box.x + box.w - half, box.y + box.h];
    const footed = (solid: Solid) => spanOf(footOf(solid));
    const add = (geometry: BufferGeometry, spans: number[][] | null, vertexShader: string, fragmentShader: string, order: number, more: object = {}, extra: Record<string, IUniform> = {}, line = false) => {
      if (spans) geometry.setAttribute('span', new BufferAttribute(new Float32Array(spans.flat()), 4));
      const material = new RawShaderMaterial({ glslVersion: GLSL3, vertexShader, fragmentShader, uniforms: { ...uniforms, ...extra }, defines: { RIDE: '' }, side: DoubleSide, ...more });
      const one = line ? new LineSegments(geometry, material) : new Mesh(geometry, material);
      one.frustumCulled = false;
      one.renderOrder = order;
      one.visible = false;
      chunk.up.push(one);
    };
    if (solids.length) {
      const [triangles, lines] = [new Triangles(), new Lines()];
      const [spans, edges]: number[][][] = [[], []];
      for (const solid of solids) {
        addSolid(triangles, lines, solid, half, solid.link);
        const span = footed(solid);
        while (spans.length < triangles.position.length / 3) spans.push(span);
        while (edges.length < lines.position.length / 3) edges.push(span);
      }
      add(triangles.geometry(), spans, solidVertex, solidFragment, 3.45);
      add(triangles.geometry(), spans, solidVertex, solidFragment, 3.95, {
        transparent: true, depthWrite: false, stencilWrite: true, stencilFunc: EqualStencilFunc, stencilRef: 0, stencilZPass: IncrementStencilOp
      }, { uShadow: { value: 1 } });
      add(lines.geometry(), edges, lineVertex, lineFragment, 5, { transparent: true, depthWrite: false }, {}, true);
    }
    if (drawn.length) {
      chunk.packed = pack(drawn, Math.min(2000, 3600 / this.density));
      const geometry = buildCuts(chunk.packed, half, (cut: Cut) => (cut.on && cut.on.link >= 0 ? cut.on.link : cut.link), (cut) => (cut.on?.ride ? footed(cut.on) : spanOf(cut.op)));
      add(geometry, null, cutVertex, cutFragment, 4, {
        transparent: true, depthWrite: false, blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, blendSrcAlpha: OneFactor, blendDstAlpha: OneMinusSrcAlphaFactor
      });
    }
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
    chunk.cuts?.dispose();
    chunk.map = chunk.cuts = null;
  }

  private drop(strip: Strip) {
    strip.live?.dispose();
    strip.fade?.dispose();
    for (const chunk of strip.chunks) {
      this.empty(chunk);
      for (const { geometry, material } of [chunk.mesh, ...chunk.up]) {
        geometry.dispose();
        (material as RawShaderMaterial).dispose();
      }
    }
  }

  dispose() {
    this.all.forEach((strip) => this.drop(strip));
    this.all = [];
  }
}

/** What tells the shaders where a sliding part is now. */
function placeOf(rides: Mover | null, half: number): Record<string, IUniform> {
  const from = rides?.ride?.slides[0];
  return { uPlace: { value: new Vector4(0, 0, 1, 1) }, uOrigin: { value: new Vector2(from ? from.x - half : 0, from ? from.y : 0) }, uAlpha: { value: 1 } };
}

const wider = ({ x, y, w, h }: Box): Box => ({ x: x - PAD, y: y - PAD, w: w + PAD * 2, h: h + PAD * 2 });

function show({ mesh, up }: Chunk, on: boolean) {
  mesh.visible = on;
  for (const one of up) one.visible = on;
}

export const holds = (s: Box, op: Box) => op.x > s.x - 2 && op.y > s.y - 2 && op.x + op.w < s.x + s.w + 2 && op.y + op.h < s.y + s.h + 2;

/** Cuts a carousel into lengths for a picture each, never through a slide. */
function lengths(slides: Box[], ends: { x: number; y: number; r: number; b: number }): Box[] {
  const down = ends.b - ends.y > ends.r - ends.x && slides.length > 1 && Math.abs(slides[1].x - slides[0].x) < 24;
  const [from, to] = down ? [ends.y, ends.b] : [ends.x, ends.r];
  const spans = slides.map((s) => (down ? [s.y, s.y + s.h] : [s.x, s.x + s.w])).sort((a, b) => a[0] - b[0]);
  const breaks = [from];
  spans.forEach(([, end], i) => {
    const next = spans[i + 1];
    const last = breaks[breaks.length - 1];
    if (next && next[0] >= end - 1 && next[1] - last > LENGTH && end < to) breaks.push((end + next[0]) / 2);
  });
  breaks.push(to);
  return breaks.slice(1).map((end, i) => (down ? { x: ends.x, y: breaks[i], w: ends.r - ends.x, h: end - breaks[i] } : { x: breaks[i], y: ends.y, w: end - breaks[i], h: ends.b - ends.y }));
}

function brightness(css: string) {
  const g = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d')!;
  g.fillStyle = css;
  g.fillRect(0, 0, 1, 1);
  const [r, green, b] = [...g.getImageData(0, 0, 1, 1).data].map((v) => v / 255);
  return { color: new Color().setRGB(r, green, b), light: r * 0.3 + green * 0.59 + b * 0.11 };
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
