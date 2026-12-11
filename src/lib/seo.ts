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
    knowsAbout: [
      'Psychology education',
      'Emotional awareness',
      'Mental well-being literacy',
      'Tarot card reading',
      'Akashic Records Reading',
    ],
    ...(siteConfig.profilePhoto.src
      ? { image: getCanonicalUrl(siteConfig.profilePhoto.src) }
      : {}),
    ...(verifiedSocials.length > 0 ? { sameAs: verifiedSocials } : {}),
  };
}

export function buildSpiritualOfferingsJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Reflective & Spiritual Guidance Offerings — Diya Arora',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        item: {
          '@type': 'Service',
          name: 'Tarot Card Reading',
          serviceType: 'Spiritual and reflective guidance',
          description:
            'Reflective tarot card reading in Amritsar and across India for relationship clarity, career direction, and personal reflection.',
          url: getCanonicalUrl('/tarot-card-reading'),
          areaServed: [
            { '@type': 'City', name: 'Amritsar' },
            { '@type': 'Country', name: 'India' },
          ],
          provider: {
            '@type': 'Person',
            name: siteConfig.name,
            url: getCanonicalUrl('/'),
          },
        },
      },
      {
        '@type': 'ListItem',
        position: 2,
        item: {
          '@type': 'Service',
          name: 'Akashic Records Reading',
          serviceType: 'Spiritual guidance and reflective exploration',
          description:
            'Akashic Records Reading and Akashic Records guidance in Amritsar offered as a contemplative spiritual practice for self-reflection and personal exploration.',
          url: getCanonicalUrl('/#akashic-records-reading'),
          areaServed: [{ '@type': 'City', name: 'Amritsar' }],
          provider: {
            '@type': 'Person',
            name: siteConfig.name,
            url: getCanonicalUrl('/'),
          },
        },
      },
    ],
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
