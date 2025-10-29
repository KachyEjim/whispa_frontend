/**
 * Simple Main Page - Whispa
 * NGL-style live preview with scrollable card themes
 * Route: /
 */

'use client';

import { AuthModal } from '@/components/auth';
import { PrivacyModal } from '@/components/board';
import { SharePanel } from '@/components/layout';
import { Button } from '@/components/ui';
import { ToastProvider, useToast } from '@/components/ui/Toast';
import { useCreateBoardMutation, useGenerateShareMutation } from '@/lib/api';
import { useAppSelector } from '@/lib/store';
import type { BoardWithShare } from '@/lib/types';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

// Template questions
const TEMPLATES = [
  { emoji: '💬', text: 'Ask me anything' },
  { emoji: '🤫', text: 'Send me anonymous message' },
  { emoji: '💡', text: 'Give me honest feedback' },
  { emoji: '✨', text: "Tell me something you've always wanted to say" },
  { emoji: '🗣️', text: 'What do you think about me?' },
  { emoji: '❓', text: 'What is your biggest question?' },
  { emoji: '🤔', text: 'What are you unsure about?' },
  { emoji: '🎉', text: 'Share a fun fact about yourself' },
  { emoji: '🚀', text: 'What are your dreams and goals?' },
  { emoji: '🌟', text: 'What inspires you the most?' },
];

// Card Theme Definitions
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

