'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (isPublic: boolean) => void;
  boardTitle: string;
  isLoading?: boolean;
}

export function PrivacyModal({
  isOpen,
  onClose,
  onConfirm,
  boardTitle,
  isLoading = false,
}: PrivacyModalProps) {
  const [isPublic, setIsPublic] = useState(false);

  const handleConfirm = () => {
    onConfirm(isPublic);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <div className="fixed inset-0 flex items-end sm:items-center justify-center z-50 p-0 sm:p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-t-3xl sm:rounded-2xl shadow-2xl w-full sm:max-w-md max-h-[90vh] overflow-y-auto"
            >
              {/* Mobile Handle */}
              <div className="sm:hidden flex justify-center pt-3 pb-2">
                <div className="w-12 h-1 bg-gray-300 rounded-full" />
              </div>

              <div className="p-5 sm:p-6 space-y-5">
                {/* Icon */}
                <div className="flex justify-center">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <svg
                      className="w-7 h-7 sm:w-8 sm:h-8 text-primary"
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
                  </div>
                </div>

                {/* Title */}
                <div className="text-center">
                  <h2 className="text-xl sm:text-2xl font-heading font-bold text-text mb-1.5">
                    Privacy Settings
                  </h2>
                  <p className="text-sm text-text-light">
                    Choose who can see your Whispa
                  </p>
                </div>

                {/* Board Preview */}
                <div className="bg-gray-50 rounded-xl p-3.5 border border-gray-100">
                  <p className="text-xs text-text-lighter mb-1.5">
                    Your question:
                  </p>
                  <p className="text-sm font-medium text-text line-clamp-2">
                    {boardTitle}
                  </p>
                </div>

                {/* Privacy Toggle */}
                <div className="space-y-3">
                  {/* Private Option */}
                  <button
                    onClick={() => setIsPublic(false)}
                    className={`w-full p-3.5 rounded-xl border-2 transition-all text-left ${
                      !isPublic
                        ? 'border-primary bg-primary/5'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-5 h-5 rounded-full border-2 mt-0.5 flex-shrink-0 flex items-center justify-center ${
                          !isPublic
                            ? 'border-primary bg-primary'
                            : 'border-gray-300'
                        }`}
                      >
                        {!isPublic && (
                          <svg
                            className="w-3 h-3 text-white"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <svg
                            className="w-4 h-4 text-text flex-shrink-0"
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
                          <span className="font-bold text-text text-sm">
                            Private (Recommended)
                          </span>
                        </div>
                        <p className="text-xs text-text-light leading-relaxed">
                          Only people with the link can access
                        </p>
                      </div>
                    </div>
                  </button>

                  {/* Public Option */}
                  <button
                    onClick={() => setIsPublic(true)}
                    className={`w-full p-3.5 rounded-xl border-2 transition-all text-left ${
                      isPublic
                        ? 'border-primary bg-primary/5'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-5 h-5 rounded-full border-2 mt-0.5 flex-shrink-0 flex items-center justify-center ${
                          isPublic
                            ? 'border-primary bg-primary'
                            : 'border-gray-300'
                        }`}
                      >
                        {isPublic && (
                          <svg
                            className="w-3 h-3 text-white"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <svg
                            className="w-4 h-4 text-text flex-shrink-0"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                          <span className="font-bold text-text text-sm">
                            Public
                          </span>
                        </div>
                        <p className="text-xs text-text-light leading-relaxed">
                          May appear in search results
                        </p>
                      </div>
                    </div>
                  </button>
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-2">
                  <button
                    onClick={onClose}
                    disabled={isLoading}
                    className="flex-1 px-4 py-3 rounded-xl border-2 border-gray-200 font-bold text-text text-sm hover:bg-gray-50 transition-colors disabled:opacity-50 active:scale-95"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleConfirm}
                    disabled={isLoading}
                    className="flex-1 px-4 py-3 rounded-xl btn-gradient font-bold text-white text-sm shadow-lg hover:shadow-xl transition-all disabled:opacity-50 active:scale-95"
                  >
                    {isLoading ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg
                          className="animate-spin h-4 w-4"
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
                        Creating...
                      </span>
                    ) : (
                      'Create Whispa'
                    )}
                  </button>
                </div>

                {/* Info Note */}
                <p className="text-xs text-text-lighter text-center leading-relaxed">
                  💡 You can change this setting anytime
                </p>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
