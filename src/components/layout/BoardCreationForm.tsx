/**
 * Board Creation Form Component
 * Allows visitors to create boards without authentication
 */

'use client';

import { Card, Input, Textarea } from '@/components/ui';
import { boardSchema, type BoardFormData } from '@/lib/utils/validation';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';

interface BoardCreationFormProps {
  onSubmit: (data: BoardFormData) => void;
  isLoading?: boolean;
}

export const BoardCreationForm: React.FC<BoardCreationFormProps> = ({
  onSubmit,
  isLoading = false,
}) => {
  const [isPublic, setIsPublic] = useState(true);
  const [titleLength, setTitleLength] = useState(0);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BoardFormData>({
    resolver: zodResolver(boardSchema),
    defaultValues: {
      title: '',
      content: '',
      isPublic: true,
      allowReplies: true,
    },
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-2xl mx-auto"
    >
      <Card variant="elevated" className="overflow-hidden">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-6 p-6 sm:p-8 md:p-10"
        >
          {/* Header */}
          <div className="text-center space-y-2">
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-2xl sm:text-3xl font-heading font-bold text-text"
            >
              Create Your Whispa
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-text-light"
            >
              Ask anything. No signup required to get started.
            </motion.p>
          </div>

          {/* Question Title */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Input
              {...register('title', {
                onChange: (e) => setTitleLength(e.target.value.length),
              })}
              label="Your Question"
              placeholder="What do you want to know?"
              error={errors.title?.message}
              hint={`${titleLength}/200 characters`}
              fullWidth
              autoFocus
              className="focus:ring-2 focus:ring-primary focus:border-primary transition-all"
            />
          </motion.div>

          {/* Optional Description */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Textarea
              {...register('content')}
              label="Additional Context (Optional)"
              placeholder="Add more details to help people understand your question..."
              error={errors.content?.message}
              hint="Provide background or specific details"
              rows={4}
              fullWidth
              className="focus:ring-2 focus:ring-primary focus:border-primary transition-all"
            />
          </motion.div>

          {/* Privacy Settings */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="space-y-3"
          >
            <label className="text-sm font-medium text-text block">
              Privacy Settings
            </label>

            <div className="flex items-start gap-3 p-4 bg-primary/5 rounded-xl border border-primary/10 hover:border-primary/30 transition-colors">
              <input
                type="checkbox"
                id="isPublic"
                {...register('isPublic')}
                checked={isPublic}
                onChange={(e) => setIsPublic(e.target.checked)}
                className="mt-1 w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary focus:ring-2"
              />
              <div className="flex-1">
                <label
                  htmlFor="isPublic"
                  className="text-sm font-medium text-text cursor-pointer"
                >
                  Make this Whispa public
                </label>
                <p className="text-xs text-text-light mt-1">
                  Public Whispas can be discovered and shared. Private Whispas
                  are only accessible via direct link.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Submit Button */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="space-y-3 pt-2"
          >
            <button
              type="submit"
              disabled={isLoading}
              className="btn-gradient w-full px-6 py-4 rounded-button font-semibold text-base shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-4 focus:ring-primary/50"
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
                'Get My Link'
              )}
            </button>
            <p className="text-xs text-center text-text-light">
              You&apos;ll be asked to sign in to receive your unique shareable
              link
            </p>
          </motion.div>
        </form>
      </Card>
    </motion.div>
  );
};
