/**
 * Simple Main Page - Whispa
 * NGL-style live preview card experience
 * Route: /
 */

'use client';

import { AuthModal } from '@/components/auth';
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
  { emoji: '🤫', text: 'Send me anonymous questions' },
  { emoji: '💡', text: 'Give me honest feedback' },
  { emoji: '✨', text: "Tell me something you've always wanted to say" },
];

// Card Theme Definitions
interface CardTheme {
  id: string;
  name: string;
  gradient: string;
  borderGradient: string;
  headerBg: string;
  bodyBg: string;
  textColor: string;
  textShadow: string;
  font: string;
  pattern?: {
    type: 'dots' | 'waves' | 'grid' | 'none';
    color: string;
  };
  quotesColor: string;
  accent: string;
  footerBg: string;
}

const CARD_THEMES: CardTheme[] = [
  {
    id: 'whispa-classic',
    name: 'Whispa Classic',
    gradient: 'from-orange-50 via-teal-50/30 to-yellow-50/50',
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
  },
  {
    id: 'midnight-dark',
    name: 'Midnight',
    gradient: 'from-slate-900 via-slate-800 to-slate-900',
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
  },
  {
    id: 'ocean-wave',
    name: 'Ocean Wave',
    gradient: 'from-cyan-50 via-blue-50 to-indigo-50',
    borderGradient: 'from-cyan-400 via-blue-500 to-indigo-500',
    headerBg: 'from-cyan-400/10 via-blue-500/5 to-transparent',
    bodyBg: 'from-cyan-400/5 via-transparent to-blue-500/5',
    textColor: '#0c4a6e',
    textShadow: '0 1px 3px rgba(6, 182, 212, 0.3)',
    font: 'font-sans',
    pattern: { type: 'waves', color: '#06b6d4' },
    quotesColor: 'text-cyan-400/20',
    accent: '#06b6d4',
    footerBg: 'from-cyan-50/50 to-transparent',
  },
  {
    id: 'sunset-glow',
    name: 'Sunset Glow',
    gradient: 'from-rose-100 via-orange-50 to-amber-100',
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
  },
  {
    id: 'forest-green',
    name: 'Forest',
    gradient: 'from-emerald-50 via-green-50 to-teal-50',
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
  },
  {
    id: 'neon-cyber',
    name: 'Neon Cyber',
    gradient: 'from-gray-900 via-purple-900/50 to-gray-900',
    borderGradient: 'from-fuchsia-500 via-cyan-400 to-fuchsia-500',
    headerBg: 'from-fuchsia-500/20 via-cyan-400/10 to-transparent',
    bodyBg: 'from-fuchsia-500/10 via-transparent to-cyan-400/10',
    textColor: '#ffffff',
    textShadow: '0 0 20px rgba(217, 70, 239, 0.6), 0 0 40px rgba(34, 211, 238, 0.4)',
    font: 'font-heading',
    pattern: { type: 'grid', color: '#d946ef' },
    quotesColor: 'text-fuchsia-400/30',
    accent: '#d946ef',
    footerBg: 'from-gray-900/50 to-transparent',
  },
];

