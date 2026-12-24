import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeftIcon, ChevronRightIcon, XIcon } from 'lucide-react';
import type { Activity } from 'lib/github-contributions';
import { cn } from 'lib/cn';
import { Walk } from 'lib/walk3d/engine';
import { WORLDS, type WorldName } from 'lib/walk3d/worlds';
import styles from './walk3d.module.css';

type Props = {
  contributions: Activity[];
  world: WorldName;
  onWorld: (world: WorldName) => void;
  onClose: () => void;
};

/** A block of the page is a stop if it is a section, or a group of small ones. */
function findSections(frame: Element): HTMLElement[] {
  return Array.from(frame.children).filter(
    (el): el is HTMLElement => el instanceof HTMLElement && el.offsetHeight >= 60 && !el.classList.contains('stripe-divider')
  );
}

const nameOf = (el: HTMLElement, i: number) => {
  if (i === 0) return 'Intro';
  const title = el.querySelector('h2')?.firstChild?.textContent?.trim();
  return !title || title === 'Social links' ? 'About' : title;
};

/** The 3D walk through the home page (`/?type=3d`) and its toolbar. */
export default function Walk3D({ contributions, world, onWorld, onClose }: Props) {
  const walk = useRef<Walk | null>(null);
  const [names, setNames] = useState<string[]>([]);
  const [stop, setStop] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const host = document.querySelector<HTMLElement>('[data-redraw-scope]');
    const frame = host?.querySelector('main .site-frame');
    if (!host || !frame) return;
    // The walk is always in the site's dark theme; the visitor's own choice is put back after.
    const root = document.documentElement;
    const wasDark = root.classList.contains('dark');
    root.classList.add('dark');
    const sections = findSections(frame);
    const titles = sections.map(nameOf);
    try {
      walk.current = new Walk({
        host,
        sections,
        inset: { top: 64, bottom: window.innerWidth <= 560 ? 116 : 76 },
        world,
        levels: contributions.map((day) => day.level),
        reduced: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        onStop: (index) => {
          setNames(titles);
          setStop(index);
        }
      });
    } catch {
      queueMicrotask(() => setFailed(true)); // no WebGL here
    }
    return () => {
      walk.current?.destroy();
      walk.current = null;
      if (!wasDark) root.classList.remove('dark');
    };
    // The world is changed on the running walk below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contributions]);

  useEffect(() => {
    walk.current?.setWorld(world);
  }, [world]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !document.querySelector('[role=dialog]')) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return createPortal(
    <div className={styles.bar} role="toolbar" aria-label="3D walk">
      {failed ? (
        <span className={styles.name}>3D isn’t available in this browser</span>
      ) : (
        <>
          <button className={styles.icon} aria-label="Previous section" disabled={stop === 0} onClick={() => walk.current?.stopAt(stop - 1)}>
            <ChevronLeftIcon size={16} />
          </button>
          <span className={styles.name} aria-live="polite">
            {names[stop]}
            <span>
              {stop + 1}/{names.length}
            </span>
          </span>
          <button
            className={styles.icon}
            aria-label="Next section"
            disabled={stop === names.length - 1}
            onClick={() => walk.current?.stopAt(stop + 1)}
          >
            <ChevronRightIcon size={16} />
          </button>
          <i />
          <div className={styles.worlds} role="group" aria-label="Setting">
            {WORLDS.map((w) => (
              <button key={w.name} aria-pressed={w.name === world} className={cn(w.name === world && styles.on)} onClick={() => onWorld(w.name)}>
                {w.label}
              </button>
            ))}
          </div>
          <i />
        </>
      )}
      <button className={styles.icon} aria-label="Leave 3D" onClick={onClose}>
        <XIcon size={16} />
      </button>
    </div>,
    document.body
  );
}
