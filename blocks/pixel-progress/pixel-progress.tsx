'use client';

// A client component: in the App Router (v0, `npx shadcn add`) it runs in the browser. The Pages Router ignores this.
import { useEffect, useState } from 'react';
import {
  BlocksIcon,
  BriefcaseBusinessIcon,
  NewspaperIcon,
  RotateCcwIcon,
  UserRoundIcon
} from 'lucide-react';
import { BLUES, GREENS, PIXELS, SECTIONED, STRANDS, type BarStyle } from './pixel-bar';
import { ProgressBar, type Section } from './progress-bar';
import styles from './pixel-progress.module.css';

const LOOKS: { name: string; style: BarStyle }[] = [
  { name: 'Sections', style: SECTIONED },
  { name: 'Strands', style: STRANDS },
  { name: 'Greens', style: GREENS },
  { name: 'Blues', style: BLUES },
  { name: 'Pixels', style: PIXELS }
];

/** Pixel sizes to pick from, px. The bar keeps about the same height at each. */
const SIZES = [3, 4, 5, 6];
const BAR_HEIGHT = 64;

const SECTIONS: Section[] = [
  { name: 'Profile', share: 0.22, icon: <UserRoundIcon /> },
  { name: 'Projects', share: 0.3, icon: <BriefcaseBusinessIcon /> },
  { name: 'Articles', share: 0.24, icon: <NewspaperIcon /> },
  { name: 'Blocks', share: 0.24, icon: <BlocksIcon /> }
];

// A load that arrives in bursts, as data does: [ms after the start, how full the bar is by then].
// The bar eases to each step on its own.
const BURSTS: [number, number][] = [
  [160, 0.07],
  [340, 0.22],
  [520, 0.29],
  [720, 0.46],
  [930, 0.63],
  [1120, 0.78],
  [1280, 0.86],
  [1440, 0.93],
  [1800, 1]
];
/** After the bar is full, how long it rests before loading again, ms. */
const REST_MS = 2200;

/**
 * A progress bar made of pixels: colourful segments of cells fill from the left in an ordered
 * dither of drifting noise, the leading edge burns white-hot with a bloom and cools once the bar
 * is full, and the sections under it fill in turn. Pick a look and a pixel size; it loads again
 * on its own.
 */
export default function PixelProgress() {
  const [look, setLook] = useState(0);
  const [pixel, setPixel] = useState(4);
  // Each run remounts the bar, so it starts empty.
  const [run, setRun] = useState(0);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  // Starts a fresh load with whatever else changes: the bar remounts empty.
  const restart = (change?: () => void) => {
    change?.();
    setProgress(0);
    setDone(false);
    setRun((n) => n + 1);
  };

  useEffect(() => {
    const timers = BURSTS.map(([at, fill]) => setTimeout(() => setProgress(fill), at));
    return () => timers.forEach(clearTimeout);
  }, [run]);

  useEffect(() => {
    if (!done) return;
    const timer = setTimeout(restart, REST_MS);
    return () => clearTimeout(timer);
  }, [done]);

  const rows = Math.round(BAR_HEIGHT / pixel) + 1;

  return (
    <section className={styles.root}>
      <div className={styles.panel}>
        <ProgressBar
          key={run}
          progress={progress}
          look={LOOKS[look].style}
          pixel={pixel}
          rows={rows}
          label={done ? 'Loaded' : 'Loading portfolio'}
          sections={SECTIONS}
          onDone={() => setDone(true)}
        />

        <div className={styles.controls}>
          <div className={styles.group} role="radiogroup" aria-label="Look">
            {LOOKS.map(({ name }, i) => (
              <button
                key={name}
                type="button"
                role="radio"
                aria-checked={look === i}
                className={styles.option}
                onClick={() => restart(() => setLook(i))}
              >
                {name}
              </button>
            ))}
          </div>
          <div className={styles.row}>
            <div className={styles.group} role="radiogroup" aria-label="Pixel size">
              {SIZES.map((size) => (
                <button
                  key={size}
                  type="button"
                  role="radio"
                  aria-checked={pixel === size}
                  className={styles.option}
                  onClick={() => restart(() => setPixel(size))}
                >
                  {size}px
                </button>
              ))}
            </div>
            <button type="button" className={styles.replay} onClick={() => restart()}>
              <RotateCcwIcon aria-hidden />
              Replay
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
