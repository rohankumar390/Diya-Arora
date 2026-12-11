import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { CANONICAL_PRODUCTION_SITE_URL } from '@/config/site';
import { isComingSoonMode } from '@/lib/env';

const ALLOWED_COMING_SOON_PATHS = new Set([
  '/',
  '/robots.txt',
  '/sitemap.xml',
  '/manifest.webmanifest',
  '/opengraph-image',
  '/favicon.ico',
  '/images/logo.png',
  '/images/logo-dark.png',
  '/191a074878eb4976950b2bf5b7e92439.txt',
]);

const ALLOWED_COMING_SOON_PREFIXES = ['/_next/static/', '/icons/'];

const ALLOWED_IMAGE_OPTIMIZATION_PREFIXES = [
  '/images/logo.png',
  '/images/logo-dark.png',
  '/icons/',
];

function isAllowedNextImageTarget(rawUrl: string | null): boolean {
  if (!rawUrl) return false;
  let decoded: string;
  try {
    decoded = decodeURIComponent(rawUrl);
  } catch {
    return false;
  }
  if (decoded.includes('..') || !decoded.startsWith('/')) {
    return false;
  }
  const normalized = decoded.split('?')[0].toLowerCase();
  return ALLOWED_IMAGE_OPTIMIZATION_PREFIXES.some((prefix) =>
    normalized.startsWith(prefix)
  );
}

function blockedAssetResponse() {
  return new NextResponse(null, {
    status: 404,
    headers: {
      'X-Robots-Tag': 'noindex, nofollow',
      'Cache-Control': 'no-store',
    },
  });
}

export function proxy(request: NextRequest) {
  const hostHeader =
    request.headers.get('x-forwarded-host') ||
    request.headers.get('host') ||
    request.nextUrl.hostname;
  const hostname = hostHeader.split(':')[0].trim().toLowerCase();

  if (hostname === 'diyaarora.com') {
    const redirectTarget = new URL(
      `${request.nextUrl.pathname}${request.nextUrl.search}`,
      CANONICAL_PRODUCTION_SITE_URL
    );
    return NextResponse.redirect(redirectTarget, 308);
  }

  if (!isComingSoonMode()) {
    return NextResponse.next();
  }

  const { pathname } = request.nextUrl;
  const normalizedPath = pathname.toLowerCase();

  // Block enquiry/API routes during Coming Soon mode
  if (normalizedPath === '/api' || normalizedPath.startsWith('/api/')) {
    return blockedAssetResponse();
  }

  // Block Next.js Image Optimization proxy for anything other than public Coming Soon branding assets
  if (normalizedPath === '/_next/image') {
    if (!isAllowedNextImageTarget(request.nextUrl.searchParams.get('url'))) {
      return blockedAssetResponse();
    }
    return NextResponse.next();
  }

  // Block all unpublished assets under /images/ (including personal photographs)
  if (
    normalizedPath.startsWith('/images/') &&
    normalizedPath !== '/images/logo.png' &&
    normalizedPath !== '/images/logo-dark.png'
  ) {
    return blockedAssetResponse();
  }

  const isAllowed =
    ALLOWED_COMING_SOON_PATHS.has(normalizedPath) ||
    ALLOWED_COMING_SOON_PREFIXES.some((prefix) =>
      normalizedPath.startsWith(prefix)
    );

  if (isAllowed) {
    return NextResponse.next();
  }

  const redirectUrl = request.nextUrl.clone();
  redirectUrl.pathname = '/';
  redirectUrl.search = '';
  const response = NextResponse.redirect(redirectUrl, 307);
  response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  response.headers.set('Cache-Control', 'no-store');
  return response;
}

export const config = {
  matcher: ['/:path*'],
};
