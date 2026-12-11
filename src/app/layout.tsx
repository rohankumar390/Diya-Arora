import type { Metadata, Viewport } from 'next';
import {
  Bodoni_Moda,
  Cormorant_Garamond,
  Geist,
  Manrope,
} from 'next/font/google';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { GoogleAnalyticsManager } from '@/components/providers/GoogleAnalyticsManager';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import { siteConfig } from '@/config/site';
import {
  getGoogleAnalyticsMeasurementId,
  isAnalyticsEnvironmentEnabled,
  isComingSoonMode,
} from '@/lib/env';
import { buildPersonJsonLd, buildWebSiteJsonLd } from '@/lib/seo';
import './globals.css';

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
  display: 'swap',
});

const bodoniModa = Bodoni_Moda({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  variable: '--font-bodoni',
  display: 'swap',
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-manrope',
  display: 'swap',
});

export function generateViewport(): Viewport {
  const comingSoon = isComingSoonMode();

  return {
    width: 'device-width',
    initialScale: 1,
    themeColor: comingSoon
      ? [
          { media: '(prefers-color-scheme: light)', color: '#FAF9F6' },
          { media: '(prefers-color-scheme: dark)', color: '#111113' },
        ]
      : [
          { media: '(prefers-color-scheme: light)', color: '#F8F6F0' },
          { media: '(prefers-color-scheme: dark)', color: '#1B1D1B' },
        ],
  };
}

export function generateMetadata(): Metadata {
  const comingSoon = isComingSoonMode();

  return {
    metadataBase: new URL(siteConfig.siteUrl),
    title: comingSoon
      ? {
          default: 'Diya Arora — Coming Soon',
          template: `%s — ${siteConfig.seo.siteName}`,
        }
      : {
          default: siteConfig.seo.defaultTitle,
          template: `%s — ${siteConfig.seo.siteName}`,
        },
    description: comingSoon
      ? 'A thoughtful space for psychology, mental wellness and personal growth. Coming soon.'
      : siteConfig.seo.defaultDescription,
    authors: [{ name: siteConfig.name }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: 'any' },
        { url: '/icons/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
        { url: '/icons/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      ],
      apple: [
        {
          url: '/icons/apple-touch-icon.png',
          sizes: '180x180',
          type: 'image/png',
        },
      ],
    },
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
  };
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  const comingSoon = isComingSoonMode();
  const gaMeasurementId = siteConfig.features.analytics
    ? getGoogleAnalyticsMeasurementId()
    : null;
  const analyticsAllowedEnv =
    Boolean(gaMeasurementId) && isAnalyticsEnvironmentEnabled();
  const personJsonLd = comingSoon ? null : buildPersonJsonLd();
  const websiteJsonLd = buildWebSiteJsonLd();

  const fontClasses = comingSoon
    ? `${geistSans.variable} ${bodoniModa.variable}`
    : `${cormorantGaramond.variable} ${manrope.variable}`;

  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-design={comingSoon ? 'coming-soon' : 'editorial'}
      className={fontClasses}
    >
      <body className="flex min-h-screen flex-col bg-[var(--bg-primary)] text-[var(--text-primary)] antialiased selection:bg-[var(--accent-soft)] selection:text-[var(--text-primary)]">
        {personJsonLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(personJsonLd).replace(/</g, '\\u003c'),
            }}
          />
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteJsonLd).replace(/</g, '\\u003c'),
          }}
        />
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:border focus:border-[var(--border-strong)] focus:bg-[var(--bg-surface)] focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-[var(--text-primary)]"
          >
            Skip to main content
          </a>
          {!comingSoon && <SiteHeader />}
          <main id="main-content" className="flex-1">
            {children}
          </main>
          {!comingSoon && <SiteFooter />}
          {!comingSoon && <WhatsAppButton />}
          <GoogleAnalyticsManager
            measurementId={gaMeasurementId}
            analyticsAllowedEnv={analyticsAllowedEnv}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
