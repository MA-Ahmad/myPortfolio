import { follow } from './borrow';
import { capture, caught } from './live';
import { clean, type Pictures } from './paint';
import type { Op } from './read';

/** The shortest time between two pictures of one film, and how often one that has come to rest is looked at. */
const STEP_MS = 12;
/** A canvas in motion is only now and then looked at, to see whether it still is: that stops the graphics card. */
const LOOK_MS = 900;
const REST_MS = 300;
/** All of them together take no more than this out of a frame. */
const BUDGET_MS = 4;
/** One film alone takes no more than this share of the time. */
const SHARE = 8;
/** A moving GIF is given up beyond this: it would take more memory than it is worth. */
const HEAVY = 24e6;

type Decoder = {
  tracks: { ready: Promise<void>; selectedTrack: { frameCount: number } | null };
  completed: Promise<void>;
  decode(o: { frameIndex: number }): Promise<{ image: { displayWidth: number; displayHeight: number; duration: number | null; close(): void } & CanvasImageSource }>;
  close(): void;
};
export const decoderOf = () => (window as unknown as { ImageDecoder?: new (o: { data: ArrayBuffer; type: string }) => Decoder }).ImageDecoder;

/** A moving GIF taken apart: a canvas that always holds the picture it is at. */
class Reel {
  readonly canvas = document.createElement('canvas');
  private decoder: Decoder | null = null;
  private count = 0;
  private at = 0;
  private due = 0;
  private busy = false;
  private fresh = false;
  dead = false;

  constructor(src: string) {
    this.busy = true;
    void this.load(src).catch(() => (this.dead = true));
  }

  private async load(src: string) {
    const answer = await fetch(src, { mode: 'cors', credentials: 'omit' });
    const data = answer.ok ? await answer.arrayBuffer() : null;
    if (!data || data.byteLength > HEAVY) throw new Error();
    const decoder = (this.decoder = new (decoderOf()!)({ data, type: 'image/gif' }));
    await Promise.all([decoder.tracks.ready, decoder.completed]);
    this.count = decoder.tracks.selectedTrack?.frameCount ?? 1;
    if (this.count < 2) throw new Error();
    // On from the picture that stood there until now.
    this.at = Math.floor((this.count - 1) * 0.6);
    this.busy = false;
  }

  /** Whether there is a new picture to paint. The next one is made ready meanwhile. */
  turn(now: number) {
    if (!this.busy && now >= this.due) {
      this.busy = true;
      this.decoder!.decode({ frameIndex: this.at }).then(({ image }) => {
        const { canvas } = this;
        if (canvas.width !== image.displayWidth) [canvas.width, canvas.height] = [image.displayWidth, image.displayHeight];
        const g = canvas.getContext('2d')!;
        g.clearRect(0, 0, canvas.width, canvas.height);
        g.drawImage(image, 0, 0);
        // What says it lasts next to nothing is shown for a tenth of a second, as browsers do.
        const lasts = (image.duration ?? 0) / 1000;
        this.due = performance.now() + (lasts > 10 ? lasts : 100) - 8;
        image.close();
        this.at = (this.at + 1) % this.count;
        this.fresh = true;
        this.busy = false;
      }).catch(() => (this.dead = true));
    }
    const { fresh } = this;
    this.fresh = false;
    return fresh;
  }
}

export const sizeOf = (canvas: HTMLElement) => [canvas.offsetWidth, canvas.offsetHeight, canvas.parentElement?.offsetWidth ?? 0, canvas.parentElement?.offsetHeight ?? 0];

/**
 * A canvas with where it is now. A scene that finds the computer too busy draws itself smaller, into a corner of its
 * canvas, and has the canvas stretched to make up for it, while what holds it and cuts it to size stays as it was.
 */
function asNow(op: Film['op']): Film['op'] {
  const had = op.size;
  const canvas = op.live;
  if (!had?.[0] || !had[1] || !canvas?.offsetWidth || op.turn) return op;
  const now = sizeOf(canvas);
  if ((now[0] === had[0] && now[1] === had[1]) || now[2] !== had[2] || now[3] !== had[3]) return op;
  return { ...op, w: (op.w * now[0]) / had[0], h: (op.h * now[1]) / had[1] };
}

