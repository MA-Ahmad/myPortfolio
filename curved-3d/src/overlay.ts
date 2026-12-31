import type { Frame } from './stage';
import type { Box, Note, Section, Target } from './read';

/**
 * Text and wires that face the screen but are tied to points of the sheet: ruler numbers, measures,
 * the names beside the sheet and the wires from the section list.
 */

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const ramp = (value: number, from: number, to: number) => {
  const t = clamp((value - from) / (to - from));
  return t * t * (3 - 2 * t);
};

const isPale = ([r, g, b]: readonly number[]) => r + g + b > 1.5;

export type Dot = { x: number; y: number };

/** A wire's bends: it leaves the list and reaches the sheet level, and turns early, clear of the page. */
const bend = (from: Dot, to: Dot) => {
  const turn = from.x + (to.x - from.x) * 0.5;
  return { a: { x: turn, y: from.y }, b: { x: turn, y: to.y } };
};
const along = (from: Dot, to: Dot, t: number): Dot => {
  const { a, b } = bend(from, to);
  const at = (p: number, q: number, r: number, s: number) => (1 - t) ** 3 * p + 3 * (1 - t) ** 2 * t * q + 3 * (1 - t) * t * t * r + t ** 3 * s;
  return { x: at(from.x, a.x, b.x, to.x), y: at(from.y, a.y, b.y, to.y) };
};

export class Overlay {
  /** Where each section's dot sits in the list, in the order of the sections; none on phones. */
  dots: Dot[] = [];
  active = 0;
  /** The section picked from the list. It stays the current one until the visitor scrolls on themselves. */
  picked = -1;
  onActive: (index: number) => void = () => {};

  private g: CanvasRenderingContext2D;
  private strength: number[] = [];
  /** Where the lines of each section end now, on their way to where they should. */
  /** Until when the lines keep back while another page comes. */
  private hush = 0;

  /** Another page takes the place of this one: its lines go, and those of the new one draw themselves out once it is there. */
  leave() {
    this.hush = performance.now() + 700;
    this.picked = -1;
  }

  private ends = new Map<string, { at: Target[]; since: number }>();
  private last = 0;
  private areas: (Box & { note: Note })[] = [];
  /** Points along the wires on the screen, and how much room they leave each name and number. */
  private passed: Dot[] = [];
  private room = new Map<string, number>();
  private head = 0;
  private readout = 1;
  private inset = 0;
  private sans = 'sans-serif';
  private mono = 'monospace';

  constructor(
    private canvas: HTMLCanvasElement,
    private parts: { progress: boolean; rulers: boolean }
  ) {
    this.g = canvas.getContext('2d')!;
    const style = getComputedStyle(canvas);
    this.sans = style.fontFamily;
    this.mono = style.getPropertyValue('--curve-mono').trim() || 'monospace';
  }

  /** The name beside the sheet under a point of the screen. */
  noteAt(point: { x: number; y: number }) {
    return this.areas.find((a) => point.x >= a.x && point.x <= a.x + a.w && point.y >= a.y && point.y <= a.y + a.h)?.note ?? null;
  }

  draw(frame: Frame) {
    const { canvas, g } = this;
    const { view, open } = frame;
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    const [w, h] = [Math.round(view.width * ratio), Math.round(view.height * ratio)];
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    g.setTransform(ratio, 0, 0, ratio, 0, 0);
    g.clearRect(0, 0, view.width, view.height);
    const seen = ramp(open, 0.55, 1);
    if (seen <= 0) return;

    this.measures(frame, seen);
    this.passed = [];
    this.wires(frame, seen);
    this.areas = [];
    if (view.width >= 1024) this.notes(frame, seen);
    if (this.parts.progress) this.progress(frame, seen);
    if (this.parts.rulers) this.rulers(frame, seen);
  }

  /** Fades what is about to leave the screen, more gently at the bottom where the sheet darkens. */
  private fade(y: number, height: number) {
    return ramp(y, -10, height * 0.08) * (1 - ramp(y, height * 0.84, height * 0.97));
  }

