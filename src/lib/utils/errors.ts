/**
 * Enhanced Error Handling Utilities
 * Handles API errors and maps them to form fields
 */

import {
  FieldErrors,
  FieldValues,
  Path,
  UseFormSetError,
} from 'react-hook-form';

/**
 * Backend validation error structure
 */
export interface ValidationError {
  field?: string;
  message: string;
  code?: string;
}

/**
 * API Error Response structure
 */
export interface ApiErrorResponse {
  message: string;
  statusCode?: number;
  error?: string;
  errors?: ValidationError[];
  validationErrors?: Record<string, string[]>;
}

/**
 * RTK Query Error structure
 */
export interface RTKQueryError {
  status: number | string;
  data?: ApiErrorResponse | string;
}

/**
 * Get a user-friendly error message from various error formats
 * Enhanced version with better error extraction
 */
export function getErrorMessage(error: unknown): string {
  // String error
  if (typeof error === 'string') {
    return error;
  }

  // RTK Query error
  if (error && typeof error === 'object') {
    const err = error as RTKQueryError;

    // Check for data.message
    if (err.data && typeof err.data === 'object') {
      const data = err.data as ApiErrorResponse;

      if (data.message) {
        return data.message;
      }

      // Check for validation errors array
      if (data.errors && Array.isArray(data.errors) && data.errors.length > 0) {
        return data.errors.map((e) => e.message).join(', ');
      }

      // Check for validation errors object
      if (data.validationErrors) {
        const firstError = Object.values(data.validationErrors)[0];
        if (Array.isArray(firstError) && firstError.length > 0) {
          return firstError[0];
        }
      }
    }

    // Check for data as string
    if (err.data && typeof err.data === 'string') {
      return err.data;
    }

    // Check for direct message property
    if ('message' in err && typeof err.message === 'string') {
      return err.message;
    }

    // HTTP status code messages
    if (err.status) {
      switch (err.status) {
        case 400:
          return 'Bad request. Please check your input.';
        case 401:
          return 'Unauthorized. Please login again.';
        case 403:
          return "Access denied. You don't have permission.";
        case 404:
          return 'Resource not found.';
        case 409:
          return 'This resource already exists.';
        case 422:
          return 'Validation failed. Please check your input.';
        case 429:
          return 'Too many requests. Please try again later.';
        case 500:
          return 'Server error. Please try again later.';
        default:
          return `Error: ${err.status}`;
      }
    }
  }

  return 'An unexpected error occurred. Please try again.';
}

/**
 * Extract field-specific validation errors from API response
 * Returns a map of field names to error messages
 */
export function extractFieldErrors(error: unknown): Record<string, string> {
  const fieldErrors: Record<string, string> = {};

  if (!error || typeof error !== 'object') {
    return fieldErrors;
  }

  const err = error as RTKQueryError;

  if (!err.data || typeof err.data !== 'object') {
    return fieldErrors;
  }

  const data = err.data as ApiErrorResponse;

  // Handle errors array (e.g., from class-validator)
  if (data.errors && Array.isArray(data.errors)) {
    data.errors.forEach((validationError) => {
      if (validationError.field) {
        fieldErrors[validationError.field] = validationError.message;
      }
    });
  }

  // Handle validationErrors object
  if (data.validationErrors) {
    Object.entries(data.validationErrors).forEach(([field, messages]) => {
      if (Array.isArray(messages) && messages.length > 0) {
        fieldErrors[field] = messages[0]; // Take first error message
      }
    });
  }

  return fieldErrors;
}

/**
 * Apply field errors to React Hook Form
 * Automatically sets form errors for each field
 */
