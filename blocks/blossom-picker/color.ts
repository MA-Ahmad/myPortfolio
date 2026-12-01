// color.ts: the picker's colours. Each petal's seven shades, from palest to deepest, worked out in OKLCH so every step
// looks an even step lighter or darker and keeps its hue; the centre's family runs white, through greys, to its ink.

/** shades per colour, and which one is the colour itself */
export const SHADES = 7;
export const BASE_SHADE = 3;
export const SHADE_NAMES = ['Palest', 'Paler', 'Light', '', 'Deep', 'Deeper', 'Deepest'];
export const GREY_NAMES = [
  'White',
  'Palest grey',
  'Pale grey',
  'Grey',
  'Dark grey',
  'Darkest grey'
];

export type Swatch = { hex: string; name: string };
export type Palette = {
  /** twelve full colours, clockwise from twelve o'clock round the hue wheel */
  outer: Swatch[];
  /** six soft tints, clockwise from twelve o'clock (each sits behind every second outer petal) */
  inner: Swatch[];
  /** the centre: shown as `face` (white), picks `ink` (the default), and its bar runs white → greys → ink */
  centre: { face: string; ink: string; name: string };
};

/** The palette the picker was designed with. */
export const DEFAULT_PALETTE: Palette = {
  outer: [
    { hex: '#f2c94c', name: 'Sun' },
    { hex: '#f2994a', name: 'Tangerine' },
    { hex: '#e5533d', name: 'Tomato' },
    { hex: '#ef6aa8', name: 'Rose' },
    { hex: '#d64fc0', name: 'Fuchsia' },
    { hex: '#8e5cd9', name: 'Grape' },
    { hex: '#5b5bd6', name: 'Indigo' },
    { hex: '#3a86ff', name: 'Sky' },
    { hex: '#22b5d9', name: 'Cyan' },
    { hex: '#2a9d8f', name: 'Teal' },
    { hex: '#3fa66b', name: 'Leaf' },
    { hex: '#a3c94a', name: 'Lime' }
  ],
  inner: [
    { hex: '#fff0a8', name: 'Butter' },
    { hex: '#ffc4a3', name: 'Peach' },
    { hex: '#ffc8dd', name: 'Blush' },
    { hex: '#c9b6f2', name: 'Lilac' },
    { hex: '#bcd7ff', name: 'Mist' },
    { hex: '#a8e6cf', name: 'Mint' }
  ],
  centre: { face: '#f4f1ea', ink: '#111111', name: 'Ink' }
};

const toLin = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toGam = (c: number) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);

export function hexToOklch(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => toLin(v / 255));
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return { L, C: Math.hypot(A, B), H: Math.atan2(B, A) };
}

export function oklchToHex(L: number, C: number, H: number) {
  // (chroma eased down until the colour fits on screen)
  for (let c = C, i = 0; i < 30; i++, c *= 0.92) {
    const a = c * Math.cos(H);
    const b = c * Math.sin(H);
    const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
    const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
    const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
    const rgb = [
      4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
      -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
      -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s
    ];
    if (rgb.every((v) => v >= -0.001 && v <= 1.001) || i === 29)
      return (
        '#' +
        rgb
          .map((v) =>
            Math.round(Math.min(1, Math.max(0, toGam(Math.min(1, Math.max(0, v))))) * 255)
              .toString(16)
              .padStart(2, '0')
          )
          .join('')
      );
  }
  return '#000000';
}

/** shade k (0 palest .. 6 deepest; 3 is the colour itself) of a colour */
export function shadeHex(hex: string, k: number) {
  if (k === BASE_SHADE) return hex.toLowerCase();
  const { L, C, H } = hexToOklch(hex);
  const t = (k - BASE_SHADE) / BASE_SHADE;
  if (t < 0) return oklchToHex(L + (0.97 - L) * -t * 0.82, C * (1 + t * 0.7), H);
  return oklchToHex(L + (0.22 - L) * t * 0.78, C * (1 - t * 0.25), H);
}

/** `t` of the way from one colour to another, through OKLCH (the shade bar's thumb between two shades) */
export function mixHex(a: string, b: string, t: number) {
  const p = hexToOklch(a);
  const q = hexToOklch(b);
  let dh = q.H - p.H;
  if (dh > Math.PI) dh -= 2 * Math.PI;
  if (dh < -Math.PI) dh += 2 * Math.PI;
  return oklchToHex(p.L + (q.L - p.L) * t, p.C + (q.C - p.C) * t, p.H + dh * t);
}

/** a colour's seven shades, palest to deepest, with their names */
export function shadeFamily(s: Swatch): Swatch[] {
  return Array.from({ length: SHADES }, (_, k) => ({
    hex: shadeHex(s.hex, k),
    name: k === BASE_SHADE ? s.name : `${SHADE_NAMES[k]} ${s.name.toLowerCase()}`
  }));
}

/** the centre's family: white, five greys, then its ink (the deepest, its own place) */
export function greyFamily(c: Palette['centre']): Swatch[] {
  return [
    ...GREY_NAMES.map((name, k) => ({
      name,
      hex: k ? mixHex('#fbfaf7', '#1d1c1a', k / 6) : '#fbfaf7'
    })),
    { hex: c.ink.toLowerCase(), name: c.name }
  ];
}
