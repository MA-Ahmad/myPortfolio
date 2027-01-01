import { useRef } from 'react';
import { PRODUCT } from 'data/profile';
import { Panel, PanelHeader, PanelTitle } from './panel';
import { NuqtyCloth } from './nuqty-cloth/nuqty-cloth';

const ID = 'product';

/** Ahmad's own product, one wide card, dark in both color modes like the picture on it. */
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
        <div ref={cardRef} className="relative h-[600px] overflow-hidden rounded-xl bg-[#0b0b0d] text-white md:h-[400px]">
          <NuqtyCloth cardRef={cardRef} />
          <div className="pointer-events-none relative flex h-full flex-col items-start justify-between p-6 md:w-[38%]">
            <div className="flex items-center gap-2.5">
              <img src={PRODUCT.icon} alt="" width={32} height={32} className="size-8" />
              <h3 className="text-lg font-semibold tracking-tight">{PRODUCT.name}</h3>
            </div>
            <div>
              <p className="max-w-md text-pretty text-base leading-relaxed text-white/80">{PRODUCT.description}</p>
              <a
                href={PRODUCT.url}
                target="_blank"
                rel="noopener"
                className="pointer-events-auto mt-5 inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-sm font-medium text-black no-underline transition-[background-color,transform] duration-150 ease-out hover:bg-[#e4e4e7] hover:text-black active:scale-[0.97]"
              >
                Try {PRODUCT.name}
              </a>
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
}
