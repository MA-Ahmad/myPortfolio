/** The walk's other views, in the order of their numbers (`&view=1` to `10`), and how to steer each. */
export const VIEWS = [
  { key: 'street', name: 'Street level', keys: 'WASD to walk, drag to look, or click where to go', touch: 'Drag to walk, or tap where to go' },
  { key: 'planet', name: 'Tiny planet', keys: 'Arrow keys to roll, Space to jump', touch: 'Drag to roll, tap to jump' },
  { key: 'fold', name: 'Folded city', keys: 'Scroll or use the arrow keys', touch: 'Swipe up' },
  { key: 'drone', name: 'Drone course', keys: 'Arrow keys to steer and climb, Shift for speed', touch: 'Drag to steer and climb' },
  { key: 'coaster', name: 'Rollercoaster', keys: 'Left and right to lean, up for speed, mouse to look', touch: 'Drag sideways to lean' },
  { key: 'drive', name: 'Drive', keys: 'Arrow keys to drive, Space to drift', touch: 'Drag to drive' },
  { key: 'torch', name: 'Lights out', keys: 'Move the torch, click what you find', touch: 'Drag the torch, let go on what you find' },
  { key: 'run', name: 'Run the year', keys: 'Space or click to jump, hold to jump higher', touch: 'Tap to jump, hold to jump higher' },
  { key: 'music', name: 'Music box', keys: 'Move over the bars to play them, drag to turn', touch: 'Slide over the bars to play them' },
  { key: 'light', name: 'Light the city', keys: 'Arrow keys, or click where to go. Scroll to zoom', touch: 'Drag to roll, or tap where to go' }
] as const;
export type ViewKey = (typeof VIEWS)[number]['key'];
