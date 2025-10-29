/**
 * Share Panel Component
 * Shows shareable link after board creation
 */

'use client';

import { Card, CardBody } from '@/components/ui';
import { useToast } from '@/components/ui/Toast';
import { motion } from 'framer-motion';
import React, { useState } from 'react';

// Card Theme Definitions (matching main page)
interface CardTheme {
  id: string;
  name: string;
  borderGradient: string;
  headerBg: string;
  bodyBg: string;
  textColor: string;
  textShadow: string;
  font: string;
  pattern?: {
    type: 'dots' | 'grid' | 'none';
    color: string;
  };
  quotesColor: string;
  accent: string;
  footerBg: string;
  isDark: boolean;
}

const CARD_THEMES: CardTheme[] = [
  {
    id: 'whispa-classic',
    name: 'Whispa Classic',
    borderGradient: 'from-primary via-accent to-secondary',
    headerBg: 'from-primary/5 via-accent/3 to-transparent',
    bodyBg: 'from-primary/[0.02] via-transparent to-accent/[0.02]',
    textColor: '#1a1a1a',
    textShadow: '0 1px 2px rgba(0, 0, 0, 0.05)',
    font: 'font-heading',
    pattern: { type: 'dots', color: '#FF6F3C' },
    quotesColor: 'text-primary/10',
    accent: '#FF6F3C',
    footerBg: 'from-gray-50/50 to-transparent',
    isDark: false,
  },
  {
    id: 'midnight-dark',
    name: 'Midnight',
    borderGradient: 'from-purple-500 via-pink-500 to-purple-500',
    headerBg: 'from-purple-500/10 via-pink-500/5 to-transparent',
    bodyBg: 'from-purple-500/5 via-transparent to-pink-500/5',
    textColor: '#ffffff',
    textShadow: '0 2px 8px rgba(168, 85, 247, 0.4)',
    font: 'font-heading',
    pattern: { type: 'grid', color: '#a855f7' },
    quotesColor: 'text-purple-400/20',
    accent: '#a855f7',
    footerBg: 'from-slate-800/50 to-transparent',
    isDark: true,
  },
  {
    id: 'ocean-wave',
    name: 'Ocean Wave',
    borderGradient: 'from-cyan-400 via-blue-500 to-indigo-500',
    headerBg: 'from-cyan-400/10 via-blue-500/5 to-transparent',
    bodyBg: 'from-cyan-400/5 via-transparent to-blue-500/5',
    textColor: '#0c4a6e',
    textShadow: '0 1px 3px rgba(6, 182, 212, 0.3)',
    font: 'font-sans',
    pattern: { type: 'dots', color: '#06b6d4' },
    quotesColor: 'text-cyan-400/20',
    accent: '#06b6d4',
    footerBg: 'from-cyan-50/50 to-transparent',
    isDark: false,
  },
  {
    id: 'sunset-glow',
    name: 'Sunset Glow',
    borderGradient: 'from-rose-400 via-orange-400 to-amber-400',
    headerBg: 'from-rose-400/10 via-orange-400/5 to-transparent',
    bodyBg: 'from-rose-400/5 via-transparent to-orange-400/5',
    textColor: '#7c2d12',
    textShadow: '0 1px 3px rgba(251, 146, 60, 0.3)',
    font: 'font-heading',
    pattern: { type: 'dots', color: '#fb923c' },
    quotesColor: 'text-orange-400/20',
    accent: '#fb923c',
    footerBg: 'from-orange-50/50 to-transparent',
    isDark: false,
  },
  {
    id: 'forest-green',
    name: 'Forest',
    borderGradient: 'from-emerald-400 via-green-500 to-teal-500',
    headerBg: 'from-emerald-400/10 via-green-500/5 to-transparent',
    bodyBg: 'from-emerald-400/5 via-transparent to-green-500/5',
    textColor: '#064e3b',
    textShadow: '0 1px 3px rgba(16, 185, 129, 0.3)',
    font: 'font-sans',
    pattern: { type: 'dots', color: '#10b981' },
    quotesColor: 'text-emerald-400/20',
    accent: '#10b981',
    footerBg: 'from-emerald-50/50 to-transparent',
    isDark: false,
  },
  {
    id: 'neon-cyber',
    name: 'Neon Cyber',
    borderGradient: 'from-fuchsia-500 via-cyan-400 to-fuchsia-500',
    headerBg: 'from-fuchsia-500/20 via-cyan-400/10 to-transparent',
    bodyBg: 'from-fuchsia-500/10 via-transparent to-cyan-400/10',
    textColor: '#ffffff',
    textShadow:
      '0 0 20px rgba(217, 70, 239, 0.6), 0 0 40px rgba(34, 211, 238, 0.4)',
    font: 'font-heading',
    pattern: { type: 'grid', color: '#d946ef' },
    quotesColor: 'text-fuchsia-400/30',
    accent: '#d946ef',
    footerBg: 'from-gray-900/50 to-transparent',
    isDark: true,
  },
];

