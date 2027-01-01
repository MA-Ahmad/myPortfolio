/** "2027" as a field of distances: drawn from its outline (Rubik Bold, SIL Open Font License), then measured. */

const OUTLINE =
  'M67 0Q56 0 48.5 -7.5Q41 -15 41 -25V-96Q41 -103 45.0 -117.5Q49 -132 66 -145L170 -247Q250 -308 301.5 -350.5Q353 -393 378.0 -426.0Q403 -459 403 -488Q403 -522 385.5 -544.5Q368 -567 325 -567Q296 -567 277.0 -554.5Q258 -542 247.5 -522.0Q237 -502 233 -481Q229 -468 219.5 -463.0Q210 -458 199 -458H74Q65 -458 59.0 -464.0Q53 -470 53 -479Q54 -527 73.5 -569.5Q93 -612 128.5 -644.0Q164 -676 213.5 -694.5Q263 -713 325 -713Q410 -713 469.5 -685.5Q529 -658 560.0 -609.5Q591 -561 591 -496Q591 -447 569.5 -404.5Q548 -362 508.5 -323.5Q469 -285 415 -244L323 -151H580Q591 -151 598.5 -144.0Q606 -137 606 -126V-25Q606 -15 598.5 -7.5Q591 0 580 0Z M1037.8 10Q965.8 10 913.2 -10.5Q860.8 -31 825.8 -67.0Q790.8 -103 772.8 -151.0Q754.8 -199 751.8 -254Q750.8 -281 750.2 -315.5Q749.8 -350 750.2 -385.5Q750.8 -421 751.8 -449Q754.8 -504 773.2 -551.5Q791.8 -599 827.2 -634.5Q862.8 -670 915.2 -690.0Q967.8 -710 1037.8 -710Q1108.8 -710 1161.2 -690.0Q1213.8 -670 1248.8 -634.5Q1283.8 -599 1302.8 -551.5Q1321.8 -504 1324.8 -449Q1325.8 -421 1326.2 -385.5Q1326.8 -350 1326.2 -315.5Q1325.8 -281 1324.8 -254Q1321.8 -199 1303.2 -151.0Q1284.8 -103 1250.2 -67.0Q1215.8 -31 1163.2 -10.5Q1110.8 10 1037.8 10ZM1037.8 -135Q1089.8 -135 1113.2 -168.5Q1136.8 -202 1137.8 -259Q1139.8 -288 1140.2 -320.0Q1140.8 -352 1140.2 -384.0Q1139.8 -416 1137.8 -443Q1136.8 -498 1113.2 -532.0Q1089.8 -566 1037.8 -567Q986.8 -566 963.2 -532.0Q939.8 -498 937.8 -443Q937.8 -416 937.2 -384.0Q936.8 -352 937.2 -320.0Q937.8 -288 937.8 -259Q939.8 -202 963.8 -168.5Q987.8 -135 1037.8 -135Z M1496.8 0Q1485.8 0 1478.2 -7.5Q1470.8 -15 1470.8 -25V-96Q1470.8 -103 1474.8 -117.5Q1478.8 -132 1495.8 -145L1599.8 -247Q1679.8 -308 1731.2 -350.5Q1782.8 -393 1807.8 -426.0Q1832.8 -459 1832.8 -488Q1832.8 -522 1815.2 -544.5Q1797.8 -567 1754.8 -567Q1725.8 -567 1706.8 -554.5Q1687.8 -542 1677.2 -522.0Q1666.8 -502 1662.8 -481Q1658.8 -468 1649.2 -463.0Q1639.8 -458 1628.8 -458H1503.8Q1494.8 -458 1488.8 -464.0Q1482.8 -470 1482.8 -479Q1483.8 -527 1503.2 -569.5Q1522.8 -612 1558.2 -644.0Q1593.8 -676 1643.2 -694.5Q1692.8 -713 1754.8 -713Q1839.8 -713 1899.2 -685.5Q1958.8 -658 1989.8 -609.5Q2020.8 -561 2020.8 -496Q2020.8 -447 1999.2 -404.5Q1977.8 -362 1938.2 -323.5Q1898.8 -285 1844.8 -244L1752.8 -151H2009.8Q2020.8 -151 2028.2 -144.0Q2035.8 -137 2035.8 -126V-25Q2035.8 -15 2028.2 -7.5Q2020.8 0 2009.8 0Z M2269.5 0Q2260.5 0 2254.5 -6.5Q2248.5 -13 2248.5 -22Q2248.5 -26 2250.5 -31L2481.5 -549H2182.5Q2171.5 -549 2164.0 -556.5Q2156.5 -564 2156.5 -575V-675Q2156.5 -686 2164.0 -693.0Q2171.5 -700 2182.5 -700H2649.5Q2661.5 -700 2668.5 -693.0Q2675.5 -686 2675.5 -675V-586Q2675.5 -571 2672.5 -561.0Q2669.5 -551 2664.5 -541L2433.5 -24Q2430.5 -18 2422.5 -9.0Q2414.5 0 2398.5 0Z';

