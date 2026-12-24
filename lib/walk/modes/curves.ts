import * as THREE from 'three';
import { clamp, lerp, smooth } from '../motion';
import { PLACES, type Place } from './bend';
import type { ViewKey } from './names';

/** What a sheet's shape can depend on. Distances run along the ground, 0 at the first stop. */
export type Setting = {
  from: number;
  to: number;
  /** How far along each stop is, and the edges between one stop's ground and the next. */
  stops: number[];
  seams: number[];
  /** The stretches between two stops where nothing stands and nobody rests: from behind one to where the next is seen from. */
  ways: [number, number][];
  /** Stops travelled: 0 to 2. */
  p: number;
  /** Seconds since the view opened, and how much of the opening is done (0-1). */
  time: number;
  open: number;
};

export type Curve = {
  /** Half the ground's width, for a ribbon; without it the city goes on to both sides. */
  half?: number;
  shape: (places: Place[], s: Setting) => void;
  /** Both sides of the ground roll up too: how far out they start, and how tightly they roll. */
  sides?: { from: number; radius: number };
  /** Between two stops the camera leaves its line: sideways, up off the ground, and turned to look back at it. */
  swing: { side: number; off: number; look: number };
  /** The camera goes straight on through each stop, whose objects move aside for it. */
  through?: boolean;
  /** How far the camera looks up from each stop, in radians. */
  lift: number;
  /** Curves all the way, also where the camera rests. */
  round?: boolean;
  /** Sets come up as soon as their ground is there, not as the camera nears them. */
  upright?: boolean;
};

const at = (s: Setting, i: number) => lerp(s.from, s.to, i / (PLACES - 1));
/** A smooth hill over a-b that adds up to 1 along it. */
const bump = (x: number, a: number, b: number) => {
  const k = clamp((x - a) / (b - a));
  return (30 * k * k * (1 - k) * (1 - k)) / (b - a);
};

/** Follows a line that turns by `turn(x)` radians a unit in the upright plane, flat at the first stop. */
function draw(places: Place[], s: Setting, turn: (x: number) => number) {
  const step = (s.to - s.from) / (PLACES - 1);
  const zero = clamp(Math.round(-s.from / step), 0, PLACES - 1);
  for (const way of [1, -1]) {
    let angle = 0;
    let y = 0;
    let z = -at(s, zero);
    for (let i = zero; i >= 0 && i < PLACES; i += way) {
      const place = places[i];
      place.at.set(0, y, z);
      place.along.set(0, Math.sin(angle), -Math.cos(angle));
      place.up.set(0, Math.cos(angle), Math.sin(angle));
      place.tall = 1;
      const half = (turn(at(s, i) + (way * step) / 2) * step * way) / 2;
      angle += half;
      y += Math.sin(angle) * step * way;
      z -= Math.cos(angle) * step * way;
      angle += half;
    }
  }
}

/** You start at the bottom of ground that sweeps up in front of you, and climb it. */
const rise: Curve = {
  swing: { side: 0, off: 0, look: 0 },
  through: true,
  upright: true,
  lift: 0.16,
  shape: (places, s) => {
    const two = s.stops[2];
    const breath = 1 + Math.sin(s.time * 0.5) * 0.02;
    draw(places, s, (x) => s.open * breath * (0.56 * bump(x, ...s.ways[0]) + 0.56 * bump(x, ...s.ways[1]) + 2 * bump(x, two + 8, s.to + 30)));
  }
};

/** The ground ahead stands up as a wave that breaks over you, and lies down as you go into it. */
const wave: Curve = {
  swing: { side: 0, off: 7, look: 0.2 },
  lift: 0.13,
  upright: true,
  shape: (places, s) => {
    const two = s.stops[2];
    const i = Math.min(1, Math.floor(s.p));
    const k = smooth(clamp((s.p - i) / 0.8));
    const ends = [s.seams[0] - 6, s.seams[1] - 4, two + 12];
    const edge = lerp(ends[i], ends[i + 1], k);
    const r = 19 + Math.sin(s.time * 0.6) * 0.8;
    draw(places, s, (x) => {
      const slope = 0.25 * bump(x, ...s.ways[0]) + 0.25 * bump(x, ...s.ways[1]);
      const over = x - edge;
      return slope + s.open * smooth(over / 8) * (1 - smooth((over - 48) / 14)) * (1 / r);
    });
  }
};

/** The city runs up in soft steps: every stop stands level, one floor above the last. */
const steps: Curve = {
  swing: { side: 0, off: 9, look: 0 },
  lift: 0.14,
  shape: (places, s) => {
    const two = s.stops[2];
    const sway = Math.sin(s.time * 0.45) * 0.03;
    const up = (a: number, b: number) => (x: number) => {
      const middle = (a + b) / 2;
      return (1.05 + sway) * (bump(x, a, middle + 2) - bump(x, middle - 2, b));
    };
    const first = up(...s.ways[0]);
    const second = up(...s.ways[1]);
    draw(places, s, (x) => s.open * (first(x) + second(x) + 1.7 * bump(x, two + 9, s.to)));
  }
};

/** Both sides of the city roll up as well, so the climb goes through a tunnel of blocks. */
const tunnel: Curve = {
  sides: { from: 11, radius: 17 },
  swing: { side: 0, off: 9, look: 0.1 },
  lift: 0.12,
  shape: (places, s) => {
    const two = s.stops[2];
    draw(places, s, (x) => s.open * (0.5 * bump(x, ...s.ways[0]) + 0.5 * bump(x, ...s.ways[1]) + 0.9 * bump(x, two + 10, s.to)));
  }
};

/** A ribbon that climbs in a wide spiral. */
const spiral: Curve = {
  round: true,
  half: 20,
  swing: { side: -20, off: 13, look: 0.25 },
  lift: 0.06,
  shape: (places, s) => {
    const round = 50;
    const climb = 0.34;
    const flat = Math.cos(climb);
    for (let i = 0; i < PLACES; i++) {
      const x = at(s, i);
      const open = Math.max(1e-3, s.open);
      // Opening winds a straight strip up into the spiral.
      const r = round / open;
      const a = (x * flat) / r;
      const place = places[i];
      place.at.set(-r + Math.cos(a) * r, x * Math.sin(climb) * open, -Math.sin(a) * r);
      const c = climb * open;
      place.along.set(-Math.sin(a) * Math.cos(c), Math.sin(c), -Math.cos(a) * Math.cos(c));
      // Banked like a race track, so the way ahead comes up into view.
      const lean = 0.6 * open;
      place.up.set(0, 1, 0).addScaledVector(place.along, -place.along.y).normalize();
      SIDE.crossVectors(place.along, place.up);
      place.up.multiplyScalar(Math.cos(lean)).addScaledVector(SIDE, -Math.sin(lean)).normalize();
      place.tall = 1;
    }
  }
};

const SIDE = new THREE.Vector3();

export const CURVES: Partial<Record<ViewKey, Curve>> = { rise, wave, steps, tunnel, spiral };
