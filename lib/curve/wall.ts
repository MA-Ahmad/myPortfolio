import { BufferAttribute, BufferGeometry, InstancedBufferAttribute, InstancedBufferGeometry, Vector2, Vector3 } from 'three';
import { MONTHS, weekdayOf } from 'lib/dates';
import type { Activity } from 'lib/github-contributions';
import type { Path, View } from './path';
import type { Scan } from './scan';
import type { Bounds } from './things';

/**
 * The contribution calendar as a wall that bends round the visitor, half a year to a row, each day
 * pushed out as far as it was busy. It stands small on the floor to the right of the calendar, and a
 * click brings it to the middle of the sheet and back. It is one rigid thing: only where it stands,
 * its size and which way it faces ever change. Everything on it is measured in cells: u across from
 * its middle, v up from the floor, out towards the visitor. `project` here and `wallAt` in the shader
 * are the same sum.
 */

const COME_MS = 1350;
const GO_MS = 1100;
/** Leans back by this much, and turns this far from its middle to its side, in radians. */
const TILT = 0.1;
const BOW = 0.2;
/** The strip along its foot that carries the year's total. */
const FOOT = 2.7;
/** A row of weeks with the names of its months above. */
const ROW = 8.45;
/** How far down the screen its foot comes to rest, where the page can scroll that far. */
const REST = 0.76;
/** A day is this much of its cell. */
const DAY = 0.84;
/** How bright a day is on the wall, by its level, and how far it reaches out. */
const LIT = [0.08, 0.19, 0.33, 0.54, 0.86];
const OUT = [0.14, 0.6, 1.05, 1.6, 2.2];

/**
 * At the side: how wide it may be, how far off the sheet, and how far up from the calendar's foot, in
 * the page's pixels, the best first; and how it is turned to the sheet.
 */
const ASIDE = { widths: [244, 222, 200], off: 30, up: [50, 80, 110, 140, 180, 220, 260, 300, 340], turn: -0.42 };

/** Sets off and lands without a jolt. */
const glide = (t: number) => {
  const x = clamp(t);
  return x * x * x * (x * (x * 6 - 15) + 10);
};

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

export class Wall {
  /** From the side (0) to the middle of the sheet (1), at an even pace; `glide` eases it. */
  up = 0;
  standing = false;
  /** Whether this screen has room for it at the side. */
  beside = false;
  /** How much of it is there to see. */
  there = 0;
  /** Whether it is pointed at while it stands at the side. */
  wanted = false;
  glow = 0;
  total = 0;
  months: { text: string; u: number; v: number }[] = [];
  days: { date: string; count: number; u: number; v: number; out: number }[] = [];
  width = 1;
  height = 1;
  /** Where its foot stands on the page. */
  foot = 0;
  /** Where its button goes on a screen with no room for it at the side: the right end and the middle of that. */
  handle = { x: 0, y: 0 };
  /** The day pointed at, and how far it has answered. */
  hot = -1;

  readonly uniforms = {
    uFoot: { value: new Vector3() },
    uCell: { value: 1 },
    uBow: { value: 1 },
    uTilt: { value: TILT },
    uTurn: { value: 0 },
    uSize: { value: new Vector2(1, 1) },
    uHot: { value: new Vector2(-1, 0) },
    /** How much of it is there, how near the middle it is, and how far it answers to the mouse. */
    uState: { value: new Vector3() }
  };

  private resting = 0;
  private arrived = false;
  private since = 0;
  /** Where it stands at the side: across, and up the page from its place in the middle; a cell there, and in the middle. */
  private aside = { x: 0, up: 0 };
  private edge = 0;
  private small = 1;
  private large = 1;

  /** Lays the year out for this screen. False if the page shows no calendar. */
  set(year: Activity[], scan: Scan, phoneSize: boolean) {
    if (!scan.days.length || !year.length) return false;
    const rows = phoneSize ? 3 : 2;
    const before = weekdayOf(year[0].date);
    const columns = Math.ceil(Math.ceil((before + year.length) / 7) / rows);
    this.width = columns + 1.5;
    this.height = FOOT + rows * ROW + 0.35;
    this.total = year.reduce((sum, day) => sum + day.count, 0);
    // At the front edge of its section, so the print it left is all behind it.
    const section = scan.sections.find(({ key }) => key === 'github');
    this.foot = section ? section.y + section.h - 2 : Math.max(...scan.days.map((day) => day.y + day.h)) + 5;
    this.handle = handleOf(scan);
    this.edge = scan.width / 2 + scan.gutter;
    this.beside = false;
    this.stay(phoneSize ? 130 : ASIDE.widths[0], ASIDE.up[0]);
    this.months = [];
    this.days = year.map(({ date, count, level }, i) => {
      const week = Math.floor((before + i) / 7);
      const [row, column] = [Math.floor(week / columns), week % columns];
      const u = column - (columns - 1) / 2;
      const v = FOOT + (rows - 1 - row) * ROW;
      const last = this.months.at(-1);
      // Named over its first week, unless that would run off the end of the row.
      if (date.endsWith('-01') && column < columns - 1 && !(last?.v === v + 7.32 && u - last.u < 2)) {
        this.months.push({ text: MONTHS[Number(date.slice(5, 7)) - 1], u: u - DAY / 2, v: v + 7.32 });
      }
      return { date, count, u, v: v + 6.5 - ((before + i) % 7), out: OUT[level] ?? OUT[0] };
    });
    this.uniforms.uSize.value.set(this.width, this.height);
    return true;
  }

