import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useReducedMotion } from 'framer-motion';
import { ArrowUpRightIcon, ChartColumnIcon, Volume2Icon, VolumeOffIcon } from 'lucide-react';
import { PRODUCT } from 'data/profile';
import type { Activity } from 'lib/github-contributions';
import { CURVE_EXIT_EVENT } from 'lib/curve';
import { Overlay } from 'lib/curve/overlay';
import { CurveSound } from 'lib/curve/sound';
import { OPENINGS, type Opening } from 'lib/curve/opening';
import { type Frame, Stage } from 'lib/curve/stage';
import s from './curve.module.css';

type Phase = 'loading' | 'open' | 'closing' | 'gone';

/**
 * Keeps the calendar's button with it. A click on the calendar stands it up, so as it lies the button is
 * only there for the keyboard, by the legend; on the standing wall's foot it is for everyone.
 */
function placeWallButton(button: HTMLButtonElement, { wall, path, scan, scroll, open, view }: Frame) {
  if (!wall) return void (button.style.visibility = 'hidden');
  const up = wall.up > 0.5;
  const p = up
    ? wall.project(path, wall.width / 2 - 0.75, 1.05)
    : path.project(wall.handle.x - scan.width / 2, wall.handle.y - scroll);
  // Gone while the days are on their way, and once the calendar is far up the sheet or out of view.
  const there = Math.abs(wall.up - 0.5) * 2;
  const inView = up ? 1 : Math.min(1, Math.max(0, (p.scale - 0.54) / 0.08)) * Math.min(1, Math.max(0, (p.y - 40) / 60)) * Math.min(1, Math.max(0, (view.height * 0.94 - p.y) / 60));
  const shown = Math.max(0, there * 3 - 2) * inView * (open > 0.97 ? 1 : 0);
  const scale = Math.min(1.05, Math.max(0.8, p.scale));
  const focused = document.activeElement === button;
  // Hidden, it couldn't be tabbed to or would drop the focus, so there it only goes clear.
  button.style.visibility = shown > 0.02 || focused ? 'visible' : 'hidden';
  button.style.pointerEvents = up && shown > 0.02 ? '' : 'none';
  button.style.opacity = up || (focused && button.matches(':focus-visible')) ? shown.toFixed(3) : '0';
  button.style.transform = `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px) translate(-100%, -50%) scale(${scale.toFixed(3)})`;
}

/** Keeps what is said of the product under its logo while that is held up, or beside it where the screen is low. */
function placeProduct(box: HTMLElement, { logo, open }: Frame) {
  const shown = logo ? Math.max(0, (logo.up - 0.62) / 0.38) * (open > 0.97 ? 1 : 0) : 0;
  box.style.visibility = shown > 0.02 ? 'visible' : 'hidden';
  box.style.opacity = shown.toFixed(3);
  if (!logo || !shown) return;
  const { x, y, width, beside } = logo.spot;
  box.toggleAttribute('data-beside', beside);
  box.toggleAttribute('data-turned', logo.turned);
  const [left, top] = beside ? [x + width * 0.85, y] : [x, y + width * 0.66];
  box.style.transform = `translate(${left.toFixed(1)}px, ${(top + (1 - shown) * 14).toFixed(1)}px) translate(${beside ? '0, -50%' : '-50%, 0'})`;
}

/** A press that travels this many pixels turns the logo; a shorter one is a click. */
const DRAG_SLOP = 5;

/**
 * The home page as a curved sheet (`lib/curve`). The real page stays underneath and keeps the
 * scrolling, the links and what screen readers read; this draws it and passes clicks back to it.
 */
