import { type RefObject, useEffect, useRef } from 'react';
import { useRouter } from 'next/router';
import { PRODUCT } from 'data/profile';
import { isCurved } from 'lib/curve';
import type { ClothScene } from './scene';

/** From here up the words stand beside the logo, below it they are under it. Tailwind's `md`. */
const WIDE = '(min-width: 768px)';
/** Frames this slow, in ms, make the picture a little less sharp, and never below `COARSEST`. */
const SLOW = 28;
const COARSEST = 1;
const MOST_PIXELS = 4.5e6;

/**
 * The picture behind the product card (`cardRef`), a decoration. A still stands there at once; the
 * live one (three.js, a chunk of its own) loads as the card comes near and takes over from the same
 * moment, so nothing jumps. It runs only on screen, and never with reduced motion or under the
 * curved page, which has the logo and the cloth as solid things of its own (`lib/curve/cloth.ts`).
 */
export function NuqtyCloth({ cardRef }: { cardRef: RefObject<HTMLElement | null> }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const covered = isCurved(useRouter().query);

  useEffect(() => {
    const card = cardRef.current;
    const host = hostRef.current;
    if (!card || !host || covered) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    const wide = matchMedia(WIDE);
    let scene: ClothScene | null = null;
    let state: 'idle' | 'loading' | 'ready' | 'failed' = 'idle';
    let near = false;
    let seen = false;
    let gone = false;
    let raf = 0;
    let last = 0;
    let sharpness = Infinity;
    let slow = 0;

    const size = () => {
      const [w, h] = [host.clientWidth, host.clientHeight];
      if (!scene || !w || !h) return;
      const ratio = Math.min(2, window.devicePixelRatio || 1, Math.sqrt(MOST_PIXELS / (w * h)), sharpness);
      scene.resize(w, h, ratio, !wide.matches);
      scene.draw();
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const passed = last ? now - last : 0;
      last = now;
      // Only a run of slow frames counts, not one that the page was busy in.
      slow = passed > SLOW ? slow + 1 : Math.max(0, slow - 2);
      if (slow > 40 && sharpness > COARSEST) {
        sharpness = Math.max(COARSEST, Math.min(sharpness, 2, window.devicePixelRatio || 1) * 0.8);
        slow = 0;
        size();
      }
      scene!.step(Math.min(0.05, passed / 1000));
      scene!.draw();
    };

    const stop = () => {
      cancelAnimationFrame(raf);
      raf = last = slow = 0;
    };

    const fail = () => {
      state = 'failed';
      stop();
      const canvas = scene?.canvas;
      scene?.dispose();
      scene = null;
      canvas?.remove();
    };

    const load = async () => {
      state = 'loading';
      const canvas = document.createElement('canvas');
      try {
        const { ClothScene } = await import('./scene');
        if (gone) return;
        scene = new ClothScene(canvas);
        await scene.ready();
        if (gone) return;
        canvas.className = 'absolute inset-0 size-full opacity-0 transition-opacity duration-300';
        canvas.addEventListener('webglcontextlost', fail, { once: true });
        host.append(canvas);
        scene.step(0);
        size();
        canvas.getBoundingClientRect(); // So that it fades in.
        canvas.style.opacity = '1';
        state = 'ready';
        update();
      } catch {
        if (!gone) fail(); // No WebGL: the still stays.
      }
    };

    const update = () => {
      if (near && state === 'idle' && !still.matches) load();
      if (!scene || state !== 'ready') return;
      scene.canvas.style.visibility = still.matches ? 'hidden' : '';
      if (seen && !still.matches) raf ||= requestAnimationFrame(frame);
      else stop();
    };

    const coming = new IntersectionObserver(([entry]) => ((near = entry.isIntersecting), update()), { rootMargin: '400px' });
    const showing = new IntersectionObserver(([entry]) => ((seen = entry.isIntersecting), update()));
    const sized = new ResizeObserver(size);
    coming.observe(host);
    showing.observe(host);
    sized.observe(host);

    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const box = host.getBoundingClientRect();
      scene?.point(((event.clientX - box.left) / box.width) * 2 - 1, 1 - ((event.clientY - box.top) / box.height) * 2);
    };
    const leave = () => scene?.point(0, 0);
    card.addEventListener('pointermove', move);
    card.addEventListener('pointerleave', leave);
    still.addEventListener('change', update);

    return () => {
      gone = true;
      stop();
      coming.disconnect();
      showing.disconnect();
      sized.disconnect();
      card.removeEventListener('pointermove', move);
      card.removeEventListener('pointerleave', leave);
      still.removeEventListener('change', update);
      const canvas = scene?.canvas;
      canvas?.removeEventListener('webglcontextlost', fail);
      scene?.dispose();
      canvas?.remove();
    };
  }, [cardRef, covered]);

  return (
    <div ref={hostRef} data-product-picture data-redraw-picture aria-hidden="true" className="absolute inset-0">
      <picture>
        <source media={WIDE} srcSet={PRODUCT.poster} />
        <img src={PRODUCT.posterPhone} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
      </picture>
      {/* Where the logo is in the picture: the curved page can be clicked to pick it up there. */}
      <div data-product-logo className="absolute inset-x-0 top-0 h-[62%] md:left-1/2 md:h-full" />
    </div>
  );
}