  /** How far down the page, beside the head of the progress line. */
  private progress({ scan, path, scroll, view, track }: Frame, seen: number) {
    const { g } = this;
    const edge = scan.width / 2 + scan.gutter;
    const p = path.project(edge + 25, track.y - scroll);
    this.head = p.y;
    // The names beside the sheet go first.
    const free = !this.areas.some((a) => a.note.side > 0 && p.y > a.y - 14 && p.y < a.y + a.h + 14);
    // On a phone the sheet reaches the side of the screen near the end; it moves in from there.
    const fits = p.x < view.width - 44;
    this.readout += ((free && fits ? 1 : 0) - this.readout) * 0.16;
    this.inset += ((fits ? 0 : 1) - this.inset) * 0.16;
    g.font = `500 ${clamp(12.5 * p.scale, 10, 16)}px ${this.mono}`;
    g.textBaseline = 'middle';
    const shown = 0.95 * seen * ramp(p.y, -10, 24) * (1 - ramp(p.y, view.height * 0.95, view.height));
    const text = `${Math.round(track.done * 100)}%`;
    for (const [strength, align, x] of [
      [this.readout, 'left', p.x],
      [this.inset, 'right', path.project(edge - 22, track.y - scroll).x]
    ] as const) {
      if (strength < 0.01) continue;
      g.textAlign = align;
      // Inside the sheet it is written in the sheet's own ink.
      const tone = align === 'right' && isPale(scan.ground) ? '20,20,24' : '255,255,255';
      g.fillStyle = `rgba(${tone},${shown * strength})`;
      g.fillText(text, x, p.y);
    }
  }

  private rulers({ scan, path, scroll, view }: Frame, seen: number) {
    const { g } = this;
    const edge = scan.width / 2 + scan.gutter;
    g.textBaseline = 'middle';
    const first = Math.max(0, Math.ceil((scroll + path.top) / 500) * 500);
    for (let y = first; y <= Math.min(scan.height, scroll + path.bottom); y += 500) {
      for (const side of [-1, 1]) {
        const p = path.project(side * (edge + 25), y - scroll);
        // A name beside the sheet takes the place of a number behind it.
        if (this.areas.some((a) => a.note.side === side && p.y > a.y - 12 && p.y < a.y + a.h + 12)) continue;
        if (side > 0 && Math.abs(p.y - this.head) < 20) continue;
        g.font = `${clamp(11.5 * p.scale, 8, 15)}px ${this.mono}`;
        const wide = g.measureText(String(y)).width + 4;
        if (side < 0 ? p.x < wide : p.x > view.width - wide) continue;
        // Nor on the section list, or across a wire.
        const list = this.dots;
        const clear = side < 0 ? this.free(`${y}`, p.x - wide, p.y - 7, wide, 14) * (list.length && p.x - wide < list[0].x + 12 && p.y > list[0].y - 16 && p.y < list[list.length - 1].y + 16 ? 0 : 1) : 1;
        g.textAlign = side < 0 ? 'right' : 'left';
        g.fillStyle = `rgba(255,255,255,${0.5 * clear * seen * this.fade(p.y, view.height)})`;
        g.fillText(String(y), p.x, p.y);
      }
    }
  }

  private measures({ labels, path, scroll, view, things }: Frame, seen: number) {
    const { g } = this;
    g.textBaseline = 'middle';
    for (const label of labels) {
      const there = things.shown[label.thing] ?? 1;
      const s = label.y - scroll;
      if (s < path.top - 100 || s > path.bottom + 100) continue;
      const p = path.project(label.x, s, label.h);
      const shown = this.fade(p.y, view.height) * (1 - ramp(s, path.bottom * 0.45, path.bottom * 0.8));
      if (shown <= 0.01) continue;
      // Not cut off by the edge of the screen.
      if (p.x < 56 || p.x > view.width - 56) continue;
      g.font = `${clamp(12 * p.scale, 8.5, 14)}px ${this.mono}`;
      g.textAlign = label.align < 0 ? 'right' : label.align > 0 ? 'left' : 'center';
      g.fillStyle = `rgba(255,255,255,${0.62 * seen * shown * there * there})`;
      g.fillText(label.text, p.x, p.y);
    }
  }

