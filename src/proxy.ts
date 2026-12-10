import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { isComingSoonMode } from '@/lib/env';

const ALLOWED_COMING_SOON_PATHS = new Set([
  '/',
  '/robots.txt',
  '/sitemap.xml',
  '/manifest.webmanifest',
  '/opengraph-image',
  '/favicon.ico',
]);

const ALLOWED_COMING_SOON_PREFIXES = [
  '/_next/',
  '/icons/',
  '/images/logo.png',
  '/images/logo-dark.png',
];

export function proxy(request: NextRequest) {
  if (!isComingSoonMode()) {
    return NextResponse.next();
  }

  const { pathname } = request.nextUrl;

  // Block personal photographs and API endpoints during Coming Soon mode
  if (
    pathname.startsWith('/images/diya-arora-profile') ||
    pathname.startsWith('/api')
  ) {
    return new NextResponse(null, {
      status: 404,
      headers: { 'X-Robots-Tag': 'noindex, nofollow' },
    });
  }

  const isAllowed =
    ALLOWED_COMING_SOON_PATHS.has(pathname) ||
    ALLOWED_COMING_SOON_PREFIXES.some((prefix) => pathname.startsWith(prefix));

  if (isAllowed) {
    return NextResponse.next();
  }

  const redirectUrl = new URL('/', request.url);
  const response = NextResponse.redirect(redirectUrl, 307);
  response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  return response;
}

export const config = {
  matcher: ['/:path*'],
};
