'use client';

import {
  type CSSProperties,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState
} from 'react';
import {
  BLEED,
  PIXEL,
  PIXELS,
  ROWS,
  type BarStyle,
  type PixelBar,
  barHeight,
  barWidth,
  colorOf,
  runPixelBar
} from './pixel-bar';
import styles from './pixel-progress.module.css';

export type Section = {
  name: string;
  /** Share of the bar this section takes (shares are normalised). */
  share: number;
  /** Tile colour; defaults to the bar's colour over that stretch. */
  color?: string;
  icon?: ReactNode;
};

type Props = {
  /** 0 to 1. The bar follows it smoothly, so it can jump in steps as data arrives. */
  progress: number;
  /** Colours and shape: PIXELS, STRANDS, GREENS, BLUES, SECTIONED or your own. */
  look?: BarStyle;
  /** Grid pitch in px: the pixel size. */
  pixel?: number;
  /** Rows of cells; the bar is (rows - 1) * pixel tall. */
  rows?: number;
  /** Text above the bar, on the left; the live percentage sits on the right. */
  label?: ReactNode;
  /** Optional list under the bar: each fills as the bar passes through it; pointing at one picks
   * its stretch out on the bar. */
  sections?: Section[];
  /** Called once, when progress has reached 1, the bar is full and its edge has cooled. */
  onDone?: () => void;
};

/** How long the full bar holds, cooling, before onDone, ms. */
const HOLD_MS = 180;

/**
 * A pixel progress bar with a label and an optional list of sections. It fills the width it is
 * given, rounded down to whole cells, and is drawn for a dark background.
 */
export function ProgressBar({
  progress,
  look = PIXELS,
  pixel = PIXEL,
  rows = ROWS,
  label,
  sections,
  onDone
}: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const barRef = useRef<PixelBar | null>(null);
  const progressRef = useRef(progress);
  const doneRef = useRef(onDone);
  const [boxW, setBoxW] = useState(0);

  useEffect(() => {
    progressRef.current = progress;
    doneRef.current = onDone;
  });

  // The width we're given; the bar is a whole number of cells inside it.
  useLayoutEffect(() => {
    const el = rootRef.current!;
    const observer = new ResizeObserver(() => setBoxW(el.clientWidth));
    observer.observe(el);
    setBoxW(el.clientWidth);
    return () => observer.disconnect();
  }, []);

  const total = sections?.reduce((sum, section) => sum + section.share, 0) ?? 1;
  const ranges: [number, number][] = [];
  sections?.forEach(({ share }) => {
    const from = ranges.length ? ranges[ranges.length - 1][1] : 0;
    ranges.push([from, from + share / total]);
  });
  const rangesKey = JSON.stringify(ranges);
  // A bar in one run of colour marks where each section ends; a segmented one has its own lines.
  const segmented = !look.blend && !look.wash;
  const measured = boxW > 0;

  useEffect(() => {
    if (!measured) return;
    const parsed: [number, number][] = JSON.parse(rangesKey);
    const bar = runPixelBar(canvasRef.current!, look, {
      margin: BLEED,
      rows,
      pixel,
      marks: !segmented && parsed.length > 1 ? parsed.slice(0, -1).map(([, to]) => to) : undefined
    });
    barRef.current = bar;
    let full = 0;
    let fired = false;
    let frame = 0;
    const step = (now: number) => {
      frame = requestAnimationFrame(step);
      bar.set(progressRef.current);
      const shown = bar.shown();
      if (percentRef.current) percentRef.current.textContent = `${Math.round(shown * 100)}%`;
      parsed.forEach(([from, to], i) => {
        const row = rowRefs.current[i];
        if (!row) return;
        const part = Math.max(0, Math.min(1, (shown - from) / (to - from)));
        const state = part >= 1 ? 'done' : part > 0 ? 'active' : 'waiting';
        if (row.dataset.state !== state) row.dataset.state = state;
        row.lastChild!.textContent = `${Math.round(part * 100)}%`;
      });
      if (!bar.settled()) {
        full = 0;
        return;
      }
      full ||= now;
      if (!fired && now - full >= HOLD_MS) {
        fired = true;
        doneRef.current?.();
      }
    };
    frame = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(frame);
      bar.stop();
      barRef.current = null;
    };
  }, [look, rows, pixel, segmented, rangesKey, measured]);

  const barW = barWidth(boxW, pixel);
  const barH = barHeight(rows, pixel);

  return (
    <div ref={rootRef} className={styles.bar}>
      <div className={styles.barBody} style={{ width: barW || undefined }}>
        <div className={styles.label} aria-hidden>
          <span>{label}</span>
          <span ref={percentRef}>0%</span>
        </div>
        <div
          className={styles.track}
          style={{ height: barH }}
          role="progressbar"
          aria-label={typeof label === 'string' ? label : 'Progress'}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
        >
          {measured && (
            <canvas
              ref={canvasRef}
              className={styles.canvas}
              style={{
                left: -BLEED,
                top: -BLEED,
                width: barW + BLEED * 2,
                height: barH + BLEED * 2
              }}
              aria-hidden
            />
          )}
        </div>
        {sections && sections.length > 0 && (
          <div className={styles.sections} aria-hidden>
            {sections.map(({ name, icon, color }, i) => (
              <div
                key={name}
                ref={(row) => {
                  rowRefs.current[i] = row;
                }}
                className={styles.section}
                data-state="waiting"
                style={
                  {
                    '--section': color ?? colorOf(look, (ranges[i][0] + ranges[i][1]) / 2)
                  } as CSSProperties
                }
                onPointerEnter={() => barRef.current?.focus(ranges[i])}
                onPointerLeave={() => barRef.current?.focus(null)}
              >
                <span className={styles.icon}>{icon}</span>
                <span className={styles.name}>{name}</span>
                <span className={styles.percent}>0%</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
