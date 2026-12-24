import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeftIcon, ChevronRightIcon, XIcon } from 'lucide-react';
import type { Activity } from 'lib/github-contributions';
import { cn } from 'lib/cn';
import { SECTIONS, type SectionKey } from 'lib/walk/designs/names';
import { Walk } from 'lib/walk/walk';
import { walkContent } from './content';
import styles from './walk.module.css';

type Props = {
  contributions: Activity[];
  section: SectionKey;
  onSection: (section: SectionKey) => void;
  onClose: () => void;
};

/** Other designs for the walk's sections (`/?type=3d&designs=intro`), one after another, to choose from. */
export default function Designs({ contributions, section, onSection, onClose }: Props) {
  const host = useMemo(() => document.querySelector<HTMLElement>('[data-redraw-scope]'), []);
  const stage = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const walk = useRef<Walk | null>(null);
  const close = useRef(onClose);
  const [loaded, setLoaded] = useState(0);
  const [design, setDesign] = useState(0);
  const { designs } = SECTIONS.find((s) => s.key === section)!;

  useEffect(() => {
    close.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const root = document.documentElement;
    const wasDark = root.classList.contains('dark');
    root.classList.add('dark');
    root.setAttribute('data-walk', '');
    const canvas = stage.current!.appendChild(document.createElement('canvas'));
    const fail = () => queueMicrotask(() => close.current());
    let running: Walk | null = null;
    try {
      running = new Walk({
        canvas,
        content: walkContent(contributions),
        covered: () => ({
          top: document.querySelector('header')?.getBoundingClientRect().bottom ?? 0,
          bottom: window.innerHeight - (bar.current?.getBoundingClientRect().top ?? window.innerHeight)
        }),
        reduced: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        designs: section,
        onLoad: setLoaded,
        onStop: setDesign,
        onSelect: () => {},
        onFail: fail
      });
      walk.current = running;
      if (new URLSearchParams(window.location.search).has('debug')) (window as unknown as { walk: Walk }).walk = running;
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
    };
  }, [contributions, section]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey || document.querySelector('[role=dialog]')) return;
      const n = Number(event.key);
      if (event.key === 'Escape') onClose();
      else if (event.key !== ' ' && n >= 1 && n <= designs.length) walk.current?.go(n - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [designs, onClose]);

  const ready = loaded >= 1;
  return (
    <>
      {host && createPortal(<div ref={stage} className={cn(styles.stage, ready && styles.ready)} aria-hidden />, host)}
      {createPortal(
        <>
          {!ready && (
            <div className={styles.loading} role="progressbar" aria-label="Loading the designs" aria-valuenow={Math.round(loaded * 100)}>
              <i style={{ transform: `scaleX(${loaded})` }} />
            </div>
          )}
          <div ref={bar} className={cn(styles.bar, styles.designs)} role="toolbar" aria-label="Designs">
            <div>
              {SECTIONS.map((s) => (
                <button key={s.key} type="button" className={styles.tab} aria-pressed={s.key === section} onClick={() => onSection(s.key)}>
                  {s.name}
                </button>
              ))}
            </div>
            <i />
            <div>
              <button type="button" className={styles.icon} aria-label="Previous design" disabled={!ready || design === 0} onClick={() => walk.current?.by(-1)}>
                <ChevronLeftIcon size={16} />
              </button>
              <span className={cn(styles.name, styles.view)} aria-live="polite">
                {designs[design]}
                <span>
                  {design + 1}/{designs.length}
                </span>
              </span>
              <button
                type="button"
                className={styles.icon}
                aria-label="Next design"
                disabled={!ready || design === designs.length - 1}
                onClick={() => walk.current?.by(1)}
              >
                <ChevronRightIcon size={16} />
              </button>
              <button type="button" className={styles.icon} aria-label="Leave 3D" onClick={onClose}>
                <XIcon size={16} />
              </button>
            </div>
          </div>
        </>,
        document.body
      )}
    </>
  );
}
