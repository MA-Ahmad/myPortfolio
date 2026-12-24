import dynamic from 'next/dynamic';
import { Activity } from 'lib/github-contributions';
import type { SocialStats } from 'lib/social-stats';
import { ProfileHeader } from 'components/portfolio/profile-header';
import { HoverCards } from 'components/portfolio/hover-cards';
import { SocialLinks } from 'components/portfolio/social-links';
import { Overview } from 'components/portfolio/overview';
import { GitHubContributions } from 'components/portfolio/github-contributions';
import { Experiences } from 'components/portfolio/experiences';
import { Education } from 'components/portfolio/education';
import { Projects } from 'components/portfolio/projects';
import { Product } from 'components/portfolio/product';
import { TechStack } from 'components/portfolio/tech-stack';
import { Blocks } from 'components/portfolio/blocks';
import { StripeSeparator } from 'components/portfolio/separator';

// Decoration that starts a moment after the page does, so it isn't part of the first load.
const Spider = dynamic(() => import('components/portfolio/spider').then((mod) => mod.Spider), { ssr: false });

export default function Home({
  contributions,
  socialStats
}: {
  contributions: Activity[];
  socialStats: SocialStats;
}) {
  return (
    <div className="relative [--separator-height:2rem]">
      {/* The redraw keeps the rails up for the whole run and puts its rulers in them. */}
      <div className="guide-rails" data-redraw-rails data-redraw-ignore aria-hidden />
      <div className="site-frame mx-auto md:max-w-3xl">
        <ProfileHeader />
        <StripeSeparator />
        <HoverCards contributions={contributions} stats={socialStats}>
          <SocialLinks />
          <Overview />
        </HoverCards>
        <GitHubContributions contributions={contributions} />
        <StripeSeparator />
        <Product />
        <StripeSeparator />
        <Blocks />
        <StripeSeparator />
        <TechStack />
        <StripeSeparator />
        <Experiences />
        <StripeSeparator />
        <Education />
        <StripeSeparator />
        <Projects />
        <StripeSeparator />
      </div>
      <Spider />
    </div>
  );
}
