import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';
import { isComingSoonMode } from '@/lib/env';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, '');
  const isPreview = process.env.VERCEL_ENV === 'preview';

  if (isPreview) {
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
        allow: ['/$', '/images/logo.png', '/images/logo-dark.png', '/icons/'],
        disallow: [
          '/about',
          '/contact',
          '/privacy-policy',
          '/disclaimer',
          '/api/',
          '/images/diya-arora-profile',
        ],
      },
      sitemap: `${baseUrl}/sitemap.xml`,
    };
  }

  if (!siteConfig.allowSearchIndexing) {
    return {
      rules: {
        userAgent: '*',
        disallow: '/',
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
