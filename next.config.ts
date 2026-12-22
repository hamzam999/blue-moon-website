import type { NextConfig } from 'next';

// Standard Next.js server build (`npm run build`, then `npm start`). Runs on Node.js hosting,
// for example Hostinger "Node.js Web App" or Vercel.
const config: NextConfig = {
  images: { unoptimized: true }, // photos are pre-optimised AVIF/WebP/JPEG in public/images
  poweredByHeader: false,
  reactStrictMode: true,
  async headers() {
    return [
      { source: '/images/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
      { source: '/video/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
    ];
  },
  // Old WordPress URLs -> new pages (keeps old Google links working)
  async redirects() {
    return [
      { source: '/restaurant', destination: '/dining', permanent: true },
      { source: '/attraction', destination: '/location', permanent: true },
      { source: '/book-now', destination: '/contact', permanent: true },
      { source: '/privacy-policy', destination: '/privacy', permanent: true },
    ];
  },
};

export default config;
