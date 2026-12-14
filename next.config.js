/** @type {import('next').NextConfig} */
const nextConfig = {
  // A full-frame 404 (menu, footer, copyright) for addresses that match no page.
  experimental: {
    globalNotFound: true,
  },

  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'a.co',
      },
    ],
  },

  // /programs was removed when the site narrowed to books only. It had been
  // live and in the sitemap, so send it somewhere useful rather than 404.
  async redirects() {
    return [
      { source: '/programs', destination: '/', permanent: true },
      { source: '/programs/:path*', destination: '/', permanent: true },
      // The storybook (Dec 2026) renamed two pages and paused the translations.
      { source: '/about', destination: '/the-one-who-fell-first', permanent: true },
      { source: '/contact', destination: '/find-a-fallen', permanent: true },
      { source: '/:lang(es|fr|de)', destination: '/', permanent: false },
      { source: '/:lang(es|fr|de)/about', destination: '/the-one-who-fell-first', permanent: false },
      { source: '/:lang(es|fr|de)/contact', destination: '/find-a-fallen', permanent: false },
      { source: '/:lang(es|fr|de)/:path*', destination: '/:path*', permanent: false },
    ]
  },
}

module.exports = nextConfig
