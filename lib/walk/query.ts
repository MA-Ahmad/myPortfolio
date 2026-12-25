import type { ParsedUrlQuery } from 'querystring';
import { VIEWS } from './modes/names';

/** `/?type=3d` opens the walk. */
export const isWalk = (query: ParsedUrlQuery) => query.type === '3d';

/** `&view=1` and up: which way through the walk, by number. The first, unless another is asked for. */
export const walkView = (query: ParsedUrlQuery) => {
  const n = Number(query.view);
  return Number.isInteger(n) && n >= 1 && n <= VIEWS.length ? n : 1;
};

/** `&github=wall`: the contributions as a wall instead of a ring, for Ahmad to compare. */
export const walkWall = (query: ParsedUrlQuery) => query.github === 'wall';
