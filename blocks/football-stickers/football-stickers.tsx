'use client';

// A client component: in the App Router (v0, `npx shadcn add`) it runs in the browser. The Pages Router ignores this.
import { type KeyboardEvent, useEffect, useId, useRef, useState, useSyncExternalStore } from 'react';
import { flushSync } from 'react-dom';
import { Carry, type Held, type Placed, type Release, fitOnBoard } from './carry';
import { BOX, SHAPES, type StickerShape, shapeOf } from './peel';
import { type Sound, createSound } from './sound';
import { Stamp } from './stamp';
import { LooseSticker, PlacedSticker, Sticker, StickerDefs, type StickerHandle } from './sticker';
import { TITLE } from './title';
import styles from './football-stickers.module.css';

const REDUCED = '(prefers-reduced-motion: reduce)';
const useReducedMotion = () =>
  useSyncExternalStore(
    (changed) => {
      const query = window.matchMedia(REDUCED);
      query.addEventListener('change', changed);
      return () => query.removeEventListener('change', changed);
    },
    () => window.matchMedia(REDUCED).matches,
    () => false
  );

/**
 * A sheet of football club stickers and a stamp-edged page to stick them on. A corner curls up under the
 * pointer; pulling folds the sticker over off its backing, with the sound of it, and once it is
 * free it turns face up in the hand. On the page a sticker just moves. The sheet never runs out.
 */
