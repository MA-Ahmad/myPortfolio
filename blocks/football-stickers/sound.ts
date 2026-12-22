/**
 * The sound of a sticker coming off its backing: short recordings of real peels, one played for each
 * sticker, never the same one twice in a row.
 */

export type Sound = {
  /** Call from a press: browsers only let audio start from one. */
  wake(): void;
  setOn(on: boolean): void;
  /** A sticker is coming off; `pan` is −1 left to 1 right. */
  peel(pan?: number): void;
  dispose(): void;
};

const TAKES = [1, 2, 3].map((n) => `/blocks/football-stickers/peel-${n}.wav`);
const VOLUME = 0.6;

export function createSound(): Sound {
  // Fetched ahead of the first press, so that the first sticker is heard too.
  const files = TAKES.map((url) =>
    fetch(url)
      .then((res) => (res.ok ? res.arrayBuffer() : null))
      .catch(() => null)
  );
  let ac: AudioContext | null = null;
  const takes: AudioBuffer[] = [];
  let last: AudioBuffer | null = null;
  let on = true;

  const start = () => {
    if (ac) {
      if (ac.state !== 'running') void ac.resume();
      return;
    }
    const context = (ac = new AudioContext());
    for (const file of files) {
      void file
        .then((data) => data && context.decodeAudioData(data))
        .then((take) => take && takes.push(take))
        // A take that can't be read, or the page closing meanwhile, only means one less sound.
        .catch(() => {});
    }
  };

  return {
    wake() {
      if (on) start();
    },
    setOn(next) {
      on = next;
      if (on) start();
      else void ac?.suspend();
    },
    peel(pan = 0) {
      if (!on || !ac || !takes.length) return;
      const others = takes.filter((take) => take !== last);
      const take = others[Math.floor(Math.random() * others.length)] ?? takes[0];
      last = take;
      const source = ac.createBufferSource();
      source.buffer = take;
      source.playbackRate.value = 0.96 + Math.random() * 0.08;
      const level = ac.createGain();
      level.gain.value = VOLUME;
      const panner = ac.createStereoPanner();
      panner.pan.value = Math.max(-0.6, Math.min(0.6, pan));
      source.connect(level).connect(panner).connect(ac.destination);
      source.start();
    },
    dispose() {
      on = false;
      void ac?.close();
    }
  };
}
