import type { Frame } from './stage';

/**
 * The curved page's small sounds, from Nuqty's logo picker, synthesized but for the bricks:
 *
 * - `click`: a dry tick, 18 ms. The mouse reaching a raised piece, a new section going by.
 * - `thock`: a low, soft knock. A press, and the page landing flat.
 *
 * - `brick`: one brick set on another, five recorded taps in turn. A run of them as the calendar stands
 *   up, and one for each day the mouse (or a finger) reaches on it.
 *
 * The logo is silent on purpose, lifted and turned: every sound tried there was turned down.
 *
 * On until the visitor turns it off; the choice is remembered. A browser lets a page make sound only
 * once it has been pressed, so opened by a link it is silent until then.
 */

const KEY = 'curve-sound';
const LEVEL = 0.4;
/**
 * The bricks, five taps of each kind, mixed from Kenney's Impact Sounds and Casino Audio (kenney.nl, CC0).
 * `/?curve=1&bricks=toy` (or `clay`) plays another kind, while one is being chosen.
 */
const BRICKS = ['stone', 'toy', 'clay'];
const TAPS = 5;
/** When the bricks land on the calendar's way up, from 0 (lying) to 1 (standing): quick at first, then slower. */
const LAID = Array.from({ length: 15 }, (_, i) => 0.88 * (0.55 * (i / 14) + 0.45 * (i / 14) ** 2));

export class CurveSound {
  on = CurveSound.wanted();
  private ctx: AudioContext | null = null;
  private bus: AudioNode | null = null;
  private pointer = { x: -1, y: -1, moved: false };
  private last: Record<string, number> = {};
  private seen = { link: -1, day: -1, laid: 0, open: 0 };
  private files = CurveSound.bricks();
  private bricks: (AudioBuffer | null)[] = [];
  private tap = 0;

  private static bricks() {
    const asked = new URLSearchParams(window.location.search).get('bricks') ?? '';
    const kind = BRICKS.includes(asked) ? asked : BRICKS[0];
    return Array.from({ length: TAPS }, (_, i) =>
      fetch(`/curve/brick-${kind}-${i + 1}.mp3`)
        .then((file) => (file.ok ? file.arrayBuffer() : null))
        .catch(() => null)
    );
  }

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

  /** `rate` above 1 is a smaller brick. */
  brick(volume: number, rate = 1) {
    const ctx = this.free('brick', 40) ? this.wake() : null;
    // Never the same tap twice running.
    this.tap = (this.tap + 1 + Math.floor(Math.random() * (TAPS - 1))) % TAPS;
    const sound = this.bricks[this.tap];
    if (!ctx || ctx.state !== 'running' || !sound) return;
    const source = ctx.createBufferSource();
    const level = ctx.createGain();
    source.buffer = sound;
    source.playbackRate.value = rate * (0.96 + Math.random() * 0.08);
    level.gain.value = volume;
    source.connect(level).connect(ctx.destination);
    source.start();
  }

  /** Listens to the scene: what is pointed at, and the page bending or lying flat. */
  watch({ hit, wall, open }: Frame) {
    const { seen, pointer } = this;
    if (hit.link !== seen.link && hit.link >= 0 && pointer.moved) this.click(0.06);
    seen.link = hit.link;
    pointer.moved = false;

    if (wall) {
      const laid = wall.standing ? LAID.filter((at) => wall.up > at).length : 0;
      // The last ones are bigger and heavier. One a frame at most, so standing up at once is one brick.
      if (laid > seen.laid) this.brick(laid === LAID.length ? 0.85 : 0.3 + (0.35 * laid) / LAID.length, 1.18 - (0.3 * laid) / LAID.length);
      seen.laid = laid;
      const day = wall.days[wall.hot];
      // A day without contributions is a smaller brick.
      if (day && wall.hot !== seen.day) this.brick(day.count ? 0.42 : 0.24, day.count ? 1.05 - 0.2 * Math.min(1, day.count / 12) : 1.25);
      seen.day = wall.hot;
    }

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
      // Reading a file empties it, and a new sound card reads it again.
      this.files.forEach(async (file, i) => {
        const data = await file;
        const sound = data && (await ctx.decodeAudioData(data.slice(0)).catch(() => null));
        if (ctx === this.ctx) this.bricks[i] = sound;
      });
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