export default function Curve({ contributions, onClose }: { contributions: Activity[]; onClose: () => void }) {
  const stageHostRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLCanvasElement>(null);
  const navRef = useRef<HTMLUListElement>(null);
  const cornerRef = useRef<HTMLDivElement>(null);
  const wallRef = useRef<HTMLButtonElement>(null);
  const pickRef = useRef<HTMLButtonElement>(null);
  const productRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<Stage | null>(null);
  const reduced = !!useReducedMotion();
  const [phase, setPhase] = useState<Phase>('loading');
  const [sections, setSections] = useState<{ key: string; name: string }[]>([]);
  const [active, setActive] = useState(0);
  const [standing, setStanding] = useState(false);
  const [held, setHeld] = useState(false);
  const [sound] = useState(() => new CurveSound(reduced));
  // While the sound of the calendar and the logo is being chosen: `/?curve=1&sounds=1`.
  const [choosing] = useState(() => new URLSearchParams(window.location.search).has('sounds'));
  const [opening, setOpening] = useState<Opening>(sound.style);
  const [heard, setHeard] = useState(sound.on);
  const pickedRef = useRef(false);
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
    overlay.onActive = (index) => {
      setActive(index);
      if (stage.open > 0.97 && stage.logo.up + stage.wallUp === 0) sound.click(0.09);
    };
    const abort = new AbortController();
    const { signal } = abort;
    let ready = false;
    let leaving = 0;

    const placeDots = (placeDotsRef.current = () => {
      const dots = [...(navRef.current?.querySelectorAll('[data-dot]') ?? [])].map((dot) => dot.getBoundingClientRect());
      const taken = [navRef.current, cornerRef.current].map((element) => element?.getBoundingClientRect());
      stage.keepClear(
        taken.flatMap((box) => (box?.width ? [{ x0: box.left, y0: box.top, x1: box.right, y1: box.bottom }] : []))
      );
      overlay.dots = dots.filter((box) => box.width > 0).map((box) => ({ x: box.x + box.width / 2, y: box.y + box.height / 2 }));
    });
    stage.onFrame = (frame) => {
      overlay.draw(frame);
      sound.watch(frame);
      root.toggleAttribute('data-hot', frame.hit.link >= 0 || !!frame.hit.calendar || !!frame.hit.wall || !!frame.hit.logo);
      root.toggleAttribute('data-held', stage.logo.held);
      setHeld(stage.logo.held);
      setStanding(stage.standing);
      if (wallRef.current) placeWallButton(wallRef.current, frame);
      if (productRef.current) placeProduct(productRef.current, frame);
      // Picked up from the keyboard, the way on is there once it has arrived.
      if (pickedRef.current && stage.logo.up === 1 && document.activeElement === document.body) productRef.current?.querySelector('a')?.focus({ preventScroll: true });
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
    const onControls = (event: Event) => event.target instanceof Element && !!event.target.closest('button, a');
    root.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse') return;
      const point = pointOf(event);
      const note = overlay.noteAt(point);
      sound.pointed(point);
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
    // Held up, the logo turns with a drag from anywhere.
    let press: { x: number; y: number } | null = null;
    let dragged = false;
    root.addEventListener('pointerdown', (event) => {
      dragged = false;
      if (!stage.logo.held || onControls(event) || !event.isPrimary) return;
      press = pointOf(event);
    }, { signal });
    window.addEventListener('pointermove', (event) => {
      if (!press || !event.isPrimary) return;
      const point = pointOf(event);
      if (!dragged && Math.hypot(point.x - press.x, point.y - press.y) > DRAG_SLOP) {
        dragged = true;
        stage.logo.grab(point);
        root.setAttribute('data-turning', '');
      } else if (dragged) stage.logo.drag(point);
    }, { signal });
    const letGo = () => {
      press = null;
      stage.logo.release();
      root.removeAttribute('data-turning');
    };
    window.addEventListener('pointerup', letGo, { signal });
    window.addEventListener('pointercancel', letGo, { signal });
    root.addEventListener('click', (event) => {
      if (onControls(event) || !ready) return;
      if (stage.logo.held) {
        if (dragged) return;
        sound.click();
        return stage.pickUp(false);
      }
      const point = pointOf(event);
      const { link, calendar, wall, logo } = stage.pick(point);
      if (stage.standing) {
        // A finger reads the days with a tap; anywhere else, and any click, lays it back.
        if (wall && (event as PointerEvent).pointerType === 'touch') stage.touchWall(point);
        else {
          sound.click();
          stage.standWall(false);
        }
        return;
      }
      const note = overlay.noteAt(point);
      const element = stage.scan.links[note?.link ?? link]?.element;
      // What rises has a sound of its own; the press is only a tick.
      if ((calendar || logo) && !note) sound.click();
      else if (element) sound.thock();
      if (calendar && !note) stage.standWall(true);
      else if (logo && !note) stage.pickUp(true);
      else element?.click();
    }, { signal });
    // The buttons over the sheet knock when pressed, but for those that set off a sound of their own.
    root.addEventListener('click', (event) => {
      if (onControls(event) && !(event.target as Element).closest('[data-own-sound]')) sound.thock();
    }, { signal, capture: true });
    // Tabbing goes through the real page; the piece it reaches is lifted here.
    document.addEventListener('focusin', (event) => {
      if (!ready || root.contains(event.target as Node)) return;
      stage.setPointer(null);
      stage.point(stage.scan.links.findIndex((link) => link.element === event.target));
    }, { signal });
    window.addEventListener('keydown', (event) => {
      if (event.defaultPrevented) return;
      const turn = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
      if (turn && stage.logo.held) {
        event.preventDefault();
        return stage.logo.rotate(turn[0] * 0.22, turn[1] * 0.22);
      }
      if (event.key !== 'Escape') return;
      if (stage.logo.held || stage.standing) sound.click();
      else sound.thock();
      if (stage.logo.held) stage.pickUp(false);
      else if (stage.standing) stage.standWall(false);
      else exit();
    }, { signal });
    window.addEventListener(CURVE_EXIT_EVENT, exit, { signal });

    return () => {
      abort.abort();
      observer.disconnect();
      clearTimeout(timer);
      clearTimeout(leaving);
      stage.dispose();
      sound.dispose();
      canvas.remove();
      stageRef.current = null;
    };
  }, [contributions, exit, reduced, sound]);

  // The wires leave from the list's dots, which exist once the sections are known.
  useEffect(() => placeDotsRef.current(), [sections]);

  // Put back, the keyboard returns to where the logo was picked up.
  useEffect(() => {
    if (held) return;
    if (pickedRef.current) pickRef.current?.focus({ preventScroll: true });
    pickedRef.current = false;
  }, [held]);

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
          data-own-sound
          aria-pressed={standing}
          aria-label="Stand the GitHub calendar up"
          onClick={() => stageRef.current?.standWall(!stageRef.current.standing)}
        >
          <ChartColumnIcon size={13} aria-hidden />
          {standing ? 'Lay it flat' : 'Stand it up'}
        </button>
        <button
          ref={pickRef}
          type="button"
          className={s.pick}
          data-own-sound
          disabled={held}
          onClick={() => {
            pickedRef.current = true;
            stageRef.current?.pickUp(true);
          }}
        >
          Pick up the {PRODUCT.name} logo
        </button>
        <div ref={productRef} className={s.product}>
          <span className={s.hint} aria-hidden>
            Drag to turn
          </span>
          <h2>{PRODUCT.name}</h2>
          <p>{PRODUCT.description.split('. ')[0]}.</p>
          <div className={s.actions}>
            <a href={PRODUCT.url} target="_blank" rel="noopener">
              Try {PRODUCT.name}
              <ArrowUpRightIcon size={15} aria-hidden />
            </a>
            <button type="button" data-own-sound onClick={() => stageRef.current?.pickUp(false)}>
              Put it back
            </button>
          </div>
        </div>
        {choosing && (
          <div className={s.choice} role="group" aria-label="Opening sound">
            {OPENINGS.map((style) => (
              <button
                key={style}
                type="button"
                data-own-sound
                aria-pressed={style === opening}
                onClick={() => {
                  sound.style = style;
                  setOpening(style);
                  sound.opening('wall', true);
                }}
              >
                {style}
              </button>
            ))}
          </div>
        )}
        <div ref={cornerRef} className={s.corner}>
          <button type="button" className={s.back} onClick={exit}>
            {/* A flat page with its lines of text. */}
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <rect x="4" y="2.5" width="16" height="19" rx="3" />
              <path d="M8.5 8h7M8.5 12.5h7M8.5 17h4" />
            </svg>
            Back to flat
            <kbd>Esc</kbd>
          </button>
          <button
            type="button"
            className={s.sound}
            data-own-sound
            aria-label="Sounds"
            aria-pressed={heard}
            title={heard ? 'Turn sounds off' : 'Turn sounds on'}
            onClick={() => {
              sound.set(!heard);
              setHeard(!heard);
            }}
          >
            {heard ? <Volume2Icon size={16} aria-hidden /> : <VolumeOffIcon size={16} aria-hidden />}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
