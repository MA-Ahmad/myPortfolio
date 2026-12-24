import { Coaster } from './coaster';
import { Drive } from './drive';
import { Drone } from './drone';
import { Fold } from './fold';
import { Light } from './light';
import type { Mode, World } from './mode';
import { Music } from './music';
import type { ViewKey } from './names';
import { Planet } from './planet';
import { Run } from './run';
import { Street } from './street';
import { Torch } from './torch';

export const MODES: Record<ViewKey, (new (w: World) => Mode) & { bent?: boolean }> = {
  street: Street,
  planet: Planet,
  fold: Fold,
  drone: Drone,
  coaster: Coaster,
  drive: Drive,
  torch: Torch,
  run: Run,
  music: Music,
  light: Light
};
