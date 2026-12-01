'use client';

// BlossomPicker: colours as a blossom of overlapping petals on a white glass disc, with a curved shade bar that slides
// out beside it once a colour is picked.
//
// - Twelve full colours on the outer ring, six soft tints on the inner ring, and a white centre (it picks the ink,
//   the default; its bar runs white → greys → ink). Every colour has seven shades, worked out in OKLCH (color.ts).
// - Hover is a fisheye, as in the macOS Dock: the petal under the pointer grows outward from its inner edge, keeping
//   its place in the stacking (a petal under another stays under it), and the petals round it give way, pushed a
//   little away from it (layout.ts), all on springs (Motion), so a sweep leaves a trail easing back behind the pointer
//   and can turn back mid-way. Each petal's button stays where it rests (only its face moves), so what is under the
//   pointer never shifts as they move.
// - The glow round the disc takes the hovered colour, in tiny dithered pixels, beside the hovered petal (glow.tsx).
// - Press and slide across the petals to try each on the way (touch too).
// - The shade bar's thumb rides the arc, moves freely while dragged, and glides onto the nearest shade.
// - Keyboard: the petals are a listbox (one tab stop, arrow keys between petals, Enter or Space picks), the bar a
//   slider (arrows, Page Up/Down, Home/End move a whole shade). Reduced motion: nothing moves or grows.
import { motion, useReducedMotion } from 'framer-motion';
import {
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent
} from 'react';
import {
  BASE_SHADE,
  DEFAULT_PALETTE,
  greyFamily,
  mixHex,
  shadeFamily,
  SHADES,
  type Palette,
  type Swatch
} from './color';
import { Glow } from './glow';
import styles from './blossom-picker.module.css';
import { C, layout, restSlots, SIZE, type Ring } from './layout';

export type PickInfo = {
  /** the colour's name, e.g. "Deep leaf" */
  name: string;
  /** the petal's own colour (its middle shade; the centre's ink) */
  base: string;
  /** which shade: 0 palest .. 6 deepest (3 is the colour itself; the centre's ink is 6) */
  shade: number;
};

export type BlossomPickerProps = {
  /** the colour picked (any petal's colour or one of its shades), as #rrggbb */
  value?: string | null;
  onChange?: (hex: string, info: PickInfo) => void;
  /** the colours (DEFAULT_PALETTE): 12 outer, 6 inner and the centre */
  palette?: Palette;
  /** the curved shade bar (default true) */
  shades?: boolean;
  /** the pixel glow round the disc on hover (default true) */
  glow?: boolean;
  /** bloom open when it mounts (default true) */
  bloom?: boolean;
  /** set by BlossomPopover while it closes: folds the petals back */
  closing?: boolean;
  'aria-label'?: string;
  className?: string;
  style?: CSSProperties;
};

// ---- the shade bar: an arc round the disc's right side, from palest at the top to deepest at the bottom
const ARC_R = C + 18;
const ARC_SPAN = (34 * Math.PI) / 180;
const ARC_TOP = C - ARC_R * Math.sin(ARC_SPAN);
const ARC_H = 2 * ARC_R * Math.sin(ARC_SPAN);
const CTRL_LEFT = C + ARC_R * Math.cos(ARC_SPAN) - 18;
const CTRL_W = 56;

// ---- the springs (Motion), timed from a reference recording frame by frame
/** the hovered petal swells in about 70 ms, and settles back slowly, over about 0.9 s (a trail behind a sweep) */
const GO = { type: 'spring', stiffness: 2500, damping: 100 } as const;
const BACK = { type: 'spring', stiffness: 16, damping: 8 } as const;
/** the petals round it giving way, and settling back: half-way at about 210 ms, still by 700 ms, both ways */
const GIVE_WAY = { type: 'spring', stiffness: 56, damping: 13.5 } as const;

