/**
 * Reply Form Component
 * Allows users to submit replies (anonymous or public)
 */

'use client';

import { Button, Card, CardBody, Input, Textarea } from '@/components/ui';
import type { CreateReplyDto } from '@/lib/types';
import { replySchema, type ReplyFormData } from '@/lib/utils/validation';
import { zodResolver } from '@hookform/resolvers/zod';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';

interface ReplyFormProps {
  onSubmit: (data: CreateReplyDto) => void;
  isLoading?: boolean;
  isAuthenticated: boolean;
  onAuthRequired: () => void;
}

export const ReplyForm: React.FC<ReplyFormProps> = ({
  onSubmit,
  isLoading = false,
  isAuthenticated,
  onAuthRequired,
}) => {
  const [replyMode, setReplyMode] = useState<'anonymous' | 'public'>(
    'anonymous',
  );
  const [contentLength, setContentLength] = useState(0);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ReplyFormData>({
    resolver: zodResolver(replySchema),
    defaultValues: {
      content: '',
      isAnonymous: true,
      isPublic: false,
      senderName: '',
    },
  });

  const handleFormSubmit = (data: ReplyFormData) => {
    const replyData: CreateReplyDto = {
      content: data.content,
      isAnonymous: replyMode === 'anonymous',
      isPublic: replyMode === 'public',
      senderName: replyMode === 'anonymous' ? data.senderName : undefined,
    };

    onSubmit(replyData);
    reset();
    setContentLength(0);
  };

  const handlePublicReply = () => {
    if (!isAuthenticated) {
      onAuthRequired();
    } else {
      setReplyMode('public');
    }
  };

  return (
    <Card variant="elevated">
      <CardBody className="space-y-4">
        {/* Mode Toggle */}
        <div className="flex gap-2 p-1 bg-gray-100 rounded-button">
          <button
            type="button"
            onClick={() => setReplyMode('anonymous')}
            className={`flex-1 px-4 py-2 rounded-button font-medium transition-all ${
              replyMode === 'anonymous'
                ? 'bg-white text-primary shadow-sm'
                : 'text-text-light hover:text-text'
            }`}
          >
            <span className="flex items-center justify-center gap-2">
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
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              Anonymous
            </span>
          </button>
          <button
            type="button"
            onClick={handlePublicReply}
            className={`flex-1 px-4 py-2 rounded-button font-medium transition-all ${
              replyMode === 'public'
                ? 'bg-white text-primary shadow-sm'
                : 'text-text-light hover:text-text'
            }`}
          >
            <span className="flex items-center justify-center gap-2">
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
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
              Public {!isAuthenticated && '(Login Required)'}
            </span>
          </button>
        </div>

        {/* Info Box */}
        <div
          className={`p-3 rounded-button text-sm ${
            replyMode === 'anonymous'
              ? 'bg-purple-50 text-purple-900'
              : 'bg-blue-50 text-blue-900'
          }`}
        >
          {replyMode === 'anonymous' ? (
            <p>
              <strong>Anonymous reply:</strong> Your identity is protected.
              Optionally add a name or leave it blank.
            </p>
          ) : (
            <p>
              <strong>Public reply:</strong> Your username will be shown with
              this reply.
            </p>
          )}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          {/* Anonymous Name (optional) */}
          {replyMode === 'anonymous' && (
            <Input
              {...register('senderName')}
              label="Your Name (Optional)"
              placeholder="Anonymous"
              error={errors.senderName?.message}
              hint="You can reply without providing a name"
              fullWidth
            />
          )}

          {/* Reply Content */}
          <Textarea
            {...register('content', {
              onChange: (e) => setContentLength(e.target.value.length),
            })}
            label="Your Reply"
            placeholder="Share your thoughts..."
            error={errors.content?.message}
            hint={`${contentLength}/2000 characters`}
            rows={4}
            fullWidth
            autoFocus
          />

          {/* Submit Button */}
          <div className="flex gap-3">
            <Button
              type="submit"
              variant="primary"
              isLoading={isLoading}
              disabled={isLoading || contentLength < 10}
              fullWidth
            >
              {replyMode === 'anonymous' ? 'Post Anonymously' : 'Post Publicly'}
            </Button>
            {contentLength > 0 && (
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  reset();
                  setContentLength(0);
                }}
                disabled={isLoading}
              >
                Clear
              </Button>
            )}
          </div>
        </form>
      </CardBody>
    </Card>
  );
};
