import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from 'next/router';
import { PROFILE } from 'data/profile';
import { openedFromScreen } from 'lib/canvas/screen';
import { isRedrawQuery } from 'lib/redraw';
import type { PhoenixIntro, PhoenixOptions } from './engine';
import type { PaletteName } from './palettes';

/*
 * The phoenix intro on the home page: once per browser session, never inside
 * Theme Studio's frame, after a Theme Studio send, with ?redraw=1 or for
 * reduced motion. `/?intro` plays it every time and opens a panel for trying
 * its options (they ride in the query, so a setup can be linked); `&t=1300`
 * holds it paused at 1.3 s.
 */

const SESSION_KEY = 'phx-intro-played';

type Choice = {
  palette: 'auto' | PaletteName;
  ending: 'handoff' | 'fade';
  length: 'short' | 'full';
  text: 'hero' | 'welcome';
  shape: 'circle' | 'squircle';
};

const DEFAULTS: Choice = { palette: 'auto', ending: 'handoff', length: 'short', text: 'hero', shape: 'circle' };

const OPTIONS: { key: keyof Choice; label: string; values: string[] }[] = [
  { key: 'palette', label: 'Colour', values: ['auto', 'mono', 'warm', 'ember', 'ink'] },
  { key: 'ending', label: 'Ending', values: ['handoff', 'fade'] },
  { key: 'length', label: 'Length', values: ['short', 'full'] },
  { key: 'text', label: 'Text', values: ['hero', 'welcome'] },
  { key: 'shape', label: 'Avatar', values: ['circle', 'squircle'] }
];

function readChoice(query: Record<string, string | string[] | undefined>): Choice {
  const c = { ...DEFAULTS };
  for (const o of OPTIONS) {
    const v = query[o.key];
    if (typeof v === 'string' && o.values.includes(v)) (c as Record<string, string>)[o.key] = v;
  }
  return c;
}

function toOptions(c: Choice): PhoenixOptions {
  const dark = document.documentElement.classList.contains('dark');
  return {
    // the same picture as the hero's GitHub avatar, served locally
    src: '/assets/images/user_icon.png',
    alt: '',
    palette: c.palette === 'auto' ? (dark ? 'mono' : 'ink') : c.palette,
    ending: c.ending,
    length: c.length,
    shape: c.shape,
    text:
      c.text === 'hero'
        ? { kind: 'hero', name: PROFILE.displayName, sub: PROFILE.flipSentences[0] }
        : { kind: 'welcome', lines: ['Welcome to', 'my portfolio'] }
  };
}

export default function HomeIntro() {
  const router = useRouter();
  const intro = useRef<PhoenixIntro | null>(null);
  const testing = router.isReady && router.query.intro !== undefined;
  const choice = router.isReady ? readChoice(router.query) : DEFAULTS;
  const [open, setOpen] = useState(true);

  const start = useCallback(async (c: Choice) => {
    const { createPhoenixIntro } = await import('./engine');
    intro.current?.destroy();
    const q = new URLSearchParams(location.search);
    const t = q.has('intro') && q.get('t') ? Number(q.get('t')) : null;
    intro.current = createPhoenixIntro(document.body, {
      ...toOptions(c),
      paused: t !== null,
      startAt: t ?? 0,
      onDone: () => {
        intro.current = null;
      }
    });
    if (t !== null) intro.current.seek(t);
    // test mode: reachable from the console (seek, skip)
    if (q.has('intro'))
      (window as unknown as { __intro?: PhoenixIntro }).__intro = intro.current;
  }, []);

  useEffect(() => {
    if (!router.isReady) return;
    const c = readChoice(router.query);
    if (router.query.intro === undefined) {
      if (window.self !== window.top) return;
      if (isRedrawQuery(router.query.redraw) || openedFromScreen()) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      try {
        if (sessionStorage.getItem(SESSION_KEY)) return;
        sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        /* storage blocked: play it */
      }
    }
    start(c);
    // only on arrival; the panel replays on its own
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router.isReady]);

  useEffect(
    () => () => {
      intro.current?.destroy();
      intro.current = null;
    },
    []
  );

  const pick = (key: keyof Choice, value: string) => {
    const next = { ...choice, [key]: value } as Choice;
    router.replace({ pathname: '/', query: { ...router.query, intro: '', [key]: value } }, undefined, {
      shallow: true,
      scroll: false
    });
    window.scrollTo(0, 0);
    start(next);
  };

  if (!testing) return null;
  // on <body>: the page's wrapper is its own stacking context, under the intro
  if (!open)
    return createPortal(
      <button
        type="button"
        onClick={() => setOpen(true)}
        onPointerUp={(e) => e.stopPropagation()}
        className="fixed bottom-4 right-4 z-[2147483001] rounded-full border border-line bg-background/90 px-3 py-1.5 font-mono text-xs text-foreground shadow-lg backdrop-blur"
      >
        Intro options
      </button>,
      document.body
    );
  return createPortal(
    <div
      className="fixed bottom-4 right-4 z-[2147483001] w-[min(calc(100vw-2rem),23rem)] rounded-xl border border-line bg-background/90 p-3 font-mono text-xs text-foreground shadow-lg backdrop-blur"
      onPointerUp={(e) => e.stopPropagation()}
    >
      <div className="mb-2 flex items-center justify-between">
        <span className="font-medium">Intro options</span>
        <button type="button" onClick={() => setOpen(false)} className="text-muted-foreground hover:text-foreground">
          Hide
        </button>
      </div>
      <div className="grid grid-cols-[3.75rem_1fr] items-center gap-x-2 gap-y-1.5">
        {OPTIONS.map((o) => (
          <div key={o.key} className="contents">
            <span className="text-muted-foreground">{o.label}</span>
            <div className="flex flex-wrap gap-1">
              {o.values.map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => pick(o.key, v)}
                  className={
                    'rounded-md border px-2 py-1 transition-colors ' +
                    (choice[o.key] === v
                      ? 'border-foreground/40 bg-foreground text-background'
                      : 'border-line hover:bg-foreground/10')
                  }
                >
                  {v}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-line pt-2.5">
        <span className="text-muted-foreground">auto: mono in dark, ink in light</span>
        <button
          type="button"
          onClick={() => {
            window.scrollTo(0, 0);
            start(choice);
          }}
          className="shrink-0 rounded-md border border-line px-2.5 py-1 hover:bg-foreground/10"
        >
          Replay
        </button>
      </div>
    </div>,
    document.body
  );
}
