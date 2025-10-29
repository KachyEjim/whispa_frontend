/**
 * Landing/Marketing Page - Whispa
 * Full marketing page with features, how-it-works, etc.
 * Route: /landing
 */

'use client';

import { AuthModal } from '@/components/auth';
import {
  BoardCreationForm,
  Features,
  Footer,
  Header,
  Hero,
  HowItWorks,
  LiveDemo,
  SharePanel,
} from '@/components/layout';
import { ToastProvider, useToast } from '@/components/ui/Toast';
import { useCreateBoardMutation, useGenerateShareMutation } from '@/lib/api';
import { useAppSelector } from '@/lib/store';
import type { BoardWithShare } from '@/lib/types';
import type { BoardFormData } from '@/lib/utils/validation';
import { useState } from 'react';

function LandingPageContent() {
  const toast = useToast();
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  const [showAuthModal, setShowAuthModal] = useState(false);
  const [pendingBoardData, setPendingBoardData] =
    useState<BoardFormData | null>(null);
  const [createdBoard, setCreatedBoard] = useState<BoardWithShare | null>(null);

  const [createBoard, { isLoading: isCreating }] = useCreateBoardMutation();
  const [generateShare, { isLoading: isGenerating }] =
    useGenerateShareMutation();

  // Handle board creation form submission
  const handleBoardSubmit = async (data: BoardFormData) => {
    if (!isAuthenticated) {
      // Store form data and show auth modal
      setPendingBoardData(data);
      setShowAuthModal(true);
      return;
    }

    // User is authenticated, create board
    await createBoardNow(data);
  };

  // Create board after authentication
  const createBoardNow = async (data: BoardFormData) => {
    try {
      const result = await createBoard(data).unwrap();

      // Check if board has share data already
      if (result.share) {
        setCreatedBoard(result);
        toast.success('Your Whispa is live!');
      } else {
        // Generate share if not present
        const shareResult = await generateShare(result.id).unwrap();
        setCreatedBoard({
          ...result,
          share: shareResult,
        });
        toast.success('Your Whispa is live!');
      }
    } catch (error: unknown) {
      console.error('Failed to create board:', error);

      // Type guard to handle error message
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

    if (pendingBoardData) {
      await createBoardNow(pendingBoardData);
      setPendingBoardData(null);
    }
  };

  // Handle share panel close
  const handleSharePanelClose = () => {
    setCreatedBoard(null);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Skip to main content link for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-6 focus:py-3 focus:bg-primary focus:text-white focus:rounded-button focus:shadow-strong focus:font-semibold"
      >
        Skip to main content
      </a>

      {/* Header */}
      <Header onAuthClick={() => setShowAuthModal(true)} />

      {/* Hero Section */}
      <Hero onAuthClick={() => setShowAuthModal(true)} />

      {/* Main Content */}
      <main
        id="main-content"
        className="py-8 sm:py-12 md:py-16 lg:py-20 px-4 sm:px-6"
      >
        <div className="max-w-6xl mx-auto space-y-12 sm:space-y-16 md:space-y-20 lg:space-y-24">
          {/* Board Creation or Share Panel */}
          <div id="create">
            {createdBoard && createdBoard.share ? (
              <SharePanel
                shareUrl={createdBoard.share.publicUrl}
                boardTitle={createdBoard.title}
                selectedTheme={0}
                onClose={handleSharePanelClose}
              />
            ) : (
              <BoardCreationForm
                onSubmit={handleBoardSubmit}
                isLoading={isCreating || isGenerating}
              />
            )}
          </div>

          {/* Features Section */}
          <div id="features">
            <Features />
          </div>

          {/* Live Demo Section */}
          <LiveDemo onAuthClick={() => setShowAuthModal(true)} />

          {/* How It Works */}
          <div id="how-it-works">
            <HowItWorks />
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />

      {/* Auth Modal */}
      {showAuthModal && (
        <AuthModal
          isOpen={showAuthModal}
          onClose={() => {
            setShowAuthModal(false);
            setPendingBoardData(null);
          }}
          onSuccess={handleAuthSuccess}
          defaultTab="login"
          title="Welcome to Whispa"
          description="Sign in or create an account to get started."
        />
      )}
    </div>
  );
}

export default function LandingPage() {
  return (
    <ToastProvider>
      <LandingPageContent />
    </ToastProvider>
  );
}