export function applyFieldErrors<TFieldValues extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<TFieldValues>,
  fieldMapping?: Record<string, Path<TFieldValues>>,
): boolean {
  const fieldErrors = extractFieldErrors(error);

  if (Object.keys(fieldErrors).length === 0) {
    return false;
  }

  let hasErrors = false;

  Object.entries(fieldErrors).forEach(([field, message]) => {
    // Map backend field name to form field name if mapping provided
    const formField = fieldMapping?.[field] || field;

    try {
      setError(formField as Path<TFieldValues>, {
        type: 'server',
        message,
      });
      hasErrors = true;
    } catch {
      // Field doesn't exist in form, ignore
      console.warn(`Could not set error for field: ${formField}`);
    }
  });

  return hasErrors;
}

/**
 * Get a specific error code from the error response
 */
export function getErrorCode(error: unknown): string | null {
  if (!error || typeof error !== 'object') {
    return null;
  }

  const err = error as RTKQueryError;

  if (err.data && typeof err.data === 'object') {
    const data = err.data as ApiErrorResponse;

    if (data.errors && Array.isArray(data.errors) && data.errors.length > 0) {
      return data.errors[0].code || null;
    }

    return data.error || null;
  }

  return null;
}

/**
 * Check if error is a specific type
 */
export function isErrorType(error: unknown, type: string): boolean {
  const errorCode = getErrorCode(error);
  const errorMessage = getErrorMessage(error);

  return (
    errorCode?.toLowerCase().includes(type.toLowerCase()) ||
    errorMessage?.toLowerCase().includes(type.toLowerCase())
  );
}

/**
 * Check if error is a validation error
 */
export function isValidationError(error: unknown): boolean {
  if (!error || typeof error !== 'object') {
    return false;
  }

  const err = error as RTKQueryError;

  // Check status code
  if (err.status === 400 || err.status === 422) {
    return true;
  }

  // Check for validation errors
  if (err.data && typeof err.data === 'object') {
    const data = err.data as ApiErrorResponse;
    return Boolean(data.errors || data.validationErrors);
  }

  return false;
}

/**
 * Check if error is a network error
 */
export function isNetworkError(error: unknown): boolean {
  if (!error || typeof error !== 'object') {
    return false;
  }

  const err = error as RTKQueryError;

  return (
    err.status === 'FETCH_ERROR' ||
    err.status === 'TIMEOUT_ERROR' ||
    err.status === 'PARSING_ERROR' ||
    typeof err.status === 'string'
  );
}

/**
 * Get user-friendly network error message
 */
export function getNetworkErrorMessage(error: unknown): string {
  if (!isNetworkError(error)) {
    return getErrorMessage(error);
  }

  const err = error as RTKQueryError;

  switch (err.status) {
    case 'FETCH_ERROR':
      return 'Unable to connect to server. Please check your internet connection.';
    case 'TIMEOUT_ERROR':
      return 'Request timed out. Please try again.';
    case 'PARSING_ERROR':
      return 'Invalid response from server. Please try again.';
    default:
      return 'Network error. Please check your connection and try again.';
  }
}

/**
 * Handle form submission errors
 * Combines field errors and general errors
 */
export function handleFormError<TFieldValues extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<TFieldValues>,
  options?: {
    fieldMapping?: Record<string, Path<TFieldValues>>;
    showToast?: (message: string) => void;
  },
): void {
  // Try to apply field-specific errors
  const hasFieldErrors = applyFieldErrors(
    error,
    setError,
    options?.fieldMapping,
  );

  // If no field errors or we want to show a toast, get general error message
  if (!hasFieldErrors || options?.showToast) {
    const message = isNetworkError(error)
      ? getNetworkErrorMessage(error)
      : getErrorMessage(error);

    // Set root error if no field errors
    if (!hasFieldErrors) {
      setError('root' as Path<TFieldValues>, {
        type: 'server',
        message,
      });
    }

    // Show toast if provided
    if (options?.showToast) {
      options.showToast(message);
    }
  }
}

/**
 * Format validation errors for display
 */
export function formatValidationErrors(errors: FieldErrors): string[] {
  const messages: string[] = [];

  Object.values(errors).forEach((error) => {
    if (error && typeof error === 'object' && 'message' in error) {
      messages.push(error.message as string);
    }
  });

  return messages;
}
