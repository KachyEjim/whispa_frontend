/**
 * Board API Endpoints
 * RTK Query endpoints for board operations
 */

import {
  Board,
  BoardWithShare,
  CreateBoardDto,
  CreateReplyDto,
  Reply,
} from '@/lib/types/board.types';
import { baseApi } from './baseApi';

export const boardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Create board (requires auth to get shareable link)
    createBoard: builder.mutation<BoardWithShare, CreateBoardDto>({
      query: (data) => ({
        url: '/boards',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Board'],
    }),

    // Get board by ID
    getBoardById: builder.query<Board, string>({
      query: (id) => `/boards/${id}`,
      providesTags: (result, error, id) => [{ type: 'Board', id }],
    }),

    // Get board by username and slug (public route)
    getBoardBySlug: builder.query<
      BoardWithShare,
      { username: string; slug: string }
    >({
      query: ({ username, slug }) => `/u/${username}/${slug}`,
      providesTags: (result) =>
        result ? [{ type: 'Board', id: result.id }] : [],
    }),

    // Get user's boards (dashboard)
    getMyBoards: builder.query<Board[], void>({
      query: () => '/me/boards',
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: 'Board' as const, id })),
              { type: 'Board', id: 'LIST' },
            ]
          : [{ type: 'Board', id: 'LIST' }],
    }),

    // Update board settings
    updateBoard: builder.mutation<
      Board,
      { id: string; data: Partial<CreateBoardDto> }
    >({
      query: ({ id, data }) => ({
        url: `/boards/${id}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Board', id }],
    }),

    // Delete board
    deleteBoard: builder.mutation<void, string>({
      query: (id) => ({
        url: `/boards/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, id) => [
        { type: 'Board', id },
        { type: 'Board', id: 'LIST' },
      ],
    }),

    // Get replies for a board
    getBoardReplies: builder.query<
      Reply[],
      { boardId: string; privateKey?: string }
    >({
      query: ({ boardId, privateKey }) => ({
        url: `/boards/${boardId}/replies`,
        params: privateKey ? { privateKey } : undefined,
      }),
      providesTags: (result, error, { boardId }) => [
        { type: 'Reply', id: boardId },
      ],
    }),

    // Create reply (anonymous or authenticated)
    createReply: builder.mutation<
      Reply,
      { boardId: string; data: CreateReplyDto }
    >({
      query: ({ boardId, data }) => ({
        url: `/boards/${boardId}/replies`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: (result, error, { boardId }) => [
        { type: 'Reply', id: boardId },
      ],
    }),

    // Generate/refresh share URL
    generateShare: builder.mutation<BoardWithShare['share'], string>({
      query: (boardId) => ({
        url: `/boards/${boardId}/share`,
        method: 'POST',
      }),
      invalidatesTags: (result, error, boardId) => [
        { type: 'Board', id: boardId },
      ],
    }),
  }),
});

// Export hooks
export const {
  useCreateBoardMutation,
  useGetBoardByIdQuery,
  useLazyGetBoardByIdQuery,
  useGetBoardBySlugQuery,
  useLazyGetBoardBySlugQuery,
  useGetMyBoardsQuery,
  useLazyGetMyBoardsQuery,
  useUpdateBoardMutation,
  useDeleteBoardMutation,
  useGetBoardRepliesQuery,
  useLazyGetBoardRepliesQuery,
  useCreateReplyMutation,
  useGenerateShareMutation,
} = boardApi;
