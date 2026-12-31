import Link from 'next/link';
import Meta from 'components/shared/meta';
import { HOME_DESCRIPTION, HOME_TITLE, SITE_URL } from 'data/constants';
import type { NextPageWithLayout } from './_app';

const CURVED_PATH = '/?curve=1';

/** What link preview bots get for `/?curve=1` (see the rewrite in next.config.js): only its tags. */
const CurvedCard: NextPageWithLayout = () => (
  <>
    <Meta
      title={HOME_TITLE}
      description={HOME_DESCRIPTION}
      image={`${SITE_URL}/og/curved.jpg`}
      imageAlt="Muhammad Ahmad's home page in 3D, bent up like a ramp with its pieces standing off it"
      canonical={`${SITE_URL}/`}
      shareUrl={`${SITE_URL}${CURVED_PATH}`}
    />
    <Link href={CURVED_PATH}>See Muhammad Ahmad&apos;s home page in 3D</Link>
  </>
);

CurvedCard.getLayout = (page) => page;

export default CurvedCard;
