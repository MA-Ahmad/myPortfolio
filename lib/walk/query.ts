import type { ParsedUrlQuery } from 'querystring';
import { SECTIONS } from './designs/names';
import { VIEWS } from './modes/names';

/** `/?type=3d` opens the walk. */
export const isWalk = (query: ParsedUrlQuery) => query.type === '3d';

/** `&view=1` and up: which way through the walk, by number. The first, unless another is asked for. */
export const walkView = (query: ParsedUrlQuery) => {
  const n = Number(query.view);
  return Number.isInteger(n) && n >= 1 && n <= VIEWS.length ? n : 1;
};

/** `&designs=intro`, `about` or `github`: other designs of that section, in place of the walk. */
export const walkDesigns = (query: ParsedUrlQuery) => SECTIONS.find((s) => s.key === query.designs)?.key;
