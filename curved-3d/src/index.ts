import type { Settings } from './settings';
import type { View } from './view';

export type { PageSettings, Settings, ShapeAt, ShapeName } from './settings';

/**
 * The small part a site always loads. The view itself, with three.js in it, is fetched only once
 * someone reaches for it.
 */
const engine = () => import('./engine');

export type Curved3D = {
  open: () => Promise<boolean>;
  close: () => void;
  toggle: () => void;
  /** Fetches the code and the pictures ahead of a press. Good on hover and focus. */
  preload: () => void;
  readonly isOpen: boolean;
  /** The flat page as it was read, as a picture. For checking a site. */
  proof: () => Promise<string> | null;
  /** What was read off the page, while the view is open. For setting a site up. */
  report: () => ReturnType<View['report']> | null;
  /** Takes the button and any open view away. */
  destroy: () => void;
};

/** True in the frames the view opens to read the site's other pages. */
const inFrame = () => {
  try {
    return !!(window.frameElement as HTMLElement | null)?.dataset.curved3dPage;
  } catch {
    return false;
  }
};

export function curved3d(settings: Settings = {}): Curved3D {
  let view: View | null = null;
  let opening = false;
  let warmed = false;
  let button: HTMLElement | null = null;

  const preload = () => {
    if (warmed) return;
    warmed = true;
    engine()
      .then((e) => e.warm(settings))
      .catch(() => (warmed = false));
  };
  const open = async () => {
    if (view || opening || inFrame()) return false;
    opening = true;
    button?.setAttribute('data-busy', '');
    try {
      const { View } = await engine();
      const made = new View(settings);
      view = made;
      void made.closed.then(() => {
        if (view === made) view = null;
        button?.style.removeProperty('display');
      });
      const opened = await made.open();
      if (opened) button?.style.setProperty('display', 'none');
      return opened;
    } catch (error) {
      // Whatever went wrong, the page is still there as it was.
      console.warn('[curved-3d] The 3D view could not open.', error);
      document.querySelectorAll('curved-3d').forEach((host) => host.remove());
      view = null;
      return false;
    } finally {
      opening = false;
      button?.removeAttribute('data-busy');
    }
  };
  const close = () => view?.close();
  const api: Curved3D = {
    open,
    close,
    toggle: () => (view ? close() : void open()),
    preload,
    get isOpen() {
      return !!view;
    },
    report: () => view?.report() ?? null,
    proof: () => view?.proof() ?? null,
    destroy: () => {
      close();
      button?.remove();
    }
  };
  if (settings.button && !inFrame()) {
    button = makeButton(settings, api);
    document.body.append(button);
  }
  return api;
}

function makeButton(settings: Settings, api: Curved3D) {
  const { label = '3D', corner = 'bottom-right' } = typeof settings.button === 'object' ? settings.button : {};
  const [y, x] = corner.split('-');
  const host = document.createElement('curved-3d-button');
  host.setAttribute('data-curved-3d-ignore', '');
  const shadow = host.attachShadow({ mode: 'open' });
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(`:host{all:initial;position:fixed;${y}:max(18px,env(safe-area-inset-${y}));${x}:max(18px,env(safe-area-inset-${x}));z-index:2147482000}
button{display:inline-flex;align-items:center;gap:6px;height:36px;padding:0 14px 0 11px;border:1px solid rgb(255 255 255/.18);border-radius:99px;background:#0c0c0e;color:#fafafa;font:500 13px/1 ui-sans-serif,system-ui,sans-serif;cursor:pointer;box-shadow:0 1px 2px rgb(0 0 0/.2),0 6px 20px rgb(0 0 0/.16);transition:scale .15s ease-out,background-color .15s ease-out}
button:active{scale:.96}button:focus-visible{outline:2px solid currentColor;outline-offset:2px}@media(hover:hover){button:hover{background:#26262a}}:host([data-busy]) svg{animation:t 1s linear infinite}@keyframes t{to{rotate:1turn}}@media(prefers-reduced-motion:reduce){:host([data-busy]) svg{animation:none;opacity:.5}}@media print{:host{display:none}}`);
  shadow.adoptedStyleSheets = [sheet];
  shadow.innerHTML = `<button type="button"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5 21 7.5v9l-9 5-9-5v-9zM3 7.5l9 5 9-5M12 12.5v9"/></svg><span></span></button>`;
  const button = shadow.querySelector('button')!;
  button.querySelector('span')!.textContent = label;
  button.setAttribute('aria-label', settings.text?.open ?? 'See this page in 3D');
  button.addEventListener('pointerenter', api.preload);
  button.addEventListener('focus', api.preload);
  button.addEventListener('click', () => void api.open());
  return host;
}
