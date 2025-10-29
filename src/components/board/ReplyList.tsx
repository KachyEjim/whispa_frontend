/**
 * Reply List Component
 * Displays list of replies with owner indicator
 */

'use client';

import { Card, CardBody } from '@/components/ui';
import type { Reply } from '@/lib/types';
import { formatDate } from '@/lib/utils';
import React from 'react';

interface ReplyListProps {
  replies: Reply[];
  boardOwnerId: string;
}

export const ReplyList: React.FC<ReplyListProps> = ({
  replies,
  boardOwnerId,
}) => {
  // Sort replies by date (newest first)
  const sortedReplies = [...replies].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );

  return (
    <div className="space-y-4">
      {sortedReplies.map((reply) => {
        const isOwnerReply = reply.senderId === boardOwnerId;
        const displayName = reply.isAnonymous
          ? reply.senderName || 'Anonymous'
          : reply.sender?.username || 'User';

        return (
          <Card
            key={reply.id}
            variant={isOwnerReply ? 'elevated' : 'bordered'}
            className={isOwnerReply ? 'border-l-4 border-l-primary' : ''}
          >
            <CardBody className="space-y-3">
              {/* Reply Header */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  {/* Avatar */}
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold ${
                      reply.isAnonymous
                        ? 'bg-purple-100 text-purple-700'
                        : 'bg-primary-100 text-primary-700'
                    }`}
                  >
                    {reply.isAnonymous ? (
                      <svg
                        className="w-5 h-5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                          clipRule="evenodd"
                        />
                      </svg>
                    ) : (
                      displayName.charAt(0).toUpperCase()
                    )}
                  </div>

                  {/* Name and Badges */}
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-text">
                        {displayName}
                      </span>

                      {/* Anonymous Badge */}
                      {reply.isAnonymous && (
                        <span className="px-2 py-0.5 bg-purple-100 text-purple-700 text-xs rounded-full font-medium">
                          Anonymous
                        </span>
                      )}

                      {/* Owner Badge */}
                      {isOwnerReply && (
                        <span className="px-2 py-0.5 bg-primary text-white text-xs rounded-full font-medium">
                          Author
                        </span>
                      )}

                      {/* Public Badge */}
                      {!reply.isAnonymous && (
                        <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded-full font-medium">
                          Public
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-text-lighter">
                      {formatDate(reply.createdAt)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Reply Content */}
              <div className="pl-13">
                <p className="text-text whitespace-pre-wrap">{reply.content}</p>
              </div>
            </CardBody>
          </Card>
        );
      })}
    </div>
  );
};
