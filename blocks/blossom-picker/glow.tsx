'use client';

// glow.tsx: the glow round the blossom's disc (picker.tsx) while a petal is hovered, in tiny dithered
// pixels instead of a blur, outside the rim only and beside the hovered petal. The centre petal lights it all round.
//
// Moving from petal to petal the glow never drops out: it slides round the rim to the new petal (the shorter way)
// while its colour blends across, and it only fades once the pointer has been off the petals for a moment, so a
// seam between two of them doesn't blink it. One state, stepped once a frame (`under`), feeds the sampler.
//
// Chosen from four shapes (Arc, Spot, Thread, Rays): the arc. Rejected: Spot, a round bloom behind the petal, too
// heavy; Thread, a bright line on the rim, too easy to miss over dark paint; Rays, fanned lines, busy and read as Arc.
import { useEffect, useRef } from 'react';
import {
  clamp,
  mix,
  noise,
  rgb,
  runPixelField,
  smooth,
  WHITE,
  type FieldOptions,
  type Rgb,
  type Sampler
} from './pixel-field';
import { C } from './layout';
import styles from './blossom-picker.module.css';

/** how quickly the glow follows the pointer round the rim, and its colour blends (s; ~3x this to settle) */
const FOLLOW_S = 0.06;
const FADE_IN_S = 0.16;
const FADE_OUT_S = 0.26;
/** how long the pointer may be off every petal before the glow starts to fade (s) */
const GRACE_S = 0.09;
/** how far past the rim the glow reaches (px), and how wide its arc is either side of the petal (rad) */
const REACH = 18;
const HALF_ARC = 0.8;
/** round the rim evenly, for the centre petal */
const EVEN = 0.4;

/** the glow as it stands this frame: strength, the angle it sits at (clockwise from 12), spread (1: all round), colour */
type GlowState = { k: number; angle: number; spread: number; color: Rgb };

type Target = { color: Rgb | null; angle: number | null; since: number };

export function Glow({ color, angle }: { color: string | null; angle: number | null }) {
  const target = useRef<Target>({ color: null, angle: null, since: 0 });
  const state = useRef<GlowState>({ k: 0, angle: 0, spread: 0, color: WHITE });
  const last = useRef(0);

  useEffect(() => {
    const now = performance.now();
    // (the grace before fading starts only when a petal is left: opening with none hovered must not light it)
    if (color) target.current = { color: rgb(color), angle, since: now };
    else if (target.current.color) target.current = { ...target.current, color: null, since: now };
  }, [color, angle]);

  // step the glow toward what is hovered, once a frame, before the pixels are sampled
  const step = () => {
    const now = performance.now();
    const dt = Math.min(0.05, last.current ? (now - last.current) / 1000 : 0);
    last.current = now;
    const s = state.current;
    const goal = target.current;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const on = goal.color !== null || (now - goal.since) / 1000 < GRACE_S;
    const ease = (tau: number) => (still ? 1 : 1 - Math.exp(-dt / tau));
    s.k += ((on ? 1 : 0) - s.k) * ease(on ? FADE_IN_S / 3 : FADE_OUT_S / 3);
    if (!goal.color) return;
    // from nothing it appears in place; while lit it travels and blends
    const fresh = s.k < 0.08;
    const f = fresh ? 1 : ease(FOLLOW_S);
    if (goal.angle !== null) {
      let d = (goal.angle - s.angle) % (Math.PI * 2);
      if (d > Math.PI) d -= Math.PI * 2;
      if (d < -Math.PI) d += Math.PI * 2;
      s.angle += d * f;
    }
    s.spread += ((goal.angle === null ? 1 : 0) - s.spread) * f;
    s.color = mix(s.color, goal.color, f);
  };

  // an arc of pixels hugging the rim beside the petal, outside it only, thinning outward
  const sample: Sampler = (x, y, t, w, h) => {
    const s = state.current;
    if (s.k < 0.02) return null;
    const dx = x - w / 2;
    const dy = y - h / 2;
    const out = Math.hypot(dx, dy) - C;
    if (out < 1 || out > REACH) return null;
    const local = smooth(clamp(1 - gap(Math.atan2(dx, -dy), s.angle) / HALF_ARC));
    const near = local + (EVEN - local) * s.spread;
    const fall = 1 - out / (REACH * (0.6 + 0.4 * s.k));
    if (fall <= 0 || near < 0.01) return null;
    return {
      color: s.color,
      level: Math.min(1, fall ** 1.4 * near * s.k * (0.8 + 0.5 * noise(x / 6, y / 6, t * 0.35))),
      alpha: fall ** 0.5
    };
  };

  return (
    <PixelCanvas
      className={styles.glow}
      sample={sample}
      under={step}
      pitch={2}
      sparkle={4}
      dim={0}
    />
  );
}

const gap = (a: number, b: number) => {
  const d = Math.abs(a - b) % (Math.PI * 2);
  return d > Math.PI ? Math.PI * 2 - d : d;
};

/** a canvas that runs a pixel field (pixel-field.ts), always with the latest sampler and options */
function PixelCanvas({
  sample,
  className,
  ...options
}: FieldOptions & { sample: Sampler; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const latest = useRef({ sample, options });
  useEffect(() => {
    latest.current = { sample, options };
  });
  useEffect(
    () =>
      runPixelField(
        canvas.current!,
        () => latest.current.sample,
        () => latest.current.options
      ),
    []
  );
  return <canvas ref={canvas} className={className} aria-hidden="true" />;
}
