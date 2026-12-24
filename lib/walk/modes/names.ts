/** The walk's other views, in the order of their numbers (`&view=1` and up). */
export const VIEWS = [
  { key: 'rise', name: 'Rising curve' },
  { key: 'wave', name: 'City wave' },
  { key: 'steps', name: 'City steps' },
  { key: 'tunnel', name: 'City tunnel' },
  { key: 'spiral', name: 'Spiral climb' },
  { key: 'fold', name: 'Folded city' }
] as const;
export type ViewKey = (typeof VIEWS)[number]['key'];
