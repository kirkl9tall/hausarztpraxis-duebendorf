import { NextResponse } from 'next/server';

const GONE_PATTERNS = [
  /^\/810(\/.*)?$/i,
  /^\/1153-2(\/.*)?$/i,
  /^\/author(\/.*)?$/i,
  /^\/category(\/.*)?$/i,
  /^\/news(\/.*)?$/i,
  /^\/faqs?(\/.*)?$/i,
  /^\/freie-stellen(\/.*)?$/i,
  /^\/grippesaison-gesundheitstipps-fur-den-winter(\/.*)?$/i,
  /^\/comments\/feed(\/.*)?$/i,
  /^\/feed(\/.*)?$/i,
  /^\/home\/feed(\/.*)?$/i,
  /^\/search\/.*\/feed(\/.*)?$/i,
  /^\/wp-(content|admin|includes)(\/.*)?$/i,
  /^\/wp-.*\.php$/i,
  /^\/xmlrpc\.php$/i,
];

/* Permanent redirect to another address on this site */
function moved(request, pathname, dropParam) {
  const url = new URL(request.url);
  url.pathname = pathname;
  if (dropParam) url.searchParams.delete(dropParam);
  return NextResponse.redirect(url, 301);
}

export function middleware(request) {
  const { searchParams } = request.nextUrl;
  const fullPath = new URL(request.url).pathname;
  const pathname = fullPath.replace(/(.)\/+$/, '$1');

  // 1. Return HTTP 410 Gone for historical WordPress URLs that have no replacement
  if (GONE_PATTERNS.some((pattern) => pattern.test(pathname))) {
    return new NextResponse(null, {
      status: 410,
      statusText: 'Gone',
      headers: {
        'X-Robots-Tag': 'noindex, nofollow',
        'Cache-Control': 'public, max-age=604800, stale-while-revalidate=86400',
      },
    });
  }

  // 2. WordPress search (?s=...) and pagination (?_page=2)
  if (searchParams.has('s')) return moved(request, '/', 's');
  if (searchParams.has('_page')) return moved(request, '/', '_page');

  // 3. No slash at the end
  if (pathname !== fullPath) return moved(request, pathname);

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|icon.png|apple-icon.png).*)'],
};
