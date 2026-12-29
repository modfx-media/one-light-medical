import type { NextConfig } from 'next'
import { withPayload } from '@payloadcms/next/withPayload'

const nextConfig: NextConfig = {
  // The legacy site serves every page at a trailing-slash URL and 301s the
  // non-slash form, so this preserves the exact indexed URLs after cutover.
  trailingSlash: true,
  skipTrailingSlashRedirect: true,
  async rewrites() {
    // Markdown twins live at /index.md and /<slug>.md. beforeFiles runs before
    // the dynamic [slug] HTML route, so about-us.md cannot be swallowed as a post.
    return {
      beforeFiles: [
        { source: '/index.md', destination: '/md-twin/index' },
        { source: '/:slug.md', destination: '/md-twin/:slug' },
        { source: '/:slug/.md', destination: '/md-twin-invalid' },
        { source: '/:slug.md/', destination: '/md-twin-invalid' },
        { source: '/index.md/', destination: '/md-twin-invalid' },
        { source: '/.md', destination: '/md-twin-invalid' },
        { source: '/:a/:b.md', destination: '/md-twin-invalid' },
        { source: '/llms.txt/', destination: '/md-twin-invalid' },
        { source: '/llms-full.txt/', destination: '/md-twin-invalid' },
      ],
    }
  },
  async redirects() {
    // Red light therapy was folded into the weight-loss service page.
    // The old address still receives visits, so send them there permanently.
    // Both forms are listed because skipTrailingSlashRedirect is on.
    return [
      {
        source: "/red-light-therapy",
        destination: "/weight-loss/",
        permanent: true,
      },
      {
        source: "/red-light-therapy/",
        destination: "/weight-loss/",
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.public.blob.vercel-storage.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'onelightmedical.com',
        pathname: '/api/media/file/**',
      },
      {
        protocol: 'https',
        hostname: 'one-light-medical.vercel.app',
        pathname: '/api/media/file/**',
      },
    ],
  },
  serverExternalPackages: [
    'pg',
    '@payloadcms/db-vercel-postgres',
    '@neondatabase/serverless',
    '@vercel/postgres',
  ],
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