export default function FootballStickers() {
  const prefix = useId().replace(/[^\w-]/g, '');
  const reduced = useReducedMotion();
  const stageRef = useRef<HTMLElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const looseRef = useRef<HTMLDivElement>(null);
  const cells = useRef(new Map<string, HTMLLIElement>());
  const sound = useRef<Sound | null>(null);
  const carry = useRef<Carry | null>(null);
  const [placed, setPlaced] = useState<Placed[]>([]);
  const [held, setHeld] = useState<Held | null>(null);
  const [fresh, setFresh] = useState<string | null>(null);
  const [on, setOn] = useState(true);
  const [message, setMessage] = useState('');
  // What the carry, made once, reads between renders.
  const latest = useRef({ placed, reduced });

  useEffect(() => {
    latest.current = { placed, reduced };
  }, [placed, reduced]);

  useEffect(() => {
    const noise = createSound();
    sound.current = noise;
    const hands = new Carry({
      stage: stageRef.current!,
      board: boardRef.current!,
      loose: () => looseRef.current,
      cell: (club) => cells.current.get(club),
      placed: () => latest.current.placed,
      still: () => latest.current.reduced,
      // Both are flushed so the sticker changes hands within one frame.
      onHold: (item) =>
        flushSync(() => {
          setHeld(item);
          setFresh(null);
        }),
      onLand: ({ club, from }, place) =>
        flushSync(() => {
          setHeld(null);
          setPlaced((all) => {
            const rest = all.filter((item) => item.key !== from?.key);
            return place ? [...rest, place] : rest;
          });
          // The sheet shows the next one of the pile, unless this one went back to it.
          setFresh(!from && place ? club : null);
          setMessage(`${shapeOf(club).club.name} ${place ? 'stuck on the page' : 'back on the sheet'}`);
        })
    });
    carry.current = hands;
    return () => {
      hands.destroy();
      noise.dispose();
    };
  }, []);

  const press = () => sound.current?.wake();
  const tear = (x: number) => sound.current?.peel((x / window.innerWidth) * 2 - 1);

  const nudge = (event: KeyboardEvent, item: Placed) => {
    if (event.key === 'Delete' || event.key === 'Backspace') {
      event.preventDefault();
      setPlaced((all) => all.filter((other) => other.key !== item.key));
      setMessage(`${shapeOf(item.club).club.name} removed`);
      cells.current.get(item.club)?.querySelector<HTMLElement>('[role="button"]')?.focus();
      return;
    }
    const by = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
    if (!by) return;
    event.preventDefault();
    const board = boardRef.current!.getBoundingClientRect();
    const step = event.shiftKey ? 24 : 8;
    const unit = (event.currentTarget as HTMLElement).offsetWidth / BOX;
    const to = fitOnBoard(
      board,
      { x: board.left + item.x * board.width + by[0] * step, y: board.top + item.y * board.height + by[1] * step },
      unit
    );
    const next = { ...item, x: (to.x - board.left) / board.width, y: (to.y - board.top) / board.height };
    setPlaced((all) => all.map((other) => (other.key === item.key ? next : other)));
  };

  const reset = () => {
    setPlaced([]);
    setMessage('Page cleared');
  };

  return (
    <section ref={stageRef} className={styles.stage} data-holding={held ? '' : undefined}>
      <StickerDefs shapes={SHAPES} prefix={prefix} />
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.pack}>
        <header className={styles.header}>
          <h2 className={styles.title}>
            <svg viewBox={`0 0 ${TITLE.width} ${TITLE.height}`} role="img" aria-label={TITLE.text} shapeRendering="crispEdges">
              <path d={TITLE.path} fill="currentColor" />
            </svg>
          </h2>
          <p className={styles.note}>
            <span>Peel and stick em on the page</span>
            <button
              type="button"
              className={styles.sfx}
              aria-label="Sound"
              aria-pressed={on}
              onClick={() => {
                sound.current?.setOn(!on);
                setOn(!on);
              }}
            >
              <Speaker on={on} />
            </button>
          </p>
        </header>

        <ul className={styles.sheet} aria-label="Sticker sheet">
          {SHAPES.map((shape) => (
            <SheetCell
              key={shape.club.id}
              shape={shape}
              prefix={prefix}
              gone={held?.from === null && held.club === shape.club.id}
              fresh={fresh === shape.club.id}
              still={reduced}
              cellRef={(el) => {
                if (el) cells.current.set(shape.club.id, el);
                else cells.current.delete(shape.club.id);
              }}
              onPress={press}
              onTear={tear}
              onDetach={(release, pointer) => carry.current?.take(shape.club.id, release, pointer)}
            />
          ))}
          <li className={styles.cell}>
            <button type="button" className={styles.reset} disabled={!placed.length} onClick={reset}>
              Reset
            </button>
          </li>
        </ul>

        <div ref={boardRef} className={styles.board} role="group" aria-label="Sticker page">
          <Stamp prefix={prefix} />
          {placed.map((item) => (
            <PlacedSticker
              key={item.key}
              item={item}
              name={shapeOf(item.club).club.name}
              prefix={prefix}
              gone={held?.from?.key === item.key}
              onPick={(spot, pointer) => carry.current?.pick(item, spot, pointer)}
              onKeyDown={(event) => nudge(event, item)}
            />
          ))}
        </div>
      </div>

      {held && (
        <div ref={looseRef} className={styles.loose}>
          <LooseSticker id={held.club} prefix={prefix} side="back" />
          <LooseSticker id={held.club} prefix={prefix} side="face" />
        </div>
      )}
      <p className={styles.live} aria-live="polite">
        {message}
      </p>
    </section>
  );
}

type SheetCellProps = {
  shape: StickerShape;
  prefix: string;
  gone: boolean;
  fresh: boolean;
  still: boolean;
  cellRef(el: HTMLLIElement | null): void;
  onPress(): void;
  onTear(x: number): void;
  onDetach(release: Release, pointer: PointerEvent | null): void;
};

/** A club's place on the sheet. A tap (or Enter) sends its sticker to a free spot on the page. */
function SheetCell({ shape, cellRef, ...rest }: SheetCellProps) {
  const handle = useRef<StickerHandle | null>(null);
  return (
    <li ref={cellRef} className={styles.cell}>
      <Sticker
        shape={shape}
        handle={handle}
        onTap={() => handle.current?.peelOff({ x: 0.92, y: 0.39 })}
        {...rest}
      />
    </li>
  );
}

function Speaker({ on }: { on: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      <path d="M1.5 5.8h2.4L7.8 2.6v10.8L3.9 10.2H1.5z" fill="currentColor" strokeLinejoin="round" />
      {on ? <path d="M10.4 5.6a3.4 3.4 0 0 1 0 4.8M12.6 3.4a6.5 6.5 0 0 1 0 9.2" /> : <path d="m11 6 4 4m0-4-4 4" />}
    </svg>
  );
}
