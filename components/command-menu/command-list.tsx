import { useEffect, useRef } from 'react';
import { useRouter } from 'next/router';
import { useTheme } from 'next-themes';
import { Command } from 'cmdk';
import {
  BlocksIcon,
  BriefcaseBusinessIcon,
  FileTextIcon,
  FileUserIcon,
  FolderGit2Icon,
  HashIcon,
  GraduationCapIcon,
  Columns4Icon,
  BoxIcon,
  HomeIcon,
  LayersIcon,
  MoonIcon,
  MoonStarIcon,
  NewspaperIcon,
  NotebookIcon,
  SearchIcon,
  SunMediumIcon,
  SwatchBookIcon,
  PencilRulerIcon,
  TerminalIcon,
  WorkflowIcon
} from 'lucide-react';
import { PROFILE } from 'data/profile';
import { cn } from 'lib/cn';
import { pixelNavigate } from 'lib/pixel-transition';
import { requestRedraw } from 'lib/redraw';
import type { CommandMenuSkin } from './command-menu';

const PAGE_LINKS = [
  { title: 'Home', href: '/', shortcut: 'GH', icon: HomeIcon },
  { title: 'Blocks', href: '/blocks', icon: BlocksIcon },
  { title: 'Blog', href: '/blog', icon: NewspaperIcon },
  { title: 'Resume', href: PROFILE.resumeUrl, icon: FileUserIcon, external: true }
];

const SECTION_LINKS = [
  { title: 'Stack', href: '/#stack', icon: LayersIcon },
  { title: 'Experience', href: '/#experience', icon: BriefcaseBusinessIcon },
  { title: 'Education', href: '/#education', icon: GraduationCapIcon },
  { title: 'Projects', href: '/#projects', icon: FolderGit2Icon }
];

type Props = {
  skin: CommandMenuSkin;
  sections?: { title: string; href: string }[];
  showMode: boolean;
  onClose: () => void;
};

