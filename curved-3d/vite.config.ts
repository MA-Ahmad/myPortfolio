import { defineConfig } from 'vite';

/** Two files a site copies in: the small one it loads, and the engine that one fetches when asked. */
export default defineConfig({
  build: {
    target: 'es2022',
    lib: { entry: { 'curved-3d': 'src/index.ts' }, formats: ['es'] },
    rollupOptions: { output: { entryFileNames: '[name].js', chunkFileNames: 'curved-3d.engine.js' } },
    minify: 'esbuild'
  }
});
