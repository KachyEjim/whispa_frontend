/**
 * Board Page Client Component
 * Handles client-side interactions for board display
 */

'use client';

import { AuthModal } from '@/components/auth';
import { ReplyForm } from '@/components/board/ReplyForm';
import { ReplyList } from '@/components/board/ReplyList';
import { Button, Card, CardBody } from '@/components/ui';
import { BoardPageSkeleton } from '@/components/ui/Skeleton';
import { useToast } from '@/components/ui/Toast';
import {
  useCreateReplyMutation,
  useGetBoardBySlugQuery,
  useGetBoardRepliesQuery,
} from '@/lib/api';
import { useAppSelector } from '@/lib/store';
import type { CreateReplyDto } from '@/lib/types';
import { formatDate } from '@/lib/utils';
import NextImage from 'next/image';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

interface BoardPageClientProps {
  username: string;
  slug: string;
}

export function BoardPageClient({ username, slug }: BoardPageClientProps) {
  const router = useRouter();
  const toast = useToast();
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);

  const [showAuthModal, setShowAuthModal] = useState(false);

  // Fetch board data
  const {
    data: board,
    isLoading: isBoardLoading,
    error: boardError,
  } = useGetBoardBySlugQuery({
    username,
    slug,
  });

  // Fetch replies
  const {
    data: replies,
    isLoading: isRepliesLoading,
    refetch: refetchReplies,
  } = useGetBoardRepliesQuery(
    { boardId: board?.id || '' },
    { skip: !board?.id },
  );

  // Create reply mutation
  const [createReply, { isLoading: isCreatingReply }] =
    useCreateReplyMutation();

  // Handle reply submission
  const handleReplySubmit = async (data: CreateReplyDto) => {
    if (!board) return;

    // If user wants to reply publicly but isn't authenticated
    if (!data.isAnonymous && !isAuthenticated) {
      setShowAuthModal(true);
      return;
    }

    try {
      await createReply({
        boardId: board.id,
        data: data,
      }).unwrap();

      toast.success(
        data.isAnonymous ? 'Anonymous reply posted!' : 'Reply posted publicly!',
      );
      refetchReplies();
    } catch (error: unknown) {
      console.error('Failed to create reply:', error);
      const errorMessage =
        error && typeof error === 'object' && 'data' in error
          ? String(
              (error as { data?: { message?: string } }).data?.message ||
                'Failed to post reply',
            )
          : 'Failed to post reply';
      toast.error(errorMessage);
    }
  };

  // Handle auth success
  const handleAuthSuccess = () => {
    setShowAuthModal(false);
    toast.success('You can now reply publicly!');
  };

  // Loading state
  if (isBoardLoading) {
    return (
      <div className="min-h-screen bg-background">
        <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
            <button
              onClick={() => router.push('/')}
              className="flex items-center gap-2 text-primary hover:text-primary-600 transition-colors"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
              <div className="relative w-8 h-8 overflow-hidden rounded-lg">
                <NextImage
                  src="/logo3.jpeg"
                  alt="Whispa Logo"
                  fill
                  className="object-cover"
                />
              </div>
              <span className="font-heading font-bold text-xl">Whispa</span>
            </button>
          </div>
        </header>
        <main className="max-w-4xl mx-auto px-4 py-8">
          <BoardPageSkeleton />
        </main>
      </div>
    );
  }

  // Error state
  if (boardError || !board) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <Card variant="elevated" className="max-w-md w-full">
          <CardBody className="text-center space-y-4 p-8">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto">
              <svg
                className="w-8 h-8 text-red-600"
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
            </div>
            <h1 className="text-2xl font-heading font-bold text-text">
              Board Not Found
            </h1>
            <p className="text-text-light">
              This board doesn&apos;t exist or may have been deleted.
            </p>
            <Button onClick={() => router.push('/')} variant="primary">
              Go to Homepage
            </Button>
          </CardBody>
        </Card>
      </div>
    );
  }

  const isOwner = isAuthenticated && user?.id === board.userId;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <button
            onClick={() => router.push('/')}
            className="flex items-center gap-2 text-primary hover:text-primary-600 transition-colors"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            <div className="relative w-8 h-8 overflow-hidden rounded-lg">
              <NextImage
                src="/logo3.jpeg"
                alt="Whispa Logo"
                fill
                className="object-cover"
              />
            </div>
            <span className="font-heading font-bold text-xl">Whispa</span>
          </button>

          {isOwner && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => router.push('/dashboard')}
            >
              Dashboard
            </Button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        {/* Board Card */}
        <Card variant="elevated">
          <CardBody className="space-y-4">
            <div>
              <h1 className="text-3xl font-heading font-bold text-text mb-3">
                {board.title}
              </h1>
              <div className="flex items-center gap-3 text-sm text-text-light">
                <span>By @{board.user?.username || 'Unknown'}</span>
                <span>•</span>
                <span>{formatDate(board.createdAt)}</span>
                {isOwner && (
                  <>
                    <span>•</span>
                    <span className="text-primary font-medium">Your Board</span>
                  </>
                )}
              </div>
            </div>
            {board.content && (
              <p className="text-text-light whitespace-pre-wrap border-t border-gray-200 pt-4">
                {board.content}
              </p>
            )}
          </CardBody>
        </Card>

        {/* Reply Form */}
        {board.allowReplies ? (
          <ReplyForm
            onSubmit={handleReplySubmit}
            isLoading={isCreatingReply}
            isAuthenticated={isAuthenticated}
            onAuthRequired={() => setShowAuthModal(true)}
          />
        ) : (
          <Card variant="bordered">
            <CardBody className="text-center py-8">
              <p className="text-text-light">
                Replies are disabled for this board.
              </p>
            </CardBody>
          </Card>
        )}

        {/* Replies Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-heading font-bold text-text">
              Replies {replies && `(${replies.length})`}
            </h2>
          </div>

          {isRepliesLoading ? (
            <Card>
              <CardBody className="text-center py-8">
                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                <p className="text-text-light">Loading replies...</p>
              </CardBody>
            </Card>
          ) : replies && replies.length > 0 ? (
            <ReplyList replies={replies} boardOwnerId={board.userId} />
          ) : (
            <Card variant="bordered">
              <CardBody className="text-center py-12">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-primary"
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
                <h3 className="text-lg font-heading font-semibold text-text mb-2">
                  No replies yet
                </h3>
                <p className="text-text-light">
                  Be the first to respond to this question!
                </p>
              </CardBody>
            </Card>
          )}
        </div>
      </main>

      {/* Auth Modal */}
      {showAuthModal && (
        <AuthModal
          isOpen={showAuthModal}
          onClose={() => setShowAuthModal(false)}
          onSuccess={handleAuthSuccess}
          defaultTab="login"
          title="Sign in to Whispa"
          description="Create an account or log in to reply publicly."
        />
      )}
    </div>
  );
}
