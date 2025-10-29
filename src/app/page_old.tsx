/**
 * Simple Main Page - Whispa
 * NGL-style simple board creation
 * Route: /
 */

'use client';

import { AuthModal } from '@/components/auth';
import { SharePanel } from '@/components/layout';
import { Button, Textarea } from '@/components/ui';
import { ToastProvider, useToast } from '@/components/ui/Toast';
import { useCreateBoardMutation, useGenerateShareMutation } from '@/lib/api';
import { useAppSelector } from '@/lib/store';
import type { BoardWithShare } from '@/lib/types';
import { motion } from 'framer-motion';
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
  const handleCreateBoard = async (questionText: string) => {
    if (!questionText.trim()) {
      toast.error('Please enter a question');
      return;
    }

    if (!isAuthenticated) {
      // Store question and show auth modal
      setPendingQuestion(questionText);
      setShowAuthModal(true);
      return;
    }

    // User is authenticated, create board
    await createBoardNow(questionText);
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

      // Generate share if not present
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

      // Clear question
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
    <div className="min-h-screen bg-background flex flex-col">
      {/* Minimal Header */}
      <header className="w-full px-4 py-4 sm:px-6 sm:py-5">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 sm:gap-3">
            <div className="relative w-8 h-8 sm:w-10 sm:h-10 overflow-hidden rounded-lg">
              <Image
                src="/logo3.jpeg"
                alt="Whispa"
                fill
                className="object-cover"
                priority
              />
            </div>
            <span className="font-heading text-xl sm:text-2xl font-bold text-primary">
              Whispa
            </span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            {isAuthenticated ? (
              <>
                <Link
                  href="/dashboard"
                  className="text-text-light hover:text-primary transition-colors text-sm sm:text-base"
                >
                  Dashboard
                </Link>
                <span className="text-text-lighter hidden sm:inline">•</span>
                <span className="text-text text-sm sm:text-base hidden sm:inline">
                  @{user?.username}
                </span>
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

      {/* Main Content - Centered */}
      <main className="flex-1 flex items-center justify-center px-4 py-8 sm:py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-2xl space-y-6 sm:space-y-8"
        >
          {/* Tagline */}
          <div className="text-center space-y-2 sm:space-y-3">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-text">
              Get honest anonymous feedback
            </h1>
            <p className="text-base sm:text-lg text-text-light">
              Create your question. Share your link. Get authentic answers.
            </p>
          </div>

          {/* Main Card */}
          <div className="bg-white rounded-2xl sm:rounded-3xl shadow-strong p-6 sm:p-8 md:p-10 space-y-5 sm:space-y-6">
            {/* Question Input */}
            <div>
              <label
                htmlFor="question"
                className="block text-sm sm:text-base font-medium text-text mb-3"
              >
                What do you want to ask?
              </label>
              <Textarea
                id="question"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Type your question here..."
                rows={4}
                className="w-full text-base sm:text-lg"
                autoFocus
              />
            </div>

            {/* Template Buttons */}
            <div>
              <p className="text-xs sm:text-sm text-text-light mb-3">
                Or choose a template:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                {TEMPLATES.map((template, index) => (
                  <button
                    key={index}
                    onClick={() => handleTemplateClick(template.text)}
                    className="flex items-center gap-2 sm:gap-3 px-4 py-3 bg-background hover:bg-primary/5 border-2 border-gray-200 hover:border-primary/30 rounded-xl transition-all text-left"
                  >
                    <span className="text-xl sm:text-2xl">
                      {template.emoji}
                    </span>
                    <span className="text-sm sm:text-base text-text font-medium">
                      {template.text}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <button
              onClick={() => handleCreateBoard(question)}
              disabled={isLoading || !question.trim()}
              className="btn-gradient w-full px-6 py-4 rounded-button font-semibold text-base sm:text-lg shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-4 focus:ring-primary/50"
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
                <>Get Your Link →</>
              )}
            </button>
          </div>

          {/* Footer Links */}
          <div className="text-center space-y-2">
            <p className="text-sm text-text-light">
              Want to learn more?{' '}
              <Link
                href="/landing"
                className="text-primary hover:underline font-medium"
              >
                See how it works
              </Link>
            </p>
          </div>
        </motion.div>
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
          title="Welcome to Whispa"
          description="Sign in or create an account to get your link."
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
