import dynamic from 'next/dynamic';
import { type PointerEvent, type ReactNode, useRef, useState } from 'react';
import type { Activity } from 'lib/github-contributions';
import type { SocialStats } from 'lib/social-stats';

// Fetched once the mouse (or the keyboard) reaches the links, so the page's first load has none of it.
const HoverCard = dynamic(() => import('./hover-card').then((mod) => mod.HoverCard), { ssr: false });

/** Links inside marked `data-preview="<key>"` show a small card that follows the cursor. */
export function HoverCards({
  contributions,
  stats,
  children
}: {
  contributions: Activity[];
  stats: SocialStats;
  children: ReactNode;
}) {
  const areaRef = useRef<HTMLDivElement>(null);
  // Where the mouse is while the card is still loading, so it can appear without another move.
  const mouseRef = useRef<{ x: number; y: number } | null>(null);
  const [near, setNear] = useState(false);

  const trackMouse = (event: PointerEvent) => {
    if (event.pointerType !== 'touch') mouseRef.current = { x: event.clientX, y: event.clientY };
  };

  return (
    <div
      ref={areaRef}
      onPointerEnter={(event) => {
        trackMouse(event);
        if (event.pointerType !== 'touch') setNear(true);
      }}
      onPointerMove={trackMouse}
      onPointerLeave={() => (mouseRef.current = null)}
      onFocus={() => setNear(true)}
    >
      {children}
      {near && (
        <HoverCard
          areaRef={areaRef}
          mouseRef={mouseRef}
          contributions={contributions}
          stats={stats}
        />
      )}
    </div>
  );
}