function SimplePageContent() {
  const toast = useToast();
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);

  const [question, setQuestion] = useState('');
  const [selectedTheme, setSelectedTheme] = useState(0); // Index of selected theme
  const [showAuthModal, setShowAuthModal] = useState(false);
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

    await createBoardNow(question);
  };

  // Create board after authentication
  const createBoardNow = async (questionText: string) => {
    try {
      const result = await createBoard({
        title: questionText,
        content: '',
        isPublic: true,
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
            onClose={handleSharePanelClose}
          />
        </div>
      </div>
    );
  }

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
      <main className="h-[calc(100vh-4rem)] flex items-center justify-center px-4 relative z-10 overflow-hidden">
        <div className="max-w-md mx-auto w-full">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-5"
          >
            <h1
              className="text-2xl sm:text-3xl font-heading font-bold tracking-tight"
              style={{
                background:
                  'linear-gradient(to right, #FF6F3C, #155E75, #FF6F3C)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Create Your Whispa
            </h1>
          </motion.div>

          {/* Theme Selector - Scrollable Pills */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mb-3"
          >
            <p className="text-xs text-text-light mb-2 text-center font-medium">
              Choose your style:
            </p>
            <div className="flex gap-2 overflow-x-auto pb-2 px-1 snap-x snap-mandatory scrollbar-hide">
              {CARD_THEMES.map((theme, index) => (
                <button
                  key={theme.id}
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
                  {theme.name}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Live Preview Card - Dynamic Themed */}
          <motion.div
            key={selectedTheme} // Re-animate on theme change
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="space-y-3"
          >
            {(() => {
              const theme = CARD_THEMES[selectedTheme];
              const isDark = theme.id.includes('dark') || theme.id.includes('cyber') || theme.id === 'midnight-dark';
              
              return (
                <>
                  {/* The Card - Enhanced for Social Sharing */}
                  <div className="relative rounded-3xl shadow-2xl overflow-hidden">
                    {/* Gradient Border - Theme-based */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${theme.borderGradient} rounded-3xl p-[2px]`}>
                      <div className={`h-full w-full ${isDark ? 'bg-slate-900' : 'bg-white'} rounded-3xl`} />
                    </div>

                    {/* Card Content */}
                    <div className="relative z-10">
                      {/* Decorative Corner Accent */}
                      <div className={`absolute top-3 right-3 w-12 h-12 bg-gradient-to-br ${theme.headerBg} rounded-full blur-2xl pointer-events-none`} />
                      
                      {/* Card Header */}
                      <div className={`bg-gradient-to-r ${theme.headerBg} px-4 py-3 border-b ${isDark ? 'border-gray-700/50' : 'border-gray-100/50'}`}>
                        <div className="flex items-center gap-2.5">
                          <div className={`relative w-9 h-9 rounded-xl overflow-hidden ring-2 ${isDark ? 'ring-white/10' : 'ring-primary/20'} shadow-md`}>
                            <Image
                              src="/logo3.jpeg"
                              alt="Whispa"
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <p className={`text-sm font-bold ${isDark ? 'text-white' : 'text-text'}`}>
                              {isAuthenticated && user
                                ? `@${user.username}`
                                : 'Your Whispa'}
                            </p>
                            <p className={`text-xs font-medium ${isDark ? 'text-gray-400' : 'text-text-lighter'}`}>
                              Anonymous Q&A
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Card Body - Editable Live Preview */}
                      <div className="relative p-8 min-h-[220px] flex items-center justify-center overflow-hidden">
                        {/* Pattern Background */}
                        {theme.pattern && theme.pattern.type !== 'none' && (
                          <div 
                            className="absolute inset-0 opacity-[0.03]"
                            style={{
                              backgroundImage:
                                theme.pattern.type === 'dots'
                                  ? `radial-gradient(circle, ${theme.pattern.color} 1px, transparent 1px)`
                                  : theme.pattern.type === 'grid'
                                  ? `linear-gradient(${theme.pattern.color}22 1px, transparent 1px), linear-gradient(90deg, ${theme.pattern.color}22 1px, transparent 1px)`
                                  : 'none',
                              backgroundSize:
                                theme.pattern.type === 'dots'
                                  ? '20px 20px'
                                  : theme.pattern.type === 'grid'
                                  ? '20px 20px'
                                  : 'auto',
                            }}
                          />
                        )}
                        
                        {/* Gradient Overlay */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${theme.bodyBg}`} />

                        {/* Placeholder - Shows when empty */}
                        {!question.trim() && (
                          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="text-center">
                              <div className={`w-16 h-16 mx-auto mb-3 rounded-2xl bg-gradient-to-br ${theme.headerBg} flex items-center justify-center shadow-lg`}>
                                <span className="text-3xl">💬</span>
                              </div>
                              <p className={`text-base font-medium ${isDark ? 'text-gray-400' : 'text-text-lighter'}`}>
                                Tap here to type
                              </p>
                              <p className={`text-xs mt-1.5 ${isDark ? 'text-gray-500' : 'text-text-lighter/60'}`}>
                                Your question will appear beautifully
                              </p>
                            </div>
                          </div>
                        )}

                        {/* Decorative Quotes - Appear with Text */}
                        {question.trim() && (
                          <>
                            <div className={`absolute top-4 left-4 text-5xl ${theme.quotesColor} ${theme.font} leading-none pointer-events-none`}>
                              &ldquo;
                            </div>
                            <div className={`absolute bottom-4 right-4 text-5xl ${theme.quotesColor} ${theme.font} leading-none pointer-events-none`}>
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
                        <div className={`absolute bottom-2.5 right-2.5 text-xs font-semibold px-2.5 py-1 rounded-full backdrop-blur-sm pointer-events-none z-20 shadow-sm ${
                          isDark 
                            ? 'text-gray-400 bg-gray-800/90 border border-gray-700' 
                            : 'text-text-lighter/70 bg-white/90 border border-gray-100'
                        }`}>
                          {question.length}/200
                        </div>
                      </div>

                      {/* Card Footer - Branded Watermark */}
                      <div className={`px-4 py-2.5 bg-gradient-to-r ${theme.footerBg} border-t ${isDark ? 'border-gray-700/50' : 'border-gray-100/50'}`}>
                        <div className="flex items-center justify-center gap-1.5 opacity-60">
                          <div className="relative w-4 h-4 rounded overflow-hidden">
                            <Image
                              src="/logo3.jpeg"
                              alt="Whispa"
                              fill
                              className="object-cover"
                            />
                          </div>
                          <span className={`text-xs font-bold ${isDark ? 'text-gray-400' : 'text-text-lighter'}`}>
                            whispa.com
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              );
            })()}

            {/* Template Buttons - Compact Grid */}
            <div>
                  {!question.trim() && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="text-center">
                        <div className="w-16 h-16 mx-auto mb-3 rounded-2xl bg-gradient-to-br from-primary/10 via-accent/5 to-secondary/10 flex items-center justify-center shadow-lg">
                          <span className="text-3xl">💬</span>
                        </div>
                        <p className="text-base text-text-lighter font-medium">
                          Tap here to type
                        </p>
                        <p className="text-xs text-text-lighter/60 mt-1.5">
                          Your question will appear beautifully
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Decorative Quotes - Appear with Text */}
                  {question.trim() && (
                    <>
                      <div className="absolute top-4 left-4 text-5xl text-primary/10 font-heading leading-none pointer-events-none">&ldquo;</div>
                      <div className="absolute bottom-4 right-4 text-5xl text-accent/10 font-heading leading-none pointer-events-none">&rdquo;</div>
                    </>
                  )}

                  {/* The Actual Editable Text - Card IS the input */}
                  <textarea
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder=""
                    maxLength={200}
                    className="relative z-10 w-full h-full p-0 text-xl sm:text-2xl font-heading font-bold text-text leading-snug text-center bg-transparent border-none outline-none resize-none cursor-text focus:outline-none focus:ring-0 selection:bg-primary/20"
                    style={{
                      caretColor: '#FF6F3C',
                      textShadow: '0 1px 2px rgba(0, 0, 0, 0.05)',
                    }}
                  />

                  {/* Character Counter - Styled */}
                  <div className="absolute bottom-2.5 right-2.5 text-xs text-text-lighter/70 font-semibold bg-white/90 px-2.5 py-1 rounded-full backdrop-blur-sm pointer-events-none z-20 shadow-sm border border-gray-100">
                    {question.length}/200
                  </div>
                </div>

                {/* Card Footer - Branded Watermark */}
                <div className="px-4 py-2.5 bg-gradient-to-r from-gray-50/50 to-transparent border-t border-gray-100/50">
                  <div className="flex items-center justify-center gap-1.5 opacity-60">
                    <div className="relative w-4 h-4 rounded overflow-hidden">
                      <Image
                        src="/logo3.jpeg"
                        alt="Whispa"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <span className="text-xs font-bold text-text-lighter">whispa.com</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Template Buttons - Compact Grid */}
            <div>
              <p className="text-xs text-text-light mb-2 text-center font-medium">
                Quick templates:
              </p>
              <div className="grid grid-cols-2 gap-2">
                {TEMPLATES.map((template, idx) => (
                  <motion.button
                    key={idx}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleTemplateClick(template.text)}
                    className="flex items-center justify-center gap-2 px-2.5 py-2.5 text-xs bg-white hover:bg-primary/5 border border-gray-200 hover:border-primary/30 rounded-xl transition-all shadow-sm hover:shadow-md"
                  >
                    <span className="text-base">{template.emoji}</span>
                    <span className="text-text font-medium text-left flex-1 leading-tight">
                      {template.text.split(' ').slice(0, 3).join(' ')}
                      {template.text.split(' ').length > 3 ? '...' : ''}
                    </span>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Create Button - Large CTA */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleCreateBoard}
              disabled={isLoading || !question.trim()}
              className="btn-gradient w-full px-6 py-3.5 rounded-xl font-bold text-base shadow-lg hover:shadow-2xl transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 focus:outline-none focus:ring-4 focus:ring-primary/30"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg
                    className="animate-spin h-5 w-5"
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
