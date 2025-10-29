/**
 * Header Component
 * Main navigation header with logo, auth state, and navigation
 */

'use client';

import { Button } from '@/components/ui';
import { useLogoutMutation } from '@/lib/api';
import { useAppDispatch, useAppSelector } from '@/lib/store';
import { clearCredentials } from '@/lib/store/authSlice';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

interface HeaderProps {
  onAuthClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onAuthClick }) => {
  const dispatch = useAppDispatch();
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoutMutation] = useLogoutMutation();

  const handleLogout = async () => {
    try {
      await logoutMutation().unwrap();
      dispatch(clearCredentials());
      setMobileMenuOpen(false);
    } catch (error) {
      console.error('Logout failed:', error);
      // Still clear credentials on error
      dispatch(clearCredentials());
      setMobileMenuOpen(false);
    }
  };

  const handleAuthClick = () => {
    setMobileMenuOpen(false);
    onAuthClick?.();
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 backdrop-blur-glass shadow-sm">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between h-[70px]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 overflow-hidden rounded-lg shadow-md transition-transform group-hover:scale-105">
              <Image
                src="/logo3.jpeg"
                alt="Whispa Logo"
                fill
                className="object-cover"
                priority
              />
            </div>
            <span className="font-heading text-2xl font-bold text-primary group-hover:text-primary-600 transition-colors">
              Whispa
            </span>
          </Link>

          {/* Center Navigation - Desktop Only */}
          <nav className="hidden lg:flex items-center gap-8">
            <a
              href="#features"
              className="text-text-light hover:text-primary transition-colors font-medium text-[15px]"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById('features')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="text-text-light hover:text-primary transition-colors font-medium text-[15px]"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById('how-it-works')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              How It Works
            </a>
          </nav>

          {/* Right Side - Desktop Navigation */}
          <div className="hidden md:flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <Link
                  href="/dashboard"
                  className="text-text-light hover:text-primary transition-colors font-medium"
                >
                  Dashboard
                </Link>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-sm font-medium text-text">
                      {user?.username}
                    </p>
                    <p className="text-xs text-text-lighter">
                      @{user?.username}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleLogout}
                    className="whitespace-nowrap"
                  >
                    Sign Out
                  </Button>
                </div>
              </>
            ) : (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleAuthClick}
                  className="font-medium"
                >
                  Login
                </Button>
                <button
                  onClick={handleAuthClick}
                  className="btn-gradient px-6 py-2 rounded-button font-semibold text-sm whitespace-nowrap focus:outline-none focus:ring-4 focus:ring-primary/50"
                >
                  Create a Whispa
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <svg
                className="w-6 h-6 text-text"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="w-6 h-6 text-text"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200 animate-fadeIn">
            <nav className="flex flex-col gap-3">
              {isAuthenticated ? (
                <>
                  <div className="px-3 py-2 bg-primary-50 rounded-lg">
                    <p className="text-sm font-medium text-text">
                      {user?.username}
                    </p>
                    <p className="text-xs text-text-lighter">
                      @{user?.username}
                    </p>
                  </div>
                  <Link
                    href="/dashboard"
                    className="px-3 py-2 text-text-light hover:bg-gray-50 rounded-lg transition-colors font-medium"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="px-3 py-2 text-left text-text-light hover:bg-gray-50 rounded-lg transition-colors font-medium"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <a
                    href="#features"
                    className="px-3 py-2 text-text-light hover:bg-gray-50 rounded-lg transition-colors font-medium"
                    onClick={(e) => {
                      e.preventDefault();
                      setMobileMenuOpen(false);
                      document
                        .getElementById('features')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    Features
                  </a>
                  <a
                    href="#how-it-works"
                    className="px-3 py-2 text-text-light hover:bg-gray-50 rounded-lg transition-colors font-medium"
                    onClick={(e) => {
                      e.preventDefault();
                      setMobileMenuOpen(false);
                      document
                        .getElementById('how-it-works')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    How It Works
                  </a>
                  <button
                    onClick={handleAuthClick}
                    className="px-3 py-2 text-text-light hover:bg-gray-50 rounded-lg transition-colors font-medium"
                  >
                    Login
                  </button>
                  <button
                    onClick={handleAuthClick}
                    className="btn-gradient px-6 py-3 rounded-button font-semibold text-center shadow-md focus:outline-none focus:ring-4 focus:ring-primary/50"
                  >
                    Create a Whispa
                  </button>
                </>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};
