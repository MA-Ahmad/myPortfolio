/**
 * What is heard while the calendar or the product's logo comes up off the sheet, and while it goes back:
 * one soft sound as long as the move itself, without a hard start. Made here from filtered noise and
 * sines, after the way the smoother portfolio sites do it (a breath of noise whose pitch slides, a quiet
 * tone under it, each fading in slowly).
 *
 * - `air`: a breath that opens up as the thing rises.
 * - `bloom`: a warm chord swelling in.
 * - `glass`: a light breath, and one soft glass tone as it arrives.
 * - `glide`: a low hum sliding up.
 */
export const OPENINGS = ['air', 'bloom', 'glass', 'glide'] as const;
export type Opening = (typeof OPENINGS)[number];
export type Riser = 'wall' | 'logo';

/** Brings them to one loudness, a little under the knock of a press. */
const LEVELS: Record<Opening, number> = { air: 0.25, bloom: 0.44, glass: 0.44, glide: 0.46 };

const noises = new WeakMap<BaseAudioContext, AudioBuffer>();

/** Noise with the hiss taken off it: each step only wanders a little from the last. */
function noiseOf(ctx: BaseAudioContext) {
  let buffer = noises.get(ctx);
  if (!buffer) {
    buffer = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < data.length; i++) {
      last = 0.86 * last + 0.14 * (Math.random() * 2 - 1);
      data[i] = last * 3;
    }
    noises.set(ctx, buffer);
  }
  return buffer;
}

/** A small, soft room, so nothing stops dead. */
export function roomOf(ctx: BaseAudioContext) {
  const length = Math.floor(ctx.sampleRate * 1.4);
  const buffer = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let side = 0; side < 2; side++) {
    const data = buffer.getChannelData(side);
    let last = 0;
    for (let i = 0; i < length; i++) {
      last = 0.72 * last + 0.28 * (Math.random() * 2 - 1);
      data[i] = last * Math.min(1, i / 400) * Math.pow(1 - i / length, 3.2);
    }
  }
  const room = ctx.createConvolver();
  room.buffer = buffer;
  return room;
}

/** Up and down again without a corner, `peak` of the way along. */
function hill(peak: number, volume: number) {
  const curve = new Float32Array(96);
  for (let i = 0; i < curve.length; i++) {
    const t = i / (curve.length - 1);
    const s = t < peak ? t / peak : (1 - t) / (1 - peak);
    curve[i] = volume * Math.sin((s * Math.PI) / 2) ** 2;
  }
  return curve;
}

/** Plays into `out` for a move of `seconds`; the answer fades it out early, if the move is turned round. */
export function playOpening(ctx: BaseAudioContext, out: AudioNode, style: Opening, what: Riser, up: boolean, seconds: number) {
  const now = ctx.currentTime;
  const mix = ctx.createGain();
  const level = LEVELS[style];
  mix.gain.value = level;
  mix.connect(out);
  const sources: AudioScheduledSourceNode[] = [];
  const small = what === 'logo';

  const breath = (volume: number, from: number, to: number, length = seconds) => {
    const source = ctx.createBufferSource();
    source.buffer = noiseOf(ctx);
    source.loop = true;
    const band = ctx.createBiquadFilter();
    band.type = 'bandpass';
    band.Q.value = 0.9;
    const top = ctx.createBiquadFilter();
    top.type = 'lowpass';
    top.frequency.value = 2600;
    const [low, high] = up ? [from, to] : [to, from];
    band.frequency.setValueAtTime(low, now);
    band.frequency.exponentialRampToValueAtTime(high, now + length * 0.8);
    const gain = ctx.createGain();
    gain.gain.setValueCurveAtTime(hill(up ? 0.58 : 0.4, volume), now, length);
    source.connect(band).connect(top).connect(gain).connect(mix);
    source.start(now, Math.random() * 2);
    source.stop(now + length + 0.02);
    sources.push(source);
  };

  /** A sine that swells in over `attack` and dies away over `fade`. */
  const tone = (frequency: number, volume: number, at: number, attack: number, fade: number, slideTo = frequency) => {
    const osc = ctx.createOscillator();
    const start = now + at;
    osc.frequency.setValueAtTime(frequency, start);
    if (slideTo !== frequency) osc.frequency.exponentialRampToValueAtTime(slideTo, start + attack + fade * 0.4);
    const gain = ctx.createGain();
    gain.gain.setValueCurveAtTime(hill(attack / (attack + fade), volume), start, attack + fade);
    osc.connect(gain).connect(mix);
    osc.start(start);
    osc.stop(start + attack + fade + 0.02);
    sources.push(osc);
  };

  const base = small ? 293.66 : 146.83;
  if (style === 'air') {
    breath(0.5, small ? 420 : 240, small ? 1500 : 1000);
    const [low, high] = up ? [base / 2, base * 0.75] : [base * 0.75, base / 2];
    tone(low, 0.07, 0, seconds * 0.55, seconds * 0.55, high);
  } else if (style === 'bloom') {
    breath(0.14, small ? 420 : 260, small ? 1300 : 900);
    // Root, fifth, octave and the ninth above, one just after the other; the last to come is the first to go.
    const chord = [1, 1.5, 2, 2.25];
    chord.forEach((ratio, i) => {
      const late = (up ? i : chord.length - 1 - i) * seconds * 0.09;
      tone(base * ratio, [0.12, 0.075, 0.055, 0.03][i], late, seconds * (up ? 0.5 : 0.25), up ? seconds * 0.75 : seconds * 0.6);
    });
  } else if (style === 'glass') {
    breath(0.3, small ? 520 : 320, small ? 1700 : 1200);
    if (up) {
      const at = seconds * 0.6;
      const note = small ? 880 : 587.33;
      tone(note, 0.075, at, 0.09, 1.3);
      tone(note * 1.5, 0.03, at + 0.07, 0.09, 1.1);
      tone(note * 2, 0.012, at, 0.06, 0.7);
    } else tone(small ? 440 : 293.66, 0.05, seconds * 0.55, 0.08, 0.7);
  } else {
    const [low, high] = up ? [base * 0.75, base * 1.5] : [base * 1.5, base * 0.75];
    tone(low, 0.15, 0, seconds * 0.6, seconds * 0.6, high);
    tone(low * 2, 0.07, 0, seconds * 0.7, seconds * 0.5, high * 2);
    breath(0.08, 300, 900);
  }

  return () => {
    const at = ctx.currentTime;
    mix.gain.setValueAtTime(level, at);
    mix.gain.linearRampToValueAtTime(0, at + 0.18);
    for (const source of sources) source.stop(at + 0.2);
  };
}
