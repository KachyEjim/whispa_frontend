/* eslint-disable @typescript-eslint/no-empty-object-type */
/**
 * User Type Definitions
 * Matches backend Prisma User model from todo.md
 */

export interface User {
  id: string;
  email: string;
  username: string;
  firstName: string;
  lastName: string;
  allowAnonymous: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AuthUser extends User {
  // Additional auth-specific fields can be added here
}

export interface UserProfile extends User {
  // Profile page specific fields
  questionsCount?: number;
  answersCount?: number;
  followersCount?: number;
  followingCount?: number;
}
