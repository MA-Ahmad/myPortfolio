import type * as THREE from 'three';
import type { Layout, StopSet } from '../stops/set';
import type { WalkContent } from '../walk';
import { Keyboard, Medals, Scenes, Signpost } from './about';
import { MonthTowers, Ridges, Ring, Wall } from './github';
import { Coin, Desk, Gate, NameInBlocks } from './intro';
import type { SectionKey } from './names';

/** The designs of one section, in the order of `names.ts`. */
export function makers(section: SectionKey, content: WalkContent, avatar: THREE.Texture, layout: Layout): (() => StopSet)[] {
  if (section === 'intro') return [Gate, NameInBlocks, Desk, Coin].map((Design) => () => new Design(content.intro, avatar, layout));
  if (section === 'about') return [Keyboard, Medals, Scenes, Signpost].map((Design) => () => new Design(content.about, layout));
  return [MonthTowers, Ring, Wall, Ridges].map((Design) => () => new Design(content.days, layout));
}
