import { type RefObject, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { FINE_POINTER, followCursor } from 'lib/cursor-card';
import styles from '../panorama.module.css';

/** A row's cover; decorative, since the row's own title names the post. */
export type PreviewImage = { key: string; src: string };

/** The card's size: covers are 1200 × 630, framed by a thin border of panel. */
const WIDTH = 280;
const FRAME = 5;
const HEIGHT = Math.round(((WIDTH - 2 * FRAME) * 630) / 1200) + 2 * FRAME;

/**
 * A post's cover that floats beside the cursor while it is over the post's title, and follows it
 * there. Titles opt in with `data-preview="<key>"`; one listener on the list finds them. Only mouse
 * and trackpad pointers get it: a tap opens the post.
 */
export function PostPreview({
  listRef,
  images
}: {
  listRef: RefObject<HTMLElement | null>;
  images: PreviewImage[];
}) {
  const [host, setHost] = useState<HTMLElement | null>(null);
  const [active, setActive] = useState<string | null>(null);
  const [flip, setFlip] = useState({ x: false, y: false });
  const cardRef = useRef<HTMLDivElement>(null);

  // Mounted only for a fine pointer, inside the theme's root so its colours apply. Not inside the
  // section, whose transformed content would pin a fixed element to itself.
  useEffect(() => {
    const list = listRef.current;
    if (!list || !window.matchMedia(FINE_POINTER).matches) return;
    setHost(list.closest<HTMLElement>('[data-time]') ?? document.body);
  }, [listRef]);

  useEffect(() => {
    const area = listRef.current;
    const card = cardRef.current;
    if (!host || !area || !card) return;
    return followCursor({
      area,
      card,
      width: WIDTH,
      height: HEIGHT,
      keys: new Set(images.map((image) => image.key)),
      onShow: setActive,
      onFlip: setFlip
    });
  }, [host, listRef, images]);

  if (!host || !images.length) return null;

  return createPortal(
    <div ref={cardRef} className={styles.preview} aria-hidden>
      <div
        className={styles.previewCard}
        data-visible={active ? '' : undefined}
        style={{
          width: WIDTH,
          height: HEIGHT,
          padding: FRAME,
          transformOrigin: `${flip.x ? 'right' : 'left'} ${flip.y ? 'bottom' : 'top'}`
        }}
      >
        <div className={styles.previewImage}>
          {/* Every cover is loaded up front, so moving between rows never waits on one. */}
          {images.map((image) => (
            <img
              key={image.key}
              src={image.src}
              alt=""
              width={1200}
              height={630}
              decoding="async"
              data-active={image.key === active ? '' : undefined}
            />
          ))}
        </div>
      </div>
    </div>,
    host
  );
}
