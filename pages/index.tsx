import Home from 'components/home-page/home';
import { StudioDock } from 'components/shared/studio-dock';
import { PersonJsonLd } from 'components/shared/person-json-ld';
import { GetStaticProps, NextPage } from 'next';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/router';
import { useCallback, useEffect, useRef, useState } from 'react';
import PageLayout from 'components/layouts/pageLayout';
import {
  Activity,
  contributionsRevalidate,
  fetchGitHubContributions
} from 'lib/github-contributions';
import { type SocialStats, fetchSocialStats } from 'lib/social-stats';
import { isPlaying } from 'lib/play';
import { isOldWalk, isWalk, walkView } from 'lib/walk/query';
import { parseWorld } from 'lib/walk3d/query';
import {
  REDRAW_EVENT,
  type RedrawOrigin,
  blankPage,
  isRedrawQuery,
  requestRedraw
} from 'lib/redraw';

// Only fetched once someone opens play mode, so the normal page carries none of it.
const PlayToolbar = dynamic(() => import('components/play/play-toolbar'), { ssr: false });
// Same for redraw: the agents, rulers and toolbar load on the first press.
const Redraw = dynamic(() => import('components/redraw/redraw'), { ssr: false });
// And for the 3D walk (`/?type=3d`), which brings three.js.
const Walk = dynamic(() => import('components/walk/walk'), { ssr: false });
// Its first version, at `&old=1`, until the new one has every stop.
const Walk3D = dynamic(() => import('components/walk3d/walk3d'), { ssr: false });

type RedrawRun = { id: number; origin?: RedrawOrigin };

type HomePageProps = {
  contributions: Activity[];
  socialStats: SocialStats;
};

const Index: NextPage<HomePageProps> = ({ contributions, socialStats }) => {
  const router = useRouter();
  const [run, setRun] = useState<RedrawRun | null>(null);
  const runs = useRef(0);

  useEffect(() => {
    const onStart = (event: Event) => {
      const origin = (event as CustomEvent<RedrawOrigin | undefined>).detail;
      // The page is already blank; a press during a run (the command menu) starts it over.
      setRun({ id: ++runs.current, origin });
    };
    window.addEventListener(REDRAW_EVENT, onStart);
    return () => window.removeEventListener(REDRAW_EVENT, onStart);
  }, []);

  // `/?redraw=1` (the command menu on another page) starts a run once, then drops the flag.
  useEffect(() => {
    if (!router.isReady || !isRedrawQuery(router.query.redraw)) return;
    const query = { ...router.query };
    delete query.redraw;
    router.replace({ pathname: '/', query }, undefined, { shallow: true, scroll: false });
    requestRedraw();
  }, [router]);

  const walking = isWalk(router.query);
  const oldWalking = isOldWalk(router.query);
  const closeWalk = useCallback(() => {
    router.replace('/', undefined, { shallow: true, scroll: false });
  }, [router]);

  const closeRedraw = useCallback(() => setRun(null), []);
  const restartRedraw = useCallback(() => {
    blankPage();
    setRun({ id: ++runs.current });
  }, []);

  return (
    <PageLayout
      title="Muhammad Ahmad - Full Stack Developer"
      description="Muhammad Ahmad is a full stack software engineer with 9+ years in React, Next.js, TypeScript and Ruby on Rails, using AI to design, build and ship faster."
    >
      <PersonJsonLd />
      <Home contributions={contributions} socialStats={socialStats} />
      {!walking && !oldWalking && <StudioDock />}
      {walking && (
        <Walk
          key={walkView(router.query) ?? 0}
          contributions={contributions}
          view={walkView(router.query)}
          onView={(view) => router.replace({ pathname: '/', query: { ...router.query, view } }, undefined, { shallow: true, scroll: false })}
          onClose={closeWalk}
        />
      )}
      {oldWalking && (
        <Walk3D
          contributions={contributions}
          world={parseWorld(router.query)}
          onWorld={(world) =>
            router.replace({ pathname: '/', query: { type: '3d', old: '1', world } }, undefined, { shallow: true, scroll: false })
          }
          onClose={closeWalk}
        />
      )}
      {isPlaying(router.query) && <PlayToolbar />}
      {run && (
        <Redraw key={run.id} origin={run.origin} onClose={closeRedraw} onRestart={restartRedraw} />
      )}
    </PageLayout>
  );
};

export const getStaticProps: GetStaticProps<HomePageProps> = async () => {
  const [contributions, socialStats] = await Promise.all([
    fetchGitHubContributions(),
    fetchSocialStats()
  ]);

  return {
    props: { contributions, socialStats },
    revalidate: contributionsRevalidate(contributions)
  };
};

export default Index;
