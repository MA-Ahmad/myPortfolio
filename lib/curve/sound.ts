import type { Frame } from './stage';

/**
 * The curved page's small sounds, from Nuqty's logo picker, synthesized so there is nothing to download:
 *
 * - `click`: a dry tick, 18 ms. The mouse reaching a raised piece, a new section going by.
 * - `thock`: a low, soft knock. A press, and the page landing flat.
 *
 * The standing calendar and the lifted logo are silent on purpose: rising, being turned, and the days
 * under the mouse. Every sound tried there was turned down.
 *
 * On until the visitor turns it off; the choice is remembered. A browser lets a page make sound only
 * once it has been pressed, so opened by a link it is silent until then.
 */

const KEY = 'curve-sound';
const LEVEL = 0.4;

export class CurveSound {
  on = CurveSound.wanted();
  private ctx: AudioContext | null = null;
  private bus: AudioNode | null = null;
  private pointer = { x: -1, y: -1, moved: false };
  private last: Record<string, number> = {};
  private seen = { link: -1, open: 0 };

  static wanted() {
    try {
      return window.localStorage.getItem(KEY) !== 'off';
    } catch {
      return true;
    }
  }

  set(on: boolean) {
    this.on = on;
    try {
      window.localStorage.setItem(KEY, on ? 'on' : 'off');
    } catch {
      // Not remembered, then.
    }
    // A pluck, to say it is on.
    if (on) this.blip(830.6, 0.5, 0.4, 'triangle');
  }

  /** The mouse moved: only then does what comes under it tick, not when the sheet runs by below. */
  pointed({ x, y }: { x: number; y: number }) {
    // Browsers also send a move from the same spot when a page scrolls.
    if (x !== this.pointer.x || y !== this.pointer.y) this.pointer = { x, y, moved: true };
  }

  click(volume = 0.12) {
    if (this.free('click', 55)) this.blip(1900, 0.018, volume, 'square', 900);
  }

  thock(volume = 0.4) {
    if (this.free('thock', 70)) this.blip(190, 0.07, volume, 'triangle', 90);
  }

  /** Listens to the scene: what is pointed at, and the page bending or lying flat. */
  watch({ hit, open }: Frame) {
    const { seen, pointer } = this;
    if (hit.link !== seen.link && hit.link >= 0 && pointer.moved) this.click(0.06);
    seen.link = hit.link;
    pointer.moved = false;

    // Leaving the flat page, and flat again.
    if ((open > 0) !== (seen.open > 0)) this.thock(0.3);
    seen.open = open;
  }

  private free(kind: string, gap: number) {
    const now = performance.now();
    if (!this.on || now - (this.last[kind] ?? -Infinity) < gap) return false;
    this.last[kind] = now;
    return true;
  }

  private blip(from: number, length: number, volume: number, type: OscillatorType = 'sine', to = from) {
    const ctx = this.wake();
    if (!ctx || !this.bus) return;
    if (ctx.state !== 'running') {
      // Just pressed for the first time: it starts within a moment, or this sound is dropped.
      const asked = performance.now();
      ctx.resume().then(
        () => performance.now() - asked < 150 && ctx === this.ctx && ctx.state === 'running' && this.blip(from, length, volume, type, to),
        () => {}
      );
      return;
    }
    const at = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(from, at);
    osc.frequency.exponentialRampToValueAtTime(to, at + length);
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(volume, at + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
    osc.connect(gain).connect(this.bus);
    osc.start(at);
    osc.stop(at + length + 0.02);
  }

  /** The sound card, asked for only once the page has been pressed. */
  private wake() {
    if (this.ctx || navigator.userActivation?.hasBeenActive === false) return this.ctx;
    try {
      const ctx = new AudioContext();
      const bus = ctx.createDynamicsCompressor();
      const level = ctx.createGain();
      level.gain.value = LEVEL;
      bus.connect(level).connect(ctx.destination);
      this.bus = bus;
      this.ctx = ctx;
    } catch {
      this.on = false;
    }
    return this.ctx;
  }

  dispose() {
    void this.ctx?.close();
    this.ctx = this.bus = null;
  }
}
