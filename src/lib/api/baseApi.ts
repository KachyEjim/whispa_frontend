/**
 * RTK Query API Base Configuration
 * Sets up the base query with cookie credentials for auth
 */

import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// Get API URL from environment variables
export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  'https://whispa-backend-d8iw.onrender.com/api';

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: API_URL,
    credentials: 'include', // Important: Send cookies with every request
    prepareHeaders: (headers) => {
      // Add any custom headers here if needed
      headers.set('Content-Type', 'application/json');
      return headers;
    },
  }),
  tagTypes: ['Auth', 'User', 'Board', 'Reply'], // Define tag types for cache invalidation
  endpoints: () => ({}), // Endpoints will be injected by feature slices
});
