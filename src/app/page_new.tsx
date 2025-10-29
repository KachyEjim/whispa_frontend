/**
 * Simple Main Page - Whispa
 * NGL-style live preview card experience
 * Route: /
 */

'use client';

import { AuthModal } from '@/components/auth';
import { SharePanel } from '@/components/layout';
import { Button } from '@/components/ui';
import { ToastProvider, useToast } from '@/components/ui/Toast';
import { useCreateBoardMutation, useGenerateShareMutation } from '@/lib/api';
import { useAppSelector } from '@/lib/store';
import type { BoardWithShare } from '@/lib/types';
import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

// Template questions
const TEMPLATES = [
  { emoji: '💬', text: 'Ask me anything' },
  { emoji: '🤫', text: 'Send me anonymous questions' },
  { emoji: '💡', text: 'Give me honest feedback' },
  { emoji: '✨', text: "Tell me something you've always wanted to say" },
];

function SimplePageContent() {
  const toast = useToast();
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);

  const [question, setQuestion] = useState('');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [pendingQuestion, setPendingQuestion] = useState<string | null>(null);
  const [createdBoard, setCreatedBoard] = useState<BoardWithShare | null>(null);

  const [createBoard, { isLoading: isCreating }] = useCreateBoardMutation();
  const [generateShare, { isLoading: isGenerating }] =
    useGenerateShareMutation();

  const isLoading = isCreating || isGenerating;

  // Handle template selection
  const handleTemplateClick = (template: string) => {
    setQuestion(template);
  };

  // Handle board creation
  const handleCreateBoard = async () => {
    if (!question.trim()) {
      toast.error('Please enter a question');
      return;
    }

    if (!isAuthenticated) {
      setPendingQuestion(question);
      setShowAuthModal(true);
      return;
    }

    await createBoardNow(question);
  };

  // Create board after authentication
  const createBoardNow = async (questionText: string) => {
    try {
      const result = await createBoard({
        title: questionText,
        content: '',
        isPublic: true,
        allowReplies: true,
      }).unwrap();

      if (result.share) {
        setCreatedBoard(result);
        toast.success('Your Whispa is live!');
      } else {
        const shareResult = await generateShare(result.id).unwrap();
        setCreatedBoard({
          ...result,
          share: shareResult,
        });
        toast.success('Your Whispa is live!');
      }

      setQuestion('');
    } catch (error: unknown) {
      console.error('Failed to create board:', error);
      const errorMessage =
        error && typeof error === 'object' && 'data' in error
          ? String(
              (error as { data?: { message?: string } }).data?.message ||
                'Failed to create Whispa',
            )
          : 'Failed to create Whispa';
      toast.error(errorMessage);
    }
  };

  // Handle successful authentication
  const handleAuthSuccess = async () => {
    setShowAuthModal(false);

    if (pendingQuestion) {
      await createBoardNow(pendingQuestion);
      setPendingQuestion(null);
    }
  };

  // Handle share panel close
  const handleSharePanelClose = () => {
    setCreatedBoard(null);
  };

  // If showing share panel, render it
  if (createdBoard && createdBoard.share) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="w-full max-w-2xl">
          <SharePanel
            shareUrl={createdBoard.share.publicUrl}
            boardTitle={createdBoard.title}
            selectedTheme={0}
            onClose={handleSharePanelClose}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-white to-primary/5">
      {/* Minimal Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="relative w-8 h-8 rounded-lg overflow-hidden">
              <Image
                src="/logo3.jpeg"
                alt="Whispa"
                fill
                className="object-cover"
                priority
              />
            </div>
            <span className="text-xl font-heading font-bold text-text">
              Whispa
            </span>
          </Link>

          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <span className="text-sm text-text-light hidden sm:inline">
                  @{user?.username}
                </span>
                <Link href="/dashboard">
                  <Button variant="outline" size="sm">
                    Dashboard
                  </Button>
                </Link>
              </>
            ) : (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowAuthModal(true)}
              >
                Login
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-28 pb-12 px-4">
        <div className="max-w-md mx-auto">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1 className="text-3xl sm:text-4xl font-heading font-bold text-text mb-2">
              Get honest feedback
            </h1>
            <p className="text-base text-text-light">
              Create your link in seconds
            </p>
          </motion.div>

          {/* Live Preview Card - NGL Style */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="space-y-4"
          >
            {/* The Card - Phone Preview */}
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
              {/* Card Header */}
              <div className="bg-gradient-to-r from-primary/10 to-accent/5 px-4 py-3 border-b border-gray-100">
                <div className="flex items-center gap-2.5">
                  <div className="relative w-9 h-9 rounded-lg overflow-hidden ring-2 ring-white/50 shadow-sm">
                    <Image
                      src="/logo3.jpeg"
                      alt="Whispa"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-text">
                      {isAuthenticated && user
                        ? `@${user.username}`
                        : 'Your Whispa'}
                    </p>
                    <p className="text-xs text-text-lighter">Anonymous Q&A</p>
                  </div>
                </div>
              </div>

              {/* Card Body - Live Question Preview */}
              <div className="p-8 min-h-[240px] flex items-center justify-center bg-gradient-to-br from-white to-gray-50/30">
                <AnimatePresence mode="wait">
                  {question.trim() ? (
                    <motion.div
                      key={question}
                      initial={{ opacity: 0, y: 20, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -20, scale: 0.9 }}
                      transition={{ duration: 0.3 }}
                      className="text-center"
                    >
                      <p className="text-2xl sm:text-3xl font-heading font-bold text-text leading-snug">
                        {question}
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-center"
                    >
                      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                        <span className="text-3xl">💬</span>
                      </div>
                      <p className="text-lg text-text-lighter">
                        Your question will appear here
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Card Footer - Input Area */}
              <div className="bg-gray-50/50 backdrop-blur-sm p-4 border-t border-gray-100">
                <div className="relative">
                  <textarea
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="Type your question..."
                    className="w-full px-4 py-3 text-sm bg-white/90 border-2 border-gray-200 focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/10 rounded-2xl resize-none transition-all placeholder:text-text-lighter shadow-sm"
                    rows={2}
                    maxLength={200}
                  />
                  <div className="absolute bottom-2 right-2 text-xs text-text-lighter font-medium">
                    {question.length}/200
                  </div>
                </div>
              </div>
            </div>

            {/* Template Buttons - Compact Grid */}
            <div>
              <p className="text-xs text-text-light mb-2.5 text-center font-medium">
                Quick templates:
              </p>
              <div className="grid grid-cols-2 gap-2">
                {TEMPLATES.map((template, idx) => (
                  <motion.button
                    key={idx}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleTemplateClick(template.text)}
                    className="flex items-center justify-center gap-2 px-3 py-3 text-xs bg-white hover:bg-primary/5 border border-gray-200 hover:border-primary/30 rounded-2xl transition-all shadow-sm hover:shadow-md"
                  >
                    <span className="text-lg">{template.emoji}</span>
                    <span className="text-text font-medium text-left flex-1 leading-tight">
                      {template.text.split(' ').slice(0, 3).join(' ')}
                      {template.text.split(' ').length > 3 ? '...' : ''}
                    </span>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Create Button - Large CTA */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleCreateBoard}
              disabled={isLoading || !question.trim()}
              className="btn-gradient w-full px-6 py-4 rounded-2xl font-bold text-lg shadow-lg hover:shadow-2xl transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 focus:outline-none focus:ring-4 focus:ring-primary/30"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg
                    className="animate-spin h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Creating...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  Get Your Link
                  <span className="text-xl">→</span>
                </span>
              )}
            </motion.button>
          </motion.div>

          {/* Footer Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-center space-y-2 mt-8"
          >
            <p className="text-sm text-text-light">
              Already have a Whispa?{' '}
              <Link
                href="/dashboard"
                className="text-primary hover:text-primary-600 font-semibold"
              >
                Dashboard
              </Link>
            </p>
            <p className="text-xs text-text-lighter">
              <Link
                href="/landing"
                className="text-primary/80 hover:text-primary"
              >
                Learn more about Whispa
              </Link>
            </p>
          </motion.div>
        </div>
      </main>

      {/* Auth Modal */}
      {showAuthModal && (
        <AuthModal
          isOpen={showAuthModal}
          onClose={() => {
            setShowAuthModal(false);
            setPendingQuestion(null);
          }}
          onSuccess={handleAuthSuccess}
          defaultTab="login"
          title="Sign in to get your link"
          description="Create an account or log in to share your Whispa."
        />
      )}
    </div>
  );
}

export default function SimplePage() {
  return (
    <ToastProvider>
      <SimplePageContent />
    </ToastProvider>
  );
}
