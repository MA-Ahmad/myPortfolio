/**
 * Films that come from elsewhere without having been asked for leave to be copied. Many a place gives that leave
 * when it is asked: then a second copy of the film, played out of sight in step with the page's own, is what the
 * sheet is painted from. Where it is refused the film is shown over the sheet instead (`twins.ts`).
 */
import { clean, locked } from './paint';

type Copy = { own: HTMLVideoElement; ready: boolean; refused: boolean; asked: number };

/** The most at once: each is a film played twice. */
const MOST = 9;
const copies = new Map<HTMLVideoElement, Copy>();
const originals = new WeakMap<HTMLVideoElement, HTMLVideoElement>();

let heard = () => {};
/** Says what to do once a copy can be painted. */
export const onBorrowed = (then: () => void) => void (heard = then);
/** The page's own film behind one that is painted. */
export const lentBy = (own: Element) => originals.get(own as HTMLVideoElement) ?? own;

/** The film itself, or the copy that may be painted. */
export function borrowed(film: HTMLVideoElement): HTMLVideoElement {
  const known = copies.get(film);
  if (known && !known.refused && known.own.src === film.currentSrc) return known.ready ? known.own : film;
  if (known?.refused || film.readyState < 2 || !/^https?:/.test(film.currentSrc) || clean(film) || !locked(film)) return film;
  known?.own.remove();
  if (!known && copies.size >= MOST) {
    const gone = [...copies].find(([one]) => !one.isConnected);
    if (!gone) return film;
    drop(gone[0]);
  }
  const own = document.createElement('video');
  const copy: Copy = { own, ready: false, refused: false, asked: performance.now() };
  Object.assign(own, { crossOrigin: 'anonymous', muted: true, playsInline: true, loop: film.loop, preload: 'auto' });
  own.addEventListener('loadeddata', () => {
    own.currentTime = film.currentTime;
    if (!film.paused) void own.play().catch(() => {});
  });
  own.addEventListener('seeked', () => {
    if (copy.ready) return;
    copy.ready = true;
    heard();
  });
  own.addEventListener('error', () => (copy.refused = true));
  own.src = film.currentSrc;
  copies.set(film, copy);
  originals.set(own, film);
  return film;
}

/** Keeps a copy at the place in the film where the page's own is. */
export function follow(own: HTMLVideoElement) {
  const film = originals.get(own);
  if (!film) return;
  const copy = copies.get(film);
  if (copy) copy.asked = performance.now();
  if (film.paused !== own.paused) film.paused ? own.pause() : void own.play().catch(() => {});
  const off = Math.abs(own.currentTime - film.currentTime);
  if (off > 0.4 && off < (film.duration || 0) - 0.4 && !own.seeking) own.currentTime = film.currentTime;
  for (const [, other] of copies) if (other.ready && !other.own.paused && performance.now() - other.asked > 3000) other.own.pause();
}

function drop(film: HTMLVideoElement) {
  const own = copies.get(film)?.own;
  copies.delete(film);
  if (!own) return;
  own.pause();
  own.removeAttribute('src');
  own.load();
}

export function giveBack() {
  heard = () => {};
  for (const film of [...copies.keys()]) drop(film);
}
