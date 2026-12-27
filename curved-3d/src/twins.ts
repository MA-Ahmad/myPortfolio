/**
 * Pictures and films that come from elsewhere without leave to be copied. A browser shows them but lets nobody
 * paint with them, so one of our own, of the same file, is laid over the sheet and turned with it. What the page
 * writes over it stays in sight: there it has a gap.
 */
import { clean, locked, type Pictures } from './paint';
import { type P, VEIL_LEFT, matrix } from './panes';
import type { Box, Op, Scan } from './read';
import type { Frame } from './stage';

type Shown = Extract<Op, { kind: 'image' }>;
type Twin = { op: Shown; box: Box; /** How high the piece it is on stands. */ h: number; key: string; outline: string };
type Print = { frame: HTMLElement; own: HTMLImageElement | HTMLVideoElement; twin: Twin; seen: number; ready: boolean };

/** The most of them at once: each film is played a second time. */
const FILMS = 9;
const MOST = 60;

export const meets = (a: Box, b: Box, by = 0) => a.x < b.x + b.w + by && a.x + a.w + by > b.x && a.y < b.y + b.h + by && a.y + a.h + by > b.y;
const cut = (a: Box, b: Box): Box => {
  const [x, y] = [Math.max(a.x, b.x), Math.max(a.y, b.y)];
  return { x, y, w: Math.max(0, Math.min(a.x + a.w, b.x + b.w) - x), h: Math.max(0, Math.min(a.y + a.h, b.y + b.h) - y) };
};
const around = (a: Box, b: Box): Box => {
  const [x, y] = [Math.min(a.x, b.x), Math.min(a.y, b.y)];
  return { x, y, w: Math.max(a.x + a.w, b.x + b.w) - x, h: Math.max(a.y + a.h, b.y + b.h) - y };
};

/** A rounded box as a path. */
function round({ x, y, w, h }: Box, radii: readonly number[]) {
  const most = Math.min(w, h) / 2;
  const [a, b, c, d] = radii.map((r) => Math.min(r, most));
  const n = (v: number) => +v.toFixed(1);
  return `M${n(x + a)} ${n(y)}H${n(x + w - b)}A${n(b)} ${n(b)} 0 0 1 ${n(x + w)} ${n(y + b)}V${n(y + h - c)}A${n(c)} ${n(c)} 0 0 1 ${n(x + w - c)} ${n(y + h)}H${n(x + d)}A${n(d)} ${n(d)} 0 0 1 ${n(x)} ${n(y + h - d)}V${n(y + a)}A${n(a)} ${n(a)} 0 0 1 ${n(x + a)} ${n(y)}Z`;
}

/** Whether a picture shows on the page and can't be painted. */
function barred(op: Op, pictures: Pictures): op is Shown {
  if (op.kind !== 'image' || op.w < (op.live ? 24 : 12) || op.h < (op.live ? 24 : 12) || op.alpha < 0.5 || op.turn || op.blend || op.group || op.masks) return false;
  const { live } = op;
  if (!live) return /^https?:/.test(op.src) && pictures.has(op.src) && !pictures.get(op.src);
  if (live.tagName !== 'VIDEO') return false;
  const film = live as HTMLVideoElement;
  return film.readyState > 1 && !!film.currentSrc && !film.currentSrc.startsWith('blob:') && !clean(film) && locked(film);
}

function twinsOf({ ops, solids, cuts, width }: Scan, pictures: Pictures): Twin[] {
  const found: Twin[] = [];
  ops.forEach((op, i) => {
    if (found.length >= MOST || !barred(op, pictures)) return;
    // The next one of a row that goes by sideways is cut off by the edge of the sheet like the rest of it.
    const box = cut(op.clips.reduce<Box>((all, clip) => (clip.turn ? all : cut(all, clip)), op), { x: 0, y: -1e6, w: width, h: 2e6 });
    if (box.w < 12 || box.h < 12) return;
    const under = solids.filter((s) => box.x >= s.x - 2 && box.y >= s.y - 2 && box.x + box.w <= s.x + s.w + 2 && box.y + box.h <= s.y + s.h + 2);
    const h = Math.max(0, ...under.map((s) => s.top));
    const corners = [op.r, ...op.clips.filter((c) => Math.abs(c.x - box.x) + Math.abs(c.y - box.y) + Math.abs(c.w - box.w) + Math.abs(c.h - box.h) < 8).map((c) => c.r), ...under.filter((s) => Math.abs(s.w - box.w) + Math.abs(s.h - box.h) < 12).map((s) => (typeof s.r === 'number' ? [s.r, s.r, s.r, s.r] : s.r))];
    const radii = [0, 1, 2, 3].map((n) => Math.max(...corners.map((r) => r[n])));
    const small = (one: Box) => meets(one, box) && one.w * one.h < box.w * box.h * 0.5;
    // A shade laid under the words is no reason for a gap.
    const shade = (one: Op) => one.kind === 'fill' && one.w > box.w * 0.9 && (one.paint.includes('gradient(') || !one.paint.startsWith('rgb('));
    const over: Box[] = [
      ...ops.slice(i + 1).filter((one) => one.kind !== 'shadow' && one.alpha > 0.1 && !one.mover && small(one) && !shade(one)).map((one) => one.clips.reduce<Box>((all, clip) => (clip.turn ? all : cut(all, clip)), one)).filter((one) => one.w > 1 && one.h > 1),
      ...solids.filter((s) => s.top > h + 0.1 && small(s)),
      ...cuts.filter((c) => small(c.op)).map((c) => c.op)
    ];
    // Gaps that touch become one: laid over each other they would fill up again.
    const gaps: Box[] = [];
    for (const one of over) {
      let gap = cut({ x: one.x - 5, y: one.y - 3, w: one.w + 10, h: one.h + 6 }, box);
      for (let j = 0; j < gaps.length; j++) if (meets(gaps[j], gap, 2)) {
        gap = around(gap, gaps[j]);
        gaps.splice(j, 1);
        j = -1;
      }
      if (gap.w > 0 && gap.h > 0) gaps.push(gap);
    }
    if (gaps.reduce((sum, gap) => sum + gap.w * gap.h, 0) > box.w * box.h * 0.6) return;
    const own = (one: Box) => ({ ...one, x: one.x - op.x, y: one.y - op.y });
    const outline = [round(own(box), radii), ...gaps.map((gap) => {
      // Round about a round button.
      const button = solids.some((s) => Math.abs(s.w - s.h) < 4 && (typeof s.r === 'number' ? s.r : s.r[0]) > s.w * 0.4 && Math.abs(s.x + s.w / 2 - gap.x - gap.w / 2) < 4 && Math.abs(s.y + s.h / 2 - gap.y - gap.h / 2) < 6 && gap.w < s.w + 14);
      const r = button ? gap.w / 2 : 6;
      return round(own(gap), [r, r, r, r]);
    })].join('');
    found.push({ op, box, h, outline, key: `${op.live ? (op.live as HTMLVideoElement).currentSrc : op.src} ${Math.round(op.x)} ${Math.round(op.w)} ${Math.round(op.h)}` });
  });
  return found;
}

