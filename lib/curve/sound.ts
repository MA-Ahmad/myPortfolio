import { type Opening, type Riser, playOpening, roomOf } from './opening';
import type { Frame } from './stage';

/**
 * The curved page's small sounds, the three of Nuqty's logo picker, synthesized so there is nothing to
 * download, and one long soft one for the calendar and the logo on their way (`opening.ts`):
 *
 * - `click`: a dry tick, 18 ms. The mouse reaching a raised piece, a new section going by, the logo
 *   passing a notch as it turns.
 * - `thock`: a low, soft knock. A press, and the page landing flat.
 * - `note`: a pentatonic pluck, so any run of them is in tune, for the days of the standing calendar (a
 *   day without contributions is a shorter, falling note).
 *
 * On until the visitor turns it off; the choice is remembered. A browser lets a page make sound only
 * once it has been pressed, so opened by a link it is silent until then.
 */

const KEY = 'curve-sound';
const LEVEL = 0.4;
const PENTA = [0, 2, 4, 7, 9];
/** How far the logo turns from one notch to the next. */
const NOTCH = Math.PI / 8;
/** How long the calendar and the logo are on their way, up and down, as in `wall.ts` and `logo.ts`. */
const MOVES: Record<Riser, [number, number]> = { wall: [1.7, 1.25], logo: [1.3, 1.05] };

export class CurveSound {
  on = CurveSound.wanted();
  private ctx: AudioContext | null = null;
  private bus: AudioNode | null = null;
  private pointer = { x: -1, y: -1, moved: false };
  private last: Record<string, number> = {};
  private seen = { link: -1, day: -1, wall: false, logo: false, open: 0, notch: 0 };
  /** The way to the speakers for the long sounds: no compressor, a little room. */
  private air: AudioNode | null = null;
  private hush = () => {};
  style: Opening = 'air';

  constructor(private reduced = false) {}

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
    if (on) this.note(9);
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

  /** `step` counts up the scale from 0, an A. */
  note(step: number, full = true, volume = 1) {
    if (!this.free('note', 45)) return;
    const f = 220 * 2 ** ((12 * Math.floor(step / 5) + PENTA[step % 5]) / 12);
    if (!full) return this.blip(f, 0.2, 0.25 * volume, 'sine', f * 0.7);
    this.blip(f, 0.5, 0.4 * volume, 'triangle');
    this.blip(f * 4, 0.05, 0.06 * volume);
  }

  /** Listens to the scene: what is pointed at, and what is on its way up or down. */
  watch({ hit, wall, logo, open }: Frame) {
    const { seen, pointer } = this;
    if (hit.link !== seen.link && hit.link >= 0 && pointer.moved) this.click(0.06);
    seen.link = hit.link;
    pointer.moved = false;

    if (wall) {
      const day = wall.days[wall.hot];
      if (day && wall.hot !== seen.day) {
        const across = Math.min(8, Math.floor((day.u / wall.width + 0.5) * 9));
        this.note(Math.max(0, across) + Math.min(8, Math.max(0, Math.floor((day.v / wall.height) * 9))), day.count > 0, 0.6);
      }
      seen.day = wall.hot;
      if (wall.standing !== seen.wall && open > 0.5) this.opening('wall', wall.standing);
      seen.wall = wall.standing;
    }

    if (logo) {
      if (logo.held !== seen.logo && open > 0.5) this.opening('logo', logo.held);
      seen.logo = logo.held;
      const notch = Math.round(logo.angle / NOTCH);
      if (notch !== seen.notch && logo.held && logo.turned) this.click(0.09);
      seen.notch = notch;
    }

    // Leaving the flat page, and flat again.
    if ((open > 0) !== (seen.open > 0)) this.thock(0.3);
    seen.open = open;
  }

  /** The one long sound of the calendar or the logo setting off, up or down. */
  opening(what: Riser, up: boolean) {
    this.hush();
    const ctx = this.on ? this.wake() : null;
    if (!ctx || !this.air) return;
    if (ctx.state !== 'running') {
      const asked = performance.now();
      ctx.resume().then(
        () => performance.now() - asked < 300 && ctx === this.ctx && ctx.state === 'running' && this.opening(what, up),
        () => {}
      );
      return;
    }
    this.hush = playOpening(ctx, this.air, this.style, what, up, this.reduced ? 0.5 : MOVES[what][up ? 0 : 1]);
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
      const air = ctx.createGain();
      const wet = ctx.createGain();
      wet.gain.value = 0.22;
      air.connect(ctx.destination);
      air.connect(roomOf(ctx)).connect(wet).connect(ctx.destination);
      this.air = air;
      this.ctx = ctx;
    } catch {
      this.on = false;
    }
    return this.ctx;
  }

  dispose() {
    void this.ctx?.close();
    this.ctx = this.bus = this.air = null;
  }
}
