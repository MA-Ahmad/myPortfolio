import type * as THREE from 'three';
import type { Layout, StopSet } from '../stops/set';
import type { WalkContent } from '../walk';
import { Mobile, Orbits, Poster, Signs } from './about';
import { Ribbon, Ring, Sunburst, Wall } from './github';
import { Fold, Halo, LongLetters, PinPortrait } from './intro';
import type { SectionKey } from './names';

/** The designs of one section, in the order of `names.ts`. */
export function makers(section: SectionKey, content: WalkContent, avatar: THREE.Texture, layout: Layout): (() => StopSet)[] {
  if (section === 'intro') return [PinPortrait, Halo, Fold, LongLetters].map((Design) => () => new Design(content.intro, avatar, layout));
  if (section === 'about') return [Signs, Poster, Orbits, Mobile].map((Design) => () => new Design(content.about, layout));
  return [Ring, Wall, Sunburst, Ribbon].map((Design) => () => new Design(content.days, layout));
}
