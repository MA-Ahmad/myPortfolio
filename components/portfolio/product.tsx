import { useRef } from 'react';
import { ArrowUpRightIcon } from 'lucide-react';
import { PRODUCT } from 'data/profile';
import { Panel, PanelHeader, PanelTitle } from './panel';
import { ProductVideo } from './product-video';

const ID = 'product';

/** Ahmad's own product, one wide card, dark in both color modes like the film on it. */
export function Product() {
  const cardRef = useRef<HTMLDivElement>(null);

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
        <div ref={cardRef} className="grid overflow-hidden rounded-xl border border-white/[0.08] bg-[#0b0b0d] text-white sm:grid-cols-2">
          <div className="flex flex-col items-start justify-between gap-8 p-4 sm:p-6">
            <div className="flex items-center gap-2.5">
              <img src={PRODUCT.icon} alt="" width={32} height={32} className="size-8" />
              <h3 className="text-lg font-semibold tracking-tight">{PRODUCT.name}</h3>
            </div>
            <div>
              <p className="text-pretty text-base leading-relaxed text-[#a1a1aa]">{PRODUCT.description}</p>
              <a
                href={PRODUCT.url}
                target="_blank"
                rel="noopener"
                className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-sm font-medium text-black no-underline transition-[background-color,transform] duration-150 ease-out hover:bg-[#e4e4e7] active:scale-[0.97]"
              >
                Try {PRODUCT.name}
                <ArrowUpRightIcon size={15} aria-hidden />
              </a>
            </div>
          </div>
          <ProductVideo cardRef={cardRef} />
        </div>
      </div>
    </Panel>
  );
}
