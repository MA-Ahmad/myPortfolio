import { ReactElement, useCallback, useEffect, useRef } from 'react';
import { useRouter } from 'next/router';
import Meta from 'components/shared/meta';
import type { PhoenixIntro } from 'blocks/phoenix-intro/engine';

/*
 * A sandbox for the phoenix intro as the reference plays it (the block,
 * blocks/phoenix-intro, plays the site's own version): a placeholder page sits behind it so the
 * dim, blur and return can be judged. ?t=1200 freezes the intro at 1.2 s, for
 * comparing frames against the reference recording.
 */
const PhoenixPage = () => {
  const router = useRouter();
  const intro = useRef<PhoenixIntro | null>(null);

  const start = useCallback(async () => {
    const { createPhoenixIntro } = await import('blocks/phoenix-intro/engine');
    intro.current?.destroy();
    const q = router.query.t;
    const t = typeof q === 'string' && q !== '' ? Number(q) : null;
    intro.current = createPhoenixIntro(document.body, {
      src: '/assets/images/user_icon.png',
      text: { kind: 'welcome', lines: ['Welcome to', 'my portfolio'] },
      palette: 'ember',
      ending: 'fade',
      length: 'full',
      shape: 'squircle',
      paused: t !== null,
      startAt: t ?? 0
    });
    if (t !== null) intro.current.seek(t);
    (window as unknown as { __intro?: PhoenixIntro }).__intro = intro.current;
  }, [router.query.t]);

  useEffect(() => {
    if (!router.isReady) return;
    start();
    return () => {
      intro.current?.destroy();
      intro.current = null;
    };
  }, [router.isReady, start]);

  return (
    <>
      <Meta title="Phoenix intro" noindex />
      <div className="min-h-screen bg-[#0b0b0d] text-[#e9e6e3]">
        <nav className="flex items-center justify-between border-b border-[#1c1c20] px-[clamp(16px,4vw,48px)] py-5">
          <b className="font-extrabold tracking-tight">AHMAD</b>
          <div className="flex gap-5 text-sm text-[#a8a29e]">
            <span>Work</span>
            <span>About</span>
            <span>Contact</span>
          </div>
        </nav>
        <main className="mx-auto max-w-[1100px] px-[clamp(16px,4vw,48px)] py-[clamp(32px,8vw,96px)]">
          <h1 className="mb-5 text-[clamp(36px,7vw,84px)] font-extrabold leading-[.95] tracking-tight">
            Full-stack engineer building fast, careful products.
          </h1>
          <p className="max-w-[52ch] text-[clamp(16px,2vw,19px)] leading-relaxed text-[#a8a29e]">
            Placeholder page sitting behind the intro so you can see how it dims, blurs and comes
            back.
          </p>
          <div className="mt-14 grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-4">
            {['Project one', 'Project two', 'Project three'].map((name) => (
              <div key={name} className="min-h-40 rounded-[14px] border border-[#222228] bg-[#111114] p-5">
                <h3 className="mb-2 text-base font-semibold">{name}</h3>
                <p className="text-sm leading-normal text-[#8a8580]">
                  Short description of a project goes here.
                </p>
              </div>
            ))}
          </div>
        </main>
        <button
          type="button"
          onClick={start}
          className="fixed bottom-[calc(16px+env(safe-area-inset-bottom))] right-4 min-h-11 rounded-full border border-[#3a3a40] bg-[#26262b] px-[18px] text-sm font-medium text-white"
        >
          Replay intro
        </button>
      </div>
    </>
  );
};

PhoenixPage.getLayout = (page: ReactElement) => page;

export default PhoenixPage;