/** how long the shade bar's thumb glides onto a shade, or to a press on the track */
const GLIDE_MS = 220;
const easeOut = (t: number) => 1 - (1 - t) ** 4;

type Petal = {
  i: number;
  swatch: Swatch;
  family: Swatch[];
  own: number;
  x: number;
  y: number;
  ring: Ring;
  angle: number;
  order: number;
  z: number;
};

/** where on the arc the thumb sits at a value (0 the deepest shade, at the bottom), in the slider's box (px) */
function thumbAt(value: number) {
  const y = ARC_H * (1 - value / (SHADES - 1));
  const dy = ARC_TOP + y - C;
  return { x: C + Math.sqrt(ARC_R * ARC_R - dy * dy) - CTRL_LEFT, y };
}

/** the shade bar's arc, round the disc's centre */
function arcPath() {
  const x = C + ARC_R * Math.cos(ARC_SPAN);
  return `M${x.toFixed(1)} ${ARC_TOP.toFixed(1)} A${ARC_R} ${ARC_R} 0 0 1 ${x.toFixed(1)} ${(ARC_TOP + ARC_H).toFixed(1)}`;
}

function buildPetals(palette: Palette): Petal[] {
  const slots = restSlots(palette.outer.length, palette.inner.length);
  const centre: Swatch = { hex: palette.centre.face, name: palette.centre.name };
  const swatches = [centre, ...palette.inner, ...palette.outer];
  return slots.map((sl, i) => {
    const k = sl.ring === 'inner' ? i - 1 : i - 1 - palette.inner.length;
    const family = sl.ring === 'centre' ? greyFamily(palette.centre) : shadeFamily(swatches[i]);
    return {
      i,
      swatch: swatches[i],
      family,
      // (the shade a press on the petal picks: the colour itself; the centre's ink, at the deepest end)
      own: sl.ring === 'centre' ? SHADES - 1 : BASE_SHADE,
      x: sl.x,
      y: sl.y,
      ring: sl.ring,
      angle: sl.angle,
      // (the order they bloom open in)
      order: sl.ring === 'centre' ? 0 : sl.ring === 'inner' ? 3 + k * 2 : 1 + k,
      // stacking: each ring a mirror about the upright line, the petals at twelve and six o'clock under both their
      // neighbours and the side ones on top (where two are as far from the line, the lower one lies over)
      z:
        sl.ring === 'centre'
          ? 1
          : 1 + Math.round(Math.abs(Math.sin(sl.angle)) * 40) + (sl.y > 0.01 ? 1 : 0)
    };
  });
}

/** the petal whose family holds the value, and which of its shades it is */
function findCurrent(petals: Petal[], value: string | null) {
  if (!value) return null;
  const v = value.toLowerCase();
  for (const p of petals) {
    const k = p.family.findIndex((s) => s.hex === v);
    if (k >= 0) return { p, k };
  }
  return null;
}

