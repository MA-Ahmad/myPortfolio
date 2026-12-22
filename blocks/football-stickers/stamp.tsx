import styles from './football-stickers.module.css';

/** The page the stickers go on: a big postage stamp, its perforated edge cut out of the paper. */

const W = 510;
const H = 390;
/** The printed part starts this far in from the edge. */
const MARGIN = 24;
/** Bites along the top and down the side, and how big each is. */
const ACROSS = 24;
const DOWN = 18;
const BITE = 6;

const side = (ux: number, uy: number, count: number, length: number) => {
  const flat = (length / count - 2 * BITE) / 2;
  const step = `l${ux * flat} ${uy * flat}`;
  return `${step}a${BITE} ${BITE} 0 0 0 ${ux * 2 * BITE} ${uy * 2 * BITE}${step}`.repeat(count);
};
const EDGE = `M0 0${side(1, 0, ACROSS, W)}${side(0, 1, DOWN, H)}${side(-1, 0, ACROSS, W)}${side(0, -1, DOWN, H)}Z`;

export function Stamp({ prefix }: { prefix: string }) {
  const grid = `${prefix}-grid`;
  const print = { x: MARGIN, y: MARGIN, width: W - 2 * MARGIN, height: H - 2 * MARGIN };
  return (
    <svg className={styles.stamp} viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
      <pattern id={grid} x={MARGIN} y={MARGIN} width="22" height="22.8" patternUnits="userSpaceOnUse">
        <path d="M22 0H0V22.8" fill="none" stroke="#f0cdbb" />
      </pattern>
      <path d={EDGE} fill="#fffdf7" />
      <rect {...print} fill="#fbe9df" />
      <rect {...print} fill={`url(#${grid})`} stroke="#d9805c" strokeWidth="1.6" />
    </svg>
  );
}
