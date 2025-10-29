/**
 * Hero Section Component
 * Two-column layout with heading, subtext, CTAs, and illustration
 */

'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import React from 'react';

interface HeroProps {
  onAuthClick?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onAuthClick }) => {
  const handleCreateClick = () => {
    if (onAuthClick) {
      onAuthClick();
    }
  };

  const handleSeeHowClick = () => {
    document
      .getElementById('how-it-works')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#F9F9FB] via-white to-[#F1EFFF] pt-20 pb-12 sm:pt-24 sm:pb-16 md:pt-28 md:pb-20 lg:pt-32 lg:pb-24">
      {/* Gradient Orbs Background with Animation */}
      <motion.div
        className="absolute top-20 -left-20 w-[400px] h-[400px] bg-primary/10 rounded-full filter blur-[100px] opacity-50"
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.5, 0.6, 0.5],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute bottom-20 -right-20 w-[350px] h-[350px] bg-accent/10 rounded-full filter blur-[100px] opacity-40"
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.4, 0.5, 0.4],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Two-Column Grid - Stacks on Mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-12 lg:gap-16 items-center">
          {/* Left Column - Text Content */}
          <motion.div
            className="space-y-6 md:space-y-8 text-center lg:text-left"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {/* Main Heading */}
            <motion.h1
              className="font-heading font-bold text-text leading-[1.15] text-3xl sm:text-4xl md:text-5xl lg:text-6xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Ask, Listen, and Grow{' '}
              <span className="block mt-2 text-primary">— Anonymously.</span>
            </motion.h1>

            {/* Subtext */}
            <motion.p
              className="text-base sm:text-lg md:text-xl text-text-light leading-relaxed max-w-xl mx-auto lg:mx-0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Whispa lets you collect honest feedback from anyone — while
              keeping it completely anonymous.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start pt-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <motion.button
                onClick={handleCreateClick}
                className="btn-gradient px-6 sm:px-8 py-3 sm:py-4 rounded-button font-semibold text-sm sm:text-base shadow-lg hover:shadow-xl transition-all focus:outline-none focus:ring-4 focus:ring-primary/50"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                Create a Whispa
              </motion.button>
              <motion.button
                onClick={handleSeeHowClick}
                className="px-6 sm:px-8 py-3 sm:py-4 rounded-button font-semibold text-sm sm:text-base border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all focus:outline-none focus:ring-4 focus:ring-primary/50"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                See How It Works
              </motion.button>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              className="flex flex-wrap gap-4 sm:gap-6 justify-center lg:justify-start text-xs sm:text-sm text-text-light pt-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <div className="flex items-center gap-2">
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="font-medium">100% Anonymous</span>
              </div>
              <div className="flex items-center gap-2">
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                >
                  <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                  <path
                    fillRule="evenodd"
                    d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="font-medium whitespace-nowrap">
                  No Sign-up Required
                </span>
              </div>
              <div className="flex items-center gap-2">
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                >
                  <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
                  <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z" />
                </svg>
                <span className="font-medium">Instant Sharing</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Illustration/Visual */}
          <motion.div
            className="relative flex items-center justify-center"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {/* Main Card Container */}
            <motion.div
              className="relative z-10 w-full max-w-xs sm:max-w-sm md:max-w-md mx-auto"
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <div className="bg-white rounded-2xl md:rounded-3xl shadow-xl p-5 sm:p-6 md:p-8 lg:p-10 backdrop-blur-glass border border-gray-100">
                {/* Logo with Better Sizing */}
                <motion.div
                  className="relative w-full aspect-square max-w-[180px] sm:max-w-[200px] md:max-w-[240px] mx-auto mb-4 sm:mb-5 md:mb-6 rounded-xl md:rounded-2xl overflow-hidden shadow-lg ring-2 ring-primary/10"
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <Image
                    src="/logo3.jpeg"
                    alt="Whispa Logo"
                    fill
                    className="object-cover"
                    priority
                  />
                </motion.div>

                {/* Sample Question Bubbles */}
                <motion.div
                  className="space-y-2 sm:space-y-2.5 md:space-y-3"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                >
                  <motion.div
                    className="bg-primary/5 rounded-xl md:rounded-2xl p-2.5 sm:p-3 md:p-4 text-xs sm:text-sm text-text-light border border-primary/10"
                    whileHover={{ scale: 1.02, x: 5 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <span className="font-medium text-primary">💬</span>{' '}
                    &ldquo;What&rsquo;s something I should improve on?&rdquo;
                  </motion.div>
                  <motion.div
                    className="bg-accent/5 rounded-xl md:rounded-2xl p-2.5 sm:p-3 md:p-4 text-xs sm:text-sm text-text-light border border-accent/10 ml-2 sm:ml-3 md:ml-4"
                    whileHover={{ scale: 1.02, x: 5 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <span className="font-medium text-accent">✨</span>{' '}
                    &ldquo;Tell me something you&rsquo;ve always wanted to
                    say...&rdquo;
                  </motion.div>
                  <motion.div
                    className="bg-primary/5 rounded-xl md:rounded-2xl p-2.5 sm:p-3 md:p-4 text-xs sm:text-sm text-text-light border border-primary/10"
                    whileHover={{ scale: 1.02, x: 5 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <span className="font-medium text-primary">🤔</span>{' '}
                    &ldquo;What&rsquo;s your honest first impression?&rdquo;
                  </motion.div>
                </motion.div>

                {/* "Free Forever" Badge */}
                <motion.div
                  className="absolute -top-3 -right-3 bg-gradient-to-r from-primary to-accent text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg"
                  animate={{
                    y: [0, -5, 0],
                    rotate: [-2, 2, -2],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  Free Forever
                </motion.div>
              </div>

              {/* Background Dots Pattern */}
              <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage: `radial-gradient(circle at 2px 2px, #6556FF 1px, transparent 0)`,
                    backgroundSize: '40px 40px',
                  }}
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
