type Live = HTMLCanvasElement | HTMLVideoElement;

/** Copies of the canvases that can't be read between two frames. */
const stills = new WeakMap<Live, HTMLCanvasElement>();

const looking = new WeakSet<Live>();
/** Ones that stayed empty for as long as they were looked at, and when that was: they are left alone for a while. */
const empty = new WeakMap<Live, number>();
const AGAIN_MS = 9000;
const given = (live: Live) => performance.now() - (empty.get(live) ?? -1e6) < AGAIN_MS;

/** Whether an element is being asked to draw, or holds one that is. */
export const nudged = (element: Element) => [element, ...element.children].some((one) => looking.has(one as Live));

/** What to copy a film or canvas from. */
export const still = (live: Live) => {
  const last = lasts.get(live as HTMLCanvasElement);
  return stills.get(live) ?? (last && blank(live) ? last : live);
};

/** How long the view waits for them, and how long it goes on looking after that. */
const HOLD_MS = 420;
const LOOK_MS = 6000;
const NUDGES = [90, 700, 1600, 3200];

let probe: CanvasRenderingContext2D | null = null;
/**
 * Whether what was read off a canvas is nothing yet. One without see-through parts is black all over, and not
 * clear, once its frame is on the screen, if a graphics card draws it.
 */
function nothing(live: Live, data: Uint8ClampedArray) {
  if (data.every((v, i) => i % 4 !== 3 || v === 0)) return true;
  if (live.tagName !== 'CANVAS' || !data.every((v, i) => v === (i % 4 === 3 ? 255 : 0))) return false;
  const canvas = live as HTMLCanvasElement;
  try {
    if (canvas.getContext('2d')) return false;
    const drawn = ((canvas.getContext('webgl2') ?? canvas.getContext('webgl')) as WebGLRenderingContext | null)?.getContextAttributes();
    return !drawn?.preserveDrawingBuffer;
  } catch {
    return false;
  }
}

function blank(live: Live) {
  probe ??= Object.assign(document.createElement('canvas'), { width: 24, height: 24 }).getContext('2d', { willReadFrequently: true })!;
  probe.clearRect(0, 0, 24, 24);
  try {
    probe.drawImage(live, 0, 0, 24, 24);
    return nothing(live, probe.getImageData(0, 0, 24, 24).data);
  } catch {
    return false;
  }
}

const lasts = new WeakMap<HTMLCanvasElement, HTMLCanvasElement>();
/**
 * Pages clear a canvas once it is scrolled out of the window, where on the sheet it is still in sight.
 * So it is copied while the window has it, and that is what is shown for as long as it is empty.
 */
export function kept(canvas: HTMLCanvasElement, seen: boolean) {
  const area = canvas.width * canvas.height;
  if (!area || stills.has(canvas) || looking.has(canvas)) return canvas;
  const had = lasts.get(canvas);
  if (!seen) return had && blank(canvas) ? had : canvas;
  if (area > 4e6 || blank(canvas)) return canvas;
  const copy = had && had.width === canvas.width && had.height === canvas.height ? had : Object.assign(document.createElement('canvas'), { width: canvas.width, height: canvas.height });
  const g = copy.getContext('2d')!;
  g.clearRect(0, 0, copy.width, copy.height);
  g.drawImage(canvas, 0, 0);
  lasts.set(canvas, copy);
  return canvas;
}

const looks = new WeakMap<Live, string>();

/**
 * Whether a canvas shows something other than when this was last asked. One that is empty between two frames is
 * copied on the way, so this has to be asked in the frame it is drawn in.
 */
