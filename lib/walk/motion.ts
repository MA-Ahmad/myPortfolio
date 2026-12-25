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
 * itself follows the target on another one, so speed builds from nothing, makes one even hill and
 * lands softly. All of its state carries over when the target changes: a second press blends into
 * the move under way.
 */
export class Follow {
  value: number;
  velocity = 0;
  target: number;
  private ease: number;
  private lead: number;
  private leadVelocity = 0;
  private rate = 5;

  constructor(value: number) {
    this.value = this.target = this.lead = this.ease = value;
  }

  /** `seconds` is how long the move takes to be 99% done. */
  to(target: number, seconds: number) {
    this.target = target;
    this.rate = 11.6 / seconds;
  }

  jump(value: number) {
    this.value = this.target = this.lead = this.ease = value;
    this.velocity = this.leadVelocity = 0;
  }

  step(dt: number) {
    const w = this.rate;
    for (let left = dt; left > 1e-9; left -= STEP) {
      const h = Math.min(STEP, left);
      this.ease += (this.target - this.ease) * w * h;
      this.leadVelocity += (w * w * (this.ease - this.lead) - 2 * w * this.leadVelocity) * h;
      this.lead += this.leadVelocity * h;
      this.velocity += (w * w * (this.lead - this.value) - 2 * w * this.velocity) * h;
      this.value += this.velocity * h;
    }
    if (Math.abs(this.target - this.value) < 2e-5 && Math.abs(this.velocity) < 2e-5) this.jump(this.target);
  }
}

/** Seconds for a move: 1.9 to the next stop, longer for further ones, never over 2.8. */
export const moveTime = (stops: number) => clamp(1.9 + (Math.abs(stops) - 1) * 0.2, 1.9, 2.8);
