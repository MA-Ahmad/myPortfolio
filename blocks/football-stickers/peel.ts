import { CLUBS, type Club } from './clubs';

/**
 * The peel: a sticker folded over along a straight line that travels across it, and the springs
 * that move the line. Lengths are in sticker units, measured from the sticker's centre.
 */

export type Vec = { x: number; y: number };

/** Width of the white die-cut edge around the crest. */
export const EDGE = 3.4;
/** Side of the square each sticker is drawn in. */
export const BOX = 54;

export type StickerShape = {
  club: Club;
  /** Corners of the outline, to measure how far the sticker reaches in any direction. */
  rim: Vec[];
};

const buildShape = (club: Club): StickerShape => ({
  club,
  rim: club.outline.split(' ').map((point) => {
    const [x, y] = point.split(',').map(Number);
    return { x, y };
  })
});

export const SHAPES: StickerShape[] = CLUBS.map(buildShape);
export const shapeOf = (id: string) => SHAPES.find((shape) => shape.club.id === id)!;

/** How far the sticker, edge included, reaches along `n`: from `lo` to `hi`. */
export function span(shape: StickerShape, n: Vec) {
  let lo = Infinity;
  let hi = -Infinity;
  for (const p of shape.rim) {
    const along = p.x * n.x + p.y * n.y;
    if (along < lo) lo = along;
    if (along > hi) hi = along;
  }
  return { lo: lo - EDGE, hi: hi + EDGE };
}

/** The parts of a sticker's drawing that a peel moves. */
export type PeelParts = {
  front: SVGGElement;
  flap: SVGGElement;
  flapSheet: SVGGElement;
  frontClip: SVGPathElement;
  flapClip: SVGPathElement;
  shade: SVGLinearGradientElement;
  frontClipId: string;
};

/**
 * Draws a sticker peeled by `reach` (0 stuck down, 1 all the way over). `n` is the way the flap
 * travels: the fold line lies square to it, what it has passed is lifted, and the flap is that part
 * mirrored over the line, showing its back.
 */
function drawPeel(parts: PeelParts, shape: StickerShape, n: Vec, reach: number) {
  if (reach < 0.004) {
    parts.front.removeAttribute('clip-path');
    parts.flap.setAttribute('visibility', 'hidden');
    return;
  }
  const { lo, hi } = span(shape, n);
  const s = lo + reach * (hi - lo);
  const far = BOX * 2;
  const at = (along: number, across: number) =>
    `${(n.x * along - n.y * across).toFixed(2)} ${(n.y * along + n.x * across).toFixed(2)}`;
  const ahead = `M${at(s, -far)}L${at(s, far)}L${at(s + far, far)}L${at(s + far, -far)}z`;
  parts.frontClip.setAttribute('d', ahead);
  parts.flapClip.setAttribute('d', ahead);
  parts.front.setAttribute('clip-path', `url(#${parts.frontClipId})`);
  const cross = -2 * n.x * n.y;
  parts.flapSheet.setAttribute(
    'transform',
    `matrix(${1 - 2 * n.x * n.x} ${cross} ${cross} ${1 - 2 * n.y * n.y} ${2 * s * n.x} ${2 * s * n.y})`
  );
  // The shading is drawn before the mirroring, so it runs back from the fold.
  const depth = Math.max(6, s - lo);
  parts.shade.setAttribute('x1', String(n.x * s));
  parts.shade.setAttribute('y1', String(n.y * s));
  parts.shade.setAttribute('x2', String(n.x * (s - depth)));
  parts.shade.setAttribute('y2', String(n.y * (s - depth)));
  parts.flap.setAttribute('visibility', 'visible');
}

/** Where a sticker comes free: its centre has been carried 2 × `hi` along `n`, and it is face down. */
export type Detached = { n: Vec; hi: number };

type Mode = 'rest' | 'hover' | 'held' | 'tearing';

const HOVER_REACH = 0.16;
const HELD_REACH = 0.22;
/** A pull of this many sticker widths, past the curl a press gives it, takes it off. */
const PULL = 0.85;
/** From here on the last of the glue gives way on its own. */
const LET_GO = 0.92;

/** One sticker's peel: curls its corner on hover, follows a pull, and tears off when pulled far enough. */
export class Peeler {
  /** Never curl unasked: for reduced motion. */
  still = false;
  private mode: Mode = 'rest';
  private angle = 0;
  private aim = 0;
  private reach = 0;
  private velocity = 0;
  private target = 0;
  private raf = 0;
  private last = 0;

