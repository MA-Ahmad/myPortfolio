export type CursorCardOptions = {
  /** The area watched for titles or links that carry `data-preview="<key>"`. */
  area: HTMLElement;
  /** The fixed layer that is moved; what is inside it fades and grows on its own. */
  card: HTMLElement;
  width: number;
  height: number;
  keys: Set<string>;
  onShow: (key: string | null) => void;
  /** The card moved to the other side of the cursor, to stay inside the window. */
  onFlip: (flip: { x: boolean; y: boolean }) => void;
  /**
   * Keep the card up this long in the gaps of a `data-preview-group`, so it carries across to the next
   * trigger there. Anywhere else it hides at once.
   */
  linger?: number;
  /** Show the card under a trigger that takes keyboard focus. */
  focus?: boolean;
  /** Where the mouse already is, when the card is set up under it: no move may come to say so. */
  from?: { x: number; y: number } | null;
};

/** How far from the cursor the card sits, and how close it may come to the window's edge. */
const OFFSET = 20;
const MARGIN = 12;
/** Each 60fps frame closes this much of the gap to the cursor: quick to follow, never rigid. */
const FOLLOW = 0.3;
/** The lean into a sideways move, in degrees per pixel moved, and its cap. */
const LEAN = 0.35;
const MAX_LEAN = 4;

export const FINE_POINTER = '(hover: hover) and (pointer: fine)';
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

/**
 * Floats a card beside the cursor while it is over a trigger, and has it follow the cursor there.
 * Only mouse and trackpad pointers get it: a tap opens the link. Returns the cleanup.
 */
export function followCursor({
  area,
  card,
  width,
  height,
  keys,
  onShow,
  onFlip,
  linger = 0,
  focus = false,
  from = null
}: CursorCardOptions) {
  const reduced = window.matchMedia(REDUCED_MOTION);

  const cursor = { x: from?.x ?? 0, y: from?.y ?? 0 };
  const at = { x: 0, y: 0 };
  let lean = 0;
  let shown: string | null = null;
  let flipped = { x: false, y: false };
  let frame = 0;
  let last = 0;
  let hiding = 0;

  const target = () => {
    const x = cursor.x + OFFSET + width > window.innerWidth - MARGIN;
    const y = cursor.y + OFFSET + height > window.innerHeight - MARGIN;
    if (x !== flipped.x || y !== flipped.y) {
      flipped = { x, y };
      onFlip(flipped);
    }
    return {
      x: Math.max(MARGIN, x ? cursor.x - OFFSET - width : cursor.x + OFFSET),
      y: Math.max(MARGIN, y ? cursor.y - OFFSET - height : cursor.y + OFFSET)
    };
  };

  const draw = () => {
    card.style.transform = `translate3d(${at.x}px, ${at.y}px, 0) rotate(${lean}deg)`;
  };

  const tick = (now: number) => {
    // Frame-rate independent: a 120Hz screen takes two smaller steps for one 60Hz step.
    const steps = Math.min(now - last, 64) / (1000 / 60);
    last = now;
    const goal = target();
    const k = reduced.matches ? 1 : 1 - Math.pow(1 - FOLLOW, steps);
    const dx = (goal.x - at.x) * k;
    at.x += dx;
    at.y += (goal.y - at.y) * k;
    const leanGoal = reduced.matches
      ? 0
      : Math.max(-MAX_LEAN, Math.min(MAX_LEAN, (dx / Math.max(steps, 0.5)) * LEAN));
    lean += (leanGoal - lean) * (1 - Math.pow(1 - 0.2, steps));
    draw();
    const settled =
      Math.abs(goal.x - at.x) < 0.1 && Math.abs(goal.y - at.y) < 0.1 && Math.abs(lean) < 0.01;
    if (settled) {
      at.x = goal.x;
      at.y = goal.y;
      lean = 0;
      draw();
      frame = 0;
    } else {
      frame = requestAnimationFrame(tick);
    }
  };

  const run = () => {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  };

  const show = (key: string | null) => {
    window.clearTimeout(hiding);
    if (key === shown) return;
    // Appearing, it starts at the cursor rather than gliding in from wherever it last hid.
    if (!shown && key) {
      const goal = target();
      at.x = goal.x;
      at.y = goal.y;
      lean = 0;
      draw();
    }
    shown = key;
    onShow(key);
  };

  // The trigger under a point, if it has a card.
  const keyAt = (el: Element | null) => {
    const trigger = el?.closest<HTMLElement>('[data-preview]');
    if (!trigger || !area.contains(trigger)) return null;
    const key = trigger.dataset.preview!;
    return keys.has(key) ? key : null;
  };

  const onMove = (event: PointerEvent) => {
    if (event.pointerType === 'touch') return;
    cursor.x = event.clientX;
    cursor.y = event.clientY;
    const el = event.target as Element;
    const key = keyAt(el);
    const inGap = !key && !el.closest('a, button') && el.closest('[data-preview-group]');
    if (inGap && shown && linger) {
      window.clearTimeout(hiding);
      hiding = window.setTimeout(() => show(null), linger);
    } else {
      show(key);
    }
    if (shown) run();
  };
  const onLeave = () => show(null);
  // Scrolling slides triggers under a still cursor: show whichever one is there now.
  const onScroll = () => {
    if (shown) show(keyAt(document.elementFromPoint(cursor.x, cursor.y)));
  };
  // A key may change the page under a still cursor; the next move brings the card back.
  const onKey = () => show(null);
  const onFocus = () => {
    const el = document.activeElement;
    if (!el?.matches(':focus-visible')) return;
    const key = keyAt(el);
    if (!key) return;
    const box = el.getBoundingClientRect();
    cursor.x = box.left + box.width / 2 - OFFSET;
    cursor.y = box.bottom - OFFSET / 2;
    show(key);
    run();
  };

  area.addEventListener('pointermove', onMove);
  area.addEventListener('pointerover', onMove);
  area.addEventListener('pointerleave', onLeave);
  area.addEventListener('pointerdown', onLeave);
  window.addEventListener('scroll', onScroll, { capture: true, passive: true });
  window.addEventListener('keydown', onKey);
  window.addEventListener('blur', onLeave);
  if (focus) {
    area.addEventListener('focusin', onFocus);
    area.addEventListener('focusout', onLeave);
    onFocus();
  }
  if (from) show(keyAt(document.elementFromPoint(from.x, from.y)));
  return () => {
    cancelAnimationFrame(frame);
    window.clearTimeout(hiding);
    area.removeEventListener('pointermove', onMove);
    area.removeEventListener('pointerover', onMove);
    area.removeEventListener('pointerleave', onLeave);
    area.removeEventListener('pointerdown', onLeave);
    window.removeEventListener('scroll', onScroll, { capture: true });
    window.removeEventListener('keydown', onKey);
    window.removeEventListener('blur', onLeave);
    area.removeEventListener('focusin', onFocus);
    area.removeEventListener('focusout', onLeave);
  };
}
