import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  const sessionCookie = request.cookies.get('loksewa_session')?.value;

  // Protect /dashboard/* routes
  if (request.nextUrl.pathname.startsWith('/dashboard')) {
    if (!sessionCookie) {
      return NextResponse.redirect(new URL('/auth/signin', request.url));
    }

    try {
      // We cannot use firebase-admin in Edge runtime directly.
      // Instead, we call our own API route to verify the session cookie.
      const verifyUrl = new URL('/api/auth/session', request.url);
      const verifyResponse = await fetch(verifyUrl, {
        headers: {
          Cookie: `loksewa_session=${sessionCookie}`
        }
      });

      if (!verifyResponse.ok) {
        throw new Error('Invalid session');
      }

      const data = await verifyResponse.json();
      
      // Add user uid to request headers for use in Server Components
      const requestHeaders = new Headers(request.headers);
      requestHeaders.set('x-user-uid', data.user.uid);

      return NextResponse.next({
        request: {
          headers: requestHeaders,
        },
      });
    } catch (error) {
      // Invalid session, redirect to signin
      const response = NextResponse.redirect(new URL('/auth/signin', request.url));
      response.cookies.delete('loksewa_session');
      return response;
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*'],
};
