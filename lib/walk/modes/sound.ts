/** Kept from one view to the next. */
let wanted = false;
export const soundWanted = () => wanted;

/** Small synthesized sounds for the views. Off until asked for. */
export class Sound {
  on = false;
  private context: AudioContext | null = null;
  private out: GainNode | null = null;

  toggle(on: boolean) {
    this.on = wanted = on;
    if (on && !this.context) {
      const c = (this.context = new AudioContext());
      const squeeze = c.createDynamicsCompressor();
      this.out = c.createGain();
      this.out.gain.value = 0.5;
      this.out.connect(squeeze).connect(c.destination);
      // A short echo, so single notes don't sound dry.
      const delay = c.createDelay();
      const back = c.createGain();
      delay.delayTime.value = 0.23;
      back.gain.value = 0.24;
      this.out.connect(back).connect(delay).connect(squeeze);
      delay.connect(back);
    }
    void (on ? this.context?.resume() : this.context?.suspend());
  }

  note(hz: number, loud = 0.2, long = 0.5, type: OscillatorType = 'triangle') {
    const { context: c, out } = this;
    if (!this.on || !c || !out) return;
    const tone = c.createOscillator();
    const level = c.createGain();
    const t = c.currentTime;
    tone.type = type;
    tone.frequency.value = hz;
    level.gain.setValueAtTime(0, t);
    level.gain.linearRampToValueAtTime(loud, t + 0.006);
    level.gain.exponentialRampToValueAtTime(0.0008, t + long);
    tone.connect(level).connect(out);
    tone.start(t);
    tone.stop(t + long + 0.05);
  }
  /** The nth note of a scale with no wrong notes in it. */
  step(n: number, loud = 0.2, long = 0.5, type: OscillatorType = 'triangle') {
    const scale = [0, 2, 4, 7, 9];
    this.note(196 * 2 ** ((scale[((n % 5) + 5) % 5] + 12 * Math.floor(n / 5)) / 12), loud, long, type);
  }
  got = (n: number) => this.step(5 + (n % 10), 0.16, 0.4);
  thud = () => this.note(70, 0.35, 0.18, 'sine');
  win = () => [5, 7, 9, 10].forEach((n, i) => setTimeout(() => this.step(n, 0.2, 0.9), i * 110));

  dispose() {
    void this.context?.close();
    this.context = null;
  }
}
