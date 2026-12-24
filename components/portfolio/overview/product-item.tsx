import { PRODUCT } from 'data/profile';
import { IntroItem, IntroItemContent, IntroItemIcon, IntroItemLink } from './intro-item';

export function ProductItem() {
  return (
    <IntroItem className="sm:col-span-2">
      <IntroItemIcon>
        <img src={PRODUCT.icon} alt="" width={16} height={16} className="size-4" />
      </IntroItemIcon>
      <IntroItemContent>
        Maker of{' '}
        <IntroItemLink
          className="font-medium"
          href={PRODUCT.url}
          target="_blank"
          rel="noopener"
          data-preview="nuqty"
        >
          {PRODUCT.name}
        </IntroItemLink>
        , {PRODUCT.tagline}
      </IntroItemContent>
    </IntroItem>
  );
}
