import { type KeyboardEvent, type PointerEvent, type RefObject, useEffect, useId, useImperativeHandle, useRef } from 'react';
import type { Placed, Release, Spot } from './carry';
import { logoOf } from './clubs';
import { BOX, EDGE, Peeler, type StickerShape, type Vec } from './peel';
import styles from './football-stickers.module.css';

const VIEW = `${-BOX / 2} ${-BOX / 2} ${BOX} ${BOX}`;

/** Every club's crest and outline, once; stickers draw them with <use>. */
export function StickerDefs({ shapes, prefix }: { shapes: StickerShape[]; prefix: string }) {
  return (
    <svg width="0" height="0" className={styles.defs} aria-hidden="true">
      <defs>
        {shapes.map(({ club }) => (
          <g key={club.id}>
            <image
              id={`${prefix}-art-${club.id}`}
              href={logoOf(club)}
              x={-club.width / 2}
              y={-club.height / 2}
              width={club.width}
              height={club.height}
            />
            <polygon id={`${prefix}-cut-${club.id}`} points={club.outline} strokeLinejoin="round" />
          </g>
        ))}
        <filter id={`${prefix}-cast`} x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="0.6" stdDeviation="1.1" floodColor="#1c1a14" floodOpacity="0.34" />
        </filter>
      </defs>
    </svg>
  );
}

/** A sticker's face: the crest on its white die-cut, with a hairline round it. */
function Face({ id, prefix }: { id: string; prefix: string }) {
  return (
    <>
      <use href={`#${prefix}-cut-${id}`} className={styles.hairline} strokeWidth={EDGE * 2 + 0.9} />
      <use href={`#${prefix}-cut-${id}`} fill="#fff" stroke="#fff" strokeWidth={EDGE * 2} />
      <use href={`#${prefix}-art-${id}`} />
    </>
  );
}

/** One side of a sticker that isn't being peeled. */
export function LooseSticker({ id, prefix, side }: { id: string; prefix: string; side: 'face' | 'back' }) {
  return (
    <svg viewBox={VIEW} className={styles.art} aria-hidden="true">
      {side === 'face' ? (
        <Face id={id} prefix={prefix} />
      ) : (
        <>
          <use href={`#${prefix}-cut-${id}`} className={styles.hairline} strokeWidth={EDGE * 2 + 0.9} />
          <use href={`#${prefix}-cut-${id}`} fill="#f4f4f2" stroke="#f4f4f2" strokeWidth={EDGE * 2} />
        </>
      )}
    </svg>
  );
}

/** Where a stuck sticker is. Its box's middle is the same however it is tilted, and offsetWidth is too. */
const spotOf = (el: HTMLElement): Spot => {
  const box = el.getBoundingClientRect();
  return { center: { x: box.left + box.width / 2, y: box.top + box.height / 2 }, unit: el.offsetWidth / BOX };
};

export type StickerHandle = {
  /** Take it off with no pointer, folding it over toward `n`. */
  peelOff(n: Vec): void;
};

type StickerProps = {
  shape: StickerShape;
  prefix: string;
  /** In hand: its place shows the bare backing. */
  gone: boolean;
  /** Fade it in: the next one of the pile. */
  fresh: boolean;
  still: boolean;
  handle: RefObject<StickerHandle | null>;
  onPress(): void;
  onTear(x: number): void;
  onDetach(release: Release, pointer: globalThis.PointerEvent | null): void;
  /** A tap, or Enter or Space. */
  onTap(): void;
};

