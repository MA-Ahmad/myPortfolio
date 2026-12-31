import type { Box, Solid } from './read';
import type { Settings } from './settings';

/**
 * Decides what stands up off the sheet, and how far, from how each element looks rather than what it
 * is called: anything with a surface of its own is a card, a button or a tag by its size. Heights stay
 * low, since a page of tall pieces reads as clutter.
 */

export type Kind = 'card' | 'image' | 'button' | 'tag' | 'tile' | 'field' | 'set' | 'cell';
type Surface = { filled: boolean; lined: boolean; shadow: boolean };

const NEVER = 'html,body,main,table,thead,tbody,tr,td,th,option,optgroup,br,hr,path,code:not(pre code),mark,colgroup,iframe,li:has(>ul)';

export class Pieces {
  private raised = new Map<Element, number | undefined>();
  private flat: string;

  constructor(
    settings: Settings,
    private view: number,
    doc: Document
  ) {
    this.k = settings.height ?? 1;
    for (const { at, by } of settings.raise ?? []) for (const element of doc.querySelectorAll(at)) this.raised.set(element, by);
    this.flat = settings.flat ? `${settings.flat},[data-curved-3d-flat]` : '[data-curved-3d-flat]';
  }
  private k: number;

  /** Whether the site's settings name an element. */
  asked(element: Element) {
    return this.raised.has(element);
  }

  /** How far a heading's words stand up, or 0. */
  title(element: Element, style: CSSStyleDeclaration): number {
    if (element.matches(this.flat)) return 0;
    const size = parseFloat(style.fontSize);
    const asked = this.raised.has(element) && /^(H\d|P|SPAN|STRONG|B|A|DIV)$/.test(element.tagName) && style.backgroundColor === 'rgba(0, 0, 0, 0)';
    const head = /^H[12]$/.test(element.tagName) || (/^H[3-6]$/.test(element.tagName) && size >= 22) || element.getAttribute('role') === 'heading';
    const large = size >= 34 && [...element.childNodes].some((n) => n.nodeType === 3 && (n as Text).data.trim().length > 1);
    if (!asked && !((head && size >= 15) || large)) return 0;
    return (this.raised.get(element) ?? Math.min(8, Math.max(3, size * 0.13))) * this.k;
  }

  /** How far the words of a link stand up when it is only words, with no surface of its own: a little, to say it can be pressed. */
  link(element: Element) {
    return this.raised.has(element) || !element.closest(this.flat) ? 1.7 * this.k : 0;
  }

  /** How high a square of a grid stands for how strongly it is coloured, from 0 to 1. */
  cell(strength: number, size: number) {
    return strength < 0.05 ? 0 : (0.15 + strength * 0.85) * Math.min(6, size * 0.5) * this.k;
  }

  kind(element: Element, style: CSSStyleDeclaration, box: Box, surface: Surface, on: Solid | null): [Kind, number] | null {
    if (element.matches(NEVER) || element.matches(this.flat) || element.closest(this.flat)) return null;
    if (this.raised.has(element)) {
      if (!surface.filled && !surface.lined && !surface.shadow && /^(H\d|P|SPAN|STRONG|B|A|DIV)$/.test(element.tagName) && !element.querySelector('img,svg')) return null;
      return ['set', (this.raised.get(element) ?? 6) * this.k];
    }
    const found = this.guess(element, style, box, surface, on);
    if (!found) return null;
    // Never two boxes for one thing, nor a tower of them.
    if (on && Math.abs(on.w - box.w) < 6 && Math.abs(on.h - box.h) < 6) return null;
    let depth = 0;
    for (let s = on; s; s = s.on) depth++;
    if (depth > 2) return null;
    return [found[0], found[1] * this.k];
  }

  private guess(element: Element, style: CSSStyleDeclaration, box: Box, { filled, lined, shadow }: Surface, on: Solid | null): [Kind, number] | null {
    const { w, h } = box;
    const surface = filled || lined || shadow;
    // On a phone a card nearly fills the screen; it is told from a strip of the page by its round corners.
    const phone = this.view < 600 && parseFloat(style.borderTopLeftRadius) > 3 && w < this.view - 10;
    const wide = !phone && w > this.view * 0.86;
    if (h > 640 || wide || w < 10 || h < 10) return null;
    const press = element.matches('a,button,[role=button],summary,input[type=submit],input[type=button],input[type=reset]');

    if (element.matches('img,video,canvas,picture>img')) {
      if (w < 40 || h < 40) return null;
      const round = parseFloat(style.borderTopLeftRadius) >= Math.min(w, h) * 0.4 || style.borderTopLeftRadius === '50%';
      return ['image', round ? 7 : on ? 4 : 6];
    }
    if (element.matches('input:not([type=checkbox],[type=radio],[type=range],[type=hidden]),textarea,select')) return surface ? ['field', 3] : null;
    if (!surface || style.display === 'inline') return null;
    if (press && h <= 84 && w <= 460) return ['button', h < 26 ? 3 : 5];
    if (h <= 34 && w <= 260) {
      if (element.childElementCount > 6) return null;
      // One set in the middle of a sentence stays in it: standing up, it would cover the words beside it.
      const said = [...(element.parentElement?.childNodes ?? [])].some((n) => n.nodeType === 3 && (n as Text).data.trim().length > 2);
      return said ? null : ['tag', 3];
    }
    if (w <= 96 && h <= 96) return Math.abs(w - h) < 16 ? ['tile', 4] : null;
    if (w >= 90 && h >= 40) {
      // A strip across the page is part of the page.
      if (w / h > 24) return null;
      return ['card', on ? 4 : 6];
    }
    return null;
  }

  /** How far a drawing with no box round it stands up, or 0. */
  stands(element: Element, style: CSSStyleDeclaration, box: Box, on: Solid | null): number {
    if (this.raised.has(element)) return (this.raised.get(element) ?? 5) * this.k;
    if (element.matches(this.flat) || element.closest(this.flat)) return 0;
    if (box.w > this.view * 0.6 || box.h > 520 || style.position === 'absolute') return 0;
    if (box.w < 26 || box.h < 26) return 0;
    return (on ? 3 : 4.5) * this.k;
  }
}
