import type { NextConfig } from 'next';

// Static export: `npm run build` writes a plain HTML/CSS/JS site to ./out that any host can serve,
// including shared WordPress/cPanel hosting (no Node.js needed).
const config: NextConfig = {
  output: 'export',
  trailingSlash: true, // /rooms/ -> rooms/index.html, works on Apache without rewrites
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default config;
