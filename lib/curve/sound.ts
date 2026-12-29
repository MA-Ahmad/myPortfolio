import type { Frame } from './stage';

/**
 * The curved page's small sounds, the three of Nuqty's logo picker, synthesized so there is nothing to
 * download, and a recorded pair for the calendar and the logo setting off, up and down (`MOVES`):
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
/** A soft rise and its way back: maximize_008 and minimize_008 of Kenney's Interface Sounds (kenney.nl, CC0). */
const MOVES = ['/curve/rise.mp3', '/curve/settle.mp3'];
const MOVE_LEVEL = 0.23;

export class CurveSound {
  on = CurveSound.wanted();
  private ctx: AudioContext | null = null;
  private bus: AudioNode | null = null;
  private pointer = { x: -1, y: -1, moved: false };
  private last: Record<string, number> = {};
  private seen = { link: -1, day: -1, wall: false, logo: false, open: 0, notch: 0 };
  /** Fetched with the page, read once there is a sound card. */
  private files = MOVES.map((url) => fetch(url).then((file) => (file.ok ? file.arrayBuffer() : null)).catch(() => null));
  private moves: Promise<AudioBuffer | null>[] | null = null;
  private moving: AudioBufferSourceNode | null = null;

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
      if (wall.standing !== seen.wall && open > 0.5) void this.move(wall.standing);
      seen.wall = wall.standing;
    }

    if (logo) {
      if (logo.held !== seen.logo && open > 0.5) void this.move(logo.held);
      seen.logo = logo.held;
      const notch = Math.round(logo.angle / NOTCH);
      if (notch !== seen.notch && logo.held && logo.turned) this.click(0.09);
      seen.notch = notch;
    }

    // Leaving the flat page, and flat again.
    if ((open > 0) !== (seen.open > 0)) this.thock(0.3);
    seen.open = open;
  }

  /** The calendar or the logo setting off, up or down. A new one cuts the last short. */
  private async move(up: boolean) {
    const ctx = this.on ? this.wake() : null;
    if (!ctx) return;
    const asked = performance.now();
    const [sound] = await Promise.all([this.moves?.[up ? 0 : 1], ctx.resume()]).catch(() => []);
    // Too late to belong to the move (still loading, or the sound card asleep), or turned off since.
    if (!sound || !this.on || ctx !== this.ctx || performance.now() - asked > 200) return;
    this.moving?.stop();
    const source = ctx.createBufferSource();
    const level = ctx.createGain();
    level.gain.value = MOVE_LEVEL;
    source.buffer = sound;
    source.connect(level).connect(ctx.destination);
    source.start();
    this.moving = source;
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
      // Reading a file empties it, and a new sound card reads it again.
      this.moves = this.files.map((file) => file.then((data) => data && ctx.decodeAudioData(data.slice(0))).catch(() => null));
      this.ctx = ctx;
    } catch {
      this.on = false;
    }
    return this.ctx;
  }

  dispose() {
    void this.ctx?.close();
    this.ctx = this.bus = this.moves = this.moving = null;
  }
}
