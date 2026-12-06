import { NextRequest, NextResponse } from 'next/server';

import { defaultLang, isLang } from './app/i18n/dictionaries';

function preferredLang(request: NextRequest) {
  const header = request.headers.get('accept-language') ?? '';
  for (const part of header.split(',')) {
    const code = part.split(';')[0].trim().toLowerCase().split('-')[0];
    if (isLang(code)) return code;
  }
  return defaultLang;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (isLang(pathname.split('/')[1])) return;

  const url = request.nextUrl.clone();
  url.pathname = `/${preferredLang(request)}${pathname === '/' ? '' : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ['/((?!_next|api|.*\\..*).*)'],
};
