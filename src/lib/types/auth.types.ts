/**
 * Authentication Type Definitions
 * Matches backend DTOs and responses
 */

import { User } from './user.types';

// Request DTOs
export interface LoginDto {
  identifier: string; // Can be email OR username
  password: string;
}

export interface RegisterDto {
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  password: string;
}

// Response Types
export interface AuthResponse {
  user: User;
  message: string;
  // Note: accessToken is sent via HttpOnly cookie, not in response body
}

export interface ApiError {
  message: string;
  statusCode: number;
  error?: string;
}

// Auth State
export interface AuthState {
  user: User | null;
  accessToken: string | null; // Keep in state for consistency, but populated from cookie
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}
