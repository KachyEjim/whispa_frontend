/**
 * Input Component
 * Reusable input with validation states and icons
 */

'use client';

import { cn } from '@/lib/utils';
import React from 'react';

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: React.ReactNode;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      id,
      label,
      error,
      hint,
      leftIcon,
      rightIcon,
      disabled,
      fullWidth,
      className,
      ...props
    },
    ref,
  ) => {
    const generatedId = React.useId();
    const inputId = id || generatedId;

    // Base input styles
    const baseStyles =
      'block w-full px-3 sm:px-4 py-2 text-sm sm:text-base text-text bg-white border rounded-button transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1';

    // State styles
    const stateStyles = error
      ? 'border-error focus:ring-error focus:border-error'
      : 'border-gray-300 focus:ring-primary-500 focus:border-primary-500';

    // Icon padding
    const iconPaddingStyles = leftIcon
      ? 'pl-9 sm:pl-10'
      : rightIcon
      ? 'pr-9 sm:pr-10'
      : '';

    // Disabled styles
    const disabledStyles = disabled
      ? 'bg-gray-100 cursor-not-allowed opacity-60'
      : 'hover:border-primary-400';

    return (
      <div className={cn('flex flex-col gap-1.5', fullWidth ? 'w-full' : '')}>
        {/* Label */}
        {label && (
          <label
            htmlFor={inputId}
            className="text-xs sm:text-sm font-medium text-text block"
          >
            {label}
          </label>
        )}

        {/* Input wrapper */}
        <div className="relative">
          {/* Left icon */}
          {leftIcon && (
            <div className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 text-text-light pointer-events-none">
              {leftIcon}
            </div>
          )}

          {/* Input */}
          <input
            ref={ref}
            id={inputId}
            disabled={disabled}
            className={cn(
              baseStyles,
              stateStyles,
              iconPaddingStyles,
              disabledStyles,
              className,
            )}
            {...props}
          />

          {/* Right icon */}
          {rightIcon && (
            <div className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 text-text-light">
              {rightIcon}
            </div>
          )}
        </div>

        {/* Error message */}
        {error && (
          <p className="text-xs sm:text-sm text-error flex items-center gap-1">
            <svg
              className="w-3.5 h-3.5 sm:w-4 sm:h-4"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
            {error}
          </p>
        )}

        {/* Hint message */}
        {hint && !error && (
          <div className="text-xs sm:text-sm text-text-light">{hint}</div>
        )}
      </div>
    );
  },
);

Input.displayName = 'Input';

// ============================================
// Textarea Component
// ============================================

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: React.ReactNode;
  fullWidth?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      error,
      hint,
      fullWidth = false,
      className,
      id,
      disabled,
      rows = 4,
      ...props
    },
    ref,
  ) => {
    const generatedId = React.useId();
    const inputId = id || generatedId;
    const errorId = `${inputId}-error`;
    const hintId = `${inputId}-hint`;

    return (
      <div className={cn('w-full', fullWidth && 'w-full')}>
        {/* Label */}
        {label && (
          <label
            htmlFor={inputId}
            className="block mb-1.5 sm:mb-2 text-sm sm:text-base font-medium text-text"
          >
            {label}
          </label>
        )}

        {/* Textarea */}
        <textarea
          ref={ref}
          id={inputId}
          rows={rows}
          disabled={disabled}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? errorId : hint ? hintId : undefined}
          className={cn(
            // Base styles
            'w-full rounded-xl border-2 px-3 sm:px-4 py-2.5 sm:py-3',
            'text-sm sm:text-base text-text placeholder:text-text-lighter',
            'focus:outline-none focus:ring-2 focus:ring-primary/20',
            'transition-all duration-200 resize-y',

            // States
            error
              ? 'border-error bg-error/5 focus:border-error'
              : 'border-gray-200 bg-white focus:border-primary',

            disabled &&
              'opacity-60 cursor-not-allowed bg-gray-50 text-text-light',

            className,
          )}
          {...props}
        />

        {/* Error message */}
        {error && (
          <p
            id={errorId}
            className="mt-1.5 text-xs sm:text-sm text-error flex items-start gap-1"
            role="alert"
          >
            <svg
              className="w-4 h-4 sm:w-4 sm:h-4 flex-shrink-0 mt-0.5"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
            {error}
          </p>
        )}

        {/* Hint message */}
        {hint && !error && (
          <div className="text-xs sm:text-sm text-text-light">{hint}</div>
        )}
      </div>
    );
  },
);

Textarea.displayName = 'Textarea';
