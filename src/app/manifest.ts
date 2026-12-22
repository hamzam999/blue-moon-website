import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Blue Moon Residency Hotel & Restaurant',
    short_name: 'Blue Moon',
    description: 'Hotel in Sector 45, Gurugram',
    start_url: '/',
    display: 'standalone',
    background_color: '#fbf8f3',
    theme_color: '#0b7589',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
