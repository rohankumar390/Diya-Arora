import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';
import { isComingSoonMode } from '@/lib/env';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, '');
  const isPreview = process.env.VERCEL_ENV === 'preview';

  if (isPreview || !siteConfig.allowSearchIndexing) {
    return {
      rules: {
        userAgent: '*',
        disallow: '/',
      },
      sitemap: `${baseUrl}/sitemap.xml`,
    };
  }

  if (isComingSoonMode()) {
    return {
      rules: {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/about',
          '/contact',
          '/privacy-policy',
          '/disclaimer',
          '/services',
          '/psychology',
          '/mental-wellbeing',
          '/life-counselling',
          '/relationship-coaching',
          '/tarot-card-reading',
          '/astrology',
          '/numerology',
          '/palm-reading',
          '/face-reading',
          '/pranic-healing',
          '/vastu-consultation',
          '/crystal-guidance',
          '/resources',
          '/api/',
          '/images/diya-arora-profile',
        ],
      },
      sitemap: `${baseUrl}/sitemap.xml`,
    };
  }

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
