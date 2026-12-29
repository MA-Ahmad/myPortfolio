import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useReducedMotion } from 'framer-motion';
import { ChartColumnIcon, SquareIcon } from 'lucide-react';
import type { Activity } from 'lib/github-contributions';
import { CURVE_EXIT_EVENT } from 'lib/curve';
import { Overlay } from 'lib/curve/overlay';
import { type Frame, Stage } from 'lib/curve/stage';
import s from './curve.module.css';

type Phase = 'loading' | 'open' | 'closing' | 'gone';

/**
 * Keeps the wall's button with it: on its foot in the middle, under it at the side (there once it is
 * pointed at or tabbed to, and always on a touch screen, which can't point), or by the calendar's legend where the screen has no room at the side.
 */
function placeWallButton(button: HTMLButtonElement, { wall, path, scan, scroll, open, view }: Frame) {
  if (!wall) return void (button.style.visibility = 'hidden');
  const middle = wall.up > 0.5;
  const aside = !middle && wall.beside;
  const p = middle
    ? wall.project(path, wall.width / 2 - 0.75, 1.05)
    : aside
      ? wall.project(path, 0, 0)
      : path.project(wall.handle.x - scan.width / 2, wall.handle.y - scroll);
  const clamp = (value: number) => Math.min(1, Math.max(0, value));
  // Gone while the wall is on its way, and once the calendar is far up the sheet or out of view.
  const still = clamp(Math.abs(wall.up - 0.5) * 6 - 2);
  const inView = clamp((p.scale - 0.54) / 0.08) * clamp((p.y - 40) / 60) * clamp((view.height * 0.94 - p.y) / 60);
  const focused = document.activeElement === button && button.matches(':focus-visible');
  const touch = window.matchMedia('(hover: none)').matches;
  const shown = still * (middle ? 1 : aside ? (focused || touch ? 1 : wall.glow) * wall.there : inView) * (open > 0.97 ? 1 : 0);
  const scale = Math.min(1.05, Math.max(0.8, p.scale));
  // Hiding it would take it from the keyboard, so there it only goes clear.
  button.style.visibility = shown > 0.02 || (aside && wall.there > 0.4) || document.activeElement === button ? 'visible' : 'hidden';
  button.style.pointerEvents = shown > 0.02 && (!aside || touch) ? '' : 'none';
  button.style.opacity = shown.toFixed(3);
  button.style.transform = `translate(${p.x.toFixed(1)}px, ${(p.y + (aside ? 24 : 0)).toFixed(1)}px) translate(${aside ? -50 : -100}%, -50%) scale(${scale.toFixed(3)})`;
}

/**
 * The home page as a curved sheet (`lib/curve`). The real page stays underneath and keeps the
 * scrolling, the links and what screen readers read; this draws it and passes clicks back to it.
 */
