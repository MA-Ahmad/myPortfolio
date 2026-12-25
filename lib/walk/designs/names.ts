/** Designs to choose from for each section, in the order of their numbers. */
export const SECTIONS = [
  { key: 'intro', name: 'Intro', designs: ['Pin portrait', 'Halo', 'Fold', 'Long letters'] },
  { key: 'about', name: 'About', designs: ['Chrome', 'Dark metal', 'Brushed'] },
  { key: 'github', name: 'GitHub', designs: ['Ring', 'Wall', 'Sunburst', 'Ribbon'] }
] as const;
export type SectionKey = (typeof SECTIONS)[number]['key'];
