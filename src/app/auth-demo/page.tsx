/**
 * Auth Demo Page
 * Interactive demo of the authentication flow
 */

'use client';

import { AuthModal } from '@/components/auth';
import { Button, Card, CardBody, CardHeader } from '@/components/ui';
import { useLogoutMutation } from '@/lib/api';
import { useAppSelector } from '@/lib/store';
import { useState } from 'react';

export default function AuthDemo() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authDefaultTab, setAuthDefaultTab] = useState<'login' | 'register'>(
    'login',
  );
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);
  const [logout, { isLoading: isLoggingOut }] = useLogoutMutation();

  const handleOpenAuthModal = (tab: 'login' | 'register') => {
    setAuthDefaultTab(tab);
    setIsAuthModalOpen(true);
  };

  const handleLogout = async () => {
    try {
      await logout().unwrap();
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="font-heading text-5xl font-bold text-primary">
            Authentication Demo
          </h1>
          <p className="text-xl text-text-light">
            Test the complete auth flow with modal, forms & validation
          </p>
        </div>

        {/* Auth Status Card */}
        <Card variant="elevated">
          <CardHeader
            title="Authentication Status"
            subtitle="Current session information"
          />
          <CardBody>
            {isAuthenticated && user ? (
              <div className="space-y-4">
                {/* User Info */}
                <div className="bg-success/10 border border-success/20 rounded-button p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-semibold text-lg">
                      {user.firstName[0]}
                      {user.lastName[0]}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-text">
                        {user.firstName} {user.lastName}
                      </h3>
                      <p className="text-sm text-text-light">
                        @{user.username}
                      </p>
                      <p className="text-sm text-text-light">{user.email}</p>
                      <p className="text-xs text-success mt-2">
                        ✓ Authenticated
                      </p>
                    </div>
                  </div>
                </div>

                {/* Logout Button */}
                <Button
                  variant="outline"
                  onClick={handleLogout}
                  isLoading={isLoggingOut}
                  fullWidth
                >
                  Log Out
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Not Authenticated State */}
                <div className="bg-primary-50 border border-primary-100 rounded-button p-4 text-center">
                  <p className="text-text-light mb-4">
                    You are not logged in. Try the authentication flow below.
                  </p>
                  <div className="flex gap-3 justify-center">
                    <Button
                      variant="primary"
                      onClick={() => handleOpenAuthModal('login')}
                    >
                      Log In
                    </Button>
                    <Button
                      variant="secondary"
                      onClick={() => handleOpenAuthModal('register')}
                    >
                      Sign Up
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </CardBody>
        </Card>

        {/* Feature Overview */}
        <Card>
          <CardHeader title="Auth System Features" />
          <CardBody>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 bg-primary-50 rounded-button">
                <h4 className="font-semibold text-primary-700 mb-2">
                  ✓ Form Validation
                </h4>
                <p className="text-sm text-text-light">
                  React Hook Form + Zod schemas with real-time validation
                </p>
              </div>
              <div className="p-4 bg-primary-50 rounded-button">
                <h4 className="font-semibold text-primary-700 mb-2">
                  ✓ Tab Switching
                </h4>
                <p className="text-sm text-text-light">
                  Smooth transition between login and register forms
                </p>
              </div>
              <div className="p-4 bg-primary-50 rounded-button">
                <h4 className="font-semibold text-primary-700 mb-2">
                  ✓ RTK Query
                </h4>
                <p className="text-sm text-text-light">
                  Automatic caching, optimistic updates, error handling
                </p>
              </div>
              <div className="p-4 bg-primary-50 rounded-button">
                <h4 className="font-semibold text-primary-700 mb-2">
                  ✓ Cookie Auth
                </h4>
                <p className="text-sm text-text-light">
                  HTTP-only cookies for secure session management
                </p>
              </div>
              <div className="p-4 bg-primary-50 rounded-button">
                <h4 className="font-semibold text-primary-700 mb-2">
                  ✓ Toast Notifications
                </h4>
                <p className="text-sm text-text-light">
                  Success/error feedback with animated toasts
                </p>
              </div>
              <div className="p-4 bg-primary-50 rounded-button">
                <h4 className="font-semibold text-primary-700 mb-2">
                  ✓ Password Toggle
                </h4>
                <p className="text-sm text-text-light">
                  Show/hide password with eye icon button
                </p>
              </div>
            </div>
          </CardBody>
        </Card>

        {/* Product Context */}
        <Card variant="bordered">
          <CardHeader title="Whispa Product Flow" />
          <CardBody>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold">
                  1
                </span>
                <p className="text-text-light">
                  Visitor creates a <strong>Board (question)</strong> without
                  auth
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold">
                  2
                </span>
                <p className="text-text-light">
                  To <strong>get shareable link</strong>, they must login →{' '}
                  <strong>Auth Modal opens</strong>
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold">
                  3
                </span>
                <p className="text-text-light">
                  Board becomes linked to{' '}
                  <code className="bg-primary-100 px-1 py-0.5 rounded">
                    whispa.me/username/board-slug
                  </code>
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold">
                  4
                </span>
                <p className="text-text-light">
                  People reply <strong>anonymously</strong> (no auth) or{' '}
                  <strong>publicly</strong> (requires auth)
                </p>
              </div>
            </div>
          </CardBody>
        </Card>

        {/* Auth Modal */}
        <AuthModal
          isOpen={isAuthModalOpen}
          onClose={() => setIsAuthModalOpen(false)}
          defaultTab={authDefaultTab}
          title="Welcome to Whispa"
          description="Sign in or create an account to get started."
          onSuccess={() => {
            console.log('Auth successful!');
          }}
        />
      </div>
    </div>
  );
}