  private stay(width: number, up: number) {
    this.small = width / this.width;
    this.aside = { x: this.edge + ASIDE.off + (width / 2) * Math.cos(ASIDE.turn), up };
  }

  /** Finds it a place at the side that is on the screen as the page opens, if there is one. */
  settle(fits: (bounds: Bounds) => boolean) {
    for (const up of ASIDE.up) {
      for (const width of ASIDE.widths) {
        this.stay(width, up);
        if (fits(this.bounds)) return void (this.beside = true);
      }
    }
    this.stay(ASIDE.widths[0], ASIDE.up[0]);
  }

  /** The room it takes at the side, for `things.ts`. */
  get bounds(): Bounds {
    const half = (this.width / 2) * this.small;
    const [across, deep] = [half * Math.cos(ASIDE.turn), half * Math.sin(-ASIDE.turn)];
    const { x, up } = this.aside;
    const y = this.foot - up;
    return { x0: x - across, x1: x + across, y0: y - deep, y1: y + deep, h: this.height * this.small };
  }

  /** The days as boxes. */
  dayGeometry(year: Activity[]) {
    const box = boxGeometry();
    const geometry = new InstancedBufferGeometry();
    geometry.setAttribute('position', box.getAttribute('position'));
    geometry.setAttribute('normal', box.getAttribute('normal'));
    const wall = new Float32Array(year.flatMap(({ level }, i) => [this.days[i].u, this.days[i].v, this.days[i].out, LIT[level] ?? LIT[0]]));
    geometry.setAttribute('wall4', new InstancedBufferAttribute(wall, 4));
    geometry.instanceCount = year.length;
    return geometry;
  }

