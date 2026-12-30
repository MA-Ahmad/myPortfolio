import { type RefObject, useEffect, useRef } from 'react';
import { useRouter } from 'next/router';
import { PRODUCT } from 'data/profile';
import { isCurved } from 'lib/curve';

/** How much of the card has to be on screen for the film to run. */
const SEEN = 0.35;

/**
 * The product's film, a decoration: it runs while enough of the card (`cardRef`) is on screen and
 * the tab is in front, and never with reduced motion or under the curved page. Until it runs, or
 * if the browser won't play it, the poster stays.
 */
export function ProductVideo({ cardRef }: { cardRef: RefObject<HTMLElement | null> }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const covered = isCurved(useRouter().query);

  useEffect(() => {
    const card = cardRef.current;
    const video = videoRef.current;
    if (!card || !video || covered) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    let seen = false;

    // Hydration leaves `muted` unset, and a browser may refuse to start a film with sound.
    video.muted = true;
    const update = () => {
      if (seen && !document.hidden && !still.matches) {
        video.play().catch(() => {}); // Refused, or paused before it began: the poster stays.
      } else {
        video.pause();
        // Turned on halfway through, reduced motion goes back to the poster.
        if (still.matches && video.currentTime > 0) video.load();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        seen = entry.intersectionRatio >= SEEN;
        update();
      },
      { threshold: SEEN }
    );
    observer.observe(card);
    document.addEventListener('visibilitychange', update);
    still.addEventListener('change', update);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
      still.removeEventListener('change', update);
      video.pause();
    };
  }, [cardRef, covered]);

  return (
    <video
      ref={videoRef}
      src={PRODUCT.video}
      poster={PRODUCT.poster}
      width={1200}
      height={1290}
      muted
      loop
      playsInline
      preload="none"
      disablePictureInPicture
      aria-hidden="true"
      tabIndex={-1}
      className="aspect-[1200/1290] h-full w-full object-cover object-center"
    />
  );
}
