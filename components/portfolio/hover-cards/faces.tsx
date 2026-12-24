import Image from 'next/image';
import type { ReactNode } from 'react';
import { EXPERIENCES, PRODUCT, PROFILE, SOCIAL_CARDS } from 'data/profile';
import { cn } from 'lib/cn';
import { canOptimizeCover } from 'lib/cover-image';
import type { Activity } from 'lib/github-contributions';
import type { SocialStats } from 'lib/social-stats';
import { SOCIAL_ICONS } from '../social-links';
import styles from './hover-cards.module.css';

const WEEKS = 20;
const JOBS = 5;

const count = (value: number) => value.toLocaleString('en-US');
const handle = (name: string) => PROFILE.socials.find((item) => item.name === name)?.handle;

/** What the card shows for each `data-preview` key. */
export function cardFaces(
  contributions: Activity[],
  { github, devto }: SocialStats
): Record<string, ReactNode> {
  return {
    github: (
      <>
        <Contributions contributions={contributions} />
        <Caption
          title={handle('github')}
          detail={`${count(github.followers)} followers · ${count(github.repositories)} repositories`}
          icon={SOCIAL_ICONS.github}
        />
      </>
    ),
    twitter: (
      <>
        <div className={styles.picture}>
          <img className={styles.fill} src={SOCIAL_CARDS.twitter.banner} alt="" />
        </div>
        <Caption
          title={PROFILE.displayName}
          detail={`${handle('twitter')} · ${count(SOCIAL_CARDS.twitter.posts)} posts`}
          icon={SOCIAL_ICONS.twitter}
        />
      </>
    ),
    linkedin: (
      <>
        <Career />
        <Caption
          title={PROFILE.displayName}
          detail={PROFILE.jobs[0].title}
          icon={SOCIAL_ICONS.linkedin}
        />
      </>
    ),
    devto: (
      <>
        <div className={cn(styles.picture, styles.covers)}>
          {/* The latest is drawn last, on top. */}
          {[...devto.covers].reverse().map((src) => (
            <Image
              key={src}
              src={src}
              alt=""
              width={222}
              height={117}
              loading="eager"
              unoptimized={src.startsWith('http') && !canOptimizeCover(src)}
            />
          ))}
        </div>
        <Caption
          title={handle('devto')}
          detail={`${count(devto.posts)} posts · ${count(devto.reactions)} reactions`}
          icon={SOCIAL_ICONS.devto}
        />
      </>
    ),
    nuqty: (
      <>
        <div
          className={cn(styles.picture, styles.product)}
          style={{ backgroundImage: `url(${PRODUCT.grid})` }}
        >
          <img src={PRODUCT.image} alt="" />
        </div>
        <Caption
          title={PRODUCT.name}
          detail="Make a pixel logo"
          icon={<img src={PRODUCT.icon} alt="" />}
        />
      </>
    )
  };
}

function Caption({ title, detail, icon }: { title?: string; detail: string; icon: ReactNode }) {
  return (
    <div className={styles.caption}>
      <div>
        <div className={styles.title}>{title}</div>
        {detail}
      </div>
      {icon}
    </div>
  );
}

/** The latest weeks of the calendar further down the page, in GitHub's own greens. */
function Contributions({ contributions }: { contributions: Activity[] }) {
  if (!contributions.length) {
    return (
      <div className={styles.picture}>
        <img className={styles.fill} src={PROFILE.avatarLarge} alt="" />
      </div>
    );
  }
  // Columns are weeks from Sunday, the last one ending today.
  const lastDay = new Date(contributions[contributions.length - 1].date).getUTCDay();
  const days = contributions.slice(-((WEEKS - 1) * 7 + lastDay + 1));
  const total = contributions.reduce((sum, day) => sum + day.count, 0);
  return (
    <div className={cn(styles.picture, styles.contributions)}>
      <div className={styles.weeks}>
        {days.map((day) => (
          <i key={day.date} data-level={day.level} />
        ))}
      </div>
      <p>
        <b>{count(total)}</b> contributions in the last year
      </p>
    </div>
  );
}

/** Each job as a bar over its years, the current one on top. */
function Career() {
  const jobs = EXPERIENCES.slice(0, JOBS).map((job) => {
    const { start, end } = job.positions[0].employmentPeriod;
    return { ...job, start: Number(start), end: end ? Number(end) : null };
  });
  const from = Math.min(...jobs.map((job) => job.start));
  const to = new Date().getFullYear() + 1;
  const at = (year: number) => `${((year - from) / (to - from)) * 100}%`;
  return (
    <div className={cn(styles.picture, styles.career)}>
      {jobs.map((job) => {
        const logo = <img src={job.companyLogo} alt="" />;
        return job.end === null ? (
          <div key={job.id} className={styles.current} style={{ minWidth: at(from + to - job.start) }}>
            {logo}
            {job.companyName}
          </div>
        ) : (
          <div key={job.id} className={styles.past}>
            <span style={{ marginLeft: at(job.start), width: at(from + job.end - job.start) }}>{logo}</span>
            {job.companyName}
          </div>
        );
      })}
    </div>
  );
}
