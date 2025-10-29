/**
 * useAuth Hook
 * Custom hook for accessing authentication state and handling protected routes
 *
 * Usage:
 * - const { user, isAuthenticated, isLoading } = useAuth(); // No redirect
 * - const { user } = useAuth({ requireAuth: true }); // Redirect if not authenticated
 * - const { user } = useAuth({ requireGuest: true }); // Redirect if authenticated
 */

'use client';

import { useAppSelector } from '@/lib/store/hooks';
import { User } from '@/lib/types';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';

interface UseAuthOptions {
  /**
   * If true, redirect to home if not authenticated
   * @default false
   */
  requireAuth?: boolean;

  /**
   * If true, redirect to dashboard if authenticated (for login/register pages)
   * @default false
   */
  requireGuest?: boolean;

  /**
   * URL to redirect to if not authenticated (when requireAuth is true)
   * @default '/'
   */
  redirectTo?: string;

  /**
   * URL to redirect to if authenticated (when requireGuest is true)
   * @default '/dashboard'
   */
  redirectIfAuthenticated?: string;
}

interface UseAuthReturn {
  /**
   * Current authenticated user or null
   */
  user: User | null;

  /**
   * Whether user is authenticated
   */
  isAuthenticated: boolean;

  /**
   * Whether auth state is being determined (only true during initial check)
   */
  isLoading: boolean;

  /**
   * Auth error message if any
   */
  error: string | null;
}

/**
 * Custom hook for accessing authentication state
 */
export function useAuth(options: UseAuthOptions = {}): UseAuthReturn {
  const {
    requireAuth = false,
    requireGuest = false,
    redirectTo = '/',
    redirectIfAuthenticated = '/dashboard',
  } = options;

  const router = useRouter();
  const pathname = usePathname();
  const { user, isAuthenticated, isLoading, error } = useAppSelector(
    (state) => state.auth,
  );

  useEffect(() => {
    // Don't redirect while still loading auth state
    if (isLoading) {
      return;
    }

    // Redirect if authentication required but user not authenticated
    if (requireAuth && !isAuthenticated) {
      const redirectUrl = new URL(redirectTo, window.location.origin);

      // Add query params to show login modal and return to this page
      redirectUrl.searchParams.set('redirect', 'auth');
      redirectUrl.searchParams.set('from', pathname);

      router.push(redirectUrl.toString());
      return;
    }

    // Redirect if guest required but user is authenticated
    if (requireGuest && isAuthenticated) {
      router.push(redirectIfAuthenticated);
      return;
    }
  }, [
    isAuthenticated,
    isLoading,
    requireAuth,
    requireGuest,
    redirectTo,
    redirectIfAuthenticated,
    router,
    pathname,
  ]);

  return {
    user,
    isAuthenticated,
    isLoading,
    error,
  };
}

/**
 * Hook variant that requires authentication
 * Automatically redirects to login if not authenticated
 */
export function useRequireAuth() {
  return useAuth({ requireAuth: true });
}

/**
 * Hook variant that requires guest (not authenticated)
 * Automatically redirects to dashboard if authenticated
 */
export function useRequireGuest() {
  return useAuth({ requireGuest: true });
}
