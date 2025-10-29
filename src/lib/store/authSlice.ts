/* eslint-disable @typescript-eslint/no-explicit-any */
/**
 * Authentication Redux Slice
 * Manages auth state (user, token, loading, errors)
 */

import { authApi } from '@/lib/api';
import { AuthState, User } from '@/lib/types';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const initialState: AuthState = {
  user: null,
  accessToken: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Set user and token
    setCredentials: (
      state,
      action: PayloadAction<{ user: User; accessToken?: string }>,
    ) => {
      state.user = action.payload.user;
      state.accessToken = action.payload.accessToken || state.accessToken;
      state.isAuthenticated = true;
      state.error = null;
    },

    // Clear credentials on logout
    clearCredentials: (state) => {
      state.user = null;
      state.accessToken = null;
      state.isAuthenticated = false;
      state.error = null;
    },

    // Set auth error
    setAuthError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.isLoading = false;
    },

    // Clear auth error
    clearAuthError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Handle register mutation
    builder
      .addMatcher(authApi.endpoints.register.matchPending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addMatcher(
        authApi.endpoints.register.matchFulfilled,
        (state, action) => {
          state.user = action.payload.user;
          // Token is in HttpOnly cookie, not in response
          state.accessToken = null;
          state.isAuthenticated = true;
          state.isLoading = false;
          state.error = null;
        },
      )
      .addMatcher(authApi.endpoints.register.matchRejected, (state, action) => {
        state.isLoading = false;
        state.error = (action.payload as any)?.message || 'Registration failed';
      });

    // Handle login mutation
    builder
      .addMatcher(authApi.endpoints.login.matchPending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addMatcher(authApi.endpoints.login.matchFulfilled, (state, action) => {
        state.user = action.payload.user;
        // Token is in HttpOnly cookie, not in response
        state.accessToken = null;
        state.isAuthenticated = true;
        state.isLoading = false;
        state.error = null;
      })
      .addMatcher(authApi.endpoints.login.matchRejected, (state, action) => {
        state.isLoading = false;
        state.error = (action.payload as any)?.message || 'Login failed';
      });

    // Handle logout mutation
    builder.addMatcher(authApi.endpoints.logout.matchFulfilled, (state) => {
      state.user = null;
      state.accessToken = null;
      state.isAuthenticated = false;
      state.error = null;
    });

    // Handle getMe query
    builder
      .addMatcher(authApi.endpoints.getMe.matchFulfilled, (state, action) => {
        state.user = action.payload.user;
        state.isAuthenticated = true;
      })
      .addMatcher(authApi.endpoints.getMe.matchRejected, (state) => {
        state.user = null;
        state.accessToken = null;
        state.isAuthenticated = false;
      });
  },
});

export const {
  setCredentials,
  clearCredentials,
  setAuthError,
  clearAuthError,
} = authSlice.actions;

export default authSlice.reducer;
