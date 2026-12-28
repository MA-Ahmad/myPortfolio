import { decoderOf } from './films';
import type { Packed } from './build';
import { hold, still } from './live';
import { type Box, type Clip, type Fit, type Mask, type Op, type Paint, type Radii, isClear, splitList } from './read';

async function loaded(src: string, away: boolean) {
  const image = new Image();
  if (away) image.crossOrigin = 'anonymous';
  image.src = src;
  try {
    await image.decode();
  } catch {
    // Some drawings load but can't be decoded ahead of time.
    if (!image.complete || !image.naturalWidth) return null;
  }
  return image;
}

/**
 * The page showed the picture without asking for permission to copy it, so the browser kept an answer
 * that gives none. Asked again past what it kept, many hosts do give it.
 */
async function afresh(src: string) {
  try {
    const answer = await fetch(src, { mode: 'cors', credentials: 'omit', cache: 'reload' });
    if (!answer.ok) return null;
    return await loaded(URL.createObjectURL(await answer.blob()), false);
  } catch {
    return null;
  }
}

/**
 * A moving GIF drawn on a canvas is always its first frame, which is often still empty. Where the browser
 * can take it apart, one from further on is kept instead.
 */
async function midway(src: string) {
  const ImageDecoder = decoderOf();
  if (!ImageDecoder) return null;
  try {
    const answer = await fetch(src, { mode: 'cors', credentials: 'omit' });
    if (!answer.ok) return null;
    const decoder = new ImageDecoder({ data: await answer.arrayBuffer(), type: answer.headers.get('content-type')?.split(';')[0] ?? 'image/gif' });
    await Promise.all([decoder.tracks.ready, decoder.completed]);
    const count = decoder.tracks.selectedTrack?.frameCount ?? 1;
    const { image } = await decoder.decode({ frameIndex: Math.floor((count - 1) * 0.6) });
    const canvas = Object.assign(document.createElement('canvas'), { width: image.displayWidth, height: image.displayHeight });
    canvas.getContext('2d')!.drawImage(image, 0, 0);
    image.close();
    decoder.close();
    const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done));
    return blob && (await loaded(URL.createObjectURL(blob), false));
  } catch {
    return null;
  }
}

/**
 * Very large pictures, brought down to what the sheet can show. Drawn as they are, each stops the page for up to a
 * second, once for every tile it is on.
 */
const lesser = new WeakMap<HTMLImageElement, ImageBitmap>();
const [LARGE, WIDEST] = [6e6, 3200];
async function lessen(src: string, image: HTMLImageElement) {
  const { naturalWidth: w, naturalHeight: h } = image;
  if (w * h < LARGE || !/^(https?|blob):/.test(src)) return;
  const k = Math.min(1, WIDEST / Math.max(w, h));
  try {
    // From the file, as that is done beside the page and not in its way.
    const answer = await fetch(src, { mode: 'cors', credentials: 'omit', cache: 'force-cache' });
    if (answer.ok) lesser.set(image, await createImageBitmap(await answer.blob(), { resizeWidth: Math.round(w * k), resizeHeight: Math.round(h * k), resizeQuality: 'high' }));
  } catch {
    // Drawn as it is, then.
  }
}
const drawable = (image: HTMLImageElement) => lesser.get(image) ?? image;

/** Every picture the display list needs, loaded once and kept. */
export class Pictures {
  /** Addresses of pictures that couldn't be used, for whoever sets the site up. */
  readonly blocked = new Set<string>();
  private found = new Map<string, HTMLImageElement | null>();
  private clear = new Map<string, boolean>();
  private coming = new Map<string, Promise<void>>();

  /** Loads what is missing. After `patience` it stops waiting; `late` is called for each that comes after. */
  async load(ops: Op[], patience: number, late: (src: string | HTMLCanvasElement | HTMLVideoElement) => void) {
    const held = hold(ops.map((op) => (op.kind === 'image' ? op.live : undefined)), late);
    this.late = late;
    const wanted = new Set<string>();
    for (const op of ops) {
      if (op.kind === 'image' && op.src && !this.found.has(op.src)) wanted.add(op.src);
      for (const mask of (op.masks ?? []).flatMap((one) => [one, ...(one.more ?? [])])) if (mask.src && !this.found.has(mask.src)) wanted.add(mask.src);
    }
    if (!wanted.size) return void (await held);
    let waiting = true;
    const all = Promise.all(
      [...wanted].map((src) => {
        let one = this.coming.get(src);
        if (!one) this.coming.set(src, (one = this.fetch(src)));
        return one.then(() => {
          if (!waiting) late(src);
        });
      })
    );
    await Promise.race([all, new Promise((done) => setTimeout(done, patience))]);
    waiting = false;
    await held;
  }