export function capture(canvas: HTMLCanvasElement, first: boolean) {
  if (!canvas.width || !canvas.height || !canvas.isConnected) return false;
  probe ??= Object.assign(document.createElement('canvas'), { width: 24, height: 24 }).getContext('2d', { willReadFrequently: true })!;
  probe.clearRect(0, 0, 24, 24);
  let data: Uint8ClampedArray;
  try {
    probe.drawImage(canvas, 0, 0, 24, 24);
    ({ data } = probe.getImageData(0, 0, 24, 24));
  } catch {
    probe = null;
    return false;
  }
  if (nothing(canvas, data)) return false;
  const print = String.fromCharCode(...data);
  const same = looks.get(canvas) === print;
  if (same && !first) return false;
  looks.set(canvas, print);
  copyOf(canvas);
  return true;
}

/** The same for one that is known to be in motion: there is no need to look. */
export function caught(canvas: HTMLCanvasElement) {
  if (!canvas.width || !canvas.height || !canvas.isConnected) return false;
  copyOf(canvas);
  return true;
}

function copyOf(canvas: HTMLCanvasElement) {
  // A canvas that had to be caught is always shown by its copy.
  const copy = stills.get(canvas) ?? (looking.has(canvas) || empty.has(canvas) ? document.createElement('canvas') : null);
  if (copy) {
    if (copy.width !== canvas.width || copy.height !== canvas.height) [copy.width, copy.height] = [canvas.width, canvas.height];
    const g = copy.getContext('2d')!;
    g.clearRect(0, 0, copy.width, copy.height);
    g.drawImage(canvas, 0, 0);
    stills.set(canvas, copy);
  }
}

/**
 * A WebGL canvas is empty again as soon as its frame is on the screen, so it has to be copied in the
 * same frame it is drawn. One that has nothing moving is asked to draw again, the way a window that
 * changed size would ask it.
 */
export function hold(lives: Iterable<Live | undefined>, late: (live: Live) => void) {
  return Promise.all(
    [...new Set(lives)].map((live) => {
      if (live?.tagName !== 'CANVAS' || stills.has(live) || looking.has(live) || given(live)) return;
      looking.add(live);
      const canvas = live as HTMLCanvasElement;
      if (!canvas.width || !canvas.height || !blank(canvas)) return void looking.delete(live);
      return new Promise<void>((done) => {
        const win = canvas.ownerDocument.defaultView as Window & typeof globalThis;
        let over = false;
        const parts = [canvas, canvas.parentElement].filter((part) => part !== null);
        const had = parts.map((part) => part.getAttribute('style'));
        const restore = () => parts.forEach((part, i) => (had[i] === null ? part.removeAttribute('style') : part.setAttribute('style', had[i]!)));
        const finish = () => {
          if (over) return;
          over = true;
          looking.delete(canvas);
          sizes.disconnect();
          restore();
          done();
        };
        let waiting = true;
        const look = () => {
          if (over || blank(canvas)) return;
          const copy = document.createElement('canvas');
          [copy.width, copy.height] = [canvas.width, canvas.height];
          copy.getContext('2d')!.drawImage(canvas, 0, 0);
          stills.set(canvas, copy);
          if (!waiting) late(canvas);
          finish();
        };
        // Started after the site's own observers and frames, so each look comes after they have drawn.
        const sizes = new win.ResizeObserver(() => {
          look();
          // For a site that only makes a note of its new size here and draws in the frame after.
          win.requestAnimationFrame(look);
        });
        parts.forEach((part) => sizes.observe(part));
        const frame = () => {
          if (over) return;
          win.requestAnimationFrame(() => {
            look();
            setTimeout(frame);
          });
        };
        frame();
        const nudge = () => {
          if (over) return;
          win.dispatchEvent(new win.Event('resize'));
          for (const part of parts) if (part !== canvas) (part as HTMLElement).style.width = `${(part as HTMLElement).getBoundingClientRect().width - 1}px`;
          setTimeout(() => !over && restore(), 90);
        };
        // More than once: a busy page may not be ready to draw the first time.
        for (const at of NUDGES) setTimeout(nudge, at);
        setTimeout(() => {
          waiting = false;
          done();
        }, HOLD_MS);
        setTimeout(() => {
          if (!over) empty.set(canvas, performance.now());
          finish();
        }, LOOK_MS);
      });
    })
  );
}
