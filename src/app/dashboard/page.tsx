/**
 * Dashboard Page
 * User's board management interface
 * Route: /dashboard
 */

'use client';

import { Button, Card, CardBody, Modal } from '@/components/ui';
import { BoardCardSkeleton } from '@/components/ui/Skeleton';
import { ToastProvider, useToast } from '@/components/ui/Toast';
import { useRequireAuth } from '@/hooks';
import { useDeleteBoardMutation, useGetMyBoardsQuery } from '@/lib/api';
import type { Board } from '@/lib/types';
import { formatDate } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

function DashboardContent() {
  const router = useRouter();
  const toast = useToast();

  // Require authentication - will redirect to home if not authenticated
  const { user } = useRequireAuth();

  const [selectedBoard, setSelectedBoard] = useState<Board | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // Fetch user's boards (will be skipped if not authenticated due to redirect)
  const { data: boards, isLoading, refetch } = useGetMyBoardsQuery();

  // Delete board mutation
  const [deleteBoard, { isLoading: isDeleting }] = useDeleteBoardMutation();

  // Handle delete confirmation
  const handleDeleteClick = (board: Board) => {
    setSelectedBoard(board);
    setShowDeleteModal(true);
  };

  // Handle delete board
  const handleDeleteConfirm = async () => {
    if (!selectedBoard) return;

    try {
      await deleteBoard(selectedBoard.id).unwrap();
      toast.success('Board deleted successfully');
      setShowDeleteModal(false);
      setSelectedBoard(null);
      refetch();
    } catch (error: unknown) {
      console.error('Failed to delete board:', error);
      const errorMessage =
        error && typeof error === 'object' && 'data' in error
          ? String(
              (error as { data?: { message?: string } }).data?.message ||
                'Failed to delete board',
            )
          : 'Failed to delete board';
      toast.error(errorMessage);
    }
  };

  // Generate share URL
  const getShareUrl = (board: Board) => {
    return `${window.location.origin}/u/${user?.username}/${board.slug}`;
  };

  // Copy share URL
  const handleCopyLink = async (board: Board) => {
    try {
      await navigator.clipboard.writeText(getShareUrl(board));
      toast.success('Link copied to clipboard!');
    } catch {
      toast.error('Failed to copy link');
    }
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={() => router.push('/')}
                className="text-primary hover:text-primary-600 transition-colors"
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
              </button>
              <div>
                <h1 className="text-2xl font-heading font-bold text-text">
                  My Dashboard
                </h1>
                <p className="text-sm text-text-light">@{user?.username}</p>
              </div>
            </div>
            <Button variant="primary" onClick={() => router.push('/')}>
              Create New Board
            </Button>
          </div>
        </header>
        <main className="max-w-6xl mx-auto px-4 py-8">
          <div className="space-y-6">
            <h2 className="text-xl font-heading font-semibold text-text">
              Your Boards
            </h2>
            <div className="grid grid-cols-1 gap-4">
              <BoardCardSkeleton />
              <BoardCardSkeleton />
              <BoardCardSkeleton />
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.push('/')}
              className="text-primary hover:text-primary-600 transition-colors"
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
            </button>
            <div>
              <h1 className="text-2xl font-heading font-bold text-text">
                My Dashboard
              </h1>
              <p className="text-sm text-text-light">@{user?.username}</p>
            </div>
          </div>
          <Button variant="primary" onClick={() => router.push('/')}>
            Create New Board
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Stats */}
        {boards && boards.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <Card variant="bordered">
              <CardBody className="text-center">
                <div className="text-3xl font-bold text-primary mb-1">
                  {boards.length}
                </div>
                <p className="text-text-light">Total Boards</p>
              </CardBody>
            </Card>
            <Card variant="bordered">
              <CardBody className="text-center">
                <div className="text-3xl font-bold text-primary mb-1">
                  {boards.filter((b) => b.isPublic).length}
                </div>
                <p className="text-text-light">Public Boards</p>
              </CardBody>
            </Card>
            <Card variant="bordered">
              <CardBody className="text-center">
                <div className="text-3xl font-bold text-primary mb-1">
                  {boards.filter((b) => !b.isPublic).length}
                </div>
                <p className="text-text-light">Private Boards</p>
              </CardBody>
            </Card>
          </div>
        )}

        {/* Boards List */}
        {boards && boards.length > 0 ? (
          <div className="space-y-6">
            <h2 className="text-xl font-heading font-semibold text-text">
              Your Boards
            </h2>
            <div className="grid grid-cols-1 gap-4">
              {boards.map((board) => (
                <Card key={board.id} variant="elevated" hoverable>
                  <CardBody className="space-y-4">
                    {/* Board Header */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-heading font-semibold text-text mb-2">
                          {board.title}
                        </h3>
                        {board.content && (
                          <p className="text-text-light line-clamp-2 mb-3">
                            {board.content}
                          </p>
                        )}
                        <div className="flex items-center gap-4 text-sm text-text-lighter">
                          <span className="flex items-center gap-1">
                            <svg
                              className="w-4 h-4"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                              />
                            </svg>
                            {formatDate(board.createdAt)}
                          </span>
                          <span className="flex items-center gap-1">
                            {board.isPublic ? (
                              <>
                                <svg
                                  className="w-4 h-4"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                  />
                                </svg>
                                Public
                              </>
                            ) : (
                              <>
                                <svg
                                  className="w-4 h-4"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                                  />
                                </svg>
                                Private
                              </>
                            )}
                          </span>
                          {!board.allowReplies && (
                            <span className="text-orange-600 flex items-center gap-1">
                              <svg
                                className="w-4 h-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"
                                />
                              </svg>
                              Replies Disabled
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Board Actions */}
                    <div className="flex gap-2 pt-3 border-t border-gray-200">
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() =>
                          router.push(`/u/${user?.username}/${board.slug}`)
                        }
                      >
                        View Board
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleCopyLink(board)}
                      >
                        <svg
                          className="w-4 h-4 mr-1"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                          />
                        </svg>
                        Copy Link
                      </Button>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleDeleteClick(board)}
                      >
                        <svg
                          className="w-4 h-4 mr-1"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                        Delete
                      </Button>
                    </div>
                  </CardBody>
                </Card>
              ))}
            </div>
          </div>
        ) : (
          /* Empty State */
          <Card variant="bordered">
            <CardBody className="text-center py-16">
              <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg
                  className="w-10 h-10 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                  />
                </svg>
              </div>
              <h2 className="text-2xl font-heading font-bold text-text mb-3">
                No boards yet
              </h2>
              <p className="text-text-light mb-6 max-w-md mx-auto">
                Create your first Whispa board to start collecting anonymous
                feedback and answers from your audience.
              </p>
              <Button
                variant="primary"
                size="lg"
                onClick={() => router.push('/')}
              >
                Create Your First Board
              </Button>
            </CardBody>
          </Card>
        )}
      </main>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && selectedBoard && (
        <Modal
          isOpen={showDeleteModal}
          onClose={() => !isDeleting && setShowDeleteModal(false)}
          title="Delete Board?"
          size="md"
        >
          <div className="space-y-4">
            <div className="p-4 bg-red-50 rounded-button">
              <p className="text-red-900 font-medium mb-2">
                Are you sure you want to delete this board?
              </p>
              <p className="text-red-800 text-sm">
                <strong>{selectedBoard.title}</strong>
              </p>
            </div>
            <p className="text-text-light text-sm">
              This action cannot be undone. All replies to this board will also
              be permanently deleted.
            </p>
            <div className="flex gap-3 pt-4">
              <Button
                variant="outline"
                fullWidth
                onClick={() => setShowDeleteModal(false)}
                disabled={isDeleting}
              >
                Cancel
              </Button>
              <Button
                variant="danger"
                fullWidth
                onClick={handleDeleteConfirm}
                isLoading={isDeleting}
              >
                Delete Board
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

export default function DashboardPage() {
  return (
    <ToastProvider>
      <DashboardContent />
    </ToastProvider>
  );
}
