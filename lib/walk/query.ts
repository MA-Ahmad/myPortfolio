import type { ParsedUrlQuery } from 'querystring';
import { VIEWS } from './modes/names';

/** `/?type=3d` opens the walk. Until its last stops are built, `&old=1` opens the first version. */
export const isWalk = (query: ParsedUrlQuery) => query.type === '3d' && query.old !== '1';
export const isOldWalk = (query: ParsedUrlQuery) => query.type === '3d' && query.old === '1';

/** `&view=1` and up: one of the other ways through the walk, by number. */
export const walkView = (query: ParsedUrlQuery) => {
  const n = Number(query.view);
  return Number.isInteger(n) && n >= 1 && n <= VIEWS.length ? n : undefined;
};
