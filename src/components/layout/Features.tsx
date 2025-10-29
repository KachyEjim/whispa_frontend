/**
 * Features Section Component
 * Highlights key platform features
 */

'use client';

import { motion } from 'framer-motion';
import React from 'react';

const features = [
  {
    icon: (
      <svg
        className="w-12 h-12 sm:w-14 sm:h-14"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
        <path d="M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    ),
    title: 'Create your Whispa',
    description:
      'Set up your personalized question board in seconds. Customize your prompt and make it uniquely yours — no sign-up required to start.',
    gradient: 'from-purple-500 to-indigo-600',
  },
  {
    icon: (
      <svg
        className="w-12 h-12 sm:w-14 sm:h-14"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z" />
      </svg>
    ),
    title: 'Share your link',
    description:
      "Get your unique Whispa link instantly. Share it anywhere — social media, messaging apps, or email. One click and you're live.",
    gradient: 'from-blue-500 to-cyan-600',
  },
  {
    icon: (
      <svg
        className="w-12 h-12 sm:w-14 sm:h-14"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z" />
        <circle cx="12" cy="10" r="1.5" />
        <circle cx="8" cy="10" r="1.5" />
        <circle cx="16" cy="10" r="1.5" />
      </svg>
    ),
    title: 'Get honest feedback',
    description:
      'Receive completely anonymous responses from anyone. No registration needed to reply. Your audience can be brutally honest without fear.',
    gradient: 'from-pink-500 to-rose-600',
  },
];

export const Features: React.FC = () => {
  return (
    <section
      id="features"
      className="py-16 md:py-20 lg:py-24 bg-background scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center space-y-3 sm:space-y-4 mb-12 sm:mb-16 md:mb-20">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-text">
            Why Whispa?
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-text-light max-w-2xl mx-auto">
            Everything you need for honest, anonymous conversations
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true, margin: '-100px' }}
              className="card-lift group bg-white border border-gray-100 rounded-2xl p-8 sm:p-10 text-center hover:border-primary/30 transition-all duration-300"
            >
              {/* Icon */}
              <div
                className={`inline-flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br ${feature.gradient} rounded-2xl mb-6 text-white group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg group-hover:shadow-xl`}
              >
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-text mb-4">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-sm sm:text-base text-text-light leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
