import type { ParsedUrlQuery } from 'querystring';

/**
 * The curved page (`/?curve=1`): the home page tips back, bends up like a ramp and its pieces stand
 * up off it, and scrolling runs the sheet along that curve. Everything here loads only when asked.
 */
export const isCurved = (query: ParsedUrlQuery) => query.curve === '1';

/** Asks the open curve to lay itself flat again before it closes. */
export const CURVE_EXIT_EVENT = 'curve:exit';

let warmed = false;

/** Loads the code and the pictures on hover, so the press itself starts without waiting. */
export function preloadCurve() {
  if (warmed) return;
  warmed = true;
  import('components/curve/curve')
    .then(() => import('lib/curve/stage'))
    .then((stage) => stage.warm())
    .catch(() => (warmed = false));
}
