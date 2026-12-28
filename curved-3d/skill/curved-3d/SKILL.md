---
name: curved-3d
description: Adds a "3D" button to an existing website that stands the page on a tall curved sheet in a dark room, with cards, buttons and pictures raised off it, a list of sections with lines to their items, and the site's own links, carousels and animations still working. The page itself stays as it is; "Back to flat" or Esc brings it back. Use this when someone wants their site "curved", "in 3D", "like a ramp" or "like a paper roll", asks for a 3D view, 3D mode or 3D button for a page, portfolio, blog or landing page, or mentions curved-3d; also to update, tune or remove it. Works in Next.js (App and Pages Router), Vite with React, TanStack Start and Router, plain HTML, and any other site with a bundler. Not for building 3D scenes, models or product viewers from scratch.
license: MIT
compatibility: Needs a website whose code can be changed. The check needs Node 22 or later and Chrome, Edge or Chromium. Visitors need a browser with WebGL; without it the page stays flat.
---

# Curved 3D

The kit in `kit/` reads the live page and draws it on a curved sheet. It needs no knowledge of the site, so your work is to put it in the right place, look at the result, and tell it the few things it can't see by itself.

**Never change how the page looks or works.** People add this to a site they are happy with. Your whole change is the kit's folder, one line in the root layout and, when a picture calls for it, a few settings. No restyling, no new dependencies, no edits to the kit's own scripts.

## 1. Look before copying

Find out, from the code:

- **Framework and router**, and the one file that wraps every page (`app/layout.tsx`, `pages/_app.tsx`, `src/main.tsx`, `src/routes/__root.tsx`, or every HTML file).
- **What is already in the bottom right corner**: a chat bubble, a back-to-top button, a cookie note. If there is something, use `button: { corner: 'bottom-left' }` from the start.
- **Whether the page scrolls in a box of its own**: a wrapper with `h-screen overflow-y-auto` or the like needs `scroller`.
- **The site's language.** If it isn't English, set `text` and the button's `label`.
- **A Content Security Policy** or `X-Frame-Options`. Only note it; most policies need no change.
- **Whether `curved-3d` is there already.** Then this is an update: replace the three `curved-3d.*` files, keep the component with its settings, and go to step 3.

## 2. Add it

Open `references/setups.md`, find the framework, and do what it says: copy the files, render the button in that one place. Write the settings from step 1 into the `settings` object at the top of the component and nothing else yet. Guessed settings hide what the kit finds by itself.

## 3. Check it on the production build

Build and start the site as it is deployed (`next start`, `vite preview`), then run the check. `$SKILL` is the folder this file is in:

```bash
node "$SKILL"/scripts/check.mjs http://localhost:3000
```

The production build matters: development servers send unsplit code and draw overlays of their own. The check presses the button as a visitor would, on a desktop and on a phone, scrolls down, closes, and says what is `WRONG`. Add addresses of other kinds of pages the site has (a post, a project), as the button is on those too: at most three.

**Then open the pictures it lists.** The check can't see ugliness. If you can't look at pictures yourself, ask the user to open them and answer the questions below. Look at `…-flat.png` beside `…-read.png` (the page as the kit read it; carousels are left out of that one) and at every `…-curved-*.png`:

- Is every section there, with its pictures and icons?
- Does the text read sharply, and is nothing doubled or laid over something else?
- Do the lines on the left go to the items of the section that is lit?
- Are cards, buttons and pictures raised, and all of one list alike?
- Does the sheet fill the picture, with no empty stretch in the middle?

## 4. Tune, at most three rounds

For each thing that is off, find its row in `references/settings.md` (what you see, what to set) or its entry in `references/problems.md` (errors, pictures, security policies). Change one thing, build, check again.

Stop when the check says "All right" and the pictures pass the five questions. After three rounds, stop as well and tell the user what is left: a fault that no setting removes is the kit's, and piling up selectors makes it worse on the next change of the site.

A sheet shorter than 1.5 screens looks empty. If the site has other pages with something to say, join them (`pages`). If it doesn't, leave it: never invent content.

## 5. Tell the user

In a few plain sentences:

- where the button is, and that Esc or "Back to flat" returns to the page;
- which files were added and the one line that shows the button (deleting both removes it all);
- each setting you chose and why, and each security header you changed;
- what you could not check: the check runs in Chrome, often without a graphics card, so ask them to try it once in their own browser and on their phone, Safari included;
- one thing they may like: if the site has a dark theme, the view can always use it (`dark`).

Never say it is smooth. Say it opened, scrolled and closed in the check, because that is what you saw.

## Removing it

Take out the line and its import, delete the kit's folder, and undo the header changes you made for it. Search the project for `curved-3d` afterwards: nothing may be left, `data-curved-3d-ignore` included.

## Files

| Path | What for |
|---|---|
| `kit/curved-3d.js`, `kit/curved-3d.engine.js`, `kit/curved-3d.d.ts` | The kit. Copied, never edited. |
| `kit/react/curved-3d-button.tsx` | The component for React, with the settings |
| `references/setups.md` | Where everything goes, per framework; the site's own button |
| `references/settings.md` | What you see, what to set |
| `references/problems.md` | Errors, pictures of other domains, security policies, browsers |
| `scripts/check.mjs` | The check |

An element marked `data-curved-3d-ignore` is left out of the view altogether. Use it instead of `skip` for a component of the site's own.