/** What the field covers, in scene units. */
export const HALF_W = 1.85;
export const HALF_H = 0.8;

// The outline's own units to scene units, and its middle.
const SCALE = 1.085 / 1000;
const MID_X = 1358;
const MID_Y = -351;
/** Dots to a scene unit. */
const DENSITY = 200;
const FAR = 1e12;

/** One line of the exact distance transform (Felzenszwalb and Huttenlocher). */
function transformLine(f: Float64Array, d: Float64Array, v: Int32Array, z: Float64Array, n: number) {
  let k = 0;
  v[0] = 0;
  z[0] = -1e20;
  z[1] = 1e20;
  for (let q = 1; q < n; q++) {
    let s: number;
    do {
      const r = v[k];
      s = (f[q] + q * q - f[r] - r * r) / (2 * (q - r));
    } while (s <= z[k] && --k > -1);
    k++;
    v[k] = q;
    z[k] = s;
    z[k + 1] = 1e20;
  }
  for (let q = 0, j = 0; q < n; q++) {
    while (z[j + 1] < q) j++;
    const r = v[j];
    d[q] = (q - r) * (q - r) + f[r];
  }
}

function transform(grid: Float64Array, w: number, h: number) {
  const n = Math.max(w, h);
  const f = new Float64Array(n);
  const d = new Float64Array(n);
  const v = new Int32Array(n);
  const z = new Float64Array(n + 1);
  for (let x = 0; x < w; x++) {
    for (let y = 0; y < h; y++) f[y] = grid[y * w + x];
    transformLine(f, d, v, z, h);
    for (let y = 0; y < h; y++) grid[y * w + x] = d[y];
  }
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) f[x] = grid[y * w + x];
    transformLine(f, d, v, z, w);
    for (let x = 0; x < w; x++) grid[y * w + x] = Math.sqrt(d[x]);
  }
}

/** How far a point is from the number's edge, in scene units: below zero inside it. `z` is from its middle. */
export type Distance = (x: number, z: number) => number;

export function measureNumber(): Distance {
  const w = Math.round(HALF_W * 2 * DENSITY);
  const h = Math.round(HALF_H * 2 * DENSITY);
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const g = canvas.getContext('2d', { willReadFrequently: true });
  if (!g) return () => 1;
  const s = SCALE * DENSITY;
  g.setTransform(s, 0, 0, s, w / 2 - MID_X * s, h / 2 - MID_Y * s);
  g.fill(new Path2D(OUTLINE));
  const pixels = g.getImageData(0, 0, w, h).data;
  const outside = new Float64Array(w * h);
  const inside = new Float64Array(w * h);
  for (let i = 0; i < w * h; i++) {
    const cover = pixels[i * 4 + 3] / 255;
    outside[i] = cover === 1 ? 0 : cover === 0 ? FAR : Math.max(0, 0.5 - cover) ** 2;
    inside[i] = cover === 0 ? 0 : cover === 1 ? FAR : Math.max(0, cover - 0.5) ** 2;
  }
  transform(outside, w, h);
  transform(inside, w, h);
  const cell = (u: number, n: number) => Math.min(n - 1, Math.max(0, Math.floor(u * n)));
  return (x, z) => {
    const i = cell(0.5 - z / HALF_H / 2, h) * w + cell(0.5 + x / HALF_W / 2, w);
    return (outside[i] - inside[i]) / DENSITY;
  };
}
