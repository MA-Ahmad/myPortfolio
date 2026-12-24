/** Designs to choose from for each section, in the order of their numbers. */
export const SECTIONS = [
  { key: 'intro', name: 'Intro', designs: ['Gate', 'Name in blocks', 'Desk', 'Coin'] },
  { key: 'about', name: 'About', designs: ['Keyboard', 'Medals', 'Little scenes', 'Signpost'] },
  { key: 'github', name: 'GitHub', designs: ['Month towers', 'Ring', 'Wall', 'Ridges'] }
] as const;
export type SectionKey = (typeof SECTIONS)[number]['key'];
