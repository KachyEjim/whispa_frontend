/**
 * Register Form Component
 * Step-based signup flow: Email → Password → Username → Name
 * With 4-dot progress indicator as per design spec
 */

'use client';

import { Button, Input } from '@/components/ui';
import { useToast } from '@/components/ui/Toast';
import { useCheckUsernameQuery, useRegisterMutation } from '@/lib/api';
import { handleFormError } from '@/lib/utils/errors';
import { registerSchema, type RegisterFormData } from '@/lib/utils/validation';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';

interface RegisterFormProps {
  onSuccess?: () => void;
  onSwitchToLogin?: () => void;
}

type Step = 1 | 2 | 3 | 4;

// Progress Indicator Component
const ProgressIndicator: React.FC<{ currentStep: Step }> = ({
  currentStep,
}) => (
  <div className="flex justify-center items-center gap-2 mb-5 sm:mb-6">
    {[1, 2, 3, 4].map((step) => (
      <motion.div
        key={step}
        className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 ${
          step === currentStep
            ? 'w-6 sm:w-8 bg-gradient-to-r from-primary to-accent'
            : step < currentStep
            ? 'w-1.5 sm:w-2 bg-primary'
            : 'w-1.5 sm:w-2 bg-gray-200'
        }`}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: step * 0.05 }}
      />
    ))}
  </div>
);

export const RegisterForm: React.FC<RegisterFormProps> = ({
  onSuccess,
  onSwitchToLogin,
}) => {
  const [registerUser, { isLoading }] = useRegisterMutation();
  const toast = useToast();
  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [usernameToCheck, setUsernameToCheck] = useState<string>('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    trigger,
    getValues,
    watch,
    setError,
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    mode: 'onChange',
  });

  // Watch username field for real-time checking
  const username = watch('username');

  // Debounce username checking
  useEffect(() => {
    if (username && username.length >= 3 && currentStep === 3) {
      const timer = setTimeout(() => {
        setUsernameToCheck(username);
      }, 500); // Wait 500ms after user stops typing

      return () => clearTimeout(timer);
    } else {
      setUsernameToCheck('');
    }
  }, [username, currentStep]);

  // Check username availability
  const { data: usernameCheck, isFetching: isCheckingUsername } =
    useCheckUsernameQuery(usernameToCheck, {
      skip: !usernameToCheck || usernameToCheck.length < 3,
    });

  const onSubmit = async (data: RegisterFormData) => {
    try {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { confirmPassword, ...registerData } = data;
      // Add allowAnonymous field (default true for all users)
      const payload = { ...registerData, allowAnonymous: true };
      const result = await registerUser(payload).unwrap();
      toast.success(`Welcome to Whispa, ${result.user.firstName}!`);
      onSuccess?.();
    } catch (error) {
      handleFormError(error, setError, {
        fieldMapping: {
          // Map backend field names to form field names if needed
          email: 'email',
          username: 'username',
          firstName: 'firstName',
          lastName: 'lastName',
        },
        showToast: toast.error,
      });
    }
  };

  const handleNext = async () => {
    let fieldsToValidate: (keyof RegisterFormData)[] = [];

    switch (currentStep) {
      case 1:
        fieldsToValidate = ['email'];
        break;
      case 2:
        fieldsToValidate = ['password', 'confirmPassword'];
        break;
      case 3:
        fieldsToValidate = ['username'];
        break;
      case 4:
        fieldsToValidate = ['firstName', 'lastName'];
        break;
    }

    const isValid = await trigger(fieldsToValidate);
    if (isValid && currentStep < 4) {
      setCurrentStep((prev) => (prev + 1) as Step);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => (prev - 1) as Step);
    }
  };

  const stepVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 20 : -20,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 20 : -20,
      opacity: 0,
    }),
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 sm:space-y-5">
      <ProgressIndicator currentStep={currentStep} />

      {/* Step 1: Email */}
      {currentStep === 1 && (
        <motion.div
          key="step1"
          variants={stepVariants}
          initial="enter"
          animate="center"
          exit="exit"
          custom={1}
          transition={{ duration: 0.2 }}
          className="space-y-3 sm:space-y-4"
        >
          <div className="text-center mb-3 sm:mb-4">
            <h3 className="text-base sm:text-lg font-semibold text-text">
              What&apos;s your email?
            </h3>
            <p className="text-xs sm:text-sm text-text-light mt-1">
              We&apos;ll use this to create your account
            </p>
          </div>

          <Input
            {...register('email')}
            label="Email Address"
            type="email"
            placeholder="you@example.com"
            error={errors.email?.message}
            leftIcon={
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"
                />
              </svg>
            }
            fullWidth
            autoComplete="email"
            autoFocus
          />

          <Button
            type="button"
            onClick={handleNext}
            variant="primary"
            size="lg"
            fullWidth
            className="btn-gradient"
          >
            Continue
          </Button>
        </motion.div>
      )}

      {/* Step 2: Password */}
      {currentStep === 2 && (
        <motion.div
          key="step2"
          variants={stepVariants}
          initial="enter"
          animate="center"
          exit="exit"
          custom={1}
          transition={{ duration: 0.2 }}
          className="space-y-3 sm:space-y-4"
        >
          <div className="text-center mb-3 sm:mb-4">
            <h3 className="text-base sm:text-lg font-semibold text-text">
              Create a password
            </h3>
            <p className="text-xs sm:text-sm text-text-light mt-1">
              Make it strong and memorable
            </p>
          </div>

          <Input
            {...register('password')}
            label="Password"
            type={showPassword ? 'text' : 'password'}
            placeholder="At least 8 characters"
            error={errors.password?.message}
            hint="Include uppercase, lowercase, and a number"
            leftIcon={
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            }
            rightIcon={
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-text-light hover:text-text transition-colors"
                tabIndex={-1}
              >
                {showPassword ? (
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                    />
                  </svg>
                ) : (
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                )}
              </button>
            }
            fullWidth
            autoComplete="new-password"
            autoFocus
          />

          <Input
            {...register('confirmPassword')}
            label="Confirm Password"
            type={showConfirmPassword ? 'text' : 'password'}
            placeholder="Re-enter your password"
            error={errors.confirmPassword?.message}
            leftIcon={
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            }
            rightIcon={
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="text-text-light hover:text-text transition-colors"
                tabIndex={-1}
              >
                {showConfirmPassword ? (
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                    />
                  </svg>
                ) : (
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                )}
              </button>
            }
            fullWidth
            autoComplete="new-password"
          />

          <div className="flex gap-2 sm:gap-3">
            <Button
              type="button"
              onClick={handleBack}
              variant="outline"
              size="lg"
              className="flex-1"
            >
              Back
            </Button>
            <Button
              type="button"
              onClick={handleNext}
              variant="primary"
              size="lg"
              className="flex-1 btn-gradient"
            >
              Continue
            </Button>
          </div>
        </motion.div>
      )}

      {/* Step 3: Username */}
      {currentStep === 3 && (
        <motion.div
          key="step3"
          variants={stepVariants}
          initial="enter"
          animate="center"
          exit="exit"
          custom={1}
          transition={{ duration: 0.2 }}
          className="space-y-3 sm:space-y-4"
        >
          <div className="text-center mb-3 sm:mb-4">
            <h3 className="text-base sm:text-lg font-semibold text-text">
              Choose your username
            </h3>
            <p className="text-xs sm:text-sm text-text-light mt-1">
              This will be your unique Whispa URL
            </p>
          </div>

          <Input
            {...register('username')}
            label="Username"
            placeholder="johndoe"
            error={errors.username?.message}
            hint={
              usernameToCheck && !errors.username ? (
                <div className="flex items-center gap-1 mt-1">
                  {isCheckingUsername ? (
                    <>
                      <svg
                        className="w-3 h-3 animate-spin text-text-light"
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
                      <span className="text-xs text-text-light">
                        Checking...
                      </span>
                    </>
                  ) : usernameCheck?.available ? (
                    <>
                      <svg
                        className="w-3 h-3 text-green-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span className="text-xs text-green-600">
                        {usernameCheck.message}
                      </span>
                    </>
                  ) : usernameCheck && !usernameCheck.available ? (
                    <>
                      <svg
                        className="w-3 h-3 text-red-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                      <span className="text-xs text-red-600">
                        {usernameCheck.message}
                      </span>
                    </>
                  ) : null}
                </div>
              ) : (
                `Your link will be: whispa.me/${
                  getValues('username') || 'username'
                }`
              )
            }
            leftIcon={
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            }
            rightIcon={
              usernameToCheck && !errors.username ? (
                isCheckingUsername ? (
                  <svg
                    className="w-4 h-4 animate-spin text-text-light"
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
                ) : usernameCheck?.available ? (
                  <svg
                    className="w-5 h-5 text-green-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                ) : (
                  <svg
                    className="w-5 h-5 text-red-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                )
              ) : undefined
            }
            fullWidth
            autoComplete="username"
            autoFocus
          />

          <div className="flex gap-2 sm:gap-3">
            <Button
              type="button"
              onClick={handleBack}
              variant="outline"
              size="lg"
              className="flex-1"
            >
              Back
            </Button>
            <Button
              type="button"
              onClick={handleNext}
              variant="primary"
              size="lg"
              className="flex-1 btn-gradient"
            >
              Continue
            </Button>
          </div>
        </motion.div>
      )}

      {/* Step 4: Name */}
      {currentStep === 4 && (
        <motion.div
          key="step4"
          variants={stepVariants}
          initial="enter"
          animate="center"
          exit="exit"
          custom={1}
          transition={{ duration: 0.2 }}
          className="space-y-3 sm:space-y-4"
        >
          <div className="text-center mb-3 sm:mb-4">
            <h3 className="text-base sm:text-lg font-semibold text-text">
              What&apos;s your name?
            </h3>
            <p className="text-xs sm:text-sm text-text-light mt-1">
              Last step! Help others recognize you
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:gap-3">
            <Input
              {...register('firstName')}
              label="First Name"
              placeholder="John"
              error={errors.firstName?.message}
              fullWidth
              autoComplete="given-name"
              autoFocus
            />
            <Input
              {...register('lastName')}
              label="Last Name"
              placeholder="Doe"
              error={errors.lastName?.message}
              fullWidth
              autoComplete="family-name"
            />
          </div>

          <div className="flex gap-2 sm:gap-3">
            <Button
              type="button"
              onClick={handleBack}
              variant="outline"
              size="lg"
              className="flex-1"
            >
              Back
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="flex-1 btn-gradient"
              isLoading={isLoading}
            >
              Create Account
            </Button>
          </div>
        </motion.div>
      )}

      {/* Switch to Login */}
      {onSwitchToLogin && (
        <div className="text-center pt-1 sm:pt-2">
          <p className="text-xs sm:text-sm text-text-light">
            Already have an account?{' '}
            <button
              type="button"
              onClick={onSwitchToLogin}
              className="text-primary hover:text-primary-600 font-semibold transition-colors"
            >
              Log in
            </button>
          </p>
        </div>
      )}
    </form>
  );
};