  /** What the days are set in. In the middle it goes on below the sheet, so its curved foot is never seen to hover. */
  slabGeometry() {
    const cuts = 40;
    const position: number[] = [];
    for (let i = 0; i < cuts; i++) {
      const [a, b] = [i / cuts - 0.5, (i + 1) / cuts - 0.5].map((x) => x * this.width);
      for (const [u, v] of [[a, 0], [b, 0], [b, 1], [a, 0], [b, 1], [a, 1]]) position.push(u, v, 0);
    }
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new BufferAttribute(new Float32Array(position), 3));
    return geometry;
  }

  /**
   * Finds the scroll position it is best seen from in the middle and the largest it can be there. `middleAt` gives
   * the point of the page at the anchor for a scroll position, `scrollOf` the other way round.
   */
  fit(path: Path, view: View, most: number, sheet: number, listed: boolean, middleAt: (scroll: number) => number, scrollOf: (middle: number) => number) {
    const rest = path.unproject(view.width / 2, view.height * REST).s;
    this.resting = Math.round(clamp(scrollOf(this.foot - rest), 0, most));
    const p = path.project(0, this.foot - middleAt(this.resting));
    const tall = p.y - (view.width < 768 ? 14 : 30);
    const wide = Math.min(view.width - (listed ? 480 : 24), sheet * p.scale * 1.16);
    // The sides stand nearer than the middle, so they are seen a little larger.
    const cell = Math.min(tall / (this.height * 1.05), wide / (this.width * 1.07)) / p.scale;
    this.large = cell;
    return this.resting;
  }

  stand(on: boolean) {
    this.standing = on;
    this.arrived = false;
    this.since = 0;
    if (!on) this.hot = -1;
  }

  /** Moves it on by `dt`, and holds its foot to the floor. `free` is how free its place at the side is. */
  update(path: Path, middle: number, view: View, dt: number, reduced: boolean, free: number, time: number) {
    const aim = this.standing ? 1 : 0;
    this.up = reduced ? aim : clamp(this.up + (this.standing ? dt / COME_MS : -dt / GO_MS));
    const e = glide(this.up);
    this.there = Math.max(free, clamp(this.up * 4));
    const settle = reduced ? 1 : 1 - Math.exp(-dt / 110);
    this.glow += ((this.wanted && !this.standing ? 1 : 0) - this.glow) * settle;
    const { uFoot, uCell, uBow, uTurn, uState } = this.uniforms;
    uState.value.set(this.there, e, this.glow);
    if (!this.there) return;
    path.point(mix(this.aside.x, 0, e), this.foot - mix(this.aside.up, 0, e) - middle, 0, uFoot.value);
    // Growing by the same share at every moment looks even, as coming nearer does.
    uCell.value = this.small * Math.pow(this.large / this.small, e) * (1 + 0.05 * this.glow * (1 - e));
    uBow.value = (this.width * uCell.value) / 2 / BOW;
    uTurn.value = (ASIDE.turn + (reduced ? 0 : 0.07 * Math.sin(time / 2300)) + 0.14 * this.glow) * (1 - e);
    const hot = this.uniforms.uHot.value;
    if (this.hot >= 0) hot.x = this.hot;
    hot.y += ((this.hot >= 0 ? 1 : 0) - hot.y) * (reduced ? 1 : 1 - Math.exp(-dt / 70));
    // Once the visitor scrolls on from it, it goes back to its place by itself.
    this.since += dt;
    const away = Math.abs(window.scrollY - this.resting);
    if (away < 4 || this.since > 1400) this.arrived = true;
    if (this.standing && this.arrived && away > view.height * 0.4) this.stand(false);
  }

  /** Where a spot of the wall is on the screen. */
  project(path: Path, u: number, v: number, out = 0) {
    const { uFoot, uCell, uBow, uTurn } = this.uniforms;
    const cell = uCell.value;
    const a = (u * cell) / uBow.value;
    const reach = uBow.value - out * cell;
    const near = uBow.value - Math.cos(a) * reach;
    const across = Math.sin(a) * reach;
    const deep = near * Math.cos(TILT) - v * cell * Math.sin(TILT);
    const [c, s] = [Math.cos(uTurn.value), Math.sin(uTurn.value)];
    const { x, y, z } = uFoot.value;
    return path.look(x + across * c + deep * s, y + v * cell * Math.cos(TILT) + near * Math.sin(TILT), z + deep * c - across * s);
  }

  /** The day under a point of the screen. */
  pick(path: Path, point: { x: number; y: number }) {
    let best = -1;
    let least = 1;
    this.days.forEach((day, i) => {
      const p = this.project(path, day.u, day.v, day.out);
      const size = 0.52 * this.uniforms.uCell.value * p.scale;
      const off = Math.max(Math.abs(point.x - p.x), Math.abs(point.y - p.y)) / size;
      if (off < least) [best, least] = [i, off];
    });
    return best;
  }

  /** Whether a point of the screen is on it. */
  covers(path: Path, point: { x: number; y: number }) {
    const corners = [-0.5, 0.5].flatMap((side) => [0, this.height].map((v) => this.project(path, side * this.width, v)));
    const [xs, ys] = [corners.map((p) => p.x), corners.map((p) => p.y)];
    return point.x > Math.min(...xs) && point.x < Math.max(...xs) && point.y > Math.min(...ys) && point.y < Math.max(...ys) + 8;
  }
}

/** A free spot for the button: beside the legend, or over the calendar's right end where there is none. */
function handleOf({ days, ops }: Scan) {
  const right = Math.max(...days.map((day) => day.x + day.w));
  const spot = { x: right, y: Math.min(...days.map((day) => day.y)) - 42 };
  const legend = ops.find((op) => op.kind === 'text' && op.text === 'Less');
  return legend ? { x: legend.x - 14, y: legend.y + legend.h / 2 + 5 } : spot;
}

/** A box of one, standing on its back: its five sides that can be seen. */
function boxGeometry() {
  const position: number[] = [];
  const normal: number[] = [];
  const side = (n: number[], corners: number[][]) => {
    for (const k of [0, 1, 2, 0, 2, 3]) {
      position.push(...corners[k]);
      normal.push(...n);
    }
  };
  const h = 0.5;
  side([0, 0, 1], [[-h, -h, 1], [h, -h, 1], [h, h, 1], [-h, h, 1]]);
  side([0, 1, 0], [[-h, h, 1], [h, h, 1], [h, h, 0], [-h, h, 0]]);
  side([0, -1, 0], [[-h, -h, 0], [h, -h, 0], [h, -h, 1], [-h, -h, 1]]);
  side([1, 0, 0], [[h, -h, 1], [h, -h, 0], [h, h, 0], [h, h, 1]]);
  side([-1, 0, 0], [[-h, -h, 0], [-h, -h, 1], [-h, h, 1], [-h, h, 0]]);
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(position), 3));
  geometry.setAttribute('normal', new BufferAttribute(new Float32Array(normal), 3));
  return geometry;
}

