import type { ParsedUrlQuery } from 'querystring';
import type { WorldName } from './worlds';

const NAMES: WorldName[] = ['commits', 'wire', 'rails', 'dunes'];

/** `/?type=3d` opens the walk; `&world=` picks what is around it. */
export const isWalking = (query: ParsedUrlQuery) => query.type === '3d';

export const parseWorld = (query: ParsedUrlQuery): WorldName =>
  NAMES.find((name) => name === query.world) ?? 'commits';