function SimplePageContent() {
  const toast = useToast();
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);

  const [question, setQuestion] = useState('');
  const [selectedTheme, setSelectedTheme] = useState(0);
  const [showTemplates, setShowTemplates] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [pendingQuestion, setPendingQuestion] = useState<string | null>(null);
  const [createdBoard, setCreatedBoard] = useState<BoardWithShare | null>(null);

  const [createBoard, { isLoading: isCreating }] = useCreateBoardMutation();
  const [generateShare, { isLoading: isGenerating }] =
    useGenerateShareMutation();

  const isLoading = isCreating || isGenerating;

  // Handle template selection
  const handleTemplateClick = (template: string) => {
    setQuestion(template);
  };

  // Handle board creation
  const handleCreateBoard = async () => {
    if (!question.trim()) {
      toast.error('Please enter a question');
      return;
    }

    if (!isAuthenticated) {
      setPendingQuestion(question);
      setShowAuthModal(true);
      return;
    }

    // Show privacy modal instead of creating immediately
    setShowPrivacyModal(true);
  };

  // Handle privacy confirmation
  const handlePrivacyConfirm = async (isPublic: boolean) => {
    await createBoardNow(question, isPublic);
    setShowPrivacyModal(false);
  };

  // Create board after authentication
  const createBoardNow = async (
    questionText: string,
    isPublic: boolean = false,
  ) => {
    try {
      const result = await createBoard({
        title: questionText,
        content: '',
        isPublic, // Use selected privacy setting
        allowReplies: true,
      }).unwrap();

      if (result.share) {
        setCreatedBoard(result);
        toast.success('Your Whispa is live!');
      } else {
        const shareResult = await generateShare(result.id).unwrap();
        setCreatedBoard({
          ...result,
          share: shareResult,
        });
        toast.success('Your Whispa is live!');
      }

      setQuestion('');
    } catch (error: unknown) {
      console.error('Failed to create board:', error);
      const errorMessage =
        error && typeof error === 'object' && 'data' in error
          ? String(
              (error as { data?: { message?: string } }).data?.message ||
                'Failed to create Whispa',
            )
          : 'Failed to create Whispa';
      toast.error(errorMessage);
    }
  };

  // Handle successful authentication
  const handleAuthSuccess = async () => {
    setShowAuthModal(false);

    if (pendingQuestion) {
      await createBoardNow(pendingQuestion);
      setPendingQuestion(null);
    }
  };

  // Handle share panel close
  const handleSharePanelClose = () => {
    setCreatedBoard(null);
  };

  // If showing share panel, render it
  if (createdBoard && createdBoard.share) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="w-full max-w-2xl">
          <SharePanel
            shareUrl={createdBoard.share.publicUrl}
            boardTitle={createdBoard.title}
            selectedTheme={selectedTheme}
            onClose={handleSharePanelClose}
          />
        </div>
      </div>
    );
  }

  const theme = CARD_THEMES[selectedTheme];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-teal-50/30 to-yellow-50/50 relative overflow-hidden">
      {/* Animated Background Shapes - NGL Style */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-20 -left-20 w-96 h-96 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [90, 0, 90],
            opacity: [0.4, 0.6, 0.4],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute bottom-20 -right-20 w-96 h-96 bg-gradient-to-tl from-accent/30 to-secondary/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            y: [0, -50, 0],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-full blur-3xl"
        />
      </div>

      {/* Minimal Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="relative w-8 h-8 rounded-lg overflow-hidden">
              <Image
                src="/logo3.jpeg"
                alt="Whispa"
                fill
                className="object-cover"
                priority
              />
            </div>
            <span className="text-xl font-heading font-bold text-text">
              Whispa
            </span>
          </Link>

          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <span className="text-sm text-text-light hidden sm:inline">
                  @{user?.username}
                </span>
                <Link href="/dashboard">
                  <Button variant="outline" size="sm">
                    Dashboard
                  </Button>
                </Link>
              </>
            ) : (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowAuthModal(true)}
              >
                Login
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-8 relative z-10 overflow-y-auto">
        <div className="max-w-md mx-auto w-full">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-4"
          >
            <h1
              className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold tracking-tight mt-10 sm:mt-20"
              style={{
                background:
                  'linear-gradient(to right, #FF6F3C, #155E75, #FF6F3C)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                backgroundSize: '200% auto',
              }}
            >
              Create Your Whispa
            </h1>
          </motion.div>

          {/* Live Preview Card - Dynamic Themed */}
          <motion.div
            key={selectedTheme}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="space-y-3"
          >
            {/* The Card - Enhanced for Social Sharing */}
            <div className="relative rounded-3xl shadow-2xl overflow-hidden">
              {/* Gradient Border - Theme-based */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${theme.borderGradient} rounded-3xl p-[2px]`}
              >
                <div
                  className={`h-full w-full ${
                    theme.isDark ? 'bg-slate-900' : 'bg-white'
                  } rounded-3xl`}
                />
              </div>

              {/* Card Content */}
              <div className="relative z-10">
                {/* Decorative Corner Accent */}
                <div
                  className={`absolute top-3 right-3 w-12 h-12 bg-gradient-to-br ${theme.headerBg} rounded-full blur-2xl pointer-events-none`}
                />

                {/* Card Header */}
                <div
                  className={`bg-gradient-to-r ${
                    theme.headerBg
                  } px-4 py-3 border-b ${
                    theme.isDark ? 'border-gray-700/50' : 'border-gray-100/50'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`relative w-9 h-9 rounded-xl overflow-hidden ring-2 ${
                        theme.isDark ? 'ring-white/10' : 'ring-primary/20'
                      } shadow-md`}
                    >
                      <Image
                        src="/logo3.jpeg"
                        alt="Whispa"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p
                        className={`text-sm font-bold ${
                          theme.isDark ? 'text-white' : 'text-text'
                        }`}
                      >
                        {isAuthenticated && user
                          ? `@${user.username}`
                          : 'Your Whispa'}
                      </p>
                      <p
                        className={`text-xs font-medium ${
                          theme.isDark ? 'text-gray-400' : 'text-text-lighter'
                        }`}
                      >
                        Anonymous Q&A
                      </p>
                    </div>
                  </div>
                </div>

                {/* Card Body - Editable Live Preview */}
                <div className="relative p-8 min-h-[200px] flex items-center justify-center overflow-hidden">
                  {/* Pattern Background */}
                  {theme.pattern && theme.pattern.type !== 'none' && (
                    <div
                      className="absolute inset-0 opacity-[0.03]"
                      style={{
                        backgroundImage:
                          theme.pattern.type === 'dots'
                            ? `radial-gradient(circle, ${theme.pattern.color} 1px, transparent 1px)`
                            : `linear-gradient(${theme.pattern.color}22 1px, transparent 1px), linear-gradient(90deg, ${theme.pattern.color}22 1px, transparent 1px)`,
                        backgroundSize:
                          theme.pattern.type === 'dots'
                            ? '20px 20px'
                            : '20px 20px',
                      }}
                    />
                  )}

                  {/* Gradient Overlay */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${theme.bodyBg}`}
                  />

                  {/* Placeholder - Shows when empty */}
                  {!question.trim() && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="text-center">
                        <div
                          className={`w-14 h-14 mx-auto mb-3 rounded-2xl bg-gradient-to-br ${theme.headerBg} flex items-center justify-center shadow-lg`}
                        >
                          <span className="text-2xl">💬</span>
                        </div>
                        <p
                          className={`text-sm font-medium ${
                            theme.isDark ? 'text-gray-400' : 'text-text-lighter'
                          }`}
                        >
                          Tap here to type
                        </p>
                        <p
                          className={`text-xs mt-1 ${
                            theme.isDark
                              ? 'text-gray-500'
                              : 'text-text-lighter/60'
                          }`}
                        >
                          This is how it will look
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Decorative Quotes - Appear with Text */}
                  {question.trim() && (
                    <>
                      <div
                        className={`absolute top-4 left-4 text-4xl ${theme.quotesColor} ${theme.font} leading-none pointer-events-none`}
                      >
                        &ldquo;
                      </div>
                      <div
                        className={`absolute bottom-4 right-4 text-4xl ${theme.quotesColor} ${theme.font} leading-none pointer-events-none`}
                      >
                        &rdquo;
                      </div>
                    </>
                  )}

                  {/* The Actual Editable Text */}
                  <textarea
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder=""
                    maxLength={200}
                    className={`relative z-10 w-full h-full p-0 text-xl sm:text-2xl ${theme.font} font-bold leading-snug text-center bg-transparent border-none outline-none resize-none cursor-text focus:outline-none focus:ring-0 selection:bg-primary/20`}
                    style={{
                      color: theme.textColor,
                      caretColor: theme.accent,
                      textShadow: theme.textShadow,
                    }}
                  />

                  {/* Character Counter */}
                  <div
                    className={`absolute bottom-2 right-2 text-xs font-semibold px-2 py-1 rounded-full backdrop-blur-sm pointer-events-none z-20 shadow-sm ${
                      theme.isDark
                        ? 'text-gray-400 bg-gray-800/90 border border-gray-700'
                        : 'text-text-lighter/70 bg-white/90 border border-gray-100'
                    }`}
                  >
                    {question.length}/200
                  </div>
                </div>

                {/* Card Footer - Branded Watermark */}
                <div
                  className={`px-4 py-2.5 bg-gradient-to-r ${
                    theme.footerBg
                  } border-t ${
                    theme.isDark ? 'border-gray-700/50' : 'border-gray-100/50'
                  }`}
                >
                  <div className="flex items-center justify-center gap-1.5 opacity-60">
                    <div className="relative w-4 h-4 rounded overflow-hidden">
                      <Image
                        src="/logo3.jpeg"
                        alt="Whispa"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <span
                      className={`text-xs font-bold ${
                        theme.isDark ? 'text-gray-400' : 'text-text-lighter'
                      }`}
                    >
                      whispa.com
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Template Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowTemplates(!showTemplates)}
                className="w-full flex items-center justify-between px-4 py-2.5 text-sm bg-white hover:bg-primary/5 border border-gray-200 hover:border-primary/30 rounded-xl transition-all shadow-sm hover:shadow-md font-medium text-text-light"
              >
                <span className="text-xs">Quick templates</span>
                <svg
                  className={`w-4 h-4 transition-transform ${
                    showTemplates ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {showTemplates && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute z-20 w-full mt-2 bg-white border border-gray-200 rounded-xl shadow-xl overflow-hidden"
                >
                  {TEMPLATES.map((template, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        handleTemplateClick(template.text);
                        setShowTemplates(false);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-3 text-xs hover:bg-primary/5 transition-colors border-b border-gray-100 last:border-0"
                    >
                      <span className="text-lg">{template.emoji}</span>
                      <span className="text-text font-medium text-left flex-1">
                        {template.text}
                      </span>
                    </button>
                  ))}
                </motion.div>
              )}
            </div>

            {/* Theme Selector with Navigation - Above Button */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="mt-3"
            >
              <p className="text-xs text-text-light mb-3 text-center font-medium">
                Personalize your card:
              </p>
              <div className="relative">
                {/* Left Arrow */}
                <button
                  onClick={() => {
                    const container = document.getElementById(
                      'theme-scroll-container',
                    );
                    if (container) container.scrollLeft -= 120;
                    setSelectedTheme((prev) =>
                      prev > 0 ? prev - 1 : CARD_THEMES.length - 1,
                    );
                  }}
                  className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/95 hover:bg-white shadow-lg rounded-full p-2 border border-gray-200 hover:border-primary/30 transition-all"
                  aria-label="Previous theme"
                >
                  <svg
                    className="w-4 h-4 text-text"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                </button>

                {/* Scrollable Theme Pills */}
                <div
                  id="theme-scroll-container"
                  className="flex gap-2 overflow-x-auto pb-2 px-10 snap-x snap-mandatory scrollbar-hide scroll-smooth"
                >
                  {CARD_THEMES.map((themeOption, index) => (
                    <button
                      key={themeOption.id}
                      onClick={() => setSelectedTheme(index)}
                      className={`
                        flex-shrink-0 px-4 py-2 rounded-full text-xs font-bold transition-all snap-center
                        ${
                          selectedTheme === index
                            ? 'bg-gradient-to-r from-primary to-accent text-white shadow-lg scale-105'
                            : 'bg-white text-text-light border border-gray-200 hover:border-primary/30 hover:shadow-md'
                        }
                      `}
                    >
                      {themeOption.name}
                    </button>
                  ))}
                </div>

                {/* Right Arrow */}
                <button
                  onClick={() => {
                    const container = document.getElementById(
                      'theme-scroll-container',
                    );
                    if (container) container.scrollLeft += 120;
                    setSelectedTheme((prev) =>
                      prev < CARD_THEMES.length - 1 ? prev + 1 : 0,
                    );
                  }}
                  className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/95 hover:bg-white shadow-lg rounded-full p-2 border border-gray-200 hover:border-primary/30 transition-all"
                  aria-label="Next theme"
                >
                  <svg
                    className="w-4 h-4 text-text"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              </div>
            </motion.div>

            {/* Create Button - Compact CTA */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleCreateBoard}
              disabled={isLoading || !question.trim()}
              className="btn-gradient w-full px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg hover:shadow-2xl transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 focus:outline-none focus:ring-4 focus:ring-primary/30 mt-4"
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
                <span className="flex items-center justify-center gap-2">
                  Get Your Link
                  <span className="text-lg">→</span>
                </span>
              )}
            </motion.button>
          </motion.div>

          {/* Footer Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-center space-y-1.5 mt-4"
          >
            <p className="text-xs text-text-light">
              Already have a Whispa?{' '}
              <Link
                href="/dashboard"
                className="text-primary hover:text-primary-600 font-semibold"
              >
                Dashboard
              </Link>
            </p>
            <p className="text-xs text-text-lighter">
              <Link
                href="/landing"
                className="text-primary/80 hover:text-primary"
              >
                Learn more
              </Link>
            </p>
          </motion.div>
        </div>
      </main>

      {/* Auth Modal */}
      {showAuthModal && (
        <AuthModal
          isOpen={showAuthModal}
          onClose={() => {
            setShowAuthModal(false);
            setPendingQuestion(null);
          }}
          onSuccess={handleAuthSuccess}
          defaultTab="login"
          title="Sign in to get your link"
          description="Create an account or log in to share your Whispa."
        />
      )}

      {/* Privacy Modal */}
      {showPrivacyModal && (
        <PrivacyModal
          isOpen={showPrivacyModal}
          onClose={() => setShowPrivacyModal(false)}
          onConfirm={handlePrivacyConfirm}
          boardTitle={question}
          isLoading={isLoading}
        />
      )}
    </div>
  );
}

export default function SimplePage() {
  return (
    <ToastProvider>
      <SimplePageContent />
    </ToastProvider>
  );
}
