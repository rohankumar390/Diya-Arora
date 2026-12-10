import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';
import { isComingSoonMode } from '@/lib/env';

export default function manifest(): MetadataRoute.Manifest {
  const comingSoon = isComingSoonMode();

  return {
    name: `${siteConfig.name} — Psychology, Mental Wellness & Personal Growth`,
    short_name: siteConfig.name,
    description: comingSoon
      ? 'A thoughtful space for psychology, mental wellness and personal growth. Coming soon.'
      : siteConfig.seo.defaultDescription,
    start_url: '/',
    display: 'standalone',
    background_color: '#FAF9F6',
    theme_color: '#1C1C1E',
    icons: [
      {
        src: '/icons/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icons/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/icons/apple-touch-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  };
}