  constructor(
    private parts: PeelParts,
    private shape: StickerShape,
    /** The glue has let go and the whole sticker is coming off. */
    private onTear: () => void,
    private onDetach: (detached: Detached) => void
  ) {}

  /** The pointer came in at `from`: the corner nearest to it lifts. */
  hover(from: Vec) {
    if (this.mode !== 'rest' || this.still) return;
    this.mode = 'hover';
    if (this.reach < 0.03) {
      // A corner, leaning a little toward where the pointer is.
      const corner = { x: Math.sign(from.x || 1) + from.x / BOX, y: Math.sign(from.y || 1) + from.y / BOX };
      this.angle = this.aim = Math.atan2(-corner.y, -corner.x);
    }
    this.target = HOVER_REACH;
    this.run();
  }

  leave() {
    if (this.mode === 'hover') this.settle();
  }

  press() {
    this.mode = 'held';
    this.target = this.still ? 0 : HELD_REACH;
    this.run();
  }

  /** Pulled by `pull` since the press: the side it is pulled away from lifts and folds over. */
  drag(pull: Vec) {
    if (this.mode !== 'held') return;
    const distance = Math.hypot(pull.x, pull.y);
    if (distance < 2) return;
    this.aim = Math.atan2(pull.y, pull.x);
    if (this.reach < 0.03) this.angle = this.aim;
    const n = { x: pull.x / distance, y: pull.y / distance };
    const { lo, hi } = span(this.shape, n);
    this.target = Math.min(1, HELD_REACH + (distance / (hi - lo) / PULL) * (1 - HELD_REACH));
    if (this.target >= LET_GO) this.tear(n);
    else this.run();
  }

  /** Takes the whole sticker off, folding it over toward `n`. */
  tear(n: Vec) {
    if (this.mode !== 'tearing') this.onTear();
    this.mode = 'tearing';
    this.aim = Math.atan2(n.y, n.x);
    if (this.reach < 0.03) this.angle = this.aim;
    this.velocity = Math.max(this.velocity, 3);
    this.run();
  }

  /** Let go before it came free: it lies back down. */
  settle() {
    if (this.mode === 'tearing') return;
    this.mode = 'rest';
    this.target = 0;
    this.run();
  }

  get tearing() {
    return this.mode === 'tearing';
  }

  destroy() {
    cancelAnimationFrame(this.raf);
  }

  private run() {
    if (this.raf) return;
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.frame);
  }

  private frame = (now: number) => {
    this.raf = 0;
    const dt = Math.min(0.032, Math.max(0.001, (now - this.last) / 1000));
    this.last = now;
    const before = this.reach;

    // The fold swings round to the way it is being pulled, by the shorter way.
    const turn = Math.atan2(Math.sin(this.aim - this.angle), Math.cos(this.aim - this.angle));
    this.angle += turn * (1 - Math.exp(-dt * 26));

    if (this.mode === 'tearing') {
      // Glue gives way faster the less of it is left.
      this.velocity = Math.min(13, this.velocity + 70 * dt);
      this.reach += this.velocity * dt;
    } else if (this.mode === 'held') {
      this.reach += (this.target - this.reach) * (1 - Math.exp(-dt * 24));
      this.velocity = (this.reach - before) / dt;
    } else {
      this.velocity += ((this.target - this.reach) * 210 - this.velocity * 25) * dt;
      this.reach = Math.max(0, this.reach + this.velocity * dt);
    }

    const n = { x: Math.cos(this.angle), y: Math.sin(this.angle) };
    if (this.mode === 'tearing' && this.reach >= 1) {
      const { hi } = span(this.shape, n);
      this.mode = 'rest';
      this.reach = this.target = this.velocity = 0;
      this.onDetach({ n, hi });
      drawPeel(this.parts, this.shape, n, 0);
      return;
    }
    const settled =
      this.mode !== 'tearing' &&
      Math.abs(this.target - this.reach) < 0.002 &&
      Math.abs(this.velocity) < 0.02 &&
      Math.abs(turn) < 0.01;
    if (settled) {
      this.reach = this.target;
      this.velocity = 0;
    }
    drawPeel(this.parts, this.shape, n, this.reach);
    if (!settled) this.raf = requestAnimationFrame(this.frame);
  };
}
