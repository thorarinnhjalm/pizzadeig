import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Legacy shop URLs redirected cleanly to recipes (shop page removed)
      { source: '/budin', destination: '/is/uppskriftir', permanent: true },
      { source: '/:locale(is|en)/budin', destination: '/:locale/uppskriftir', permanent: true },
      { source: '/vorur', destination: '/is/uppskriftir', permanent: true },
      { source: '/:locale(is|en)/vorur', destination: '/:locale/uppskriftir', permanent: true },
      // Restaurants removed after the 2026-08 content audit (closed or non-existent).
      // They still hold Google impressions, so send that traffic to the list instead of a 404.
      {
        source: '/:locale(is|en)/stadir/:slug(daddis-pizza|pitsugerdin|fernandos-keflavik|pizza-braedur-mosfellsbaer)',
        destination: '/:locale/stadir',
        permanent: true,
      },
      // The community page was removed (2026-10); send its Google traffic to the home page
      { source: '/:locale(is|en)/samfelag', destination: '/:locale', permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
};

export default withNextIntl(nextConfig);
