// layout.ts: where the blossom's petals sit (picker.tsx), at rest and with one hovered.
//
// At rest: twelve petals on the outer ring, six on the inner ring between them, one in the centre, each just
// overlapping its neighbours (a rosette). With a petal hovered, a fisheye in the manner of the macOS Dock: the hovered
// petal grows to GROW times outward from its inner edge, and the petals round it give way, pushed a little away
// from it, the nearest most (see layout). A pure function of which petal is hovered, so
// BlossomPicker springs each petal to it.

// (the rings sit close enough that the petals leave no gap between them anywhere, and the disc fits round them)
export const SIZE = 138;
export const C = SIZE / 2;
export const OUTER_R = 43;
export const INNER_R = 23;
/** each ring's petal diameter (px) */
export const DIAMETER = { outer: 30, inner: 28, centre: 30 } as const;
/** how much the hovered petal grows (from its inner edge, so outward: BlossomPicker sets the origin) */
export const GROW = 1.15;

export type Ring = 'outer' | 'inner' | 'centre';
export type Slot = { ring: Ring; x: number; y: number; angle: number; radius: number };
export type Place = { x: number; y: number; scale: number };

/** the rest layout: the centre, then the inner ring, then the outer ring, both clockwise from twelve o'clock */
export function restSlots(outer: number, inner: number): Slot[] {
  const at = (ring: Ring, radius: number, angle: number): Slot => ({
    ring,
    radius,
    angle,
    x: Math.sin(angle) * radius,
    y: -Math.cos(angle) * radius
  });
  return [
    at('centre', 0, 0),
    // (the inner ring behind every second outer petal: so placed, the three rings close every gap)
    ...Array.from({ length: inner }, (_, k) => at('inner', INNER_R, (k / inner) * Math.PI * 2)),
    ...Array.from({ length: outer }, (_, k) => at('outer', OUTER_R, (k / outer) * Math.PI * 2))
  ];
}

/**
 * How far (px) the petals round the hovered one give way, pushed straight away from it, by how near they are: those
 * touching it, those touching them, and the ones beyond. Measured from the reference recording (17%, 8% and 2% of a
 * petal's width, with an outer petal hovered).
 */
const PUSH = [5.2, 2.4, 0.65];
/**
 * An outer petal gives way only along its ring (sideways), and draws in toward the centre as it does (px, by nearness,
 * like PUSH): the seam between two inner petals lies just under an outer one's inner edge, so sliding it sideways, or
 * outward, would uncover the disc there.
 */
const OUTER_DRAW = [3.3, 2, 0];
/**
 * How much of that the petals do, by which petal is hovered: an outer one in front of an inner petal, an outer one
 * between two, an inner one, the centre. (The reference's hovered petal grows more than ours and fills the room its
 * neighbours leave; these are as far as each can go here without opening a gap anywhere in the rosette.)
 */
const GIVE = { front: 0.7, between: 0.7, inner: 0.35, centre: 0.4 } as const;

/**
 * Every petal's place with petal `hovered` (an index into `slots`, or null) magnified: x and y (px from the disc's
 * centre) and scale.
 *
 * The hovered petal grows to GROW times from its inner edge, so outward, keeping its place in the stacking
 * (BlossomPicker): a petal under another stays under it, so it shows more only as it grows outward. The petals round it
 * give way, as in the reference: each is pushed straight away from the hovered petal, those touching it most, the ones
 * touching those less, and the next ones a little (PUSH), so the inner petal behind a hovered outer one, and the
 * centre, move back toward the far side, and its outer neighbours slide aside along the ring, drawing in a little as
 * they do (OUTER_DRAW). An outer petal hovered between two inner ones leaves those two where they are: its inner edge
 * lies on the seam between them.
 */
export function layout(slots: Slot[], hovered: number | null): Place[] {
  const rest = slots.map((s) => ({ x: s.x, y: s.y, scale: 1 }));
  if (hovered === null) return rest;
  const h = slots[hovered];
  const touch = (a: Slot, b: Slot) =>
    Math.hypot(a.x - b.x, a.y - b.y) < (DIAMETER[a.ring] + DIAMETER[b.ring]) / 2 - 0.5;
  // how near each petal is: touching the hovered one (0), touching those (1), touching those in turn (2)
  const near: number[] = slots.map((s, i) => (i !== hovered && touch(s, h) ? 0 : -1));
  for (const n of [1, 2]) {
    slots.forEach((s, i) => {
      if (i !== hovered && near[i] < 0 && slots.some((t, j) => near[j] === n - 1 && touch(s, t)))
        near[i] = n;
    });
  }
  const front =
    h.ring === 'outer' &&
    slots.some((t) => t.ring === 'inner' && Math.abs(t.angle - h.angle) < 1e-6);
  const give = GIVE[h.ring === 'outer' ? (front ? 'front' : 'between') : h.ring];
  return slots.map((s, i) => {
    if (i === hovered) return { x: s.x, y: s.y, scale: GROW };
    const n = near[i];
    if (n < 0 || (h.ring === 'outer' && !front && s.ring === 'inner' && n === 0)) return rest[i];
    // (straight away from the hovered petal)
    const d = Math.hypot(s.x - h.x, s.y - h.y);
    let dx = ((s.x - h.x) / d) * PUSH[n];
    let dy = ((s.y - h.y) / d) * PUSH[n];
    if (s.ring === 'outer') {
      // (only along the ring, and drawn in)
      const ux = Math.sin(s.angle);
      const uy = -Math.cos(s.angle);
      const along = -dx * uy + dy * ux;
      dx = -uy * along - ux * OUTER_DRAW[n];
      dy = ux * along - uy * OUTER_DRAW[n];
    }
    return { x: s.x + dx * give, y: s.y + dy * give, scale: 1 };
  });
}
