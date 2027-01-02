import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  const loggedIn = request.cookies.has('session');
  const { pathname } = request.nextUrl;

  if (pathname === '/admin/login' && loggedIn)
    return NextResponse.redirect(new URL('/', request.url));

  if (pathname !== '/admin/login' && !loggedIn)
    return NextResponse.redirect(new URL('/admin/login', request.url));

  return NextResponse.next();
}

export const config = { matcher: ['/admin/:path*'] };