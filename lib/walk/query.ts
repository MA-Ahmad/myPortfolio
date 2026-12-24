import type { ParsedUrlQuery } from 'querystring';

/** `/?type=3d` opens the walk. Until its last stops are built, `&old=1` opens the first version. */
export const isWalk = (query: ParsedUrlQuery) => query.type === '3d' && query.old !== '1';
export const isOldWalk = (query: ParsedUrlQuery) => query.type === '3d' && query.old === '1';
