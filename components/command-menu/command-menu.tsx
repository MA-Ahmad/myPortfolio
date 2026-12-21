import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { SearchIcon } from 'lucide-react';
import { cn } from 'lib/cn';

/** Opens the site's command menu from elsewhere on the page (the mobile dock's search pill). */
export const OPEN_COMMAND_MENU_EVENT = 'command-menu:open';
export const openCommandMenu = () => window.dispatchEvent(new Event(OPEN_COMMAND_MENU_EVENT));

const loadCommandList = () => import('./command-list');
const CommandList = dynamic(loadCommandList, { ssr: false });
// Hovering the trigger fetches it sooner.
const PRELOAD_DELAY_MS = 4000;

/** Class names per part of the menu; a theme passes its own to re-skin it. */
export type CommandMenuSkin = {
  trigger: string;
  kbd: string;
  backdrop: string;
  panel: string;
  inputRow: string;
  input: string;
  list: string;
  group: string;
  item: string;
  empty: string;
  footer: string;
  icon: string;
};

const DEFAULT_SKIN: CommandMenuSkin = {
  trigger:
    'inline-flex size-8 items-center justify-center gap-2 rounded-full border border-line text-sm text-muted-foreground hover:bg-muted sm:h-8 sm:w-auto sm:px-2.5',
  kbd: 'ml-1 hidden rounded border border-line px-1 font-mono text-[10px] md:inline',
  backdrop: 'absolute inset-0 bg-black/40',
  panel:
    'relative mx-auto mt-16 w-[min(32rem,calc(100vw-1.5rem))] overflow-hidden rounded-2xl border border-line bg-muted text-popover-foreground shadow-2xl dark:bg-popover',
  inputRow: 'flex h-12 items-center gap-2 px-3',
  input:
    'h-12 w-full min-w-0 bg-transparent text-base outline-none placeholder:text-muted-foreground sm:text-sm',
  // The results sit on their own dark, rounded card between the search row and the footer.
  list: 'mx-1.5 max-h-[min(20rem,calc(100dvh-12rem))] overflow-y-auto overscroll-contain rounded-xl border border-line bg-background p-2',
  group: 'mb-2',
  item: 'flex cursor-pointer items-center gap-2 rounded-lg px-2 py-2 text-sm outline-none data-[selected=true]:bg-muted',
  empty: 'py-8 text-center font-mono text-sm text-muted-foreground',
  footer:
    'flex items-center justify-between px-3 py-2 text-xs text-muted-foreground',
  icon: 'text-muted-foreground'
};

type Props = {
  skin?: Partial<CommandMenuSkin>;
  /** Replaces the "On this site" links, for pages whose sections differ from the main site. */
  sections?: { title: string; href: string }[];
  /** Hide the light/dark group on themes that have a single palette. */
  showMode?: boolean;
  /** Extra classes for the trigger button (the site nav hides it on phones, where the dock has it). */
  triggerClassName?: string;
};

export function CommandMenu({ skin, sections, showMode = true, triggerClassName }: Props = {}) {
  const s = { ...DEFAULT_SKIN, ...skin };
  const [open, setOpen] = useState(false);
  const [isMac, setIsMac] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform));
  }, []);

  // The list's chunk comes once the page has settled, so the first ⌘K opens at once.
  useEffect(() => {
    const timer = window.setTimeout(loadCommandList, PRELOAD_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  // The input takes focus as the menu opens; closing hands focus back to where it was.
  const rememberFocus = () => {
    if (!panelRef.current) returnFocus.current = document.activeElement as HTMLElement | null;
  };

  useEffect(() => {
    if (open) return;
    const target = returnFocus.current;
    returnFocus.current = null;
    if (target?.isConnected) target.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        rememberFocus();
        setOpen((value) => !value);
        return;
      }

      if (event.key === '/' && !typing && !event.metaKey && !event.ctrlKey) {
        event.preventDefault();
        rememberFocus();
        setOpen(true);
      }

      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    const onOpenRequest = () => {
      rememberFocus();
      setOpen(true);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener(OPEN_COMMAND_MENU_EVENT, onOpenRequest);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener(OPEN_COMMAND_MENU_EVENT, onOpenRequest);
    };
  }, []);

  // Closes on any press outside the panel, whatever sits behind it.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!panelRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  return (
    <>
      <button
        type="button"
        data-slot="command-menu-trigger"
        onPointerEnter={loadCommandList}
        onFocus={loadCommandList}
        onClick={() => {
          rememberFocus();
          setOpen(true);
        }}
        className={cn(s.trigger, triggerClassName)}
        aria-label="Open command menu"
      >
        <SearchIcon className="size-3.5" />
        <span className="hidden sm:inline">Search…</span>
        <kbd className={s.kbd}>
          {isMac ? '⌘K' : 'Ctrl K'}
        </kbd>
      </button>

      {open ? (
        // data-command-menu-open lifts the site header above the spider while open (globals.css).
        <div data-command-menu-open className="fixed inset-0 z-[80] overflow-x-hidden overscroll-contain">
          <button
            type="button"
            className={s.backdrop}
            aria-label="Close command menu"
            onClick={() => setOpen(false)}
          />
          <div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
            className={s.panel}
          >
            <CommandList skin={s} sections={sections} showMode={showMode} onClose={() => setOpen(false)} />
          </div>
        </div>
      ) : null}
    </>
  );
}

export default CommandMenu;