export default function Curve({ contributions, onClose }: { contributions: Activity[]; onClose: () => void }) {
  const stageHostRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLCanvasElement>(null);
  const navRef = useRef<HTMLUListElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);
  const wallRef = useRef<HTMLButtonElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<Stage | null>(null);
  const reduced = !!useReducedMotion();
  const [phase, setPhase] = useState<Phase>('loading');
  const [sections, setSections] = useState<{ key: string; name: string }[]>([]);
  const [active, setActive] = useState(0);
  const [standing, setStanding] = useState(false);
  const [beside, setBeside] = useState(false);
  const placeDotsRef = useRef(() => {});
  const closeRef = useRef(onClose);
  useEffect(() => {
    closeRef.current = onClose;
  }, [onClose]);

  const exit = useCallback(() => {
    if (!stageRef.current?.open) return closeRef.current();
    setPhase('closing');
    stageRef.current.close();
  }, []);

  useEffect(() => {
    const host = stageHostRef.current;
    const overlayCanvas = overlayRef.current;
    const root = rootRef.current;
    if (!host || !overlayCanvas || !root) return;
    // A canvas of its own each time: a graphics context can't be used again once it is let go.
    const canvas = document.createElement('canvas');
    host.append(canvas);
    let stage: Stage;
    try {
      stage = new Stage(canvas, reduced, contributions);
    } catch {
      // No WebGL: the page simply stays as it is.
      canvas.remove();
      closeRef.current();
      return;
    }
    stageRef.current = stage;
    const overlay = new Overlay(overlayCanvas);
    overlay.counts = new Map(contributions.map((day) => [day.date, day.count]));
    overlay.onActive = setActive;
    const abort = new AbortController();
    const { signal } = abort;
    let ready = false;
    let leaving = 0;

    const placeDots = (placeDotsRef.current = () => {
      const dots = [...(navRef.current?.querySelectorAll('[data-dot]') ?? [])].map((dot) => dot.getBoundingClientRect());
      const taken = [navRef.current, backRef.current].map((element) => element?.getBoundingClientRect());
      stage.keepClear(
        taken.flatMap((box) => (box?.width ? [{ x0: box.left, y0: box.top, x1: box.right, y1: box.bottom }] : []))
      );
      overlay.dots = dots.filter((box) => box.width > 0).map((box) => ({ x: box.x + box.width / 2, y: box.y + box.height / 2 }));
    });
    stage.onFrame = (frame) => {
      overlay.draw(frame);
      root.toggleAttribute('data-hot', frame.hit.link >= 0 || !!frame.hit.calendar || !!frame.hit.wall);
      setStanding(stage.standing);
      setBeside(!!frame.wall?.beside);
      if (wallRef.current) placeWallButton(wallRef.current, frame);
    };
    stage.onClosed = () => {
      setPhase('gone');
      leaving = window.setTimeout(() => closeRef.current(), 200);
    };

    stage.load().then((loaded) => {
      if (signal.aborted) return;
      if (!loaded) return closeRef.current();
      ready = true;
      setSections(stage.scan.sections.map(({ key, name }) => ({ key, name })));
      stage.start();
      setPhase('open');
    });

    // The page can change under the sheet: a section opened from here, or the window resized.
    let timer = 0;
    let size = '';
    const observer = new ResizeObserver(() => {
      const scope = document.querySelector('[data-redraw-scope]');
      const now = `${window.innerWidth}x${window.innerHeight}x${scope?.clientHeight}`;
      if (!ready || now === size) return void (size = now);
      size = now;
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        void stage.refresh().then(placeDots);
      }, 140);
    });
    const scope = document.querySelector('[data-redraw-scope]');
    if (scope) observer.observe(scope);
    observer.observe(root);

    const pointOf = (event: PointerEvent | MouseEvent) => ({ x: event.clientX, y: event.clientY });
    const onControls = (event: Event) => event.target instanceof Element && !!event.target.closest('button');
    root.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse') return;
      const point = pointOf(event);
      const note = overlay.noteAt(point);
      stage.setPointer(onControls(event) ? null : point);
      if (note) {
        stage.setPointer(null);
        stage.point(note.link);
      } else if (onControls(event)) stage.point(-1);
    }, { signal });
    root.addEventListener('pointerleave', () => {
      stage.setPointer(null);
      stage.point(-1);
    }, { signal });
    root.addEventListener('click', (event) => {
      if (onControls(event) || !ready) return;
      const point = pointOf(event);
      const { link, calendar, wall } = stage.pick(point);
      if (stage.standing) {
        // A finger reads the days with a tap; anywhere else, and any click, puts it back.
        if (wall && (event as PointerEvent).pointerType === 'touch') stage.touchWall(point);
        else stage.standWall(false);
        return;
      }
      const note = overlay.noteAt(point);
      if ((wall || calendar) && !note) stage.standWall(true);
      else stage.scan.links[note?.link ?? link]?.element.click();
    }, { signal });
    // Tabbing goes through the real page; the piece it reaches is lifted here.
    document.addEventListener('focusin', (event) => {
      if (!ready || root.contains(event.target as Node)) return;
      stage.setPointer(null);
      stage.point(stage.scan.links.findIndex((link) => link.element === event.target));
    }, { signal });
    window.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return;
      if (stage.standing) stage.standWall(false);
      else exit();
    }, { signal });
    window.addEventListener(CURVE_EXIT_EVENT, exit, { signal });

    return () => {
      abort.abort();
      observer.disconnect();
      clearTimeout(timer);
      clearTimeout(leaving);
      stage.dispose();
      canvas.remove();
      stageRef.current = null;
    };
  }, [contributions, exit, reduced]);

  // The wires leave from the list's dots, which exist once the sections are known.
  useEffect(() => placeDotsRef.current(), [sections]);

  const goTo = (index: number) => {
    const stage = stageRef.current;
    const section = stage?.scan.sections[index];
    if (!section) return;
    // Its heading comes to rest in the upper part of the screen, where the sheet starts to turn up.
    const top = index === 0 ? 0 : stage.scrollFor(index);
    window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });
  };

  return createPortal(
    <div ref={rootRef} className={s.root} data-phase={phase} data-redraw-ignore>
      <div className={s.void} />
      <div ref={stageHostRef} className={s.stage} aria-hidden />
      <canvas ref={overlayRef} className={s.overlay} aria-hidden />
      <nav className={s.hud} aria-label="Sections">
        <ul ref={navRef} className={s.nav}>
          {sections.map((section, index) => (
            <li key={section.key}>
              <button type="button" className={s.item} aria-current={index === active || undefined} onClick={() => goTo(index)}>
                {section.name}
                <span className={s.dot} data-dot />
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <div className={s.hud}>
        <button
          ref={wallRef}
          type="button"
          className={s.wall}
          aria-pressed={standing}
          aria-label="View the GitHub calendar as a wall"
          onClick={() => stageRef.current?.standWall(!stageRef.current.standing)}
        >
          <ChartColumnIcon size={13} aria-hidden />
          {standing ? 'Put it back' : beside ? 'Bring it closer' : 'View as a wall'}
        </button>
        <button ref={backRef} type="button" className={s.back} onClick={exit}>
          <SquareIcon size={15} aria-hidden />
          Back to flat
          <kbd>Esc</kbd>
        </button>
      </div>
    </div>,
    document.body
  );
}
