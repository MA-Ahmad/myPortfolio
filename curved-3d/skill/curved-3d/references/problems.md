# Problems

Find the line, fix that, run the check again. Never edit `curved-3d.js` or `curved-3d.engine.js`: they are built files, and the next copy of the skill would undo it.

**The button does nothing, and the console says "The 3D view could not open".** The visitor's browser has no WebGL. The page stays as it is; that is the intended answer and nothing has to be done.

**404 for `curved-3d.engine.js`.** The two scripts lie in different folders, or one was renamed. In plain HTML also check that the server hands out `.js` as `text/javascript`.

**"window is not defined" while building.** `curved3d()` is called while the server renders. Call it in `useEffect`, `onMount` or a browser-only script.

**The build warns about a chunk over 500 KB.** That is the engine, which visitors only fetch on a press. Leave the limit as it is and say so to the user.

**The engine came with the page.** Something imports `curved-3d.engine.js` by name, or the bundler is told to put everything in one file (`inlineDynamicImports`, `codeSplitting: false`). Only `curved-3d.js` may be imported.

**Pictures of other domains that may not be copied.** Browsers only let a page paint pictures whose server allows it. The kit lays such a picture over the sheet by itself, so first look whether anything is wrong with it at all. If it is, in this order:
1. The user owns the server or bucket: allow the site there (`Access-Control-Allow-Origin`).
2. The project resizes pictures through its own domain already (Next.js: `images.remotePatterns` lists the host): `picture: (src) => '/_next/image?url=' + encodeURIComponent(src) + '&w=1080&q=75'`. The width and quality must be among those the project allows.
3. Neither: copy the few pictures that matter into the project. Never send them through somebody else's proxy.

**Refused by the Content Security Policy.** Look for the site's policy (`next.config`, middleware, `vercel.json`, `_headers`, a `<meta>`). The scripts are the site's own, so `default-src 'self'` is enough for pages of text. Pages with icons and pictures may need `img-src data: blob:`, videos `media-src blob:`, and joined pages `frame-src 'self'` with `frame-ancestors 'self'`. It never needs `unsafe-inline` or `unsafe-eval`. Add only what the console names, and tell the user which words you added.

**Joined pages stay out** ("page not opened"). The site answers with `X-Frame-Options: DENY` or `frame-ancestors 'none'`. `SAMEORIGIN` and `'self'` still keep other sites out. This loosens a security header, so ask the user before changing it.

**A chat widget, map or booking form is missing or flat.** Frames of other domains can't be painted. The kit shows the real one above the sheet; pressing it brings it to the front.

**It stutters.** The check's Chrome often has no graphics card, so its speed says nothing. Open the page in a real browser. If it stutters there too, look for a full-screen canvas or video on the page and leave it off the sheet with `skip`.

**Something moves on the page but stands still on the sheet.** Moving parts are drawn by the browser itself in Chrome 159 and later. Safari, Firefox and older versions repaint them within a small budget per frame, so many at once move less evenly there.