export function BlossomPicker({
  value = null,
  onChange,
  palette = DEFAULT_PALETTE,
  shades = true,
  glow = true,
  bloom = true,
  closing = false,
  'aria-label': ariaLabel = 'Colour',
  className,
  style
}: BlossomPickerProps) {
  const petals = useMemo(() => buildPetals(palette), [palette]);
  const slots = useMemo(() => restSlots(palette.outer.length, palette.inner.length), [palette]);
  // (an id safe in url(#…) without CSS.escape, which the server doesn't have)
  const gradId = `bp-shades${useId().replace(/[^\w-]/g, '')}`;

  // which petal and shade the value is (19 × 7 comparisons: cheap enough to work out each render)
  const current = findCurrent(petals, value);

  // pressed on a petal (sliding then tries each petal passed over); a colour picked while open (shows the bar)
  const [scrubbing, setScrubbing] = useState(false);
  const [picked, setPicked] = useState(false);
  // the shade bar's thumb while it is dragged or pressed along the track: between shades (null: on the shade picked)
  const [live, setLive] = useState<number | null>(null);
  const [dragging, setDragging] = useState(false);
  // the petal magnified (by the mouse, or a finger sliding across them), and the one with keyboard focus
  const [hovered, setHovered] = useState<number | null>(null);
  const [focusI, setFocusI] = useState(0);
  // blooming open on mount: the first frame folded, then open
  const [starting, setStarting] = useState(bloom);
  useEffect(() => {
    if (!starting) return;
    const f = requestAnimationFrame(() => requestAnimationFrame(() => setStarting(false)));
    return () => cancelAnimationFrame(f);
  }, [starting]);

  // (reduced motion: nothing moves or grows; the hovered petal still takes its ring, and the glow its colour)
  const still = useReducedMotion();
  const places = useMemo(() => layout(slots, still ? null : hovered), [slots, hovered, still]);

  const pick = (p: Petal, k: number) => {
    const s = p.family[k];
    if (s.hex !== value?.toLowerCase())
      onChange?.(s.hex, { name: s.name, base: p.family[p.own].hex, shade: k });
  };

  const fam = current && shades ? current : null;
  const showBar = !!fam && (picked || fam.k !== fam.p.own);
  const stop = fam ? SHADES - 1 - fam.k : BASE_SHADE;
  const sliderValue = live ?? stop;
  const pickShade = (v: number) =>
    fam && pick(fam.p, SHADES - 1 - Math.max(0, Math.min(SHADES - 1, v)));
  const rim = `conic-gradient(from 0deg, ${palette.outer.map((s) => s.hex).join(', ')}, ${palette.outer[0].hex})`;

  // ---- the thumb, placed by value, so a glide follows the arc. A drag sticks to the pointer; anything else glides,
  // and a drag begun mid-glide is caught up by the glide's end.
  const thumb = useRef<HTMLDivElement>(null);
  const shown = useRef(sliderValue);
  const target = useRef(sliderValue);
  const glide = useRef<{ from: number; at: number } | null>(null);
  const cause = useRef<'drag' | 'press' | 'key' | 'commit' | null>(null);
  const frame = useRef(0);
  const draw = useRef((v: number) => void v);
  useLayoutEffect(() => {
    draw.current = (v) => {
      const el = thumb.current;
      if (!el || !fam) return;
      const at = thumbAt(v);
      // the thumb's colour follows it between two shades
      const k = SHADES - 1 - v;
      const a = Math.max(0, Math.min(SHADES - 1, Math.floor(k)));
      const b = Math.min(SHADES - 1, a + 1);
      el.style.setProperty('--bp-thumb-x', `${at.x.toFixed(2)}px`);
      el.style.setProperty('--bp-thumb-y', `${at.y.toFixed(2)}px`);
      el.style.setProperty(
        '--bp-thumb-color',
        mixHex(fam.p.family[a].hex, fam.p.family[b].hex, k - a)
      );
    };
    const tick = (now: number) => {
      const g = glide.current;
      const t = g ? Math.max(0, now - g.at) / GLIDE_MS : 1;
      shown.current = g && t < 1 ? g.from + (target.current - g.from) * easeOut(t) : target.current;
      draw.current(shown.current);
      if (g && t < 1) frame.current = requestAnimationFrame(tick);
      else {
        glide.current = null;
        frame.current = 0;
      }
    };
    if (sliderValue !== target.current) {
      const dragged = cause.current === 'drag';
      cause.current = null;
      target.current = sliderValue;
      if (still || (dragged && !glide.current)) glide.current = null;
      else if (!dragged) glide.current = { from: shown.current, at: performance.now() };
    }
    if (glide.current) frame.current ||= requestAnimationFrame(tick);
    else draw.current((shown.current = target.current));
  });
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  // ---- the shade bar's pointer and keys
  const control = useRef<HTMLDivElement>(null);
  const valueAt = (clientY: number) => {
    const r = control.current!.getBoundingClientRect();
    return Math.max(0, Math.min(SHADES - 1, (1 - (clientY - r.top) / r.height) * (SHADES - 1)));
  };
  const onBarDown = (e: PointerEvent<HTMLDivElement>) => {
    if (!showBar || e.button > 0) return;
    e.preventDefault();
    control.current!.setPointerCapture(e.pointerId);
    thumb.current?.focus({ preventScroll: true });
    setDragging(true);
    // (a press on the thumb drags from where it is; elsewhere on the track it glides there first)
    cause.current = thumb.current?.contains(e.target as Node) ? 'drag' : 'press';
    const v = Math.round(valueAt(e.clientY) * 100) / 100;
    setLive(v);
    pickShade(Math.round(v));
  };
  const onBarMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    cause.current = 'drag';
    const v = Math.round(valueAt(e.clientY) * 100) / 100;
    setLive(v);
    pickShade(Math.round(v));
  };
  const onBarUp = () => {
    if (!dragging) return;
    setDragging(false);
    cause.current = 'commit';
    setLive(null);
  };
  const onBarKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const by: Record<string, number> = {
      ArrowUp: 1,
      ArrowRight: 1,
      PageUp: 1,
      ArrowDown: -1,
      ArrowLeft: -1,
      PageDown: -1
    };
    let to: number | null = null;
    if (e.key in by) to = stop + by[e.key];
    else if (e.key === 'Home') to = 0;
    else if (e.key === 'End') to = SHADES - 1;
    if (to === null) return;
    e.preventDefault();
    cause.current = 'key';
    pickShade(Math.max(0, Math.min(SHADES - 1, to)));
  };

  // ---- the petals' keys: one tab stop, the arrows move between petals (in order: centre, inner ring, outer ring)
  const petalEls = useRef<(HTMLButtonElement | null)[]>([]);
  const tabStop = current?.p.i ?? focusI;
  const onPetalKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const n = petals.length;
    const to =
      e.key === 'ArrowRight' || e.key === 'ArrowDown'
        ? (i + 1) % n
        : e.key === 'ArrowLeft' || e.key === 'ArrowUp'
          ? (i - 1 + n) % n
          : e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? n - 1
              : null;
    if (to === null) return;
    e.preventDefault();
    setFocusI(to);
    petalEls.current[to]?.focus();
  };

  const hp = hovered === null ? null : petals[hovered];
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={[styles.picker, className].filter(Boolean).join(' ')}
      data-hovering={hovered !== null ? '' : undefined}
      data-starting-style={starting ? '' : undefined}
      data-ending-style={closing ? '' : undefined}
      style={
        {
          '--bp-rim': rim,
          '--bp-size': `${SIZE}px`,
          '--bp-blank': palette.centre.face,
          ...style
        } as CSSProperties
      }
      onPointerMove={(e) => {
        // a touch stays captured by the petal it began on, so the petal under the pointer is looked up
        if (!scrubbing || !e.buttons) return;
        const el = document
          .elementFromPoint(e.clientX, e.clientY)
          ?.closest<HTMLElement>('[data-bp-i]');
        if (!el) return;
        const p = petals[Number(el.dataset.bpI)];
        if (e.pointerType !== 'mouse') setHovered(p.i);
        pick(p, p.own);
      }}
      onPointerUp={(e) => {
        setScrubbing(false);
        if (e.pointerType !== 'mouse') setHovered(null);
      }}
      onPointerCancel={() => setHovered(null)}
    >
      {glow && (
        <Glow
          color={hp ? hp.swatch.hex : null}
          angle={hp && hp.ring !== 'centre' ? hp.angle : null}
        />
      )}
      <div
        role="listbox"
        aria-label="Colours"
        className={styles.petals}
        onPointerLeave={() => setHovered(null)}
      >
        {petals.map((p) => {
          const at = places[p.i];
          const name = p.ring === 'centre' ? `${p.swatch.name}, the default` : p.swatch.name;
          return (
            <button
              key={p.i}
              ref={(el) => {
                petalEls.current[p.i] = el;
              }}
              type="button"
              role="option"
              aria-label={name}
              aria-selected={current?.p.i === p.i}
              tabIndex={p.i === tabStop ? 0 : -1}
              className={styles.petal}
              data-ring={p.ring}
              data-bp-i={p.i}
              data-current={current?.p.i === p.i ? '' : undefined}
              data-hovered={hovered === p.i ? '' : undefined}
              style={
                {
                  '--x': `${p.x.toFixed(1)}px`,
                  '--y': `${p.y.toFixed(1)}px`,
                  '--i': p.order,
                  '--z': p.z,
                  '--bp-petal': p.swatch.hex
                } as CSSProperties
              }
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') setHovered(p.i);
              }}
              // (picking the colour already chosen changes nothing, so the bar is shown from the press itself)
              onPointerDown={(e) => {
                setScrubbing(true);
                setPicked(true);
                if (e.pointerType !== 'mouse') setHovered(p.i);
              }}
              onClick={() => {
                setPicked(true);
                setFocusI(p.i);
                pick(p, p.own);
              }}
              onKeyDown={(e) => onPetalKey(e, p.i)}
            >
              <motion.span
                className={styles.face}
                aria-hidden="true"
                // (grows from its inner edge, the side toward the centre, so it swells outward)
                style={{
                  originX: 0.5 - Math.sin(p.angle) * (p.ring === 'centre' ? 0 : 0.5),
                  originY: 0.5 + Math.cos(p.angle) * (p.ring === 'centre' ? 0 : 0.5)
                }}
                initial={false}
                animate={{ x: at.x - p.x, y: at.y - p.y, scale: at.scale }}
                // (each value on its own, so a petal just left still shrinks slowly while it gives way for the next)
                transition={{ scale: at.scale > 1 ? GO : BACK, x: GIVE_WAY, y: GIVE_WAY }}
              />
            </button>
          );
        })}
      </div>

      {fam && (
        <div
          className={styles.shades}
          data-shown={showBar ? '' : undefined}
          aria-hidden={showBar ? undefined : true}
        >
          <svg
            className={styles.arc}
            width={SIZE + 60}
            height={SIZE}
            viewBox={`0 0 ${SIZE + 60} ${SIZE}`}
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id={gradId}
                gradientUnits="userSpaceOnUse"
                x1="0"
                y1={ARC_TOP}
                x2="0"
                y2={ARC_TOP + ARC_H}
              >
                {fam.p.family.map((s, k) => (
                  <stop key={k} offset={k / (SHADES - 1)} stopColor={s.hex} />
                ))}
              </linearGradient>
            </defs>
            <path className={styles.arcEdge} d={arcPath()} />
            <path className={styles.arcFill} d={arcPath()} stroke={`url(#${gradId})`} />
          </svg>
          <div
            ref={control}
            className={styles.slider}
            data-dragging={dragging ? '' : undefined}
            style={{ left: CTRL_LEFT, top: ARC_TOP, width: CTRL_W, height: ARC_H }}
            onPointerDown={onBarDown}
            onPointerMove={onBarMove}
            onPointerUp={onBarUp}
            onPointerCancel={onBarUp}
          >
            <div
              ref={thumb}
              role="slider"
              tabIndex={showBar ? 0 : -1}
              aria-label="Shade"
              aria-orientation="vertical"
              aria-valuemin={0}
              aria-valuemax={SHADES - 1}
              aria-valuenow={Math.round(sliderValue)}
              aria-valuetext={fam.p.family[SHADES - 1 - Math.round(sliderValue)].name}
              aria-disabled={!showBar || undefined}
              className={styles.thumb}
              onKeyDown={onBarKey}
            />
          </div>
        </div>
      )}
    </div>
  );
}
