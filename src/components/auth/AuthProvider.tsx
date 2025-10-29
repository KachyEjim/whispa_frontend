/**
 * AuthProvider Component
 * Handles session persistence by checking auth status on app load
 * Wraps the app to provide authentication state
 */

'use client';

import { useGetMeQuery } from '@/lib/api';
import { clearCredentials, setCredentials } from '@/lib/store/authSlice';
import { useAppDispatch } from '@/lib/store/hooks';
import React, { useEffect } from 'react';

interface AuthProviderProps {
  children: React.ReactNode;
}

/**
 * LoadingScreen Component
 * Displays during initial authentication check
 */
const LoadingScreen: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-background flex items-center justify-center z-50">
      <div className="text-center space-y-4">
        {/* Whispa Logo or Brand */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            {/* Animated pulse circle */}
            <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping"></div>
            {/* Logo container */}
            <div className="relative w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center shadow-lg">
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Loading text */}
        <div>
          <h2 className="text-xl font-semibold text-text mb-2">Whispa</h2>
          <div className="flex justify-center items-center space-x-1">
            <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]"></div>
            <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]"></div>
            <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
          </div>
          <p className="text-sm text-text-light mt-2">
            Loading your session...
          </p>
        </div>
      </div>
    </div>
  );
};

/**
 * AuthProvider Component
 * Checks authentication status on mount and provides loading state
 */
export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const dispatch = useAppDispatch();

  // Query to check if user is authenticated (via cookie)
  const { data, isLoading, isError, isSuccess } = useGetMeQuery(undefined, {
    // Only run once on mount, don't refetch
    refetchOnMountOrArgChange: false,
    refetchOnFocus: false,
    refetchOnReconnect: false,
  });

  // Update Redux state based on auth check results
  useEffect(() => {
    if (isSuccess && data?.user) {
      // User is authenticated, set credentials in Redux
      dispatch(setCredentials({ user: data.user }));
    } else if (isError) {
      // No valid session (no cookie or invalid token)
      dispatch(clearCredentials());
    }
  }, [data, isError, isSuccess, dispatch]);

  // Show loading screen during initial auth check
  if (isLoading) {
    return <LoadingScreen />;
  }

  // Render app content once auth state is determined
  return <>{children}</>;
};
