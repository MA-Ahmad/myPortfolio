import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useReducedMotion } from 'framer-motion';
import { SquareIcon } from 'lucide-react';
import type { Activity } from 'lib/github-contributions';
import { CURVE_EXIT_EVENT } from 'lib/curve';
import { Overlay } from 'lib/curve/overlay';
import { Stage } from 'lib/curve/stage';
import { TOPS, topAsked } from 'lib/curve/tops';
import s from './curve.module.css';

type Phase = 'loading' | 'open' | 'closing' | 'gone';

/**
 * The home page as a curved sheet (`lib/curve`). The real page stays underneath and keeps the
 * scrolling, the links and what screen readers read; this draws it and passes clicks back to it.
 */
export default function Curve({ contributions, onClose }: { contributions: Activity[]; onClose: () => void }) {
  const stageHostRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLCanvasElement>(null);
  const navRef = useRef<HTMLUListElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<Stage | null>(null);
  const reduced = !!useReducedMotion();
  const [phase, setPhase] = useState<Phase>('loading');
  const [sections, setSections] = useState<{ key: string; name: string }[]>([]);
  const [active, setActive] = useState(0);
  const [top, setTop] = useState(topAsked);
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
      stage = new Stage(canvas, reduced);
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
      overlay.dots = dots.filter((box) => box.width > 0).map((box) => ({ x: box.x + box.width / 2, y: box.y + box.height / 2 }));
    });
    stage.onFrame = (frame) => {
      overlay.draw(frame);
      root.toggleAttribute('data-hot', frame.hit.link >= 0);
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
      const link = overlay.noteAt(point)?.link ?? stage.pick(point).link;
      stage.scan.links[link]?.element.click();
    }, { signal });
    // Tabbing goes through the real page; the piece it reaches is lifted here.
    document.addEventListener('focusin', (event) => {
      if (!ready || root.contains(event.target as Node)) return;
      stage.setPointer(null);
      stage.point(stage.scan.links.findIndex((link) => link.element === event.target));
    }, { signal });
    window.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !event.defaultPrevented) exit();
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

  // On trial: the pixels above the page, one design at a time.
  const chooseTop = useCallback((design: number) => {
    setTop(design);
    stageRef.current?.setTop(design);
    const url = new URL(location.href);
    url.searchParams.set('top', String(design));
    history.replaceState(history.state, '', url);
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  }, [reduced]);
  const choosing = top > 0;
  useEffect(() => {
    if (!choosing) return;
    const onKey = (event: KeyboardEvent) => {
      const design = Number(event.key);
      if (event.metaKey || event.ctrlKey || event.altKey || !(design >= 1 && design <= TOPS.length)) return;
      chooseTop(design);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [choosing, chooseTop]);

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
      {choosing && (
        <div className={s.hud}>
          <div className={s.tops} role="group" aria-label="Designs for the top">
            {TOPS.map((name, index) => (
              <button key={name} type="button" aria-label={name} aria-pressed={top === index + 1} onClick={() => chooseTop(index + 1)}>
                <b>{index + 1}</b>
                <span>{name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
      <div className={s.hud}>
        <button type="button" className={s.back} onClick={exit}>
          <SquareIcon size={15} aria-hidden />
          Back to flat
          <kbd>Esc</kbd>
        </button>
      </div>
    </div>,
    document.body
  );
}
