import type { ComponentType } from 'react';
import dynamic from 'next/dynamic';

/**
 * The rendered block for each name in BLOCKS (blocks/registry.ts). Load each with next/dynamic
 * so it gets its own chunk and a page only downloads the blocks it shows.
 */
export const BLOCK_COMPONENTS: Record<string, ComponentType> = {
  'phoenix-intro': dynamic(() => import('./phoenix-intro/phoenix-intro')),
  'blossom-picker': dynamic(() => import('./blossom-picker/blossom-picker')),
  'api-lifecycle': dynamic(() => import('./api-lifecycle/api-lifecycle')),
  'friday-deploy': dynamic(() => import('./friday-deploy/friday-deploy')),
  'chatgpt-postgres': dynamic(() => import('./chatgpt-postgres/chatgpt-postgres')),
  'pixel-progress': dynamic(() => import('./pixel-progress/pixel-progress')),
  'movie-rack': dynamic(() => import('./movie-rack/movie-rack')),
  'world-globe': dynamic(() => import('./world-globe/world-globe'))
};
