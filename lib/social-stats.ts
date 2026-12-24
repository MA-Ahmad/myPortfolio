import { GITHUB_API_URL, GITHUB_USERNAME } from 'data/constants';
import { SOCIAL_CARDS } from 'data/profile';
import { getDevtoPostsOrNull } from 'lib/blogPosts';

export type SocialStats = {
  github: { followers: number; repositories: number };
  devto: { posts: number; reactions: number; covers: string[] };
};

const CACHE_MS = 60 * 60 * 1000;

// `next dev` runs getStaticProps on every navigation; see lib/github-contributions.ts.
let cached: { at: number; data: Promise<SocialStats> } | null = null;

/** The numbers and covers on the social links' cards; what can't be read falls back to SOCIAL_CARDS. */
export function fetchSocialStats(): Promise<SocialStats> {
  if (!cached || Date.now() - cached.at > CACHE_MS) {
    cached = {
      at: Date.now(),
      data: Promise.all([githubStats(), devtoStats()]).then(([github, devto]) => ({ github, devto }))
    };
  }
  return cached.data;
}

async function githubStats(): Promise<SocialStats['github']> {
  try {
    const res = await fetch(`${GITHUB_API_URL}/users/${GITHUB_USERNAME}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const user = (await res.json()) as { followers: number; public_repos: number };
    return { followers: user.followers, repositories: user.public_repos };
  } catch (error) {
    console.error('GitHub profile: request failed', error);
    return SOCIAL_CARDS.github;
  }
}

type DevtoPost = {
  published_at: string;
  public_reactions_count: number;
  cover_image: string | null;
  social_image: string | null;
};

async function devtoStats(): Promise<SocialStats['devto']> {
  const posts = (await getDevtoPostsOrNull()) as DevtoPost[] | null;
  if (!posts?.length) return SOCIAL_CARDS.devto;
  const covers = posts
    .filter((post) => post.cover_image && post.social_image)
    .sort((a, b) => +new Date(b.published_at) - +new Date(a.published_at))
    .slice(0, 3)
    // The social image is the whole cover; `cover_image` is cropped to a wide strip.
    .map((post) => post.social_image!);
  return {
    posts: posts.length,
    reactions: posts.reduce((sum, post) => sum + post.public_reactions_count, 0),
    covers: covers.length === 3 ? covers : SOCIAL_CARDS.devto.covers
  };
}
