import type { Metadata } from 'next';
import { SERVICE_PAGES } from '@/config/services';
import { WELLBEING_HUBS, type WellbeingHubConfig } from '@/config/hubs';
import { createPageMetadata } from '@/lib/seo';

export function buildServicePageMetadata(
  slug: keyof typeof SERVICE_PAGES
): Metadata {
  const service = SERVICE_PAGES[slug];
  return createPageMetadata({
    title: service.title,
    description: service.description,
    path: service.path,
    allowIndexingOverride: service.indexable,
  });
}

export function buildWellbeingHubMetadata(
  slug: WellbeingHubConfig['slug']
): Metadata {
  const hub = WELLBEING_HUBS[slug];
  return createPageMetadata({
    title: hub.title,
    description: hub.metaDescription,
    path: hub.path,
    // Keep mental health hubs noindex until qualified clinical review is confirmed
    allowIndexingOverride: false,
  });
}