/** One picture on the sheet that goes on moving, as it does on the page. */
export type Film = { /** When a canvas was last looked at. */ looked?: number; op: Op & { kind: 'image' }; next: number; rest: number; time: number; ready: boolean; /** What painting it once has lately taken. */ cost: number; paint: (from: Film['op']) => void };

/** Keeps the films on the sheet going: those in sight, a little at a time, and none while the sheet itself moves. */
export class Films {
  private reels = new Map<string, Reel>();
  private asked = false;

  constructor(private pictures: Pictures) {}

  /** Whether a picture of the page is one that moves, and can be shown moving. */
  moves(op: Op): op is Op & { kind: 'image' } {
    if (op.kind !== 'image' || op.blend || op.group || op.w < 24 || op.h < 24 || op.alpha < 0.05) return false;
    if (op.live) return op.live.tagName !== 'VIDEO' || (op.live as HTMLVideoElement).readyState < 2 || clean(op.live);
    return /^https?:.*\.gif($|[?#])/i.test(op.src) && !!decoderOf() && !!this.pictures.get(op.src) && !this.reels.get(op.src)?.dead;
  }

  /** Whether it covers all of its box, so that the picture printed under it can stay. */
  solid(op: Op & { kind: 'image' }) {
    return op.live ? op.live.tagName === 'VIDEO' : !this.pictures.seeThrough(op.src);
  }

  /** How many points of its own it has to a point of the page: more than that would only be work. */
  fine(op: Op & { kind: 'image' }) {
    const own = op.live ? { w: (op.live as HTMLVideoElement).videoWidth || op.live.width, h: (op.live as HTMLVideoElement).videoHeight || op.live.height } : { w: this.pictures.get(op.src)?.naturalWidth ?? 0, h: this.pictures.get(op.src)?.naturalHeight ?? 0 };
    return own.w && own.h ? Math.max(own.w / op.w, own.h / op.h) : 1;
  }

  update(films: Film[], now: number) {
    const start = performance.now();
    const canvases: Film[] = [];
    for (const film of films.filter((f) => f.next <= now).sort((a, b) => a.next - b.next)) {
      if (performance.now() - start > BUDGET_MS) break;
      const { op } = film;
      if (!op.live) {
        let reel = this.reels.get(op.src);
        if (!reel) this.reels.set(op.src, (reel = new Reel(op.src)));
        if (reel.dead) film.next = Infinity;
        else if (reel.turn(now)) {
          film.time = now;
          film.paint({ ...op, src: '', live: reel.canvas });
          film.next = now + film.cost * SHARE;
        }
        continue;
      }
      if (op.live.tagName === 'CANVAS') {
        canvases.push(film);
        continue;
      }
      const video = op.live as HTMLVideoElement;
      follow(video);
      film.next = now + Math.max(STEP_MS, film.cost * SHARE);
      if (video.readyState < 2 || (film.ready && video.currentTime === film.time)) continue;
      film.time = video.currentTime;
      film.paint(op);
    }
    this.waiting = canvases;
    if (canvases.length) this.copy();
  }

  private waiting: Film[] = [];
  /** A WebGL canvas can only be copied in the frame it is drawn, after the page has drawn it: this comes last in each. */
  private copy() {
    if (this.asked) return;
    this.asked = true;
    setTimeout(() => requestAnimationFrame(() => {
      this.asked = false;
      const began = performance.now();
      const films = this.waiting;
      this.waiting = [];
      for (const film of films) {
        const at = performance.now();
        if (at - began > BUDGET_MS) break;
        const sure = film.ready && film.rest === 0 && at - (film.looked ?? 0) < LOOK_MS;
        const changed = sure ? caught(film.op.live as HTMLCanvasElement) : capture(film.op.live as HTMLCanvasElement, !film.ready);
        if (!sure) film.looked = at;
        // One that has not changed for a while is looked at less often.
        film.rest = changed ? 0 : film.rest + 1;
        film.next = at + (film.rest > 6 ? REST_MS : Math.max(STEP_MS, film.cost * SHARE));
        if (changed) film.paint(asNow(film.op));
      }
      // On to the next frame at once, for as long as there are any.
      if (films.length) this.copy();
    }));
  }
}
