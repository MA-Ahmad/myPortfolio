export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const smooth = (v: number) => {
  const k = clamp(v);
  return k * k * (3 - 2 * k);
};
/** Moves `from` towards `to` by the same share per second at any frame rate. */
export const damp = (from: number, to: number, rate: number, dt: number) => lerp(to, from, Math.exp(-rate * dt));

const STEP = 1 / 480;

/**
 * Follows a target that can change at any moment. A critically damped spring chases a point that
 * itself eases to the target, so speed starts from nothing, makes one hill and lands softly. All
 * of its state carries over when the target changes: a second press blends into the move under way.
 */
export class Follow {
  value: number;
  velocity = 0;
  target: number;
  private lead: number;
  private rate = 5;

  constructor(value: number) {
    this.value = this.target = this.lead = value;
  }

  /** `seconds` is how long the move takes to be 99% done. */
  to(target: number, seconds: number) {
    this.target = target;
    this.rate = 8.4 / seconds;
  }

  jump(value: number) {
    this.value = this.target = this.lead = value;
    this.velocity = 0;
  }

  step(dt: number) {
    const w = this.rate;
    for (let left = dt; left > 1e-9; left -= STEP) {
      const h = Math.min(STEP, left);
      this.lead += (this.target - this.lead) * w * h;
      this.velocity += (w * w * (this.lead - this.value) - 2 * w * this.velocity) * h;
      this.value += this.velocity * h;
    }
    if (Math.abs(this.target - this.value) < 2e-5 && Math.abs(this.velocity) < 2e-5) this.jump(this.target);
  }
}

/** Seconds for a move: 1.6 to the next stop, longer for further ones, never over 2.8. */
export const moveTime = (stops: number) => clamp(1.6 + (Math.abs(stops) - 1) * 0.2, 1.6, 2.8);
