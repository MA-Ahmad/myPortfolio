# Where the files go

The kit is copied into the project, not installed: three files that belong together, plus a small component for React.

| File | Size | Loaded |
|---|---|---|
| `curved-3d.js` | 3 KB | with the page |
| `curved-3d.engine.js` | 850 KB, 252 KB gzipped, three.js inside | when someone reaches for the button |
| `curved-3d.d.ts` | types | never |

`curved-3d.js` loads the engine with `import('./curved-3d.engine.js')`. Keep both in one folder and keep their names, or that import finds nothing.

Below, `$SKILL` is the folder of this skill. Put the component where the project keeps its components; the paths shown are the framework's defaults.

## Next.js, App Router

```bash
mkdir -p components/curved-3d   # src/components/curved-3d when the project has a src folder
cp "$SKILL"/kit/curved-3d.* "$SKILL"/kit/react/curved-3d-button.tsx components/curved-3d/
```

In the root layout (`app/layout.tsx`), last inside `<body>`:

```tsx
import { Curved3DButton } from '@/components/curved-3d/curved-3d-button';

<body>
  {children}
  <Curved3DButton />
</body>
```

The root layout stays mounted as the visitor moves between pages, so the button does too. Never add `'use client'` to the layout: the component has its own. Never wrap it in `next/dynamic` either: it renders nothing on the server and the engine is split off already.

## Next.js, Pages Router

Copy the same files, and render it in `pages/_app.tsx` beside the page:

```tsx
<>
  <Component {...pageProps} />
  <Curved3DButton />
</>
```

When `_app.tsx` wraps pages in providers or a layout, put it inside the outermost one, after everything else.

## Vite with React

```bash
mkdir -p src/components/curved-3d
cp "$SKILL"/kit/curved-3d.* "$SKILL"/kit/react/curved-3d-button.tsx src/components/curved-3d/
```

Render `<Curved3DButton />` in `src/main.tsx` after `<App />`, or in the root route's component when the project has a router.

## TanStack Start and TanStack Router

Copy the files as for Vite. In `src/routes/__root.tsx`, last in `<body>` but before `<Scripts />`:

```tsx
import { Curved3DButton } from '../components/curved-3d/curved-3d-button';

<body>
  {children}
  <Curved3DButton />
  <Scripts />
</body>
```

With TanStack Router alone there is no `<body>` in the root route: put it after `<Outlet />`. The TanStack devtools sit at the bottom right in development; when they cover the button, move the devtools (`config={{ position: 'bottom-left' }}`), as visitors never see them.

## Plain HTML

Copy the two scripts to a folder the server hands out as it is:

```bash
mkdir -p curved-3d
cp "$SKILL"/kit/curved-3d.js "$SKILL"/kit/curved-3d.engine.js curved-3d/
```

Before `</body>` on every page:

```html
<script type="module">
  import { curved3d } from './curved-3d/curved-3d.js';
  curved3d({ button: true });
</script>
```

Use an address that works from every folder of the site (`/curved-3d/curved-3d.js`) when it is served from the root of its domain. The page has to come from a server: opened as `file://`, browsers refuse module scripts.

## Anything else that bundles (Astro, SvelteKit, Vue, Nuxt)

Copy the three `curved-3d.*` files into the source folder and call `curved3d({ button: true })` once in code that runs only in the browser and on every page: a `<script>` in Astro's layout, `onMount` in SvelteKit's root `+layout.svelte` (return `view.destroy`), `main.ts` in Vue, a `.client.ts` plugin in Nuxt.

With Astro's `<ClientRouter />` the body is replaced on every navigation and the button goes with it, so in the layout:

```astro
<script>
  import { curved3d } from '../curved-3d/curved-3d';
  let view: ReturnType<typeof curved3d> | undefined;
  document.addEventListener('astro:page-load', () => {
    view?.destroy();
    view = curved3d({ button: true });
  });
</script>
```

## The site's own button

Only when the user asks for one, for example in the header. Leave `button` out of the settings and call the same functions:

```tsx
'use client';

import { useEffect, useRef } from 'react';
import { curved3d, type Curved3D, type Settings } from './curved-3d';

const settings: Settings = {};

export function Curved3DButton({ className }: { className?: string }) {
  const view = useRef<Curved3D>(null);
  useEffect(() => {
    const made = curved3d(settings);
    view.current = made;
    return () => made.destroy();
  }, []);
  return (
    <button type="button" className={className} onPointerEnter={() => view.current?.preload()} onFocus={() => view.current?.preload()} onClick={() => view.current?.open()}>
      View in 3D
    </button>
  );
}
```

Keep `preload` on hover and focus: it fetches the engine before the press, so the view opens at once.

## After copying

- **JavaScript project**: name the component `.jsx` and drop `type Settings` and `: Settings`. Leave `curved-3d.d.ts` out.
- **Linters and formatters**: the two scripts are built files. They tell ESLint to skip them; add their folder to `.prettierignore` or Biome's `files.includes` when the project has those, so that nobody reformats 850 KB.
- **`checkJs: true`** in `tsconfig.json`: add `curved-3d.js` and `curved-3d.engine.js` to `exclude`.
