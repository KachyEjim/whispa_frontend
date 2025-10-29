/**
 * How It Works Section Component
 * Explains the platform flow
 */

'use client';

import { motion } from 'framer-motion';
import React from 'react';

const steps = [
  {
    number: '1',
    icon: (
      <svg
        className="w-12 h-12 sm:w-14 sm:h-14"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14z" />
        <path d="M12 17c.55 0 1-.45 1-1v-4c0-.55-.45-1-1-1s-1 .45-1 1v4c0 .55.45 1 1 1zm1-9h-2V6h2v2z" />
      </svg>
    ),
    title: 'Create your Whispa',
    description:
      'Sign up and create your question board in 30 seconds. Customize your prompt and make it your own.',
    gradient: 'from-purple-500 to-indigo-600',
  },
  {
    number: '2',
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
      'Get your unique Whispa URL instantly. Share it on social media, messaging apps, or anywhere you like.',
    gradient: 'from-blue-500 to-cyan-600',
  },
  {
    number: '3',
    icon: (
      <svg
        className="w-12 h-12 sm:w-14 sm:h-14"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z" />
        <path d="M7 9h10v2H7zm0 4h7v2H7z" />
      </svg>
    ),
    title: 'Get honest feedback',
    description:
      'Receive completely anonymous responses from anyone. No barriers, no sign-up needed—just pure, honest feedback.',
    gradient: 'from-pink-500 to-rose-600',
  },
];

export const HowItWorks: React.FC = () => {
  return (
    <section
      id="how-it-works"
      className="py-16 md:py-20 lg:py-24 bg-gradient-to-br from-[#F9F9FB] via-white to-[#F1EFFF] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center space-y-3 sm:space-y-4 mb-12 sm:mb-16 md:mb-20">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-text">
            How It Works
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-text-light max-w-2xl mx-auto">
            Start collecting honest feedback in three simple steps
          </p>
        </div>

        {/* Steps Grid */}
        <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12">
          {/* Connection Lines (Desktop Only) */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-1 pointer-events-none">
            <div className="relative h-full max-w-5xl mx-auto px-24">
              <svg className="w-full h-full" preserveAspectRatio="none">
                <defs>
                  <linearGradient
                    id="lineGradient1"
                    x1="0%"
                    y1="0%"
                    x2="50%"
                    y2="0%"
                  >
                    <stop
                      offset="0%"
                      style={{ stopColor: '#8B5CF6', stopOpacity: 0.5 }}
                    />
                    <stop
                      offset="100%"
                      style={{ stopColor: '#3B82F6', stopOpacity: 0.5 }}
                    />
                  </linearGradient>
                  <linearGradient
                    id="lineGradient2"
                    x1="50%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop
                      offset="0%"
                      style={{ stopColor: '#3B82F6', stopOpacity: 0.5 }}
                    />
                    <stop
                      offset="100%"
                      style={{ stopColor: '#EC4899', stopOpacity: 0.5 }}
                    />
                  </linearGradient>
                </defs>
                <line
                  x1="0"
                  y1="50%"
                  x2="50%"
                  y2="50%"
                  stroke="url(#lineGradient1)"
                  strokeWidth="2"
                  strokeDasharray="8,4"
                />
                <line
                  x1="50%"
                  y1="50%"
                  x2="100%"
                  y2="50%"
                  stroke="url(#lineGradient2)"
                  strokeWidth="2"
                  strokeDasharray="8,4"
                />
              </svg>
            </div>
          </div>

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true, margin: '-100px' }}
              className="relative"
            >
              <div className="relative bg-white border-2 border-gray-100 rounded-3xl p-8 sm:p-10 text-center hover:border-primary/30 hover:shadow-2xl transition-all duration-300 group">
                {/* Number Badge */}
                <div
                  className={`absolute -top-4 -right-4 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br ${step.gradient} text-white font-bold flex items-center justify-center text-2xl sm:text-3xl shadow-lg group-hover:scale-110 transition-transform duration-300`}
                >
                  {step.number}
                </div>

                {/* Icon */}
                <div
                  className={`inline-flex items-center justify-center w-24 h-24 sm:w-28 sm:h-28 bg-gradient-to-br ${step.gradient} rounded-3xl mb-6 text-white shadow-xl group-hover:scale-110 group-hover:-rotate-3 transition-all duration-300`}
                >
                  {step.icon}
                </div>

                {/* Title */}
                <h3 className="font-heading text-2xl sm:text-3xl font-bold text-text mb-4">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-sm sm:text-base text-text-light leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-12 sm:mt-16 md:mt-20"
        >
          <a
            href="#create"
            className="btn-gradient inline-flex items-center gap-2 px-8 py-4 font-semibold rounded-button shadow-lg hover:shadow-xl transition-all focus:outline-none focus:ring-4 focus:ring-primary/50"
          >
            <span>Get Started Now</span>
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
};