  private wires({ scan, path, scroll, ahead, view, track, things, acting }: Frame, seen: number) {
    const { g, dots } = this;
    // Short last sections never climb to where the others light up, so near the end the mark goes down to them.
    // Likewise a short first one is where the page starts, whatever else is already in view.
    const start = scan.sections[0]?.y ?? 0;
    const here = start + (scroll - ahead + path.current - start) * ramp(track.done, 0, 0.07);
    const mark = here + Math.max(0, scan.height - here) * ramp(track.done, 0.8, 1);
    let active = 0;
    scan.sections.forEach((section, i) => {
      if (section.y <= mark) active = i;
    });
    if (scan.sections[this.picked]) active = this.picked;
    if (active !== this.active) {
      this.active = active;
      this.onActive(active);
    }
    things.wire = [];
    if (!dots.length) return;
    if (acting && this.hush) this.hush = Math.max(this.hush, performance.now() + 60);
    const still = this.hush > performance.now();
    if (!still) this.hush = 0;
    scan.sections.forEach((_, i) => {
      this.strength[i] = (this.strength[i] ?? 0) + ((i === active && !still ? 1 : 0) - (this.strength[i] ?? 0)) * (still ? 0.3 : 0.12);
    });
    const edge = -(scan.width / 2 + scan.gutter);
    const now = performance.now();
    const pull = 1 - Math.exp(-Math.min(50, now - this.last) / 110);
    this.last = now;
    const wires = scan.sections.map((section) => ({ targets: this.settled(section, now, pull) })).flatMap(({ targets }, i) => targets.map((target) => ({ target, i }))).flatMap(({ target, i }) => {
      const dot = dots[i];
      const lit = this.strength[i];
      if (!dot || lit < 0.01) return [];
      const s = target.y - scroll;
      if (s < path.top || s > path.bottom) return [];
      const p = path.project(target.x, s, target.h);
      // To something further in it first comes to the sheet's edge, then runs along the line, which is empty.
      const rim = target.x - edge > 170 ? path.project(edge, s, target.h) : p;
      const alpha = lit * seen * ramp(p.y, -10, 50) * (1 - ramp(p.y, view.height * 0.8, view.height * 0.95)) * ramp(rim.x - dot.x, 16, 60);
      if (alpha <= 0.01) return [];
      return [{ dot, rim, p, alpha, lit, pale: target.pale }];
    });
    for (const { dot, rim, alpha, lit } of wires) {
      if (alpha < 0.05) continue;
      const points = Array.from({ length: 33 }, (_, i) => along(dot, rim, i / 32));
      this.passed.push(...points);
      if (lit > 0.4) things.wire.push(...points);
    }
    const inks: { ink: string; area?: Path2D; pale?: boolean }[] = [{ ink: '255,255,255' }];
    if (wires.some((wire) => wire.pale)) {
      // White wires would vanish on a light sheet, so they turn dark where they run over it.
      const on = new Path2D();
      const [from, to] = [path.top, path.bottom];
      for (let i = 0; i <= 40; i++) {
        const p = path.project(edge, from + ((to - from) * i) / 40);
        on.lineTo(p.x, p.y);
      }
      on.lineTo(view.width, view.height * 2);
      on.lineTo(view.width, -view.height);
      const off = new Path2D(on);
      off.rect(-view.width, -view.height * 4, view.width * 4, view.height * 12);
      inks[0].area = off;
      inks.push({ ink: '20,20,24', area: on, pale: true }, { ink: '255,255,255', area: on, pale: false });
    }
    for (const { ink, area, pale } of inks) {
      g.save();
      if (area) g.clip(area, 'evenodd');
      g.lineWidth = 1;
      for (const { dot, rim, p, alpha, lit, pale: light } of wires) {
        if (pale !== undefined && pale !== light) continue;
        const { a, b } = bend(dot, rim);
        g.strokeStyle = `rgba(${ink},${0.55 * alpha})`;
        // It draws itself out from the list as its section arrives.
        const length = Math.hypot(p.x - dot.x, p.y - dot.y) * 1.3;
        g.setLineDash(lit > 0.985 ? [] : [length * lit, length * 2]);
        g.beginPath();
        g.moveTo(dot.x, dot.y);
        g.bezierCurveTo(a.x, a.y, b.x, b.y, rim.x, rim.y);
        g.lineTo(p.x, p.y);
        g.stroke();
        g.setLineDash([]);
        g.fillStyle = `rgba(${ink},${alpha})`;
        g.beginPath();
        g.arc(p.x, p.y, 2.2 * lit, 0, 6.2832);
        g.fill();
      }
      g.restore();
    }
  }

