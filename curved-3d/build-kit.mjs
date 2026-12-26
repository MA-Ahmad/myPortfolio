/** Puts the built files, smaller and with their types, in the skill. */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { transformWithEsbuild } from 'vite';

const here = dirname(fileURLToPath(import.meta.url));
const kit = join(here, 'skill/curved-3d/kit');
const { version } = JSON.parse(readFileSync(join(here, 'package.json'), 'utf8'));
mkdirSync(kit, { recursive: true });

for (const file of ['curved-3d.js', 'curved-3d.engine.js']) {
  // Vite leaves the spaces in a library's files.
  const { code } = await transformWithEsbuild(readFileSync(join(here, 'dist', file), 'utf8'), file, { minify: true, target: 'es2022', format: 'esm', sourcemap: false, legalComments: 'none' });
  const note = `/*! curved-3d ${version} | MIT${file.includes('engine') ? ' | includes three.js, MIT, (c) three.js authors' : ''} */\n/* eslint-disable */\n`;
  writeFileSync(join(kit, file), note + code);
  console.log(file, `${(code.length / 1024).toFixed(1)} KB, ${(gzipSync(code).length / 1024).toFixed(1)} KB gzipped`);
}

const settings = readFileSync(join(here, 'src/settings.ts'), 'utf8');
writeFileSync(
  join(kit, 'curved-3d.d.ts'),
  `${settings}
export type Curved3D = {
  /** Opens the view. False when it could not, and then the page is as it was. */
  open: () => Promise<boolean>;
  close: () => void;
  toggle: () => void;
  /** Fetches the code and the pictures ahead of a press. Good on hover and focus. */
  preload: () => void;
  readonly isOpen: boolean;
  /** The flat page as it was read, as a picture. For checking a site. */
  proof: () => Promise<string> | null;
  /** What was read off the page, while the view is open. For setting a site up. */
  report: () => Record<string, unknown> | null;
  /** Takes the button and any open view away. */
  destroy: () => void;
};
export declare function curved3d(settings?: Settings): Curved3D;
`
);
