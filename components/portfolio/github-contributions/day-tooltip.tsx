import { type CSSProperties, type PointerEvent, type ReactNode, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { Activity } from 'lib/github-contributions';
import { formatDay } from 'lib/dates';

type Tip = { activity: Activity; x: number; y: number; arrow: number; below: boolean };

const GAP = 8;
// Room the tooltip needs above a day, and half its width at most.
const HEIGHT = 48;
const HALF_WIDTH = 130;

/**
 * One tooltip for the whole calendar, moved to the day under the pointer. The days are found by
 * their `data-date`, so the ~365 cells stay plain rects with no component or listener of their own.
 */
export function DayTooltip({ contributions, children }: { contributions: Activity[]; children: ReactNode }) {
  const [tip, setTip] = useState<Tip | null>(null);
  const byDate = useMemo(
    () => new Map(contributions.map((activity) => [activity.date, activity])),
    [contributions]
  );

  const onPointerOver = (event: PointerEvent) => {
    const date = event.target instanceof Element ? event.target.getAttribute('data-date') : null;
    const activity = date ? byDate.get(date) : undefined;
    // The gaps between days keep the last day's tooltip up, so it doesn't blink on the way across.
    if (!activity) return;
    const cell = (event.target as Element).getBoundingClientRect();
    const below = cell.top < HEIGHT + GAP;
    const centre = cell.left + cell.width / 2;
    // Kept inside the window at the calendar's ends, with the arrow still on the day.
    const x = Math.max(HALF_WIDTH, Math.min(window.innerWidth - HALF_WIDTH, centre));
    setTip({
      activity,
      x,
      arrow: centre - x,
      y: below ? cell.bottom + GAP : cell.top - GAP,
      below
    });
  };
  const hide = () => setTip(null);

  return (
    <div onPointerOver={onPointerOver} onPointerLeave={hide} onPointerCancel={hide} onScrollCapture={hide} onWheel={hide}>
      {children}
      {tip
        ? createPortal(
            <div
              aria-hidden
              className="pointer-events-none fixed z-50 w-max -translate-x-1/2 font-sans"
              style={{ left: tip.x, top: tip.y }}
            >
              <p
                data-side={tip.below ? 'bottom' : 'top'}
                className={`day-tooltip relative rounded-lg bg-foreground px-4 py-2 text-sm text-background ${tip.below ? '' : '-translate-y-full'}`}
                style={{ '--arrow-shift': `${tip.arrow}px` } as CSSProperties}
              >
                {tip.activity.count} contribution{tip.activity.count === 1 ? '' : 's'} on{' '}
                {formatDay(tip.activity.date)}
              </p>
            </div>,
            document.body
          )
        : null}
    </div>
  );
}
