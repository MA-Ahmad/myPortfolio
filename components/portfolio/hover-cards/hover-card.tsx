import { type RefObject, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { FINE_POINTER, followCursor } from 'lib/cursor-card';
import type { Activity } from 'lib/github-contributions';
import type { SocialStats } from 'lib/social-stats';
import { cardFaces } from './faces';
import styles from './hover-cards.module.css';

/** The card's size, matching `.card`. */
const WIDTH = 300;
const HEIGHT = 214;
/** Long enough to cross the gap between two icons without the card blinking. */
const LINGER = 70;

/**
 * One card for every link, decorative: the links name themselves. Its faces are stacked, so moving
 * from one link to the next crossfades.
 */
export function HoverCard({
  areaRef,
  mouseRef,
  contributions,
  stats
}: {
  areaRef: RefObject<HTMLElement | null>;
  mouseRef: RefObject<{ x: number; y: number } | null>;
  contributions: Activity[];
  stats: SocialStats;
}) {
  const [enabled] = useState(() => window.matchMedia(FINE_POINTER).matches);
  const [active, setActive] = useState<string | null>(null);
  // The last one shown stays drawn while the card fades out.
  const [face, setFace] = useState<string | null>(null);
  const [flip, setFlip] = useState({ x: false, y: false });
  const cardRef = useRef<HTMLDivElement>(null);
  const faces = useMemo(() => cardFaces(contributions, stats), [contributions, stats]);

  useEffect(() => {
    const area = areaRef.current;
    const card = cardRef.current;
    if (!area || !card) return;
    return followCursor({
      area,
      card,
      width: WIDTH,
      height: HEIGHT,
      keys: new Set(Object.keys(faces)),
      onShow: (key) => {
        setActive(key);
        if (key) setFace(key);
      },
      onFlip: setFlip,
      linger: LINGER,
      focus: true,
      from: mouseRef.current
    });
  }, [areaRef, mouseRef, faces]);

  if (!enabled) return null;

  return createPortal(
    <div ref={cardRef} className={styles.float} aria-hidden>
      <div
        className={styles.card}
        data-visible={active ? '' : undefined}
        style={{ transformOrigin: `${flip.x ? 'right' : 'left'} ${flip.y ? 'bottom' : 'top'}` }}
      >
        {Object.entries(faces).map(([key, content]) => (
          <div key={key} className={styles.face} data-active={key === face ? '' : undefined}>
            {content}
          </div>
        ))}
      </div>
    </div>,
    document.body
  );
}
