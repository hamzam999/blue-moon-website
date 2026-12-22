import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';
import { siteUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return ['', '/rooms', '/dining', '/gallery', '/location', '/contact', '/privacy', '/terms'].map((p) => ({
    url: `${siteUrl}${p}`,
    lastModified: now,
    changeFrequency: p === '' ? 'weekly' : 'monthly',
    priority: p === '' ? 1 : p === '/rooms' ? 0.9 : 0.6,
  }));
}
