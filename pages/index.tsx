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
import { isCurved } from 'lib/curve';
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
// And for the curved page (`/?curve=1`), which brings three.js.
const Curve = dynamic(() => import('components/curve/curve'), { ssr: false });

type RedrawRun = { id: number; origin?: RedrawOrigin };

type HomePageProps = {
  contributions: Activity[];
  socialStats: SocialStats;
};

const Index: NextPage<HomePageProps> = ({ contributions: built, socialStats }) => {
  const router = useRouter();
  // Built while the contributions API was down, the page asks for them itself.
  const [fetched, setFetched] = useState<Activity[]>(built);
  const contributions = built.length ? built : fetched;
  useEffect(() => {
    if (built.length) return;
    let gone = false;
    void fetchGitHubContributions().then((days) => !gone && days.length > 0 && setFetched(days));
    return () => {
      gone = true;
    };
  }, [built]);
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

  const closeCurve = useCallback(() => {
    const query = { ...router.query };
    delete query.curve;
    router.replace({ pathname: '/', query }, undefined, { shallow: true, scroll: false });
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
      <StudioDock />
      {isPlaying(router.query) && <PlayToolbar />}
      {isCurved(router.query) && <Curve contributions={contributions} onClose={closeCurve} />}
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

  // Later on, a failure keeps the page that is there: the last one with its calendar.
  if (!contributions.length && process.env.NODE_ENV === 'production' && process.env.NEXT_PHASE !== 'phase-production-build') {
    throw new Error('GitHub contributions: none to show, keeping the last page');
  }

  return {
    props: { contributions, socialStats },
    revalidate: contributionsRevalidate(contributions)
  };
};

export default Index;
