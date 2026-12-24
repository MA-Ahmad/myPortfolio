/** The walk's views, in the order of their numbers (`&view=1` and up). */
export const VIEWS = [
  { key: 'rise', name: 'Rising curve' },
  { key: 'tunnel', name: 'City tunnel' },
  { key: 'spiral', name: 'Spiral climb' }
] as const;
export type ViewKey = (typeof VIEWS)[number]['key'];
