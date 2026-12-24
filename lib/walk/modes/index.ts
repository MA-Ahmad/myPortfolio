import { Climb } from './climb';
import { CURVES } from './curves';
import { Fold } from './fold';
import type { Mode, World } from './mode';
import type { ViewKey } from './names';

export { CURVES };
export const enter = (view: ViewKey, world: World): Mode => {
  const curve = CURVES[view];
  return curve ? new Climb(world, curve) : new Fold(world);
};
