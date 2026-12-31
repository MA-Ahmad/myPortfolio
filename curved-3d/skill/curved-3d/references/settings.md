# Settings

Every setting is optional, and a site that needs none is the usual case. Change one only when the check or a picture shows a reason, and say which reason in the settings' own comment. All of them, with types, are in `curved-3d.d.ts`.

Selectors must match one thing and go on matching it. Prefer an `id` or a `data-` attribute that you add to the page over generated class names (`css-1x2y3z`, `Hero_title__a8f2`).

## What you see, what to set

| What the check or the picture shows | Setting |
|---|---|
| The sheet is shorter than 1.5 screens and the site has other pages | `name: 'Home', pages: [{ at: '/work', name: 'Work' }, { at: '/about', name: 'About' }]`. They are set below each other on one sheet, and only the last keeps its footer. At most 5: each is loaded out of sight when the view opens. |
| A joined page keeps its content behind a press | `open: 'selector'` on that page |
| "page not opened" | The site forbids frames of its own pages. See problems.md, "Joined pages stay out". |
| A chat bubble, cookie note or back-to-top button lies on the sheet | `skip: '#chat, .back-to-top'` |
| A section is empty because its content waits to be scrolled to | `reveal: '.fade-in'`, the class that waits |
| Section names are wrong, or one is missing | Give each section a heading or an `id` the menu links to. When the page can't change: `sections: [{ name: 'Work', at: '#work' }, …]`, all of them, in order |
| A card, button or picture that matters lies flat | `raise: [{ at: '.card', by: 6 }]`, 2 to 12 |
| Something stands up that shouldn't | `flat: '.selector'` |
| The page scrolls in a box of its own, and the sheet holds one screen of it | `scroller: 'main'`, the element with `overflow: auto` |
| Only a part of the page belongs on the sheet | `content: 'main'` |
| The button covers something, or lies under a chat bubble | `button: { corner: 'bottom-left' }` |
| "pictures of other domains that may not be copied" | See problems.md |

## Taste

Set these only when the user asks. The defaults were settled on over 190 sites.

- `dark: { add: 'dark', remove: 'light' }` always shows the site in its dark colours in 3D, also to visitors who see it light. Name what the site puts on `<html>`: a class, or `attribute: ['data-theme', 'dark']`. The room around the sheet is dark either way.
- `shapes` are the drawings beside the sheet. Left out, the kit picks a few. `[]` for none. To choose: `[{ shape: 'burst', at: '#work', side: 'right' }]` from `layers`, `burst`, `blossom`, `pixels`, `drums`, `rings`, `wave`, `helix`, `knot` and `logo` (`from: 'header svg'` cuts the site's own logo into slices). One per section and never the same twice: more of them turn the view into decoration.
- `height: 0.7` lowers every raised piece, `1.3` lifts them. Above 1.5 they look like blocks and no longer like print.
- `rulers`, `stars`, `progress`: `false` takes each away.
- `names: { at: '#work article', name: 'h3' }` chooses what the lines beside the sheet are drawn to; `false` draws none.
- `text: { back: 'Zurück', sections: 'Abschnitte', open: 'Seite in 3D ansehen' }` for sites in another language. Always set it there.
- `onOpen` and `onClose` are for the site's own analytics.
