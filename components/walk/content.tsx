import type { ReactNode } from 'react';
import { PRODUCT, PROFILE } from 'data/profile';
import type { Activity } from 'lib/github-contributions';
import { MONTHS, formatDay } from 'lib/dates';
import { FaDev, FaEnvelope, FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import type { WalkContent } from 'lib/walk/walk';

type Link = { label: string; href: string };

/** An object in the walk, by id: either a link of its own, or something with details to read. */
export type Item = { id: string; title: string; href?: string; body?: ReactNode; links?: Link[] };
export type Stop = { name: string; intro?: string; items: Item[] };

const KEYS = { github: FaGithub, twitter: FaTwitter, linkedin: FaLinkedin, devto: FaDev, email: FaEnvelope };
/** The outline inside a react-icons icon. */
const pathOf = (name: string): string => KEYS[name as keyof typeof KEYS]({}).props.children[0].props.d;

const [job] = PROFILE.jobs;

/** What the objects in the scene are made from. */
export const walkContent = (days: Activity[]): WalkContent => ({
  intro: { name: PROFILE.displayName, role: PROFILE.flipSentences[0].replace(/\.$/, ''), avatar: PROFILE.avatarFull },
  about: {
    title: 'About',
    items: [
      { id: 'job', shape: 'code', line: job.title },
      { id: 'product', shape: 'nuqty', line: `Maker of ${PRODUCT.name}` },
      { id: 'mail', shape: 'mail', line: 'Email me' }
    ],
    keys: PROFILE.socials.map((s) => ({ id: s.name, path: pathOf(s.name) }))
  },
  days
});

/** The same stops as words and links: the details panel, and the copy for screen readers. */
export function walkStops(days: Activity[]): Stop[] {
  const total = days.reduce((sum, d) => sum + d.count, 0);
  const best = days.reduce((a, b) => (b.count > a.count ? b : a), days[0]);
  const months = new Map<string, number>();
  for (const d of days) months.set(d.date.slice(0, 7), (months.get(d.date.slice(0, 7)) ?? 0) + d.count);
  const bio = PROFILE.bio.map((text) => <p key={text.slice(0, 20)}>{text}</p>);
  const me: Pick<Item, 'body' | 'links'> = {
    body: (
      <>
        <p>{PROFILE.flipSentences[0]}</p>
        <p>{PROFILE.intro}</p>
      </>
    ),
    links: [
      { label: 'Resume', href: PROFILE.resumeUrl },
      { label: 'Email', href: `mailto:${PROFILE.email}` }
    ]
  };
  return [
    { name: 'Intro', items: [{ id: 'intro', title: PROFILE.displayName, ...me }] },
    {
      name: 'About',
      items: [
        { id: 'job', title: `${job.title} at ${job.company}`, body: bio, links: [{ label: 'Resume', href: PROFILE.resumeUrl }] },
        {
          id: 'product',
          title: `Maker of ${PRODUCT.name}, ${PRODUCT.tagline}`,
          body: <p>{PRODUCT.description}</p>,
          links: [{ label: `Try ${PRODUCT.name}`, href: PRODUCT.url }]
        },
        {
          id: 'mail',
          title: 'Email',
          body: <p>{PROFILE.email}</p>,
          links: [{ label: 'Write an email', href: `mailto:${PROFILE.email}` }]
        },
        ...PROFILE.socials.map((s) => ({ id: s.name, title: s.title, href: s.href }))
      ]
    },
    {
      name: 'GitHub',
      items: [
        {
          id: 'contributions',
          title: 'GitHub contributions',
          body: days.length ? (
            <>
              <p>
                {total.toLocaleString('en-US')} contributions, {formatDay(days[0].date)} – {formatDay(days[days.length - 1].date)}. The
                busiest day was {formatDay(best.date)}, with {best.count}.
              </p>
              <dl>
                {Array.from(months, ([month, count]) => (
                  <div key={month}>
                    <dt>
                      {MONTHS[Number(month.slice(5)) - 1]} {month.slice(0, 4)}
                    </dt>
                    <dd>{count.toLocaleString('en-US')}</dd>
                  </div>
                ))}
              </dl>
            </>
          ) : (
            <p>GitHub’s numbers can’t be read right now.</p>
          ),
          links: [{ label: 'GitHub profile', href: PROFILE.githubUrl }]
        }
      ]
    }
  ];
}

/** Objects that open the same details as another. */
export const SAME_AS: Record<string, string> = { avatar: 'intro', name: 'intro' };
