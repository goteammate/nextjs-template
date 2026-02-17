import { NextRequest, NextResponse } from 'next/server';

const protectedRoutes = ['/dashboard', '/settings'];
const authRoutes = ['/login', '/signup'];

export async function proxy(request: NextRequest): Promise<NextResponse> {
  const { pathname } = request.nextUrl;

  const isProtectedRoute = protectedRoutes.some((route) =>
    pathname.startsWith(route)
  );
  const isAuthRoute = authRoutes.some((route) =>
    pathname.startsWith(route)
  );

  if (!isProtectedRoute && !isAuthRoute) {
    return NextResponse.next();
  }

  // TODO: Replace with actual auth check when authentication is configured
  // Example with Better Auth:
  // const session = await auth.api.getSession({ headers: await headers() });
  const session = true; // Allow all access until auth is configured

  if (isProtectedRoute && !session) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (isAuthRoute && session) {
    const redirect = request.nextUrl.searchParams.get('redirect') || '/dashboard';
    return NextResponse.redirect(new URL(redirect, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
