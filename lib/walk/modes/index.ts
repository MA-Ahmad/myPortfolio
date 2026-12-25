import { Climb } from './climb';
import { CURVES } from './curves';
import type { Mode, World } from './mode';
import type { ViewKey } from './names';

export { CURVES };
export const enter = (view: ViewKey, world: World): Mode => new Climb(world, CURVES[view]);