export class Twins {
  private prints = new Map<string, Print>();
  private of: Scan | null = null;
  private twins: Twin[] = [];
  private looked = 0;
  private last = 0;

  constructor(private room: HTMLElement, private pictures: Pictures, private still: boolean) {
    room.style.maskImage = VEIL_LEFT;
  }

  private make(twin: Twin): Print {
    const { op } = twin;
    const film = op.live as HTMLVideoElement | undefined;
    const own = document.createElement(film ? 'video' : 'img');
    const frame = document.createElement('div');
    const print: Print = { frame, own, twin, seen: 0, ready: false };
    const { size, position } = op.fit;
    own.style.objectFit = /cover|contain/.exec(size)?.[0] ?? (size.startsWith('100%') ? 'fill' : 'none');
    own.style.objectPosition = position;
    if (film) {
      const video = own as HTMLVideoElement;
      Object.assign(video, { muted: true, loop: true, playsInline: true, src: film.currentSrc, currentTime: film.currentTime });
      video.addEventListener('loadeddata', () => (print.ready = true));
    } else {
      own.addEventListener('load', () => (print.ready = true));
      (own as HTMLImageElement).src = op.src;
    }
    frame.append(own);
    this.room.append(frame);
    return print;
  }

  draw({ scan, path, scroll, open }: Frame) {
    const now = performance.now();
    const dt = Math.min(50, now - this.last);
    this.last = now;
    // A film may only be known once it has something to show.
    if (scan !== this.of || now - this.looked > 700) {
      this.of = scan;
      this.looked = now;
      this.twins = open > 0.98 ? twinsOf(scan, this.pictures) : this.twins;
      const keys = new Set(this.twins.map((twin) => twin.key));
      for (const [key, print] of this.prints) if (!keys.has(key)) this.drop(key, print);
    }
    let films = 0;
    for (const twin of this.twins) {
      const { op, box, h, key } = twin;
      const near = box.y + box.h > scroll + path.top && box.y < scroll + path.bottom;
      let print = this.prints.get(key);
      const film = !!op.live;
      if (film && near) films++;
      if (!near || (film && films > FILMS)) {
        if (print) {
          print.frame.style.visibility = 'hidden';
          print.seen = 0;
          if (film) (print.own as HTMLVideoElement).pause();
        }
        continue;
      }
      if (!print) this.prints.set(key, (print = this.make(twin)));
      const { style } = print.frame;
      if (print.twin.outline !== twin.outline || !style.clipPath) {
        style.width = `${op.w}px`;
        style.height = `${op.h}px`;
        style.clipPath = `path(evenodd, "${twin.outline}")`;
      }
      print.twin = twin;
      const video = print.own as HTMLVideoElement;
      if (film && !this.still && video.paused) void video.play().catch(() => {});
      print.seen = print.ready && open > 0.98 ? Math.min(1, print.seen + dt / 260) : open < 1 ? Math.max(0, print.seen - dt / 120) : print.seen;
      style.opacity = (print.seen * op.alpha).toFixed(3);
      style.visibility = print.seen > 0 ? 'visible' : 'hidden';
      const [y0, y1] = [Math.max(op.y, scroll + path.top - 60), Math.min(op.y + op.h, scroll + path.bottom + 60)];
      const at = (x: number, y: number): P => path.project(x - scan.width / 2, y - scroll, h);
      style.transform = matrix(op.w, y0 - op.y, y1 - y0, [at(op.x, y0), at(op.x + op.w, y0), at(op.x + op.w, y1), at(op.x, y1)]);
    }
  }

  private drop(key: string, { frame, own }: Print) {
    if (own.tagName === 'VIDEO') {
      (own as HTMLVideoElement).pause();
      own.removeAttribute('src');
    }
    frame.remove();
    this.prints.delete(key);
  }

  dispose() {
    for (const [key, print] of [...this.prints]) this.drop(key, print);
  }
}
