/** [heat 0-255, r, g, b] */
export type RampStop = [number, number, number, number];

export type PaletteName = 'ember' | 'mono' | 'warm' | 'ink';

export type Palette = {
  ramp: RampStop[];
  /** edge glow strength; the bird always burns at full heat */
  edge: number;
  /** the dimmed, blurred page behind */
  backdrop: string;
  /** colour of the title text */
  text: string;
  subText: string;
};

/** The reference recording's fire, measured. */
const EMBER: RampStop[] = [
  [0, 0, 0, 0],
  [5, 26, 0, 0],
  [15, 38, 3, 0],
  [25, 53, 10, 3],
  [35, 71, 16, 4],
  [45, 92, 21, 6],
  [55, 112, 25, 10],
  [65, 133, 30, 9],
  [75, 154, 35, 11],
  [85, 174, 39, 12],
  [95, 193, 45, 12],
  [105, 207, 53, 14],
  [115, 219, 62, 16],
  [125, 230, 72, 18],
  [135, 239, 82, 20],
  [145, 248, 95, 20],
  [155, 253, 105, 24],
  [165, 252, 122, 33],
  [175, 251, 138, 42],
  [185, 249, 153, 51],
  [195, 247, 170, 63],
  [205, 249, 184, 87],
  [215, 246, 200, 130],
  [225, 247, 212, 168],
  [240, 245, 238, 225],
  [255, 253, 252, 250]
];

/** White-hot through the site's greys (a hair cool, like the page's #0b0b0d). */
const MONO: RampStop[] = [
  [0, 0, 0, 0],
  [15, 14, 14, 17],
  [35, 30, 30, 35],
  [65, 62, 62, 70],
  [100, 110, 110, 120],
  [140, 165, 165, 174],
  [180, 212, 212, 218],
  [215, 238, 238, 242],
  [255, 255, 255, 255]
];

/** Mono, with a faint ember only where the fire is hottest. */
const WARM: RampStop[] = [
  [0, 0, 0, 0],
  [15, 15, 14, 16],
  [35, 32, 30, 33],
  [65, 66, 62, 64],
  [100, 118, 108, 104],
  [140, 182, 156, 136],
  [180, 232, 196, 160],
  [215, 252, 226, 198],
  [255, 255, 250, 244]
];

/** Light theme: the same fire drawn as ink and smoke on paper. */
const INK: RampStop[] = [
  [0, 250, 250, 250],
  [15, 232, 232, 234],
  [40, 200, 200, 204],
  [80, 150, 150, 156],
  [120, 102, 102, 108],
  [160, 62, 62, 68],
  [200, 32, 32, 36],
  [255, 10, 10, 12]
];

export const PALETTES: Record<PaletteName, Palette> = {
  ember: { ramp: EMBER, edge: 1, backdrop: 'rgba(8,1,0,.8)', text: '#fff', subText: 'rgba(255,240,230,.72)' },
  mono: { ramp: MONO, edge: 0.55, backdrop: 'rgba(9,9,11,.82)', text: '#fafafa', subText: 'rgba(250,250,250,.6)' },
  warm: { ramp: WARM, edge: 0.6, backdrop: 'rgba(10,9,9,.82)', text: '#fafafa', subText: 'rgba(250,245,240,.6)' },
  ink: { ramp: INK, edge: 0.5, backdrop: 'rgba(250,250,250,.8)', text: '#0a0a0a', subText: 'rgba(10,10,10,.6)' }
};
