import { companies, institutes } from 'data/data';
import { projectsList } from 'data/projectData';
import { GITHUB_USERNAME, SITE_URL } from 'data/constants';

export const PROFILE = {
  displayName: 'Muhammad Ahmad',
  firstName: 'Ahmad',
  avatar: 'https://avatars2.githubusercontent.com/u/37842853?v=4',
  // The same picture on this site, at the sizes the main pages draw it. Remake these from `avatar`
  // when it changes: 96 for the nav, 384 for the header, and a full-size JPEG for crawlers.
  avatarSmall: '/assets/images/avatar/ahmad-96.webp',
  avatarLarge: '/assets/images/avatar/ahmad-384.webp',
  avatarFull: '/assets/images/avatar/ahmad.jpg',
  flipSentences: [
    'Full Stack Developer.',
    'Open source lover.',
    'This is my digital garden.'
  ],
  // A short introduction, served at the top of /about.md and as the Person description.
  bio: [
    "I'm Muhammad Ahmad, a full stack software engineer from Pakistan with more than nine years of experience building web products. Since 2023 I've been a Senior Software Engineer at Nalikes Studio, where I work on web3 products with Next.js, React, TypeScript and Ruby on Rails, deployed on AWS and Heroku.",
    'Before that I was a Senior Software Engineer at Big Wolf Games, building browser games and their backends with Rails, React and PixiJS, and at Phaedra Solutions, building Rails and React applications. I started my career at Brainplow and Brainx Technologies, and earned a Bachelor\'s degree in Computer Science from FAST-NUCES.',
    'Outside of work I write about web development on DEV, contribute to open source, and publish Blocks: animated, interactive pieces with full source code.'
  ],
  // The opening lines on the home page.
  intro:
    'Full stack software engineer with more than nine years of experience building web products. I work with React, Next.js, TypeScript and Ruby on Rails, and use AI to design, build and ship faster.',
  address: 'Pakistan',
  website: SITE_URL,
  resumeUrl: 'https://resume.mahmad.me',
  email: 'muhammad.ahmad8043@gmail.com',
  timeZone: 'Asia/Karachi',
  githubUsername: GITHUB_USERNAME,
  githubUrl: `https://github.com/${GITHUB_USERNAME}`,
  jobs: [
    {
      title: companies[0].role,
      company: companies[0].title,
      experienceId: slugify(companies[0].title)
    }
  ],
  socials: [
    { name: 'github', title: 'GitHub', handle: GITHUB_USERNAME, href: `https://github.com/${GITHUB_USERNAME}` },
    { name: 'twitter', title: 'X', handle: '@muhammad_ahmaad', href: 'https://twitter.com/muhammad_ahmaad' },
    { name: 'linkedin', title: 'LinkedIn', handle: 'muhammad-ahmad20', href: 'https://linkedin.com/in/muhammad-ahmad20' },
    { name: 'devto', title: 'DEV', handle: 'm_ahmad', href: 'https://dev.to/m_ahmad' },
    { name: 'email', title: 'Email', handle: 'muhammad.ahmad8043@gmail.com', href: 'mailto:muhammad.ahmad8043@gmail.com' }
  ]
};

// Behind the cards that show over the social links. GitHub and DEV are read live (lib/social-stats.ts)
// and these stand in when they can't be; X has no open API, so its count is kept here by hand.
export const SOCIAL_CARDS = {
  github: { followers: 239, repositories: 78 },
  twitter: { posts: 237, banner: '/assets/images/x-banner.webp' },
  devto: {
    posts: 43,
    reactions: 1991,
    covers: [
      '/blocks/football-stickers/og.png',
      '/og/theme-studio.png',
      '/blocks/world-globe/og.png'
    ]
  }
};

// Ahmad's own product: the intro line and the Product section on the home page.
export const PRODUCT = {
  name: 'Nuqty',
  tagline: 'a pixel logo maker',
  description:
    'Make a pixel logo from a name, a drawing or an upload. Export it as app icons, social pictures, a 3D model or video.',
  url: 'https://nuqty.com/',
  icon: '/nuqty/nuqty-logo.png',
  // Stills of the card's picture, with the words beside the logo and under it. Taken from the live one.
  poster: '/nuqty/nuqty-cloth.webp',
  posterPhone: '/nuqty/nuqty-cloth-phone.webp',
  // The logo in 3D, picked up on the curved page, and a still of it on its grid for the hover card.
  model: '/assets/images/nuqty/mark.glb',
  image: '/assets/images/nuqty/mark-3d.webp',
  grid: '/assets/images/nuqty/grid.svg'
};

export type ExperienceItemData = {
  id: string;
  companyName: string;
  companyLogo?: string;
  isCurrentEmployer?: boolean;
  positions: {
    id: string;
    title: string;
    employmentPeriod: { start: string; end?: string };
    skills?: string[];
  }[];
};

export const EXPERIENCES: ExperienceItemData[] = companies.map((company) => {
  const { start, end } = splitPeriod(company.period);
  return {
    id: slugify(company.title),
    companyName: company.title,
    companyLogo: company.logo,
    isCurrentEmployer: !end,
    positions: [
      {
        id: `${slugify(company.title)}-role`,
        title: company.role,
        employmentPeriod: { start, end },
        skills: company.skills
      }
    ]
  };
});

export type EducationItemData = {
  id: string;
  school: string;
  degree?: string;
  period?: { start: string; end?: string };
  description?: string;
  skills?: string[];
  isExpanded?: boolean;
};

export const EDUCATION: EducationItemData[] = institutes.map((institute) => {
  return {
    id: slugify(institute.short_title || institute.title),
    school: institute.title,
    degree: institute.role,
    description: institute.awards?.map((award) => award.title).join('\n'),
    skills: institute.skills,
    isExpanded: true
  };
});

export type ProjectItemData = {
  id: string;
  title: string;
  link?: string;
  skills: string[];
  description?: string;
};

export const PROJECTS: ProjectItemData[] = projectsList.map((project) => ({
  id: slugify(project.title),
  title: project.title,
  link: project.site,
  skills: project.techStack,
  description: project.description
}));

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function splitPeriod(period: string) {
  const [rawStart, rawEnd] = period.split(/\s*-\s*/);
  const start = rawStart?.trim() || period;
  const end = !rawEnd || /present/i.test(rawEnd) ? undefined : rawEnd.trim();
  return { start, end };
}
