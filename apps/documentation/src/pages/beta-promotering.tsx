import React from 'react';

import { SEO } from '@components/seo/SEO';
import { BetaPromotion } from '@components/BetaPromotion/BetaPromotion';

const BetaPromotionPage = () => <BetaPromotion />;

export default BetaPromotionPage;

export const Head = () => (
  <SEO
    title="Ny typografi og komponenter ut av beta"
    pathname="/beta-promotering"
  >
    <meta name="robots" content="noindex" />
  </SEO>
);
