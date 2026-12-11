import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { isComingSoonMode } from '@/lib/env';

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  allowIndexingOverride?: boolean;
}

export function getCanonicalUrl(path: string): string {
  const base = siteConfig.siteUrl.replace(/\/$/, '');
  const cleanPath =
    path === '/' ? '' : path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath}`;
}

export function createPageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  allowIndexingOverride = true,
}: PageMetadataOptions): Metadata {
  const canonical = getCanonicalUrl(path);
  const comingSoon = isComingSoonMode();
  const isPreview = process.env.VERCEL_ENV === 'preview';

  const shouldIndex =
    siteConfig.allowSearchIndexing &&
    !isPreview &&
    allowIndexingOverride &&
    (!comingSoon || path === '/');

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      type: 'website',
      locale: siteConfig.seo.locale,
      url: canonical,
      siteName: siteConfig.seo.siteName,
      title,
      description,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      ...(siteConfig.seo.twitterHandle
        ? { creator: siteConfig.seo.twitterHandle }
        : {}),
    },
    robots: shouldIndex
      ? {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
          },
        }
      : {
          index: false,
          follow: false,
          noarchive: true,
        },
  };
}

export function buildPersonJsonLd() {
  const verifiedSocials = Object.values(siteConfig.socials).filter(
    (url): url is string => Boolean(url)
  );

  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.name,
    url: getCanonicalUrl('/'),
    description: siteConfig.shortIntro,
    knowsLanguage: siteConfig.languages,
    homeLocation: {
      '@type': 'City',
      name: siteConfig.contact.city,
      containedInPlace: {
        '@type': 'State',
        name: siteConfig.contact.state,
      },
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Guru Nanak Dev University (GNDU), Amritsar',
    },
    ...(siteConfig.profilePhoto.src
      ? { image: getCanonicalUrl(siteConfig.profilePhoto.src) }
      : {}),
    ...(verifiedSocials.length > 0 ? { sameAs: verifiedSocials } : {}),
  };
}

export function buildWebSiteJsonLd() {
  const description = isComingSoonMode()
    ? 'A thoughtful space for psychology, mental wellness and personal growth. Coming soon.'
    : siteConfig.seo.defaultDescription;

  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.seo.siteName,
    url: getCanonicalUrl('/'),
    description,
    inLanguage: 'en-IN',
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: getCanonicalUrl(item.path),
    })),
  };
}