const PLACE = /* glsl */ `
  uniform vec3 uFoot;
  uniform float uCell;
  uniform float uBow;
  uniform float uTilt;
  uniform float uTurn;
  uniform vec3 uState;
  vec3 turnedBy(vec3 p) {
    return vec3(p.x * cos(uTurn) + p.z * sin(uTurn), p.y, p.z * cos(uTurn) - p.x * sin(uTurn));
  }
  vec3 wallAt(vec2 spot, float away) {
    float a = spot.x * uCell / uBow;
    float reach = uBow - away * uCell;
    float near = uBow - cos(a) * reach;
    float v = spot.y * uCell;
    return uFoot + turnedBy(vec3(sin(a) * reach, v * cos(uTilt) + near * sin(uTilt), near * cos(uTilt) - v * sin(uTilt)));
  }
`;

export const wallDayVertex = /* glsl */ `
  uniform mat4 modelViewMatrix;
  uniform mat4 projectionMatrix;
  ${PLACE}
  in vec3 position;
  in vec3 normal;
  in vec4 wall4;
  uniform vec2 uHot;
  out vec3 vNormal;
  out vec2 vAt;
  out float vGrey;
  out float vHot;
  void main() {
    vHot = float(gl_InstanceID) == uHot.x ? uHot.y : 0.0;
    vec2 spot = wall4.xy + position.xy * ${DAY.toFixed(2)};
    vec3 at = wallAt(spot, 0.02 + position.z * (wall4.z + vHot * 0.45));
    vNormal = normal;
    vAt = normal.z > 0.5 ? position.xy : vec2(0.0);
    vGrey = wall4.w;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(at, 1.0);
  }
`;

export const wallDayFragment = /* glsl */ `
  precision highp float;
  uniform vec3 uState;
  in vec3 vNormal;
  in vec2 vAt;
  in float vGrey;
  in float vHot;
  out vec4 color;
  void main() {
    // Lit from above and the left.
    float lit = vNormal.z > 0.5 ? 1.0 : vNormal.y > 0.5 ? 0.74 : vNormal.y < -0.5 ? 0.36 : vNormal.x < 0.0 ? 0.6 : 0.46;
    vec2 edge = (0.5 - abs(vAt)) / max(fwidth(vAt), vec2(0.0001));
    float rim = vNormal.z > 0.5 ? 1.0 - smoothstep(0.6, 1.6, min(edge.x, edge.y)) : 0.0;
    float grey = mix(vGrey * lit + 0.012, lit, vHot);
    // Small, the rims would run together.
    grey += rim * (0.04 + 0.12 * grey) * uState.y;
    grey *= mix(0.82 + 0.18 * uState.z, 1.0, uState.y);
    color = vec4(vec3(grey, grey, grey * mix(1.04, 1.0, vHot)), uState.x);
  }
`;

export const slabVertex = /* glsl */ `
  uniform mat4 modelViewMatrix;
  uniform mat4 projectionMatrix;
  ${PLACE}
  in vec3 position;
  uniform vec2 uSize;
  out vec2 vAt;
  out float vBottom;
  void main() {
    vBottom = -1.6 * smoothstep(0.55, 1.0, uState.y);
    vAt = vec2(position.x, mix(vBottom, uSize.y, position.y));
    gl_Position = projectionMatrix * modelViewMatrix * vec4(wallAt(vAt, 0.0), 1.0);
    gl_Position.z += 0.00004 * gl_Position.w;
  }
`;

export const slabFragment = /* glsl */ `
  precision highp float;
  uniform vec2 uSize;
  uniform vec3 uState;
  in vec2 vAt;
  in float vBottom;
  out vec4 color;
  void main() {
    const float R = 0.75;
    // Distance in from its outline, with rounded corners.
    vec2 q = vec2(uSize.x * 0.5 - abs(vAt.x), min(uSize.y - vAt.y, vAt.y - vBottom));
    float in_ = q.x < R && q.y < R ? R - length(R - q) : min(q.x, q.y);
    float px = max(fwidth(in_), 0.0001);
    float grey = 0.047 + 0.022 * smoothstep(0.0, uSize.y, vAt.y);
    // The hairline over the strip at its foot, and the lit edge.
    float rule = 1.0 - smoothstep(0.4, 1.4, abs(vAt.y - ${(FOOT - 0.5).toFixed(2)}) / max(fwidth(vAt.y), 0.0001));
    grey = mix(grey, 0.16, rule * step(0.75, q.x));
    grey = mix(grey, 0.34 + 0.22 * smoothstep(0.0, uSize.y, vAt.y) + 0.2 * uState.z * (1.0 - uState.y), 1.0 - smoothstep(0.7, 1.7, in_ / px));
    float a = clamp(in_ / px + 0.5, 0.0, 1.0) * uState.x;
    if (a < 0.01) discard;
    color = vec4(vec3(grey, grey, grey * 1.06), a);
  }
`;
