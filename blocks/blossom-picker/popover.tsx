'use client';

// BlossomPopover: the picker opening from a trigger (a button), as in the app: it blooms out of the trigger, sits
// centred above it (or below, with side="bottom"), and folds away on Escape, a press outside, or `open` going false.
// Focus moves into the petals on opening and back to the trigger on closing. Rendered in a portal on <body>.
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject
} from 'react';
import { createPortal } from 'react-dom';
import { SIZE } from './layout';
import styles from './blossom-picker.module.css';

export type BlossomPopoverProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** what it opens from: its centre lines up with the disc's */
  anchor: RefObject<HTMLElement | null>;
  side?: 'top' | 'bottom';
  /** the gap between the trigger and the disc (px) */
  offset?: number;
  /** a BlossomPicker; it gets `closing` while it folds away */
  children: (closing: boolean) => ReactNode;
};

const CLOSE_MS = 190;

export function BlossomPopover({
  open,
  onOpenChange,
  anchor,
  side = 'top',
  offset = 16,
  children
}: BlossomPopoverProps) {
  // mounted from the moment it opens (set while rendering, not in an effect), and closing while it folds away
  const [mounted, setMounted] = useState(open);
  if (open && !mounted) setMounted(true);
  const closing = mounted && !open;
  const [pos, setPos] = useState<{ left: number; top: number } | null>(null);
  const box = useRef<HTMLDivElement>(null);

  // unmount after the fold (opening again mid-fold cancels it)
  useEffect(() => {
    if (!closing) return;
    const t = setTimeout(() => {
      setMounted(false);
      anchor.current?.focus({ preventScroll: true });
    }, CLOSE_MS);
    return () => clearTimeout(t);
  }, [closing, anchor]);

  // where it sits: centred on the trigger, kept on screen
  useLayoutEffect(() => {
    if (!mounted) return;
    const place = () => {
      const r = anchor.current?.getBoundingClientRect();
      if (!r) return;
      const cx = r.left + r.width / 2;
      const left = Math.max(12, Math.min(innerWidth - SIZE - 12 - 70, cx - SIZE / 2));
      const top = side === 'top' ? r.top - offset - SIZE : r.bottom + offset;
      setPos({ left, top: Math.max(12, Math.min(innerHeight - SIZE - 12, top)) });
    };
    place();
    addEventListener('resize', place);
    addEventListener('scroll', place, true);
    return () => {
      removeEventListener('resize', place);
      removeEventListener('scroll', place, true);
    };
  }, [mounted, side, offset, anchor]);

  // focus the petals on opening; Escape and a press outside close it
  useEffect(() => {
    if (!mounted || closing) return;
    requestAnimationFrame(() =>
      box.current
        ?.querySelector<HTMLElement>('[role="option"][tabindex="0"]')
        ?.focus({ preventScroll: true })
    );
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onOpenChange(false);
      }
    };
    const down = (e: PointerEvent) => {
      const t = e.target as Node;
      if (box.current?.contains(t) || anchor.current?.contains(t)) return;
      onOpenChange(false);
    };
    addEventListener('keydown', key);
    addEventListener('pointerdown', down, true);
    return () => {
      removeEventListener('keydown', key);
      removeEventListener('pointerdown', down, true);
    };
  }, [mounted, closing, onOpenChange, anchor]);

  if (!mounted || !pos) return null;
  return createPortal(
    <div
      ref={box}
      className={styles.popover}
      role="dialog"
      aria-label="Colour picker"
      style={{
        left: pos.left,
        top: pos.top,
        ['--bp-origin' as string]: side === 'top' ? '50% 100%' : '50% 0%'
      }}
    >
      {children(closing)}
    </div>,
    document.body
  );
}
