/** The sparkler's sound: a recorded crackle that runs on, and single recordings for a burst. */

const FILES = ['sparkle', 'burst1', 'burst2'] as const;
type Name = (typeof FILES)[number];

const VOLUME = 0.9;
const CRACKLE = 0.42;

export class Sound {
  private ac: AudioContext | null = null;
  private out: GainNode | null = null;
  private crackle: GainNode | null = null;
  private takes = new Map<Name, AudioBuffer>();
  private on = false;

  constructor(private assets: string) {}

  /** Call from a press: browsers only let sound start from one. */
  setOn(on: boolean) {
    this.on = on;
    if (on) this.start();
    if (this.ac && this.out) this.out.gain.setTargetAtTime(on ? VOLUME : 0, this.ac.currentTime, 0.08);
  }

  private start() {
    if (this.ac) {
      void this.ac.resume();
      return;
    }
    const ac = (this.ac = new AudioContext());
    const out = (this.out = ac.createGain());
    out.gain.value = 0;
    out.connect(ac.createDynamicsCompressor()).connect(ac.destination);
    for (const name of FILES) {
      void fetch(`${this.assets}${name}.mp3`)
        .then((res) => res.arrayBuffer())
        .then((data) => ac.decodeAudioData(data))
        .then((take) => {
          this.takes.set(name, take);
          if (name === 'sparkle') this.startCrackle(ac, out, take);
        })
        // A recording that can't be read only means one less sound.
        .catch(() => {});
    }
  }

  private startCrackle(ac: AudioContext, out: GainNode, take: AudioBuffer) {
    const source = ac.createBufferSource();
    const gain = (this.crackle = ac.createGain());
    source.buffer = take;
    source.loop = true;
    source.loopStart = 0.05;
    source.loopEnd = take.duration - 0.05;
    gain.gain.value = 0;
    source.connect(gain).connect(out);
    source.start();
  }

  /** How loud the crackle is, 0 to 1. */
  level(k: number) {
    if (this.ac && this.crackle) this.crackle.gain.setTargetAtTime(CRACKLE * k, this.ac.currentTime, 0.15);
  }

  private play(name: Name, volume: number, rate: number, pan: number) {
    const take = this.takes.get(name);
    if (!this.on || !this.ac || !this.out || !take) return;
    const source = this.ac.createBufferSource();
    const gain = this.ac.createGain();
    const side = this.ac.createStereoPanner();
    source.buffer = take;
    source.playbackRate.value = rate;
    gain.gain.value = volume;
    side.pan.value = Math.max(-0.7, Math.min(0.7, pan));
    source.connect(gain).connect(side).connect(this.out);
    source.start();
  }

  /** `x` is where it burst, from the middle of the number. */
  burst(x: number) {
    this.play(Math.random() < 0.5 ? 'burst1' : 'burst2', 0.6, 0.95 + Math.random() * 0.15, x * 0.4);
  }

  dispose() {
    void this.ac?.close();
    this.ac = null;
  }
}