/** What the open command menu shows. A chunk of its own (with cmdk), loaded by `CommandMenu`. */
export default function CommandList({ skin: s, sections, showMode, onClose }: Props) {
  const iconClass = cn('size-4', s.icon);
  const router = useRouter();
  const { setTheme, resolvedTheme } = useTheme();
  const terminalIconRef = useRef<SVGSVGElement>(null);
  const notebookIconRef = useRef<SVGSVGElement>(null);
  const midnightIconRef = useRef<SVGSVGElement>(null);
  const panoramaIconRef = useRef<SVGSVGElement>(null);
  const canvasIconRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    router.prefetch('/themes/terminal');
    router.prefetch('/themes/notebook');
    router.prefetch('/themes/midnight');
    router.prefetch('/themes/panorama');
    router.prefetch('/theme-studio');
  }, [router]);

  const go = (href: string, openInNewTab = false) => {
    onClose();
    if (openInNewTab) {
      window.open(href, '_blank', 'noopener');
      return;
    }
    router.push(href);
  };

  const openTerminalTheme = () => {
    const icon = terminalIconRef.current?.getBoundingClientRect();
    onClose();
    pixelNavigate(router, '/themes/terminal', {
      origin: icon
        ? { x: icon.left + icon.width / 2, y: icon.top + icon.height / 2 }
        : { x: window.innerWidth / 2, y: window.innerHeight / 2 },
      // Must match --term-accent and --term-bg in themes/terminal/terminal.module.css.
      edge: '#b8c572',
      background: '#0d0e0f'
    });
  };

  const openNotebookTheme = () => {
    const icon = notebookIconRef.current?.getBoundingClientRect();
    const dark = resolvedTheme === 'dark';
    onClose();
    pixelNavigate(router, '/themes/notebook', {
      origin: icon
        ? { x: icon.left + icon.width / 2, y: icon.top + icon.height / 2 }
        : { x: window.innerWidth / 2, y: window.innerHeight / 2 },
      // Must match --nb-ink and --nb-bg in themes/notebook/notebook.module.css.
      edge: dark ? 'oklch(94% 0.004 80)' : 'oklch(21% 0.006 70)',
      background: dark ? 'oklch(15.5% 0.004 70)' : 'oklch(98.4% 0.0025 95)'
    });
  };

  const openMidnightTheme = () => {
    const icon = midnightIconRef.current?.getBoundingClientRect();
    onClose();
    pixelNavigate(router, '/themes/midnight', {
      origin: icon
        ? { x: icon.left + icon.width / 2, y: icon.top + icon.height / 2 }
        : { x: window.innerWidth / 2, y: window.innerHeight / 2 },
      // Must match --mn-ink and --mn-bg in themes/midnight/midnight.module.css.
      edge: '#f3f3f4',
      background: '#0b0b0d'
    });
  };

  const openPanoramaTheme = () => {
    const icon = panoramaIconRef.current?.getBoundingClientRect();
    onClose();
    pixelNavigate(router, '/themes/panorama', {
      origin: icon
        ? { x: icon.left + icon.width / 2, y: icon.top + icon.height / 2 }
        : { x: window.innerWidth / 2, y: window.innerHeight / 2 },
      // Must match --pn-ink and --pn-bg in themes/panorama/panorama.module.css.
      edge: '#f4f4f5',
      background: '#1c1f24'
    });
  };

  const openCanvas = () => {
    const icon = canvasIconRef.current?.getBoundingClientRect();
    const dark = resolvedTheme === 'dark';
    onClose();
    pixelNavigate(router, '/theme-studio', {
      origin: icon
        ? { x: icon.left + icon.width / 2, y: icon.top + icon.height / 2 }
        : { x: window.innerWidth / 2, y: window.innerHeight / 2 },
      // Must match --cv-bg in components/canvas/canvas.module.css.
      edge: getComputedStyle(document.documentElement).getPropertyValue('--foreground').trim(),
      background: dark ? '#0a0a0b' : '#f6f6f4'
    });
  };

  return (
    <Command label="Command menu" className="flex flex-col outline-none">
      <div className={s.inputRow}>
        <SearchIcon className="size-4 opacity-50" />
        <Command.Input
          autoFocus
          placeholder="Search pages, sections, links…"
          className={s.input}
        />
      </div>
      <Command.List className={s.list}>
        <Command.Empty className={s.empty}>
          No results found.
        </Command.Empty>

        <Command.Group heading="Pages" className={s.group}>
          {PAGE_LINKS.map((link) => (
            <CommandItem className={s.item}
              key={link.href + link.title}
              onSelect={() => go(link.href, link.external)}
            >
              <link.icon className={iconClass} />
              <span>{link.title}</span>
              {link.shortcut ? (
                <span className="ml-auto font-mono text-xs text-muted-foreground">
                  {link.shortcut}
                </span>
              ) : null}
            </CommandItem>
          ))}
        </Command.Group>

        <Command.Group heading="Themes" className={s.group}>
          <CommandItem className={s.item} onSelect={openCanvas} keywords={['canvas', 'wire', 'switch']}>
            <WorkflowIcon ref={canvasIconRef} className={iconClass} />
            <span>Theme Studio</span>
          </CommandItem>
          <CommandItem className={s.item} onSelect={openTerminalTheme}>
            <TerminalIcon ref={terminalIconRef} className={iconClass} />
            <span>Terminal</span>
          </CommandItem>
          <CommandItem className={s.item} onSelect={openNotebookTheme}>
            <NotebookIcon ref={notebookIconRef} className={iconClass} />
            <span>Notebook</span>
          </CommandItem>
          <CommandItem className={s.item} onSelect={openMidnightTheme}>
            <MoonIcon ref={midnightIconRef} className={iconClass} />
            <span>Midnight</span>
          </CommandItem>
          <CommandItem className={s.item} onSelect={openPanoramaTheme}>
            <Columns4Icon ref={panoramaIconRef} className={iconClass} />
            <span>Panorama</span>
          </CommandItem>
          <CommandItem className={s.item} onSelect={() => go('/?play=1')} keywords={['customize', 'layout', 'lines', 'accent']}>
            <SwatchBookIcon className={iconClass} />
            <span>Play mode</span>
          </CommandItem>
          <CommandItem className={s.item} onSelect={() => go('/?curve=1')} keywords={['3d', 'curve', 'ramp', 'bend']}>
            <BoxIcon className={iconClass} />
            <span>See the page in 3D</span>
          </CommandItem>
          <CommandItem
            className={s.item}
            onSelect={() => {
              if (router.pathname !== '/') return go('/?redraw=1');
              onClose();
              requestRedraw();
            }}
            keywords={['rebuild', 'agents', 'draw', 'animate']}
          >
            <PencilRulerIcon className={iconClass} />
            <span>Redraw the page</span>
          </CommandItem>
        </Command.Group>

        <Command.Group heading="On this site" className={s.group}>
          {sections
            ? sections.map((link) => (
                <CommandItem className={s.item} key={link.href} onSelect={() => go(link.href)}>
                  <HashIcon className={iconClass} />
                  <span>{link.title}</span>
                </CommandItem>
              ))
            : SECTION_LINKS.map((link) => (
                <CommandItem className={s.item} key={link.href} onSelect={() => go(link.href)}>
                  <link.icon className={iconClass} />
                  <span>{link.title}</span>
                </CommandItem>
              ))}
        </Command.Group>

        <Command.Group heading="Social" className={s.group}>
          {PROFILE.socials.map((item) => (
            <CommandItem className={s.item}
              key={item.href}
              onSelect={() => go(item.href, item.name !== 'email')}
            >
              <span className={iconClass}>↗</span>
              <span>{item.title}</span>
            </CommandItem>
          ))}
        </Command.Group>

        <Command.Group heading="Other" className={s.group}>
          <CommandItem className={s.item} onSelect={() => go('/llms.txt', true)}>
            <FileTextIcon className={iconClass} />
            <span>llms.txt</span>
          </CommandItem>
        </Command.Group>

        {showMode ? (
        <Command.Group heading="Mode" className={s.group}>
          <CommandItem className={s.item} onSelect={() => { setTheme('light'); onClose(); }}>
            <SunMediumIcon className={iconClass} />
            <span>Light</span>
          </CommandItem>
          <CommandItem className={s.item} onSelect={() => { setTheme('dark'); onClose(); }}>
            <MoonStarIcon className={iconClass} />
            <span>Dark</span>
          </CommandItem>
        </Command.Group>
        ) : null}
      </Command.List>
      <div className={s.footer}>
        <span>Navigate</span>
        <span>Enter to select</span>
      </div>
    </Command>
  );
}

function CommandItem({
  children,
  onSelect,
  keywords,
  className
}: {
  children: React.ReactNode;
  onSelect: () => void;
  keywords?: string[];
  className: string;
}) {
  return (
    <Command.Item onSelect={onSelect} keywords={keywords} className={className}>
      {children}
    </Command.Item>
  );
}