  /** The ends of a section's lines. When the page changes under them they glide there, and wait a moment where they were if nothing is left to point at. */
  private settled({ name, targets }: Section, now: number, pull: number): Target[] {
    const was = this.ends.get(name);
    if (!targets.length && was && now - was.since < 900) return was.at;
    const same = was?.at.length === targets.length;
    const at = targets.map((to, i) => {
      const from = same ? was!.at[i] : undefined;
      // Something far down the page has moved along with what is above it.
      if (!from || Math.abs(from.y - to.y) > 700) return { ...to };
      const near = (a: number, b: number) => (Math.abs(b - a) < 0.3 ? b : a + (b - a) * pull);
      return { x: near(from.x, to.x), y: near(from.y, to.y), h: near(from.h, to.h), pale: to.pale };
    });
    this.ends.set(name, { at, since: now });
    return at;
  }

  /** Whether a wire runs through a part of the screen; what is written there gives way to it, gently. */
  private free(key: string, x: number, y: number, w: number, h: number) {
    const crossed = this.passed.some((p) => p.x > x - 8 && p.x < x + w + 8 && p.y > y - 6 && p.y < y + h + 6);
    const now = this.room.get(key) ?? (crossed ? 0 : 1);
    const next = now + ((crossed ? 0 : 1) - now) * 0.16;
    this.room.set(key, next);
    return next;
  }

  private notes({ scan, path, scroll, view, hit }: Frame, seen: number) {
    const { g } = this;
    const edge = scan.width / 2 + scan.gutter;
    g.textBaseline = 'alphabetic';
    for (const note of scan.notes) {
      const s = note.y - scroll;
      if (s < path.top || s > path.bottom) continue;
      const p = path.project(note.x, s, note.h);
      const { side } = note;
      const size = clamp(17 * p.scale, 11, 21);
      const step = 20 * p.scale;
      const y = p.y - step;
      const outside = path.project(side * edge, s).x + side * 22 * p.scale;
      g.font = `500 ${size}px ${this.sans}`;
      const width = g.measureText(note.text).width;
      // Only once the sheet has narrowed enough to leave the name room of its own.
      const room = side < 0 ? outside - width - 200 : view.width - 24 - outside - width;
      const alpha = seen * this.fade(p.y, view.height) * ramp(room, -6, 14) * (side < 0 ? this.free(`${note.text} ${note.y}`, outside - width, y - size * 1.7, width, size * 1.7 + 4) : 1);
      if (alpha <= 0.01) continue;
      const lit = hit.link === note.link ? 1 : 0;
      // A dark bed, so a drawing passing behind the name doesn't run through it.
      const bed = g.createLinearGradient(outside, 0, outside + side * (width + 40), 0);
      bed.addColorStop(0, `rgba(3,3,4,${0.92 * alpha})`);
      bed.addColorStop(0.75, `rgba(3,3,4,${0.92 * alpha})`);
      bed.addColorStop(1, 'rgba(3,3,4,0)');
      g.fillStyle = bed;
      g.fillRect(side < 0 ? outside - width - 40 : outside, y - size * 1.7, width + 40, size * 1.7);
      g.strokeStyle = `rgba(255,255,255,${(0.42 + 0.4 * lit) * alpha})`;
      g.lineWidth = 1;
      g.beginPath();
      g.moveTo(p.x, p.y);
      g.lineTo(p.x + side * step, y);
      g.lineTo(outside + side * (width + 6), y);
      g.stroke();
      g.fillStyle = `rgba(255,255,255,${alpha})`;
      g.beginPath();
      g.arc(p.x, p.y, 2, 0, 6.2832);
      g.fill();
      g.textAlign = side < 0 ? 'right' : 'left';
      g.fillText(note.text, outside, y - size * 0.45);
      this.areas.push({ note, x: side < 0 ? outside - width : outside, y: y - size * 1.7, w: width, h: size * 2.1 });
    }
  }
}