  private async fetch(src: string) {
    // Pictures from elsewhere would lock the canvas; without permission they are left out.
    const away = /^https?:/.test(src) && new URL(src).origin !== location.origin;
    const image = (/\.gif($|[?#&])/i.test(src) ? await midway(src) : null) ?? (await loaded(src, away)) ?? (away ? await afresh(src) : null);
    if (image && (await sizeless(src, image))) unsized.add(image);
    if (image) await lessen(image.src, image);
    this.found.set(src, image);
    // An address of the site's own may lead to another host, which gave no leave.
    if (image && !away && /^https?:/.test(src)) this.weigh(src, image);
    if (this.found.get(src)) return void this.blocked.delete(src.slice(0, 160));
    this.blocked.add(src.slice(0, 160));
    // A connection that failed once may work the next time. What another host refuses it goes on refusing.
    const tries = (this.tries.get(src) ?? 0) + 1;
    this.tries.set(src, tries);
    if (tries < (away ? 2 : 4)) setTimeout(() => void this.retry(src), 1500 * 3 ** (tries - 1));
  }
  private tries = new Map<string, number>();
  private late: (src: string) => void = () => {};

  /** Asks once more for a picture that failed. */
  async retry(src: string) {
    if (this.found.get(src) !== null) return;
    this.clear.delete(src);
    await this.fetch(src);
    if (this.found.get(src)) this.late(src);
  }

  /** Leaves a picture out if it would lock the canvas it is painted on. */
  private weigh(src: string, image: HTMLImageElement) {
    const g = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true })!;
    try {
      g.drawImage(image, 0, 0, 1, 1);
      g.getImageData(0, 0, 1, 1);
      return false;
    } catch {
      this.found.set(src, null);
      this.blocked.add(src.slice(0, 160));
      return true;
    }
  }

  /** A canvas came out locked: finds what did that, so that it can be painted without. True if anything was found. */
  weed(ops: Op[]) {
    let found = false;
    for (const op of ops) {
      for (const src of [op.kind === 'image' ? op.src : '', ...(op.masks ?? []).map((mask) => mask.src ?? '')]) {
        const image = src && this.found.get(src);
        if (image && this.weigh(src, image)) found = true;
      }
      if (op.kind === 'image' && op.live) {
        checked.delete(op.live);
        if (!clean(op.live)) found = true;
      }
    }
    return found;
  }

  known(src: string) {
    return this.found.has(src);
  }

  get(src: string) {
    return this.found.get(src) ?? null;
  }

  has(src: string) {
    return this.found.has(src);
  }

  /** The colour of a picture's ground when its corners all share one, as a mark on plain white has. */
  ground(src: string) {
    this.seeThrough(src);
    return this.grounds.get(src) ?? null;
  }
  private grounds = new Map<string, [number, number, number]>();
  private films = new WeakMap<HTMLVideoElement, [number, number, number] | null>();

  /** Whether the page shows through a film's corners, as round a figure that was cut out. */
  filmClear(film: HTMLVideoElement) {
    this.filmGround(film);
    return this.cutOut.has(film);
  }
  private cutOut = new WeakSet<HTMLVideoElement>();

  /** The same for a film, by the frame it is on. */
  filmGround(film: HTMLVideoElement) {
    const known = this.films.get(film);
    if (known !== undefined) return known;
    if (film.readyState < 2) return null;
    const g = Object.assign(document.createElement('canvas'), { width: 24, height: 24 }).getContext('2d', { willReadFrequently: true })!;
    let found: [number, number, number] | null = null;
    try {
      g.drawImage(film, 0, 0, 24, 24);
      const [first, ...rest] = [[1, 1], [22, 1], [1, 22], [22, 22]].map(([x, y]) => [...g.getImageData(x, y, 1, 1).data]);
      if ([first, ...rest].filter((c) => c[3] < 128).length > 1) this.cutOut.add(film);
      else if (rest.every((c) => c.every((v, i) => Math.abs(v - first[i]) < 8))) found = [first[0] / 255, first[1] / 255, first[2] / 255];
    } catch {
      // From elsewhere and not to be read.
    }
    this.films.set(film, found);
    return found;
  }

  /** How round a picture's own corners are, against its width. */
  rounded(src: string) {
    const known = this.corners.get(src);
    if (known !== undefined) return known;
    const image = this.found.get(src);
    if (!image) return 0;
    const n = 200;
    const g = Object.assign(document.createElement('canvas'), { width: n, height: n }).getContext('2d', { willReadFrequently: true })!;
    let round = 0;
    try {
      g.drawImage(drawable(image), 0, 0, n, n);
      const clear = (row: Uint8ClampedArray, back: boolean) => {
        let i = 0;
        while (i < n / 2 && row[(back ? n - 1 - i : i) * 4 + 3] < 128) i++;
        return i;
      };
      const rows = [0, n - 1].map((y) => g.getImageData(0, y, n, 1).data);
      const all = rows.flatMap((row) => [clear(row, false), clear(row, true)]);
      if (Math.min(...all) > 0 && Math.max(...all) < n / 2 && Math.max(...all) - Math.min(...all) < 6) round = Math.max(...all) / n;
    } catch {
      // From elsewhere and not to be read.
    }
    this.corners.set(src, round);
    return round;
  }
  private corners = new Map<string, number>();

  /** Whether a drawing is all thin lines, whose sides would fill the gaps between them. */
  fine(src: string) {
    const known = this.thin.get(src);
    if (known !== undefined) return known;
    const image = this.found.get(src);
    if (!image) return false;
    const by = Math.min(1, 240 / Math.max(image.naturalWidth || 240, image.naturalHeight || 240));
    const [w, h] = [Math.max(8, Math.round((image.naturalWidth || 240) * by)), Math.max(8, Math.round((image.naturalHeight || 240) * by))];
    const g = Object.assign(document.createElement('canvas'), { width: w, height: h }).getContext('2d', { willReadFrequently: true })!;
    let found = false;
    try {
      g.drawImage(drawable(image), 0, 0, w, h);
      const { data } = g.getImageData(0, 0, w, h);
      const on = (x: number, y: number) => x >= 0 && y >= 0 && x < w && y < h && data[(y * w + x) * 4 + 3] > 60;
      let [area, deep] = [0, 0];
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (on(x, y)) {
        area++;
        if (on(x - 3, y) && on(x + 3, y) && on(x, y - 3) && on(x, y + 3)) deep++;
      }
      found = area > 60 && deep < area * 0.12;
    } catch {
      // From elsewhere and not to be read.
    }
    this.thin.set(src, found);
    return found;
  }
  private thin = new Map<string, boolean>();

  private guessed = new Map<string, boolean>();
  /** Whether a picture has turned out to be of another shape than was thought before it came, or to have no edge. Says so once. */
  mistaken(src: string) {
    const guess = this.guessed.get(src);
    if (guess === undefined || !this.found.get(src)) return false;
    this.guessed.delete(src);
    return this.seeThrough(src) !== guess || this.grounds.has(src);
  }

  /** Whether the page shows through a picture's corners, so that it has a shape of its own. */
  seeThrough(src: string) {
    const known = this.clear.get(src);
    if (known !== undefined) return known;
    const image = this.found.get(src);
    if (!image) {
      const guess = /\.svg([?#]|$)/.test(src);
      this.guessed.set(src, guess);
      return guess;
    }
    const n = 24;
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = n;
    const g = canvas.getContext('2d', { willReadFrequently: true })!;
    let clear = false;
    try {
      g.drawImage(drawable(image), 0, 0, n, n);
      const { data } = g.getImageData(0, 0, n, n);
      const at = (x: number, y: number) => data[(y * n + x) * 4 + 3] < 128;
      const colors = [0, n - 1].flatMap((y) => [0, n - 1].map((x) => [...data.slice((y * n + x) * 4, (y * n + x) * 4 + 4)]));
      if (colors.every((c) => c[3] > 250 && c.every((v, i) => Math.abs(v - colors[0][i]) < 5))) this.grounds.set(src, [colors[0][0] / 255, colors[0][1] / 255, colors[0][2] / 255]);
      clear = [at(1, 1), at(n - 2, 1), at(1, n - 2), at(n - 2, n - 2)].filter(Boolean).length >= 2;
    } catch {
      this.found.set(src, null);
      this.blocked.add(src.slice(0, 160));
    }
    this.clear.set(src, clear);
    return clear;
  }
}

const SHADOWS = /drop-shadow\((?:[^()]|\([^()]*\))*\)/g;

/** How far past its box something is painted. */
const spill = (op: Op) => {
  const blur = /blur\(([\d.]+)px\)/.exec(op.filter);
  const soft = blur ? Number(blur[1]) * 3 : 0;
  const turned = op.turn ? Math.max(op.w, op.h) : 0;
  const cast = op.filter.includes('drop-shadow') ? [...op.filter.matchAll(SHADOWS)].reduce((sum, [one]) => Math.max(sum, [...one.matchAll(/(-?[\d.]+)px/g)].reduce((all, [, n]) => all + Math.abs(Number(n)) * 1.5, 0)), 0) : 0;
  return cast + soft + turned + (op.kind === 'shadow' ? op.blur * 1.5 + Math.abs(op.spread) + Math.max(Math.abs(op.dx), Math.abs(op.dy)) : 0);
};

export const reaches = (op: Op, area: Box) => {
  const by = spill(op);
  if (op.x - by > area.x + area.w || op.x + op.w + by < area.x || op.y - by > area.y + area.h || op.y + op.h + by < area.y) return false;
  return !op.clips.some((c) => !c.turn && (c.x > area.x + area.w || c.x + c.w < area.x || c.y > area.y + area.h || c.y + c.h < area.y || op.x - by >= c.x + c.w || op.x + op.w + by <= c.x || op.y - by >= c.y + c.h || op.y + op.h + by <= c.y));
};

/** Paints the part of the page inside `area` onto a canvas, `scale` pixels to a CSS pixel. */
export function paint(canvas: HTMLCanvasElement, area: Box, scale: number, ops: Op[], background: string, pictures: Pictures) {
  canvas.width = Math.round(area.w * scale);
  canvas.height = Math.round(area.h * scale);
  const g = canvas.getContext('2d', { alpha: false })!;
  g.fillStyle = background;
  g.fillRect(0, 0, canvas.width, canvas.height);
  g.setTransform(canvas.width / area.w, 0, 0, canvas.height / area.h, 0, 0);
  g.translate(-area.x, -area.y);
  settle(g);
  putAll(g, ops.filter((op) => reaches(op, area)), scale, pictures);
}

/** Paints pieces one over the other. Those that are blended in together are first laid down on a sheet of their own. */
export function putAll(g: CanvasRenderingContext2D, ops: Op[], scale: number, pictures: Pictures) {
  for (let i = 0; i < ops.length; i++) {
    const { group } = ops[i];
    if (!group) {
      // Pieces under one mask are masked together: a letter in an envelope would need a sheet for each of its words.
      let n = 1;
      while (i + n < ops.length && alike(ops[i], ops[i + n])) n++;
      const colour = n > 1 || !('filter' in g) ? 0 : tinted(ops, i);
      if (n > 1) masked(g, ops.slice(i, i + n), scale, pictures);
      else if (colour > 3) {
        // So are those under one filter that only changes colours.
        const sheet = Object.assign(document.createElement('canvas'), { width: g.canvas.width, height: g.canvas.height }).getContext('2d')!;
        settle(sheet);
        sheet.setTransform(g.getTransform());
        for (const op of ops.slice(i, i + colour)) put(sheet, { ...op, filter: '' }, scale, pictures);
        g.save();
        g.setTransform(1, 0, 0, 1, 0, 0);
        g.filter = ops[i].filter;
        g.drawImage(sheet.canvas, 0, 0);
        g.restore();
        n = colour;
      }
      else put(g, ops[i], scale, pictures);
      i += n - 1;
      continue;
    }
    const sheet = Object.assign(document.createElement('canvas'), { width: g.canvas.width, height: g.canvas.height }).getContext('2d')!;
    settle(sheet);
    sheet.setTransform(g.getTransform());
    for (; ops[i]?.group === group; i++) put(sheet, ops[i], scale, pictures);
    i--;
    g.save();
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.globalCompositeOperation = mode(group.blend);
    g.drawImage(sheet.canvas, 0, 0);
    g.restore();
  }
}

const alike = (a: Op, b: Op) => !!a.masks?.length && a.masks.length === b.masks?.length && !a.blend && !b.blend && !b.group && a.masks.every((mask, i) => mask === b.masks![i]);

/** How many pieces from here on have the same filter, one of those that take each dot by itself. */
const tinted = (ops: Op[], from: number) => {
  const { filter } = ops[from];
  if (!filter || /blur|drop-shadow|opacity|url/.test(filter)) return 0;
  let n = 0;
  while (from + n < ops.length && ops[from + n].filter === filter && !ops[from + n].masks?.length && !ops[from + n].blend && !ops[from + n].group) n++;
  return n;
};

/** A way of blending by the name a canvas has for it. */
const mode = (blend: string) => (blend === 'plus-lighter' ? 'lighter' : blend) as GlobalCompositeOperation;

export function settle(g: CanvasRenderingContext2D) {
  g.imageSmoothingQuality = 'high';
  g.textBaseline = 'alphabetic';
}

/** Paints pieces that have the same masks by themselves, takes away what the masks hide, and lays down what is left. */
function masked(g: CanvasRenderingContext2D, ops: Op[], scale: number, pictures: Pictures) {
  const [op] = ops;
  const t = g.getTransform();
  const far = ops.map((one) => ({ one, by: spill(one) + 1 }));
  const left = Math.min(...far.map(({ one, by }) => one.x - by));
  const top = Math.min(...far.map(({ one, by }) => one.y - by));
  const right = Math.max(...far.map(({ one, by }) => one.x + one.w + by));
  const foot = Math.max(...far.map(({ one, by }) => one.y + one.h + by));
  const [x, y] = [Math.max(0, Math.floor(t.a * left + t.e)), Math.max(0, Math.floor(t.d * top + t.f))];
  const w = Math.min(g.canvas.width, Math.ceil(t.a * right + t.e)) - x;
  const h = Math.min(g.canvas.height, Math.ceil(t.d * foot + t.f)) - y;
  if (w <= 0 || h <= 0) return;
  const sheet = () => {
    const canvas = Object.assign(document.createElement('canvas'), { width: w, height: h });
    const c = canvas.getContext('2d')!;
    settle(c);
    c.setTransform(t.a, 0, 0, t.d, t.e - x, t.f - y);
    return c;
  };
  const piece = sheet();
  for (const one of ops) put(piece, { ...one, masks: undefined, blend: '' }, scale, pictures);
  /** The strength one mask leaves everything with, or null where it can't be told. */
  const shape = (mask: Mask): CanvasRenderingContext2D | null | undefined => {
    const c = sheet();
    if (mask.turn) about(c, mask, mask.turn);
    c.beginPath();
    rounded(c, mask, mask.r);
    const { hole } = mask;
    if (hole) {
      const inner = { x: mask.x + hole.l, y: mask.y + hole.t, w: mask.w - hole.l - hole.r, h: mask.h - hole.t - hole.b };
      rounded(c, inner, mask.r.map((r) => Math.max(0, r - hole.t)) as unknown as Radii);
      c.fill('evenodd');
    } else {
      c.clip();
      const image = mask.src ? pictures.get(mask.src) : null;
      if (mask.src && !image) return undefined;
      try {
        lay(c, mask, image ? natural(image, mask) : null, mask.fit, scale, (one, at) => (image ? one.drawImage(drawable(image), at.x, at.y, at.w, at.h) : flood(one, mask.paint!, at, at)));
      } catch {
        // A gradient this canvas can't make: better the whole piece than none of it.
        return null;
      }
    }
    for (const other of mask.more ?? []) {
      const more = shape(other);
      if (!more) return more;
      c.save();
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.drawImage(more.canvas, 0, 0);
      c.restore();
    }
    return c;
  };
  for (const mask of op.masks!) {
    const c = shape(mask);
    if (c === undefined) return;
    if (!c) continue;
    piece.setTransform(1, 0, 0, 1, 0, 0);
    piece.globalCompositeOperation = 'destination-in';
    piece.drawImage(c.canvas, 0, 0);
  }
  g.save();
  g.setTransform(1, 0, 0, 1, 0, 0);
  if (op.blend) g.globalCompositeOperation = mode(op.blend);
  g.drawImage(piece.canvas, x, y);
  g.restore();
}

/**
 * Lays a piece down through its filter. That is done on a sheet of the piece's own size: on the canvas itself every
 * filter goes over all of it, which for a list of blurred words takes seconds. What is blurred needn't be fine either.
 */
function through(g: CanvasRenderingContext2D, op: Op, scale: number, pictures: Pictures) {
  const t = g.getTransform();
  const blur = Number(/blur\(([\d.]+)px\)/.exec(op.filter)?.[1] ?? 0);
  const k = blur && !op.filter.includes('drop-shadow') ? 1 / Math.max(1, Math.min(8, (blur * scale) / 6)) : 1;
  const by = spill(op) + 2;
  const from = [Math.max(-by * t.a, t.a * (op.x - by) + t.e), Math.max(-by * t.d, t.d * (op.y - by) + t.f)].map(Math.floor);
  const to = [Math.min(g.canvas.width + by * t.a, t.a * (op.x + op.w + by) + t.e), Math.min(g.canvas.height + by * t.d, t.d * (op.y + op.h + by) + t.f)].map(Math.ceil);
  const [w, h] = [to[0] - from[0], to[1] - from[1]];
  if (w <= 0 || h <= 0) return;
  const sheet = () => {
    const canvas = Object.assign(document.createElement('canvas'), { width: Math.ceil(w * k), height: Math.ceil(h * k) });
    const c = canvas.getContext('2d')!;
    settle(c);
    return c;
  };
  const piece = sheet();
  piece.setTransform(t.a * k, 0, 0, t.d * k, (t.e - from[0]) * k, (t.f - from[1]) * k);
  if (op.turn) about(piece, op, op.turn);
  draw(piece, op, scale * k, pictures);
  const done = sheet();
  done.filter = op.filter.replace(/(-?[\d.]+)px/g, (_, n) => `${Number(n) * scale * k}px`);
  done.drawImage(piece.canvas, 0, 0);
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.drawImage(done.canvas, from[0], from[1], done.canvas.width / k, done.canvas.height / k);
}

/** Paints one piece, inside whatever cuts it off. */
export function put(g: CanvasRenderingContext2D, op: Op, scale: number, pictures: Pictures) {
  if (op.masks?.length) return masked(g, [op], scale, pictures);
  g.save();
  try {
    for (const c of op.clips) {
      // Only clips that cut into this piece are worth setting up.
      const by = spill(op);
      const loose = !c.path && !c.turn && c.r.every((r) => !r) && op.x - by >= c.x - 0.5 && op.y - by >= c.y - 0.5 && op.x + op.w + by <= c.x + c.w + 0.5 && op.y + op.h + by <= c.y + c.h + 0.5;
      if (loose) continue;
      g.clip(shapeOf(c));
    }
    g.globalAlpha = op.alpha;
    if (op.blend) g.globalCompositeOperation = mode(op.blend);
    if (op.filter && 'filter' in g) through(g, op, scale, pictures);
    else {
      if (op.turn) about(g, op, op.turn);
      draw(g, op, scale, pictures);
    }
  } catch {
    // A colour or shape this browser's canvas doesn't know: that piece alone is left out.
  }
  g.restore();
}

function about(g: CanvasRenderingContext2D, box: Box, [a, b, c, d]: readonly number[]) {
  const [cx, cy] = [box.x + box.w / 2, box.y + box.h / 2];
  g.transform(a, b, c, d, cx - a * cx - c * cy, cy - b * cx - d * cy);
}

function rounded(g: CanvasRenderingContext2D | Path2D, { x, y, w, h }: Box, r: Radii) {
  if (r.every((v) => v <= 0)) g.rect(x, y, w, h);
  else g.roundRect(x, y, Math.max(0, w), Math.max(0, h), r.map((v) => Math.max(0, v)));
}

/** The outline a clip leaves, with its turn already in it. */
function shapeOf(c: Clip): Path2D {
  const path = new Path2D();
  if (c.path) cutPath(path, c);
  else rounded(path, c, c.r);
  if (!c.turn) return path;
  const [a, b, cc, d] = c.turn;
  const [cx, cy] = [c.x + c.w / 2, c.y + c.h / 2];
  const turned = new Path2D();
  turned.addPath(path, new DOMMatrix([a, b, cc, d, cx - a * cx - cc * cy, cy - b * cx - d * cy]));
  return turned;
}

/** A CSS length, percentage or sum of the two, in pixels. */
const length = (value: string, whole: number) => {
  let sum = 0;
  let found = false;
  for (const [, sign, n, unit] of value.matchAll(/([+-]\s+|)(-?[\d.]+(?:e-?\d+)?)(px|%|)/g)) {
    const v = unit === '%' ? (Number(n) / 100) * whole : Number(n);
    sum += sign.startsWith('-') ? -v : v;
    found = true;
  }
  return found ? sum : whole / 2;
};

function cutPath(path: Path2D, c: Clip) {
  const [, kind, inside] = /^(\w+)\((.*)\)/s.exec(c.path!) ?? [];
  if (kind === 'polygon') {
    splitList(inside.replace(/^(nonzero|evenodd)\s*,/, '')).forEach((point, i) => {
      const [px, py] = parts(point);
      const at = [c.x + length(px, c.w), c.y + length(py, c.h)] as const;
      if (i) path.lineTo(...at);
      else path.moveTo(...at);
    });
    path.closePath();
  } else if (kind === 'circle' || kind === 'ellipse') {
    const [size, where = '50% 50%'] = inside.split(/\s*at\s*/);
    const [px, py = '50%'] = parts(where);
    const [cx, cy] = [c.x + length(px, c.w), c.y + length(py, c.h)];
    const [rx, ry = rx] = parts(size);
    const near = Math.min(cx - c.x, c.x + c.w - cx, cy - c.y, c.y + c.h - cy);
    const of = (v: string | undefined, whole: number) => (!v || /closest|farthest/.test(v) ? near : length(v, whole));
    const across = kind === 'circle' ? Math.hypot(c.w, c.h) / Math.SQRT2 : 0;
    path.ellipse(cx, cy, of(rx, across || c.w), of(ry, across || c.h), 0, 0, Math.PI * 2);
  } else if (kind === 'inset') {
    const [sides, round] = inside.split(/\s*round\s*/);
    const [t, r = t, b = t, l = r] = parts(sides);
    const box = { x: c.x + length(l, c.w), y: c.y + length(t, c.h), w: 0, h: 0 };
    box.w = c.x + c.w - length(r, c.w) - box.x;
    box.h = c.y + c.h - length(b, c.h) - box.y;
    const k = round ? Math.min(length(parts(round)[0], Math.min(c.w, c.h)), box.w / 2, box.h / 2) : 0;
    rounded(path, box, [k, k, k, k]);
  } else if (kind === 'shape') {
    // `shape(from 0 0, line to 100% 0, curve by 10px 0 with 5px 5px, …)`
    let [px, py] = [c.x, c.y];
    splitList(inside.replace(/^(nonzero|evenodd)\s*,?\s*/, '')).forEach((step, i) => {
      const words = parts(step);
      const [verb, how] = i ? words : ['move', 'to', words.shift()!];
      const by = how === 'by';
      const [x, y] = [(v: string) => (by ? px : c.x) + length(v, c.w), (v: string) => (by ? py : c.y) + length(v, c.h)];
      const rest = i ? words.slice(2) : words;
      const [ends, bends = []] = rest.join(' ').split(/\s*\bwith\b\s*/).map(parts);
      const bent = bends.join(' ').split(/\s*\/\s*/).map(parts).filter((one) => one.length > 1).map(([bx, by]) => [x(bx), y(by)] as const);
      if (verb === 'close') return path.closePath();
      if (verb === 'hline') px = x(ends[0]);
      else if (verb === 'vline') py = y(ends[0]);
      else {
        const at = [x(ends[0]), y(ends[1] ?? '0')] as const;
        if (verb === 'move') path.moveTo(...at);
        else if (verb === 'curve' && bent.length > 1) path.bezierCurveTo(...bent[0], ...bent[1], ...at);
        else if ((verb === 'curve' || verb === 'smooth') && bent.length) path.quadraticCurveTo(...bent[0], ...at);
        else path.lineTo(...at);
        [px, py] = at;
        return;
      }
      path.lineTo(px, py);
    });
    path.closePath();
  } else if (kind === 'path') path.addPath(new Path2D(/["'](.*)["']/s.exec(inside)?.[1] ?? ''), new DOMMatrix([1, 0, 0, 1, c.x, c.y]));
  else path.rect(c.x, c.y, c.w, c.h);
}

/** Splits on spaces outside brackets. */
function parts(value: string) {
  const out: string[] = [];
  let depth = 0;
  let word = '';
  for (const ch of value.trim()) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (/\s/.test(ch) && !depth) {
      if (word) out.push(word);
      word = '';
    } else word += ch;
  }
  if (word) out.push(word);
  return out;
}

/** Where one copy of a background sits in its box, how large it is, and which ways it repeats. */
function placed(box: Box, own: { w: number; h: number } | null, fit: Fit) {
  let [w, h] = [box.w, box.h];
  const ratio = own && own.h ? own.w / own.h : 0;
  if (fit.size === 'cover' || fit.size === 'contain') {
    if (ratio) {
      const k = fit.size === 'cover' ? Math.max(box.w / own!.w, box.h / own!.h) : Math.min(box.w / own!.w, box.h / own!.h);
      [w, h] = [own!.w * k, own!.h * k];
    }
  } else {
    const [sw, sh = 'auto'] = parts(fit.size || 'auto');
    const [aw, ah] = [sw === 'auto', sh === 'auto'];
    w = aw ? (own?.w ?? box.w) : length(sw, box.w);
    h = ah ? (own?.h ?? box.h) : length(sh, box.h);
    if (aw && !ah && ratio) w = h * ratio;
    if (ah && !aw && ratio) h = w / ratio;
  }
  const spot = (value: string, whole: number, size: number) => {
    const named = { left: '0%', top: '0%', center: '50%', right: '100%', bottom: '100%' }[value] ?? value;
    let sum = 0;
    for (const [, sign, n, unit] of named.matchAll(/([+-]\s+|)(-?[\d.]+(?:e-?\d+)?)(px|%|)/g)) {
      const v = unit === '%' ? (Number(n) / 100) * (whole - size) : Number(n);
      sum += sign.startsWith('-') ? -v : v;
    }
    return sum;
  };
  const [px, py = 'center'] = parts(fit.position || '0% 0%');
  const [rx, ry = rx] = fit.repeat === 'repeat-x' ? ['repeat', 'no-repeat'] : fit.repeat === 'repeat-y' ? ['no-repeat', 'repeat'] : fit.repeat.split(' ');
  return { x: box.x + spot(px, box.w, w), y: box.y + spot(py, box.h, h), w, h, rx: rx !== 'no-repeat', ry: ry !== 'no-repeat' };
}

/** Lays copies of something over a box. */
function lay(g: CanvasRenderingContext2D, box: Box, own: { w: number; h: number } | null, fit: Fit, scale: number, one: (g: CanvasRenderingContext2D, at: Box) => void) {
  const at = placed(box, own, fit);
  if (at.w < 0.5 || at.h < 0.5) return;
  const covers = at.x <= box.x + 0.5 && at.y <= box.y + 0.5 && at.x + at.w >= box.x + box.w - 0.5 && at.y + at.h >= box.y + box.h - 0.5;
  if (covers || (!at.rx && !at.ry)) return one(g, at);
  // One copy, painted once at the size it will be seen, then repeated.
  const copy = document.createElement('canvas');
  copy.width = Math.max(1, Math.min(4096, Math.round(at.w * scale)));
  copy.height = Math.max(1, Math.min(4096, Math.round(at.h * scale)));
  const c = copy.getContext('2d')!;
  settle(c);
  c.scale(copy.width / at.w, copy.height / at.h);
  one(c, { x: 0, y: 0, w: at.w, h: at.h });
  const pattern = g.createPattern(copy, at.rx && at.ry ? 'repeat' : at.rx ? 'repeat-x' : 'repeat-y')!;
  pattern.setTransform(new DOMMatrix([at.w / copy.width, 0, 0, at.h / copy.height, at.x, at.y]));
  g.fillStyle = pattern;
  g.fillRect(box.x, box.y, box.w, box.h);
}

/** A CSS colour or gradient as something a canvas can fill with. */
function inkFor(g: CanvasRenderingContext2D, ink: Paint, { x, y, w, h }: Box): string | CanvasGradient {
  const [, repeating, kind, inside] = /^(repeating-)?(linear|radial|conic)-gradient\((.*)\)$/s.exec(ink) ?? [];
  if (!kind) return ink;
  const list = splitList(inside);
  const color = /^(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix)\(|^#|^transparent|^[a-z]+(\s|$)(?!at|in)/i;
  let first = '';
  if (/^(to |from |at |in |circle|ellipse|closest|farthest|[-\d.]+(deg|turn|rad|px|%))/.test(list[0]) || !color.test(list[0])) first = list.shift()!;
  first = first.replace(/\s*\bin (srgb|srgb-linear|oklab|oklch|lab|lch|hsl|hwb|display-p3|xyz\S*)( (shorter|longer|increasing|decreasing) hue)?/, '').trim();

  let make: (stops: number) => CanvasGradient;
  let run: number;
  if (kind === 'linear') {
    let angle = Math.PI;
    const deg = /(-?[\d.]+)(deg|turn|rad)/.exec(first);
    if (deg) angle = Number(deg[1]) * { deg: Math.PI / 180, turn: Math.PI * 2, rad: 1 }[deg[2] as 'deg'];
    else if (first.startsWith('to ')) {
      const [right, left, top, bottom] = ['right', 'left', 'top', 'bottom'].map((side) => first.includes(side));
      const across = right || left;
      const down = top || bottom;
      // Towards a corner it runs square to the other diagonal.
      const lean = across && down ? Math.atan2(h, w) : 0;
      if (across && down) angle = top ? (right ? lean : -lean) : right ? Math.PI - lean : Math.PI + lean;
      else angle = right ? Math.PI / 2 : left ? -Math.PI / 2 : top ? 0 : Math.PI;
    }
    const [dx, dy] = [Math.sin(angle), -Math.cos(angle)];
    run = Math.abs(w * dx) + Math.abs(h * dy) || 1;
    const [cx, cy] = [x + w / 2, y + h / 2];
    make = (to) => g.createLinearGradient(cx - (dx * run) / 2, cy - (dy * run) / 2, cx + dx * run * (to - 0.5), cy + dy * run * (to - 0.5));
  } else {
    const [size, where = '50% 50%'] = first.replace(/^from [^ ]+\s*/, '').split(/\s*\bat\s+/);
    const named = (v: string) => ({ left: '0%', top: '0%', center: '50%', right: '100%', bottom: '100%' })[v] ?? v;
    const [px, py = '50%'] = parts(where).map(named);
    const [cx, cy] = [x + length(px, w), y + length(py, h)];
    if (kind === 'conic') {
      const from = /from (-?[\d.]+)(deg|turn|rad)/.exec(first);
      const start = from ? Number(from[1]) * { deg: Math.PI / 180, turn: Math.PI * 2, rad: 1 }[from[2] as 'deg'] : 0;
      run = 360;
      make = () => g.createConicGradient(start - Math.PI / 2, cx, cy);
    } else {
      const [l, r, t, b] = [cx - x, x + w - cx, cy - y, y + h - cy].map(Math.abs);
      const circle = /circle/.test(size) || (/^[\d.]+px$/.test(size.trim()) && !/ellipse/.test(size));
      let [rx, ry] = [0, 0];
      const near = size.includes('closest');
      const pick = near ? Math.min : Math.max;
      if (/side/.test(size)) [rx, ry] = circle ? [pick(l, r, t, b), pick(l, r, t, b)] : [pick(l, r), pick(t, b)];
      else if (/\d/.test(size)) {
        const [a, c = a] = parts(size.replace(/circle|ellipse/, ''));
        [rx, ry] = [length(a, w), length(c, circle ? w : h)];
      } else {
        const [ex, ey] = [pick(l, r), pick(t, b)];
        [rx, ry] = circle ? [Math.hypot(ex, ey), Math.hypot(ex, ey)] : [ex * Math.SQRT2, ey * Math.SQRT2];
      }
      run = rx || 1;
      const flat = ry / (rx || 1);
      // A canvas only has round ones: the caller squashes the brush to match.
      make = (to) => Object.assign(g.createRadialGradient(cx, cy, 0, cx, cy, Math.max(0.01, run * to)), { squash: { cy, by: flat } });
    }
  }

  // Colours and where they stand, those without a place spread between their neighbours.
  const stops: { color: string; at: number | null }[] = [];
  for (const entry of list) {
    const words = parts(entry);
    const places = words.filter((word) => /^(-?[\d.]+(px|%|deg|turn|rad)|calc\(.*\)|0)$/.test(word)).map((word) => {
      const turn = /(-?[\d.]+)(turn|rad)/.exec(word);
      if (turn) return Number(turn[1]) * (turn[2] === 'turn' ? 1 : 1 / (Math.PI * 2));
      return length(word.replace('deg', 'px'), run) / run;
    });
    const name = words.find((word) => !/^(-?[\d.]+(px|%|deg|turn|rad)|calc\(.*\)|0)$/.test(word));
    if (!name) continue;
    if (!places.length) stops.push({ color: name, at: null });
    for (const at of places) stops.push({ color: name, at });
  }
  if (!stops.length) return 'transparent';
  stops[0].at ??= 0;
  stops[stops.length - 1].at ??= 1;
  let most = -Infinity;
  for (const stop of stops) if (stop.at !== null) most = stop.at = Math.max(stop.at, most);
  for (let i = 1; i < stops.length; i++) {
    if (stops[i].at !== null) continue;
    let to = i;
    while (stops[to].at === null) to++;
    const [a, b] = [stops[i - 1].at!, stops[to].at!];
    for (let k = i; k < to; k++) stops[k].at = a + ((b - a) * (k - i + 1)) / (to - i + 1);
  }
  let full = stops as { color: string; at: number }[];
  if (repeating) {
    const span = full[full.length - 1].at - full[0].at;
    if (span > 0.0005) {
      const once = full;
      full = [];
      for (let n = Math.floor(-once[0].at / span) - 1; n * span <= 1 + span && full.length < 3000; n++) for (const s of once) full.push({ color: s.color, at: s.at + n * span });
      full = full.filter((s, i) => (full[i + 1]?.at ?? 1) >= 0 && (full[i - 1]?.at ?? 0) <= 1);
    }
  }
  const end = kind === 'conic' ? 1 : Math.max(1, full[full.length - 1].at);
  const gradient = make(end);
  full.forEach((stop, i) => {
    let { color: c } = stop;
    // See-through means see-through of its neighbour's colour, not of black.
    if (isClear(c)) {
      const beside = full[i - 1] && !isClear(full[i - 1].color) ? full[i - 1] : full.slice(i + 1).find((s) => !isClear(s.color));
      c = beside ? fadedOut(beside.color) : 'rgba(0,0,0,0)';
    }
    gradient.addColorStop(Math.min(1, Math.max(0, stop.at / end)), c);
  });
  return gradient;
}

const fadedOut = (color: string) => {
  const rgb = /^rgba?\(([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)/.exec(color);
  return rgb ? `rgba(${rgb[1]},${rgb[2]},${rgb[3]},0)` : `rgb(from ${color} r g b / 0)`;
};

/** Fills with a gradient or colour, squashing a round gradient into the oval it stands for. */
function flood(g: CanvasRenderingContext2D, ink: Paint, over: Box, area: Box) {
  const made = inkFor(g, ink, over);
  const squash = (made as { squash?: { cy: number; by: number } }).squash;
  g.fillStyle = made;
  if (!squash || Math.abs(squash.by - 1) < 0.001) return g.fillRect(area.x, area.y, area.w, area.h);
  const { cy, by } = squash;
  if (by < 0.0005) return;
  g.save();
  g.beginPath();
  g.rect(area.x, area.y, area.w, area.h);
  g.clip();
  g.transform(1, 0, 0, by, 0, cy - by * cy);
  g.fillRect(area.x, cy + (area.y - cy) / by, area.w, area.h / by);
  g.restore();
}

/** On whole pixels, as a browser lays its boxes, so that two that touch leave no hairline between them. */
function snapped<T extends Op>(op: T, scale: number): T {
  if (op.turn || (op.kind !== 'fill' && op.kind !== 'image') || op.w < 24 || op.h < 24 || op.r.some((r) => r > 0)) return op;
  const at = (v: number) => Math.round(v * scale) / scale;
  const [x, y] = [at(op.x), at(op.y)];
  return { ...op, x, y, w: at(op.x + op.w) - x, h: at(op.y + op.h) - y };
}

function draw(g: CanvasRenderingContext2D, drawn: Op, scale: number, pictures: Pictures): void {
  const op = snapped(drawn, scale);
  const { x, y, w, h } = op;
  switch (op.kind) {
    case 'fill': {
      if (!op.paint.includes('gradient(')) {
        g.fillStyle = op.paint;
        g.beginPath();
        rounded(g, op, op.r);
        return g.fill();
      }
      g.beginPath();
      rounded(g, op, op.r);
      g.clip();
      return lay(g, op, null, op.fit ?? { size: 'auto', position: '0 0', repeat: 'repeat' }, scale, (c, at) => flood(c, op.paint, at, at));
    }

    case 'shadow': {
      const { spread, inset } = op;
      const by = op.blur * 2 + Math.abs(op.dx) + Math.abs(op.dy) + Math.abs(spread) + 40;
      // Not further than it needs: canvases lose track of long offsets.
      const far = Math.ceil(op.w + by * 4);
      g.shadowColor = op.color;
      g.shadowBlur = op.blur * scale;
      // The shape that casts it stands far off to the side, so that only its shadow is seen.
      const m = g.getTransform();
      g.shadowOffsetX = m.a * (op.dx + far) + m.c * op.dy;
      g.shadowOffsetY = m.b * (op.dx + far) + m.d * op.dy;
      g.fillStyle = '#000';
      const hole = new Path2D();
      // A shadow with no blur is a line, which half a pixel would smear along the other sides.
      const snap = (v: number) => (op.blur ? v : Math.round(v * scale) / scale);
      const [x, y] = [snap(op.x), snap(op.y)];
      const [w, h] = [snap(op.x + op.w) - x, snap(op.y + op.h) - y];
      rounded(hole, { x, y, w, h }, op.r);
      const cast = new Path2D();
      const k = inset ? -spread : spread;
      const box = { x: x - k - far, y: y - k, w: w + k * 2, h: h + k * 2 };
      if (box.w <= 0 || box.h <= 0) return;
      const r = op.r.map((v) => (v > 0 ? Math.max(0, v + k) : 0)) as unknown as Radii;
      if (inset) {
        g.clip(hole);
        cast.rect(box.x - by, box.y - by, box.w + by * 2, box.h + by * 2);
        rounded(cast, box, r);
        return g.fill(cast, 'evenodd');
      }
      hole.rect(x - by, y - by, w + by * 2, h + by * 2);
      g.clip(hole, 'evenodd');
      rounded(cast, box, r);
      return g.fill(cast);
    }

    case 'ring': {
      // Filled between its outer and inner edge, as thin lines keep their weight that way.
      const ring = new Path2D();
      rounded(ring, op, op.r);
      const t = op.width;
      if (w > t * 2 && h > t * 2) rounded(ring, { x: x + t, y: y + t, w: w - t * 2, h: h - t * 2 }, op.r.map((v) => Math.max(0, v - t)) as unknown as Radii);
      g.fillStyle = op.color;
      return g.fill(ring, 'evenodd');
    }

    case 'sides': {
      const [t, r, b, l] = op.sides.map((side) => side.width);
      const [X, Y] = [x + w, y + h];
      const faces: [number, number][][] = [
        [[x, y], [X, y], [X - r, y + t], [x + l, y + t]],
        [[X, y], [X, Y], [X - r, Y - b], [X - r, y + t]],
        [[X, Y], [x, Y], [x + l, Y - b], [X - r, Y - b]],
        [[x, Y], [x, y], [x + l, y + t], [x + l, Y - b]]
      ];
      op.sides.forEach((side, i) => {
        if (!side.width) return;
        if (side.style === 'dashed' || side.style === 'dotted') {
          const half = side.width / 2;
          const line: number[] = [[x, y + half, X, y + half], [X - half, y, X - half, Y], [x, Y - half, X, Y - half], [x + half, y, x + half, Y]][i];
          g.strokeStyle = side.color;
          g.lineWidth = side.width;
          g.lineCap = side.style === 'dotted' && side.width > 1.5 ? 'round' : 'butt';
          g.setLineDash(side.style === 'dotted' ? (side.width > 1.5 ? [0.01, side.width * 2] : [side.width, side.width]) : [Math.max(3, side.width * 2), Math.max(3, side.width * 2)]);
          g.beginPath();
          g.moveTo(line[0], line[1]);
          g.lineTo(line[2], line[3]);
          return g.stroke();
        }
        g.fillStyle = side.color;
        g.beginPath();
        if (op.round) {
          // Each side has its share of the band between the outer and the inner shape, up to where it meets the next.
          const [T, R, B, L] = op.round.by;
          const m = Math.min(w, h) / 2;
          const inwards = (across: number, down: number) => (across || down ? [(m * across) / Math.max(across, down), (m * down) / Math.max(across, down)] : [m, m]);
          const [tl, tr, br, bl] = [inwards(L, T), inwards(R, T), inwards(R, B), inwards(L, B)];
          const corners = [[x, y, x + tl[0], y + tl[1]], [X, y, X - tr[0], y + tr[1]], [X, Y, X - br[0], Y - br[1]], [x, Y, x + bl[0], Y - bl[1]]];
          const [from, to] = [corners[i], corners[(i + 1) % 4]];
          const band = new Path2D();
          rounded(band, op, op.round.r);
          const inner = op.round.r.map((v, n) => ({ x: Math.max(0, v - [L, R, R, L][n]), y: Math.max(0, v - [T, T, B, B][n]) }));
          if (w > L + R && h > T + B) band.roundRect(x + L, y + T, w - L - R, h - T - B, inner);
          const share = new Path2D();
          share.moveTo(from[0], from[1]);
          share.lineTo(to[0], to[1]);
          share.lineTo(to[2], to[3]);
          share.lineTo(from[2], from[3]);
          share.closePath();
          g.save();
          g.clip(share);
          g.fill(band, 'evenodd');
          return g.restore();
        }
        faces[i].forEach(([px, py], n) => (n ? g.lineTo(px, py) : g.moveTo(px, py)));
        g.fill();
      });
      return;
    }

    case 'image': {
      const image = op.live ? still(op.live) : pictures.get(op.src);
      if (!image) return;
      if (op.live && !clean(op.live)) return;
      g.beginPath();
      rounded(g, op, op.r);
      g.clip();
      const own = op.live ? { w: (op.live as HTMLVideoElement).videoWidth || op.live.width, h: (op.live as HTMLVideoElement).videoHeight || op.live.height } : natural(image as HTMLImageElement, op);
      return lay(g, op, own, op.fit, scale, (c, at) => c.drawImage(op.live ? image : drawable(image as HTMLImageElement), at.x, at.y, at.w, at.h));
    }

    case 'text': {
      g.font = op.font;
      if ('letterSpacing' in g) g.letterSpacing = op.spacing;
      g.direction = op.rtl ? 'rtl' : 'ltr';
      g.textAlign = 'left';
      g.fillStyle = op.over ? inkFor(g, op.paint, op.over) : op.paint;
      if (op.stroke) {
        // Half of it falls inside the letters and is under them where they are filled.
        g.strokeStyle = op.stroke.color;
        g.lineWidth = op.stroke.width;
        g.lineJoin = 'miter';
        g.miterLimit = 4;
        g.strokeText(op.text, x, op.baseline);
      }
      if (op.places) [...op.text].forEach((char, i) => g.fillText(char, x + op.places![i], op.baseline));
      else if ('letterSpacing' in g || op.spacing === '0px') g.fillText(op.text, x, op.baseline);
      else {
        let at = x;
        for (const char of op.text) {
          (g as CanvasRenderingContext2D).fillText(char, at, op.baseline);
          at += (g as CanvasRenderingContext2D).measureText(char).width + parseFloat(op.spacing);
        }
      }
      for (const line of op.lines) {
        g.fillStyle = line.color;
        g.fillRect(x, line.y, line.w ?? w, line.h);
      }
    }
  }
}

const natural = (image: HTMLImageElement, box: Box) => {
  const { naturalWidth: w, naturalHeight: h } = image;
  if (!w) return { w: box.w, h: box.h };
  const k = unsized.has(image) ? Math.min(box.w / w, box.h / h) : 1;
  return { w: w * k, h: h * k };
};

/** Drawings that give their shape but no size of their own: laid down, they are as large as fits. */
const unsized = new WeakSet<HTMLImageElement>();

/** Browsers say 300 or 150 for the side of a drawing that names none; its own words tell the two apart. */
async function sizeless(src: string, image: HTMLImageElement) {
  if ((image.naturalWidth !== 300 && image.naturalHeight !== 150) || !/^data:image\/svg|\.svg([?#]|$)|^https?:(?!.*\.(png|jpe?g|webp|avif|gif)([?#]|$))/i.test(src)) return false;
  const [head, ...rest] = src.startsWith('data:') ? src.split(',') : [];
  let text: string | null = null;
  try {
    text = head ? (/;base64/i.test(head) ? atob(rest.join(',')) : decodeURIComponent(rest.join(','))) : await fetch(src).then((answer) => (answer.ok ? answer.text() : null));
  } catch {
    // A stray percent sign, or an address that can be shown but not read.
    text = head ? rest.join(',') : null;
  }
  const root = text && /<svg\b(?:"[^"]*"|'[^']*'|[^>"'])*>/i.exec(text)?.[0];
  return !!root && /\sviewBox\s*=/.test(root) && !/\s(?:width|height)\s*=\s*["']?\s*[\d.]+(?!\s*[\d.]*%)/i.test(root);
}

/** Whether it is known that it may not, rather than not known yet. */
export const locked = (live: Element) => checked.get(live) === false || foreign(live);

/** A film from elsewhere, asked for without leave. One that never played has no picture yet to try it with. */
function foreign(live: Element) {
  const { currentSrc, crossOrigin } = live as HTMLVideoElement;
  return !!currentSrc && crossOrigin === null && /^https?:/.test(currentSrc) && new URL(currentSrc).origin !== location.origin;
}

/** Whether a film or canvas may be copied: one that holds something from elsewhere would lock ours. */
const checked = new WeakMap<Element, boolean>();
const sources = new WeakMap<Element, string>();

/** Whether something that may not be copied has got onto a canvas: asking for its stream says so, and copies nothing. */
export function spoilt(canvas: HTMLCanvasElement) {
  try {
    canvas.captureStream(0).getTracks().forEach((track) => track.stop());
    return false;
  } catch (error) {
    return (error as Error).name === 'SecurityError';
  }
}
export function clean(live: HTMLCanvasElement | HTMLVideoElement) {
  // A film whose address has changed is another film.
  const from = (live as HTMLVideoElement).currentSrc ?? '';
  let ok = sources.get(live) === from ? checked.get(live) : undefined;
  if (ok === undefined) {
    const one = document.createElement('canvas');
    one.width = one.height = 1;
    const g = one.getContext('2d', { willReadFrequently: true })!;
    try {
      g.drawImage(live, 0, 0, 1, 1);
      const [, , , seen] = g.getImageData(0, 0, 1, 1).data;
      // A film that left no mark has nothing to show yet, which tells nothing.
      if ('readyState' in live && !seen) return false;
      ok = true;
    } catch {
      ok = false;
    }
    checked.set(live, ok);
    sources.set(live, from);
  }
  return ok;
}

/** Paints what a length of the sheet holds of words and drawings that stand up, side by side in one picture. */
export function printCuts(canvas: HTMLCanvasElement, { items, w, h }: Packed, density: number, pictures: Pictures) {
  canvas.width = Math.ceil(w * density);
  canvas.height = Math.ceil(h * density);
  const g = canvas.getContext('2d')!;
  settle(g);
  for (const { cut, x, y, pad } of items) {
    const { op } = cut;
    const room = cut.box ?? op;
    g.setTransform(canvas.width / w, 0, 0, canvas.height / h, 0, 0);
    g.beginPath();
    g.save();
    g.rect(x, y, room.w + pad * 2, room.h + pad * 2);
    g.clip();
    g.translate(x + pad - room.x, y + pad - room.y);
    // Standing up it casts a shadow of its own.
    put(g, { ...op, filter: op.filter.replace(SHADOWS, '').trim(), clips: op.clips.filter((c) => !!c.path) }, density, pictures);
    g.restore();
  }
}
