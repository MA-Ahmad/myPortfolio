/**
 * The curved page's one sound: a dry tick, 18 ms, as the wires from the section list move to another
 * section. Synthesized, after Nuqty's logo picker, so there is nothing to download.
 *
 * Everything else is silent on purpose. Knocks, ticks under the mouse, and many sounds for the calendar
 * and the logo were tried and turned down.
 *
 * On until the visitor turns it off; the choice is remembered. A browser lets a page make sound only
 * once it has been pressed, so opened by a link it is silent until then.
 */

const KEY = 'curve-sound';
const LENGTH = 0.018;
const VOLUME = 0.09;
const LEVEL = 0.4;

export class CurveSound {
  on = CurveSound.wanted();
  private ctx: AudioContext | null = null;
  private bus: AudioNode | null = null;
  private last = -Infinity;

  static wanted() {
    try {
      return window.localStorage.getItem(KEY) !== 'off';
    } catch {
      return true;
    }
  }

  set(on: boolean) {
    this.on = on;
    if (on) this.wake();
    try {
      window.localStorage.setItem(KEY, on ? 'on' : 'off');
    } catch {
      // Not remembered, then.
    }
  }

  /** Gets the sound card ready on a press, so the first tick is not late. */
  wake() {
    if (!this.on || navigator.userActivation?.hasBeenActive === false) return;
    try {
      if (!this.ctx) {
        this.ctx = new AudioContext();
        // The compressor is part of how the tick sounds.
        this.bus = this.ctx.createDynamicsCompressor();
        const level = this.ctx.createGain();
        level.gain.value = LEVEL;
        this.bus.connect(level).connect(this.ctx.destination);
      }
      if (this.ctx.state !== 'running') void this.ctx.resume().catch(() => {});
    } catch {
      this.on = false;
    }
  }

  tick() {
    const now = performance.now();
    if (!this.on || now - this.last < 55) return;
    this.wake();
    const { ctx, bus } = this;
    if (ctx?.state !== 'running' || !bus) return;
    this.last = now;
    const at = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(1900, at);
    osc.frequency.exponentialRampToValueAtTime(900, at + LENGTH);
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(VOLUME, at + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + LENGTH);
    osc.connect(gain).connect(bus);
    osc.start(at);
    osc.stop(at + LENGTH + 0.02);
  }

  dispose() {
    void this.ctx?.close();
    this.ctx = this.bus = null;
  }
}
