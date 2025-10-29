/**
 * Next.js Middleware
 * Handles route protection and authentication redirects
 *
 * Protected routes require authentication (have token cookie)
 * Auth routes redirect to dashboard if already authenticated
 */

import { NextRequest, NextResponse } from 'next/server';

// Routes that require authentication
const protectedRoutes = [
  '/dashboard',
  '/settings',
  '/u/:username/settings', // User settings page
];

// Routes that should redirect to dashboard if authenticated
const authRoutes = ['/login', '/register', '/auth'];

// Routes that start with these prefixes and require auth
const protectedPrefixes = ['/dashboard/', '/settings/'];

/**
 * Check if a path matches protected route patterns
 */
function isProtectedRoute(pathname: string): boolean {
  // Check exact matches
  if (protectedRoutes.includes(pathname)) {
    return true;
  }

  // Check prefix matches
  return protectedPrefixes.some((prefix) => pathname.startsWith(prefix));
}

/**
 * Check if a path is an auth route
 */
function isAuthRoute(pathname: string): boolean {
  return authRoutes.some((route) => pathname.startsWith(route));
}

/**
 * Middleware function
 * Runs on every request to protected routes
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Get the token cookie
  const token = request.cookies.get('token')?.value;
  const hasToken = !!token;

  // Check if accessing a protected route
  const isProtected = isProtectedRoute(pathname);
  const isAuth = isAuthRoute(pathname);

  // Redirect to home if accessing protected route without token
  if (isProtected && !hasToken) {
    const homeUrl = new URL('/', request.url);

    // Add a redirect query param to show login modal after redirect
    homeUrl.searchParams.set('redirect', 'auth');
    homeUrl.searchParams.set('from', pathname);

    return NextResponse.redirect(homeUrl);
  }

  // Redirect to dashboard if accessing auth routes with token
  if (isAuth && hasToken) {
    const dashboardUrl = new URL('/dashboard', request.url);
    return NextResponse.redirect(dashboardUrl);
  }

  // Allow the request to continue
  return NextResponse.next();
}

/**
 * Matcher configuration
 * Defines which routes this middleware runs on
 */
export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - api routes (API endpoints)
     * - _next/static (static files)
     * - _next/image (image optimization)
     * - favicon.ico, other static files
     */
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:jpg|jpeg|gif|png|svg|ico|webp)).*)',
  ],
};
