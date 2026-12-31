/** How much larger than its own numbers an element is drawn, on a page that sets `zoom`. */
export const zoomOf = (element: Element | null) => (element as (Element & { currentCSSZoom?: number }) | null)?.currentCSSZoom || 1;

/**
 * How an element looks. On a page that is zoomed the browser gives the lengths as they were written, while
 * everything it measures is as it is drawn: here they are as drawn too.
 */
export function look(element: Element, pseudo?: string): CSSStyleDeclaration {
  const style = element.ownerDocument.defaultView!.getComputedStyle(element, pseudo);
  const by = zoomOf(element);
  // What is inside a drawing goes by the drawing's own measure.
  if (by === 1 || (element as SVGElement).ownerSVGElement) return style;
  const drawn = (value: string) => (value.includes('px') ? value.replace(/(-?[\d.]+(?:e-?\d+)?)px/g, (_, n) => `${parseFloat(n) * by}px`) : value);
  return new Proxy(style, {
    get: (own, name) => {
      const value = Reflect.get(own, name, own);
      if (typeof value === 'string') return drawn(value);
      if (name === 'getPropertyValue') return (property: string) => drawn(own.getPropertyValue(property));
      return typeof value === 'function' ? value.bind(own) : value;
    }
  });
}
