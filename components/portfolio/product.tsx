import { ArrowUpRightIcon } from 'lucide-react';
import { PRODUCT } from 'data/profile';
import { Panel, PanelHeader, PanelTitle } from './panel';

const ID = 'product';

/** Ahmad's own product, one wide card in the product's own colours in both color modes. */
export function Product() {
  return (
    <Panel id={ID}>
      <PanelHeader>
        <PanelTitle>
          <a href={`#${ID}`} className="text-foreground no-underline">
            Product
          </a>
        </PanelTitle>
      </PanelHeader>

      <div className="p-2">
        <div className="relative grid overflow-hidden rounded-xl bg-[#e6e0d6] text-[#1d1c1a] sm:grid-cols-2">
          <div className="flex flex-col items-start justify-between gap-8 p-4 sm:p-6">
            <div className="flex items-center gap-2.5">
              <img src={PRODUCT.icon} alt="" width={32} height={32} className="size-8" />
              <h3 className="text-lg font-semibold tracking-tight">{PRODUCT.name}</h3>
            </div>
            <div>
              <p className="text-pretty text-base leading-relaxed text-[#1d1c1a]/75">{PRODUCT.description}</p>
              <a
                href={PRODUCT.url}
                target="_blank"
                rel="noopener"
                className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-[#1d1c1a] px-3.5 py-2 text-sm font-medium text-[#f5f1ea] no-underline transition-[background-color,transform] duration-150 ease-out hover:bg-[#35332f] active:scale-[0.97]"
              >
                Try {PRODUCT.name}
                <ArrowUpRightIcon size={15} aria-hidden />
              </a>
            </div>
          </div>
          <img
            src={PRODUCT.image}
            alt={PRODUCT.imageAlt}
            width={588}
            height={630}
            loading="lazy"
            decoding="async"
            className="h-auto w-full border-[#d3cec3] max-sm:border-t sm:border-l"
          />
          <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-black/15 dark:ring-white/15" />
        </div>
      </div>
    </Panel>
  );
}
