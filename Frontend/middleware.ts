import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const CANONICAL_HOST = 'www.livengage.com';
const APEX_HOST = 'livengage.com';

export function middleware(request: NextRequest) {
  const host = (request.headers.get('host') || '').toLowerCase().split(':')[0];
  const proto = request.headers.get('x-forwarded-proto') || request.nextUrl.protocol.replace(':', '');
  const { pathname, search } = request.nextUrl;

  // 1. Production canonical host redirect: non-www or http -> https://www.livengage.com in ONE 301 hop
  if (host === APEX_HOST || (host === CANONICAL_HOST && proto === 'http')) {
    const targetUrl = `https://${CANONICAL_HOST}${pathname}${search}`;
    return NextResponse.redirect(targetUrl, 301);
  }

  // Forward pathname so RootLayout can render <html lang="hi"> on /hi routes
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-pathname', pathname);

  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });

  // 2. Staging / Preview protection: prevent *.vercel.app or non-production deployments from indexing
  const isStagingHost =
    host.endsWith('.vercel.app') ||
    (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production');

  if (isStagingHost && host !== CANONICAL_HOST) {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  }

  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico|woff2|mp4|vtt)$).*)',
  ],
};
