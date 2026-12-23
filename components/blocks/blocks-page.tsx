import PageLayout from 'components/layouts/pageLayout';
import { type BlockMeta } from 'blocks/registry';
import { BlockList } from './block-list';

export const BLOCKS_TITLE = 'Blocks';
export const BLOCKS_TAGLINE = 'Animated, interactive pieces with full source code.';

/** /blocks: the heading, then the grid. */
export function BlocksPage({ blocks }: { blocks: BlockMeta[] }) {
  return (
    <PageLayout title={BLOCKS_TITLE} description={BLOCKS_TAGLINE} animate={false}>
      <div className="pt-12">
        <div className="px-4 pb-2 text-sm font-medium tracking-wider text-muted-foreground">
          {BLOCKS_TITLE}
        </div>
        <h1 className="screen-line-top screen-line-bottom -translate-x-px px-4 text-4xl font-medium tracking-tight text-balance">
          {BLOCKS_TAGLINE}
        </h1>
      </div>

      <div className="h-4" />
      <div className="screen-line-top screen-line-top-border screen-line-bottom">
        <div className="stripe-divider" />
      </div>

      <BlockList blocks={blocks} />

      <div className="screen-line-bottom h-px" />
    </PageLayout>
  );
}
