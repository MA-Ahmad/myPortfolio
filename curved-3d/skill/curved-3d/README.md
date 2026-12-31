# Curved 3D

A skill for coding agents that adds a "3D" button to your website. Pressed, it stands the page on a tall curved sheet you can scroll, with cards, buttons and pictures raised off it. Your page stays as it is, and Esc brings it back.

## Install

```sh
npx skills add MA-Ahmad/curved-3d
```

Or put this folder in `.agents/skills/curved-3d` in your project and start a new session. It works with any agent that reads skills: Cursor, Codex (ChatGPT), Gemini CLI, GitHub Copilot and others.

## Use

Open your website's project and ask:

> Add the curved 3D button to my site

The agent copies the kit in, adds one line to your root layout, opens the result in Chrome on a desktop and a phone size, and tunes what doesn't look right. "Remove the curved 3D button" takes it all out again.

## Good to know

- Works in Next.js, Vite with React, TanStack, Astro and plain HTML. Each was tried in a fresh project. Other bundlers get the same steps, untried.
- Visitors load 3 KB. The rest (252 KB, three.js included) is fetched when they reach for the button.
- Nothing is sent anywhere: the page is read and drawn in the visitor's own browser.
- Moving parts are smoothest in Chrome 159 and later. Firefox and the engine of Safari work too, and repaint them within a budget.
- Without WebGL nothing happens and the page stays flat.

MIT. The kit includes three.js, MIT, © three.js authors.
