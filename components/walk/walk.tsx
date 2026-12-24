import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeftIcon, ChevronRightIcon, InfoIcon, RotateCcwIcon, Volume2Icon, VolumeXIcon, XIcon } from 'lucide-react';
import type { Activity } from 'lib/github-contributions';
import { cn } from 'lib/cn';
import type { Hud } from 'lib/walk/modes/mode';
import { soundWanted } from 'lib/walk/modes/sound';
import { VIEWS } from 'lib/walk/modes/names';
import { Walk } from 'lib/walk/walk';
import { type Item, SAME_AS, walkContent, walkStops } from './content';
import styles from './walk.module.css';

type Props = {
  contributions: Activity[];
  /** One of the other ways through the walk, 1 to 10. */
  view?: number;
  onView: (view: number) => void;
  onClose: () => void;
};

const outside = (href: string) => (href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {});

/** The 3D walk (`/?type=3d`): the canvas, the bar under it, the details panel, and the words for screen readers. */
export default function WalkView({ contributions, view, onView, onClose }: Props) {
  const host = useMemo(() => document.querySelector<HTMLElement>('[data-redraw-scope]'), []);
  const stage = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const walk = useRef<Walk | null>(null);
  const close = useRef(onClose);
  const [loaded, setLoaded] = useState(0);
  const [stop, setStop] = useState(0);
  const [hud, setHud] = useState<Hud | null>(null);
  const [sound, setSound] = useState(soundWanted);
  const [open, setOpen] = useState<Item | null>(null);
  const stops = useMemo(() => walkStops(contributions), [contributions]);

  useEffect(() => {
    close.current = onClose;
  }, [onClose]);

  const select = useCallback(
    (id: string) => {
      const item = stops.flatMap((s) => s.items).find((i) => i.id === (SAME_AS[id] ?? id));
      if (!item) return;
      if (item.href?.startsWith('http')) window.open(item.href, '_blank', 'noopener,noreferrer');
      else if (item.href) window.location.href = item.href;
      else {
        opener.current = document.activeElement as HTMLElement | null;
        setOpen(item);
      }
    },
    [stops]
  );

  useEffect(() => {
    const root = document.documentElement;
    // The walk is always in the site's dark theme; the visitor's own choice is put back after.
    const wasDark = root.classList.contains('dark');
    const scrolled = window.scrollY;
    root.classList.add('dark');
    root.setAttribute('data-walk', '');
    let running: Walk | null = null;
    // A canvas of its own for every run: one whose graphics context was let go can't be used again.
    const canvas = stage.current!.appendChild(document.createElement('canvas'));
    // Coming back to a plain page beats a broken picture.
    const fail = () => queueMicrotask(() => close.current());
    try {
      running = new Walk({
        canvas,
        content: walkContent(contributions),
        covered: () => ({
          top: document.querySelector('header')?.getBoundingClientRect().bottom ?? 0,
          bottom: window.innerHeight - (bar.current?.getBoundingClientRect().top ?? window.innerHeight)
        }),
        reduced: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        view: view ? VIEWS[view - 1].key : undefined,
        onHud: setHud,
        onLoad: setLoaded,
        onStop: setStop,
        onSelect: select,
        onFail: fail
      });
      walk.current = running;
      if (view && soundWanted()) running.sound.toggle(true);
      if (new URLSearchParams(window.location.search).has('debug')) {
        (window as unknown as { walk: Walk }).walk = running;
      }
      running.start().catch((error) => {
        console.error(error);
        fail();
      });
    } catch {
      fail();
    }
    return () => {
      running?.destroy();
      canvas.remove();
      walk.current = null;
      root.removeAttribute('data-walk');
      if (!wasDark) root.classList.remove('dark');
      window.scrollTo(0, scrolled);
    };
  }, [contributions, select, view]);

  const shut = useCallback(() => {
    setOpen(null);
    opener.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (open) panel.current?.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (open) shut();
      else if (!document.querySelector('[role=dialog]')) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, shut, onClose]);

  // The number keys pick a view: 1 to 9, and 0 for the tenth.
  useEffect(() => {
    if (!view) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey || document.querySelector('[role=dialog]')) return;
      if (/^\d$/.test(event.key)) onView(Number(event.key) || 10);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [view, onView]);

  const ready = loaded >= 1;
  const turnTo = (by: number) => onView((((view ?? 1) - 1 + by + VIEWS.length) % VIEWS.length) + 1);
  const go = (stops: number) => {
    setOpen(null);
    walk.current?.by(stops);
  };

  return (
    <>
      {host &&
        createPortal(
          <>
            <div ref={stage} className={cn(styles.stage, ready && styles.ready)} aria-hidden />
            {/* What the picture says, in words. Focus moves the camera to the object it belongs to. */}
            <div className={styles.words}>
              <h1>{stops[0].items[0].title}</h1>
              {stops.map((s, i) => (
                <section key={s.name} aria-label={s.name}>
                  <h2>{s.name}</h2>
                  <ul>
                    {s.items.map((item) => {
                      const focus = { onFocus: () => walk.current?.focus(item.id, i), onBlur: () => walk.current?.focus(null) };
                      return (
                        <li key={item.id}>
                          {item.href ? (
                            <a href={item.href} {...outside(item.href)} {...focus}>
                              {item.title}
                            </a>
                          ) : (
                            <>
                              <button type="button" aria-haspopup="dialog" onClick={() => select(item.id)} {...focus}>
                                {item.title}
                              </button>
                              <div>{item.body}</div>
                              {item.links?.map((l) => (
                                <a key={l.label} href={l.href} {...outside(l.href)} {...focus}>
                                  {l.label}
                                </a>
                              ))}
                            </>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </section>
              ))}
            </div>
          </>,
          host
        )}
      {createPortal(
        <>
          {!ready && (
            <div className={styles.loading} role="progressbar" aria-label="Loading the 3D walk" aria-valuenow={Math.round(loaded * 100)}>
              <i style={{ transform: `scaleX(${loaded})` }} />
            </div>
          )}
          {ready && view && hud && (
            <div className={styles.hud}>
              <span>{hud.goal}</span>
              {hud.score && <b>{hud.score}</b>}
              {!hud.done && (
                <small>{window.matchMedia('(pointer: coarse)').matches ? VIEWS[view - 1].touch : VIEWS[view - 1].keys}</small>
              )}
            </div>
          )}
          {ready && view && hud?.done && (
            <div className={styles.done} role="status">
              <strong>{hud.done}</strong>
              <button type="button" onClick={() => walk.current?.restart()}>
                Play again
              </button>
              <button type="button" onClick={() => turnTo(1)}>
                Next view
              </button>
            </div>
          )}
          {open && (
            <section ref={panel} className={styles.panel} role="dialog" aria-label={open.title} tabIndex={-1}>
              <button type="button" className={styles.icon} aria-label="Close details" onClick={shut}>
                <XIcon size={16} />
              </button>
              <h2>{open.title}</h2>
              <div>{open.body}</div>
              {open.links && (
                <footer>
                  {open.links.map((l) => (
                    <a key={l.label} href={l.href} {...outside(l.href)}>
                      {l.label}
                    </a>
                  ))}
                </footer>
              )}
            </section>
          )}
          <div ref={bar} className={styles.bar} role="toolbar" aria-label="3D walk">
            {view ? (
              <>
                <button type="button" className={styles.icon} aria-label="Previous view" onClick={() => turnTo(-1)}>
                  <ChevronLeftIcon size={16} />
                </button>
                <span className={cn(styles.name, styles.view)} aria-live="polite">
                  {VIEWS[view - 1].name}
                  <span>
                    {view}/{VIEWS.length}
                  </span>
                </span>
                <button type="button" className={styles.icon} aria-label="Next view" onClick={() => turnTo(1)}>
                  <ChevronRightIcon size={16} />
                </button>
                <i />
                <button type="button" className={styles.icon} aria-label="Start again" disabled={!ready} onClick={() => walk.current?.restart()}>
                  <RotateCcwIcon size={16} />
                </button>
                <button
                  type="button"
                  className={styles.icon}
                  aria-label="Sound"
                  aria-pressed={sound}
                  onClick={() => {
                    walk.current?.sound.toggle(!sound);
                    setSound(!sound);
                  }}
                >
                  {sound ? <Volume2Icon size={16} /> : <VolumeXIcon size={16} />}
                </button>
              </>
            ) : (
              <>
                <button type="button" className={styles.icon} aria-label="Previous stop" disabled={!ready || stop === 0} onClick={() => go(-1)}>
                  <ChevronLeftIcon size={16} />
                </button>
                <span className={styles.name} aria-live="polite">
                  {stops[stop].name}
                  <span>
                    {stop + 1}/{stops.length}
                  </span>
                </span>
                <button
                  type="button"
                  className={styles.icon}
                  aria-label="Next stop"
                  disabled={!ready || stop === stops.length - 1}
                  onClick={() => go(1)}
                >
                  <ChevronRightIcon size={16} />
                </button>
                <i />
                <button
                  type="button"
                  className={styles.icon}
                  aria-label="Details"
                  aria-expanded={!!open}
                  disabled={!ready}
                  onClick={() => (open ? shut() : select(stops[stop].items[0].id))}
                >
                  <InfoIcon size={16} />
                </button>
              </>
            )}
            <button type="button" className={styles.icon} aria-label="Leave 3D" onClick={onClose}>
              <XIcon size={16} />
            </button>
          </div>
        </>,
        document.body
      )}
    </>
  );
}
