/**
 * Auth Modal Component
 * Glassy modal with smooth tab switching between Login and Step-based Register
 * Matches design spec: animated transitions, gradient buttons, glassy overlay
 */

'use client';

import { AnimatePresence, motion } from 'framer-motion';
import React, { useEffect, useState } from 'react';
import { LegalModal } from '../legal';
import ForgotPasswordForm from './ForgotPasswordForm';
import { LoginForm } from './LoginForm';
import { RegisterForm } from './RegisterForm';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  defaultTab?: 'login' | 'register' | 'forgot-password';
  title?: string;
  description?: string;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  defaultTab = 'login',
  title,
  description,
}) => {
  const [activeTab, setActiveTab] = useState<
    'login' | 'register' | 'forgot-password'
  >(defaultTab);
  const [legalModal, setLegalModal] = useState<'terms' | 'privacy' | null>(
    null,
  );

  const handleSuccess = () => {
    onSuccess?.();
    onClose();
  };

  // Update active tab when defaultTab changes
  useEffect(() => {
    setActiveTab(defaultTab);
  }, [defaultTab]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6 sm:p-4">
          {/* Glassy Backdrop - rgba(0,0,0,0.5) with blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Modal Card - white bg, rounded-2xl, responsive padding, shadow-lg */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
            className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden max-h-[90vh] overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="auth-modal-title"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 text-text-light hover:text-text transition-colors p-1.5 sm:p-2 rounded-lg hover:bg-gray-100"
              aria-label="Close modal"
            >
              <svg
                className="w-5 h-5"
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
            </button>

            <div className="p-5 sm:p-8">
              {/* Header */}
              {(title || description) && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-center space-y-1.5 sm:space-y-2 mb-4 sm:mb-6"
                >
                  {title && (
                    <h2
                      id="auth-modal-title"
                      className="text-xl sm:text-2xl font-heading font-bold text-text"
                    >
                      {title}
                    </h2>
                  )}
                  {description && (
                    <p className="text-xs sm:text-sm text-text-light">
                      {description}
                    </p>
                  )}
                </motion.div>
              )}

              {/* Tab Switcher - Only show for login/register, hide for forgot password */}
              {activeTab !== 'forgot-password' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                  className="flex gap-1 mb-5 sm:mb-6 bg-gray-50 rounded-xl p-1"
                >
                  <button
                    type="button"
                    onClick={() => setActiveTab('login')}
                    className={`flex-1 px-3 sm:px-4 py-2 sm:py-2.5 text-center text-sm sm:text-base font-semibold rounded-lg transition-all duration-200 ${
                      activeTab === 'login'
                        ? 'bg-white text-primary shadow-sm'
                        : 'text-text-light hover:text-text'
                    }`}
                  >
                    Log In
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('register')}
                    className={`flex-1 px-3 sm:px-4 py-2 sm:py-2.5 text-center text-sm sm:text-base font-semibold rounded-lg transition-all duration-200 ${
                      activeTab === 'register'
                        ? 'bg-white text-primary shadow-sm'
                        : 'text-text-light hover:text-text'
                    }`}
                  >
                    Sign Up
                  </button>
                </motion.div>
              )}

              {/* Form Content with Animation */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: activeTab === 'login' ? -20 : 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: activeTab === 'login' ? 20 : -20 }}
                  transition={{ duration: 0.2 }}
                >
                  {activeTab === 'login' ? (
                    <LoginForm
                      onSuccess={handleSuccess}
                      onSwitchToRegister={() => setActiveTab('register')}
                      onForgotPassword={() => setActiveTab('forgot-password')}
                    />
                  ) : activeTab === 'register' ? (
                    <RegisterForm
                      onSuccess={handleSuccess}
                      onSwitchToLogin={() => setActiveTab('login')}
                    />
                  ) : (
                    <ForgotPasswordForm
                      onBackToLogin={() => setActiveTab('login')}
                    />
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Footer Note */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="mt-5 sm:mt-6 pt-3 sm:pt-4 border-t border-gray-100"
              >
                <p className="text-[10px] sm:text-xs text-text-lighter text-center leading-relaxed">
                  By continuing, you agree to Whispa&apos;s{' '}
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      setLegalModal('terms');
                    }}
                    className="text-primary hover:underline focus:outline-none focus:underline"
                  >
                    Terms of Service
                  </button>{' '}
                  and{' '}
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      setLegalModal('privacy');
                    }}
                    className="text-primary hover:underline focus:outline-none focus:underline"
                  >
                    Privacy Policy
                  </button>
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Legal Modal */}
      {legalModal && (
        <LegalModal
          isOpen={!!legalModal}
          onClose={() => setLegalModal(null)}
          type={legalModal}
        />
      )}
    </AnimatePresence>
  );
};