interface SharePanelProps {
  shareUrl: string;
  boardTitle: string;
  selectedTheme: number;
  onClose?: () => void;
}

export const SharePanel: React.FC<SharePanelProps> = ({
  shareUrl,
  boardTitle,
  selectedTheme,
  onClose,
}) => {
  const toast = useToast();
  const [copied, setCopied] = useState(false);
  const theme = CARD_THEMES[selectedTheme];

  const handleCopy = async () => {
    try {
      // Try modern clipboard API first
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        toast.success('Link copied to clipboard!');
        setTimeout(() => setCopied(false), 2000);
      } else {
        // Fallback for mobile browsers
        const textArea = document.createElement('textarea');
        textArea.value = shareUrl;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();

        try {
          document.execCommand('copy');
          textArea.remove();
          setCopied(true);
          toast.success('Link copied to clipboard!');
          setTimeout(() => setCopied(false), 2000);
        } catch {
          textArea.remove();
          toast.error('Failed to copy link');
        }
      }
    } catch {
      toast.error('Failed to copy link');
    }
  };

  const handleSocialShare = (platform: string) => {
    const encodedUrl = encodeURIComponent(shareUrl);
    const encodedText = encodeURIComponent(
      `Check out my question on Whispa: ${boardTitle}`,
    );

    const urls: Record<string, string> = {
      twitter: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      whatsapp: `https://wa.me/?text=${encodedText}%20${encodedUrl}`,
      telegram: `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    };

    if (urls[platform]) {
      window.open(urls[platform], '_blank', 'width=600,height=400');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-2xl mx-auto"
    >
      <Card
        variant="elevated"
        className="overflow-hidden rounded-2xl shadow-2xl"
      >
        <div className="bg-gradient-to-r from-primary to-accent p-4 sm:p-6 md:p-8 text-white">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl sm:text-2xl md:text-3xl font-heading font-bold mb-1.5 sm:mb-2"
          >
            🎉 Your Whispa is Ready!
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-sm sm:text-base text-white/90"
          >
            Share it with your audience
          </motion.p>
        </div>

        <CardBody className="space-y-4 sm:space-y-5 p-4 sm:p-6 md:p-8">
          {/* Board Preview */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-2 sm:space-y-3"
          >
            <p className="font-medium text-text text-xs sm:text-sm">
              Board Preview:
            </p>

            {/* Live Card Preview - Show on all devices */}
            <div className="flex items-center justify-center py-6 sm:py-8 px-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl">
              <div
                className={`relative w-full max-w-md overflow-hidden rounded-2xl shadow-2xl ${
                  theme.isDark ? 'bg-gray-900' : 'bg-white'
                }`}
                style={{
                  border: '3px solid transparent',
                  backgroundImage: `linear-gradient(${
                    theme.isDark ? '#1f2937' : '#ffffff'
                  }, ${
                    theme.isDark ? '#1f2937' : '#ffffff'
                  }), linear-gradient(135deg, var(--tw-gradient-stops))`,
                  backgroundOrigin: 'border-box',
                  backgroundClip: 'padding-box, border-box',
                }}
              >
                {/* Border gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${theme.borderGradient} opacity-100 pointer-events-none`}
                  style={{ padding: '3px', borderRadius: '1rem', zIndex: -1 }}
                />

                {/* Pattern */}
                {theme.pattern && theme.pattern.type !== 'none' && (
                  <div
                    className="absolute inset-0 opacity-5 pointer-events-none"
                    style={{
                      backgroundImage:
                        theme.pattern.type === 'dots'
                          ? `radial-gradient(circle, ${theme.pattern.color} 1px, transparent 1px)`
                          : `linear-gradient(${theme.pattern.color} 1px, transparent 1px), linear-gradient(90deg, ${theme.pattern.color} 1px, transparent 1px)`,
                      backgroundSize:
                        theme.pattern.type === 'dots'
                          ? '20px 20px'
                          : '20px 20px',
                    }}
                  />
                )}

                {/* Header */}
                <div className={`p-6 bg-gradient-to-b ${theme.headerBg}`}>
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-xl"
                      style={{ backgroundColor: theme.accent + '20' }}
                    >
                      💭
                    </div>
                    <div className="flex-1">
                      <p
                        className={`text-sm font-medium ${theme.font}`}
                        style={{ color: theme.textColor }}
                      >
                        Whispa Question
                      </p>
                    </div>
                  </div>

                  {/* Question */}
                  <div className="relative">
                    <span
                      className={`absolute -left-2 -top-2 text-6xl ${theme.quotesColor} select-none pointer-events-none ${theme.font}`}
                    >
                      &ldquo;
                    </span>
                    <p
                      className={`text-xl sm:text-2xl leading-relaxed ${theme.font} font-bold px-4`}
                      style={{
                        color: theme.textColor,
                        textShadow: theme.textShadow,
                      }}
                    >
                      {boardTitle}
                    </p>
                    <span
                      className={`absolute -right-2 -bottom-2 text-6xl ${theme.quotesColor} select-none pointer-events-none ${theme.font}`}
                    >
                      &rdquo;
                    </span>
                  </div>
                </div>

                {/* Footer */}
                <div
                  className={`p-4 bg-gradient-to-t ${theme.footerBg} border-t ${
                    theme.isDark ? 'border-gray-700' : 'border-gray-100'
                  }`}
                >
                  <p
                    className="text-xs text-center"
                    style={{
                      color: theme.isDark ? '#9ca3af' : '#6b7280',
                    }}
                  >
                    ✨ Powered by <span className="font-semibold">Whispa</span>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Share URL */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <label className="text-xs sm:text-sm font-medium text-text block mb-2">
              📎 Your Shareable Link
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={shareUrl}
                readOnly
                className="flex-1 px-3 sm:px-4 py-2.5 sm:py-3 bg-white border-2 border-gray-200 focus:border-primary rounded-xl text-xs sm:text-sm text-text font-mono transition-colors overflow-x-auto"
              />
              <button
                onClick={handleCopy}
                className={`btn-gradient px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl font-semibold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all focus:outline-none focus:ring-4 focus:ring-primary/50 active:scale-95 whitespace-nowrap ${
                  copied ? 'opacity-80' : ''
                }`}
              >
                {copied ? (
                  <span className="flex items-center gap-2">
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Copied!
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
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
                        d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                      />
                    </svg>
                    Copy
                  </span>
                )}
              </button>
            </div>
          </motion.div>

          {/* Social Share Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <label className="text-xs sm:text-sm font-medium text-text block mb-2.5 sm:mb-3">
              📱 Share on Social Media
            </label>
            <div className="flex justify-center gap-3">
              <button
                onClick={() => handleSocialShare('twitter')}
                className="flex items-center justify-center w-12 h-12 border-2 border-gray-200 hover:border-primary hover:bg-primary/5 rounded-xl transition-all active:scale-95"
                aria-label="Share on Twitter"
              >
                <svg
                  className="w-5 h-5 text-primary"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                </svg>
              </button>

              <button
                onClick={() => handleSocialShare('facebook')}
                className="flex items-center justify-center w-12 h-12 border-2 border-gray-200 hover:border-primary hover:bg-primary/5 rounded-xl transition-all active:scale-95"
                aria-label="Share on Facebook"
              >
                <svg
                  className="w-5 h-5 text-primary"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </button>

              <button
                onClick={() => handleSocialShare('whatsapp')}
                className="flex items-center justify-center w-12 h-12 border-2 border-gray-200 hover:border-primary hover:bg-primary/5 rounded-xl transition-all active:scale-95"
                aria-label="Share on WhatsApp"
              >
                <svg
                  className="w-5 h-5 text-primary"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
              </button>

              <button
                onClick={() => handleSocialShare('telegram')}
                className="flex items-center justify-center w-12 h-12 border-2 border-gray-200 hover:border-primary hover:bg-primary/5 rounded-xl transition-all active:scale-95"
                aria-label="Share on Telegram"
              >
                <svg
                  className="w-5 h-5 text-primary"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                </svg>
              </button>

              <button
                onClick={() => handleSocialShare('linkedin')}
                className="flex items-center justify-center w-12 h-12 border-2 border-gray-200 hover:border-primary hover:bg-primary/5 rounded-xl transition-all active:scale-95"
                aria-label="Share on LinkedIn"
              >
                <svg
                  className="w-5 h-5 text-primary"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </button>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 pt-2"
          >
            <button
              onClick={onClose}
              className="flex-1 px-4 sm:px-6 py-2.5 sm:py-3 border-2 border-primary text-primary hover:bg-primary hover:text-white rounded-xl font-semibold text-sm transition-all active:scale-95"
            >
              ➕ Create Another
            </button>
            <button
              onClick={() => {
                if (typeof window !== 'undefined') {
                  window.location.href = '/dashboard';
                }
              }}
              className="flex-1 btn-gradient px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl font-semibold text-sm shadow-md hover:shadow-lg transition-all focus:outline-none focus:ring-4 focus:ring-primary/50 active:scale-95"
            >
              📊 View Dashboard
            </button>
          </motion.div>
        </CardBody>
      </Card>
    </motion.div>
  );
};
