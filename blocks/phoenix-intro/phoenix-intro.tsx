import { useCallback, useEffect, useRef, useState } from 'react';
import { createPhoenixIntro, type PhoenixIntro } from './engine';

type Palette = 'ember' | 'warm';

const AVATAR = '/assets/images/user_icon.png';
const NAME = 'Muhammad Ahmad';
const LINE = 'Full Stack Developer.';

/**
 * A loading intro: the page dims, a glow pours in from the edges and a phoenix of
 * fire spreads its wings around the avatar and name. As the wings reach the
 * corners the avatar and name fly into their places on the page, and the glow
 * sweeps round the edges and dies into the corners as the page clears.
 */
export default function PhoenixIntroBlock() {
  const stage = useRef<HTMLDivElement>(null);
  const intro = useRef<PhoenixIntro | null>(null);
  const cover = useRef<HTMLDivElement>(null);
  const [palette, setPalette] = useState<Palette>('ember');

  const play = useCallback((p: Palette) => {
    if (!stage.current) return;
    intro.current?.destroy();
    intro.current = createPhoenixIntro(stage.current, {
      src: AVATAR,
      palette: p,
      ending: 'handoff',
      length: 'short',
      shape: 'circle',
      text: { kind: 'hero', name: NAME, sub: LINE },
      // the loader comes first: the page is never seen before it
      covered: true,
      onDone: () => {
        intro.current = null;
      }
    });
    // the intro's own backdrop now covers the page; hand over in the same frame
    if (cover.current) cover.current.style.display = 'none';
  }, []);

  useEffect(() => {
    play('ember');
    return () => {
      intro.current?.destroy();
      intro.current = null;
    };
  }, [play]);

  const pick = (p: Palette) => {
    setPalette(p);
    play(p);
  };

  return (
    <div ref={stage} className="relative h-[640px] overflow-hidden bg-[#0b0b0d] text-[#fafafa]">
      {/* the page the intro opens onto */}
      <div className="mx-auto flex h-full max-w-3xl flex-col justify-center gap-10 px-6">
        <div className="flex items-end gap-5">
          <div data-phoenix-avatar className="size-24 shrink-0 overflow-hidden rounded-full ring-1 ring-inset ring-white/10 sm:size-28">
            <img src={AVATAR} alt="" className="size-full object-cover" />
          </div>
          <div className="min-w-0 pb-1">
            <h1 data-phoenix-name className="w-max text-[1.75rem] leading-none font-medium tracking-tight">
              {NAME}
            </h1>
            <p className="mt-3 font-mono text-sm text-white/60">{LINE}</p>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {['Work', 'Writing', 'Blocks'].map((label) => (
            <div key={label} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-sm font-medium">{label}</p>
              <div className="mt-3 h-2 w-3/4 rounded-full bg-white/10" />
              <div className="mt-2 h-2 w-1/2 rounded-full bg-white/10" />
            </div>
          ))}
        </div>
      </div>

      {/* the intro's dimmed backdrop, from the first paint until its script takes over */}
      <div
        ref={cover}
        aria-hidden
        className="absolute inset-0 z-10 bg-[rgba(8,1,0,.8)] backdrop-blur-[14px] backdrop-saturate-[.6]"
      />

      {/* above the intro, so it can be switched while it plays */}
      <div
        className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/10 bg-black/60 p-1 text-xs backdrop-blur"
        onPointerUp={(e) => e.stopPropagation()}
      >
        {(['ember', 'warm'] as const).map((p) => (
          <button
            key={p}
            type="button"
            aria-pressed={palette === p}
            onClick={() => pick(p)}
            className={
              'rounded-full px-3 py-1.5 capitalize transition-colors ' +
              (palette === p ? 'bg-white text-black' : 'text-white/70 hover:text-white')
            }
          >
            {p}
          </button>
        ))}
        <span className="mx-1 h-4 w-px bg-white/15" />
        <button type="button" onClick={() => play(palette)} className="rounded-full px-3 py-1.5 text-white/70 hover:text-white">
          Replay
        </button>
      </div>
    </div>
  );
}
