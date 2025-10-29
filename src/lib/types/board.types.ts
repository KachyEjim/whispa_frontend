/**
 * Board Type Definitions
 * Matches backend Prisma Board model from todo.md
 */

import { User } from './user.types';

export interface Board {
  id: string;
  slug: string;
  title: string;
  content?: string;
  userId: string;
  user?: User;
  isPublic: boolean;
  allowReplies: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateBoardDto {
  title: string;
  content?: string;
  isPublic?: boolean;
  allowReplies?: boolean;
}

export interface BoardWithShare extends Board {
  share?: {
    id: string;
    publicUrl: string;
    ogImage?: string;
    createdAt: string;
  };
}

export interface Reply {
  id: string;
  boardId: string;
  senderId?: string;
  sender?: User;
  senderName?: string;
  content: string;
  isAnonymous: boolean;
  isPublic: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateReplyDto {
  content: string;
  isAnonymous?: boolean;
  isPublic?: boolean;
  senderName?: string;
}