/** A sticker on the sheet: its corner curls under the pointer, and a pull takes it off. */
export function Sticker({
  shape,
  prefix,
  gone,
  fresh,
  still,
  handle,
  onPress,
  onTear,
  onDetach,
  onTap
}: StickerProps) {
  const uid = useId().replace(/[^\w-]/g, '');
  const id = shape.club.id;
  const rootRef = useRef<HTMLDivElement>(null);
  const frontRef = useRef<SVGGElement>(null);
  const flapRef = useRef<SVGGElement>(null);
  const flapSheetRef = useRef<SVGGElement>(null);
  const frontClipRef = useRef<SVGPathElement>(null);
  const flapClipRef = useRef<SVGPathElement>(null);
  const shadeRef = useRef<SVGLinearGradientElement>(null);
  const peeler = useRef<Peeler | null>(null);
  // The pointer that is pulling it, and its last event, for whoever takes over once it is off.
  const pull = useRef<{ stop(): void; event: globalThis.PointerEvent } | null>(null);
  const live = useRef({ onTear, onDetach });

  useEffect(() => {
    live.current = { onTear, onDetach };
  });

  const measure = () => spotOf(rootRef.current!);

  useEffect(() => {
    const it = new Peeler(
      {
        front: frontRef.current!,
        flap: flapRef.current!,
        flapSheet: flapSheetRef.current!,
        frontClip: frontClipRef.current!,
        flapClip: flapClipRef.current!,
        shade: shadeRef.current!,
        frontClipId: `${uid}-front`
      },
      shape,
      () => live.current.onTear(measure().center.x),
      ({ n, hi }) => {
        const event = pull.current?.event ?? null;
        pull.current?.stop();
        live.current.onDetach({ n, hi, ...measure() }, event);
      }
    );
    peeler.current = it;
    return () => {
      it.destroy();
      pull.current?.stop();
    };
  }, [shape, uid]);

  useEffect(() => {
    if (peeler.current) peeler.current.still = still;
  }, [still]);

  useImperativeHandle(handle, () => ({ peelOff: (n) => peeler.current?.tear(n) }), []);

  const enter = (event: { pointerType: string; buttons: number; clientX: number; clientY: number }) => {
    if (event.pointerType !== 'mouse' || event.buttons || gone) return;
    const { center, unit } = measure();
    peeler.current?.hover({ x: (event.clientX - center.x) / unit, y: (event.clientY - center.y) / unit });
  };

  const press = (event: PointerEvent<HTMLDivElement>) => {
    const it = peeler.current;
    if (event.button !== 0 || !event.isPrimary || gone || !it || it.tearing || pull.current) return;
    const { pointerId, clientX, clientY } = event;
    const root = rootRef.current!;
    const { unit } = measure();
    let moved = false;
    onPress();
    // Touches are held by whatever they start on; let go, so the stage sees the rest of this one.
    if (event.target instanceof Element && event.target.hasPointerCapture(pointerId)) event.target.releasePointerCapture(pointerId);

    const move = (e: globalThis.PointerEvent) => {
      if (e.pointerId !== pointerId || !pull.current) return;
      pull.current.event = e;
      const by = { x: e.clientX - clientX, y: e.clientY - clientY };
      if (Math.hypot(by.x, by.y) > 4) moved = true;
      if (moved) it.drag({ x: by.x / unit, y: by.y / unit });
    };
    const up = (e: globalThis.PointerEvent) => {
      if (e.pointerId !== pointerId) return;
      // Already coming off: `pull` keeps this event, so the taker sees that nobody holds it.
      if (pull.current) pull.current.event = e;
      if (it.tearing) return;
      pull.current?.stop();
      it.settle();
      if (e.type === 'pointerup' && !moved) onTap();
      else if (root.contains(e.target as Node)) enter(e);
    };
    pull.current = {
      event: event.nativeEvent,
      stop() {
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', up);
        window.removeEventListener('pointercancel', up);
        pull.current = null;
      }
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    it.press();
  };

  return (
    <div
      ref={rootRef}
      role="button"
      tabIndex={gone ? -1 : 0}
      aria-label={`Peel off ${shape.club.name}`}
      aria-disabled={gone || undefined}
      className={styles.sticker}
      data-gone={gone || undefined}
      data-fresh={fresh || undefined}
      onPointerEnter={enter}
      onPointerLeave={() => peeler.current?.leave()}
      onPointerDown={press}
      onDragStart={(event) => event.preventDefault()}
      onKeyDown={(event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        if (gone || event.repeat) return;
        onPress();
        onTap();
      }}
    >
      <svg viewBox={VIEW} className={styles.art} aria-hidden="true">
        <defs>
          <clipPath id={`${uid}-front`}>
            <path ref={frontClipRef} />
          </clipPath>
          <clipPath id={`${uid}-flap`}>
            <path ref={flapClipRef} />
          </clipPath>
          <linearGradient ref={shadeRef} id={`${uid}-shade`} gradientUnits="userSpaceOnUse">
            <stop stopColor="#bdbdb8" />
            <stop offset="0.07" stopColor="#d9d9d5" />
            <stop offset="0.32" stopColor="#ffffff" />
            <stop offset="0.6" stopColor="#f1f1ee" />
            <stop offset="1" stopColor="#fafaf9" />
          </linearGradient>
        </defs>
        <use href={`#${prefix}-cut-${id}`} className={styles.focus} strokeWidth={EDGE * 2 + 3} />
        <use href={`#${prefix}-cut-${id}`} fill="#e7e6e4" stroke="#e7e6e4" strokeWidth={EDGE * 2} />
        <g className={styles.lift}>
          <g ref={frontRef}>
            <Face id={id} prefix={prefix} />
          </g>
          <g ref={flapRef} visibility="hidden" filter={`url(#${prefix}-cast)`}>
            <g clipPath={`url(#${uid}-flap)`}>
              <g ref={flapSheetRef}>
                <use
                  href={`#${prefix}-cut-${id}`}
                  fill={`url(#${uid}-shade)`}
                  stroke={`url(#${uid}-shade)`}
                  strokeWidth={EDGE * 2}
                />
              </g>
            </g>
          </g>
        </g>
        <use href={`#${prefix}-cut-${id}`} className={styles.hit} strokeWidth={EDGE * 2} />
      </svg>
    </div>
  );
}

type PlacedStickerProps = {
  item: Placed;
  name: string;
  prefix: string;
  /** In hand: hidden until it is put down. */
  gone: boolean;
  onPick(spot: Spot, pointer: globalThis.PointerEvent): void;
  onKeyDown(event: KeyboardEvent<HTMLDivElement>): void;
};

/** A sticker on the page: no peeling, it is picked up where it is pressed and moved. */
export function PlacedSticker({ item, name, prefix, gone, onPick, onKeyDown }: PlacedStickerProps) {
  return (
    <div
      role="button"
      tabIndex={gone ? -1 : 0}
      aria-label={`${name}, on the page. Arrow keys move it, Delete removes it.`}
      className={`${styles.sticker} ${styles.placed}`}
      data-gone={gone || undefined}
      style={{ left: `${item.x * 100}%`, top: `${item.y * 100}%`, rotate: `${item.tilt}deg` }}
      onPointerDown={(event) => {
        if (event.button !== 0 || !event.isPrimary || gone) return;
        if (event.target instanceof Element && event.target.hasPointerCapture(event.pointerId)) {
          event.target.releasePointerCapture(event.pointerId);
        }
        onPick(spotOf(event.currentTarget), event.nativeEvent);
      }}
      onKeyDown={onKeyDown}
    >
      <svg viewBox={VIEW} className={styles.art} aria-hidden="true">
        <use href={`#${prefix}-cut-${item.club}`} className={styles.focus} strokeWidth={EDGE * 2 + 3} />
        <Face id={item.club} prefix={prefix} />
        <use href={`#${prefix}-cut-${item.club}`} className={styles.hit} strokeWidth={EDGE * 2} />
      </svg>
    </div>
  );
}
