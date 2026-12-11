import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';
import { isComingSoonMode } from '@/lib/env';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, '');
  const lastModified = new Date(`${siteConfig.lastUpdated}T00:00:00.000Z`);

  if (isComingSoonMode()) {
    return [
      {
        url: baseUrl,
        lastModified,
        changeFrequency: 'weekly',
        priority: 1,
      },
    ];
  }

  const routes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
    priority: number;
  }> = [
    { path: '', changeFrequency: 'monthly', priority: 1 },
    { path: '/mental-wellbeing', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/tarot-card-reading', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/contact', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/privacy-policy', changeFrequency: 'yearly', priority: 0.3 },
    { path: '/disclaimer', changeFrequency: 'yearly', priority: 0.3 },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
