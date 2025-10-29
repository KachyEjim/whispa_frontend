/**
 * Legal Modal Component
 * Professional modal for Terms of Service and Privacy Policy
 * Inspired by industry standards (Meta, Google, etc.)
 */

'use client';

import { AnimatePresence, motion } from 'framer-motion';
import React, { useEffect, useState } from 'react';

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'terms' | 'privacy';
}

export const LegalModal: React.FC<LegalModalProps> = ({
  isOpen,
  onClose,
  type,
}) => {
  const [activeSection, setActiveSection] = useState<string>('');

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const content = type === 'terms' ? termsContent : privacyContent;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
            className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[85vh] flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-labelledby="legal-modal-title"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 sm:px-8 py-4 sm:py-6 border-b border-gray-200 bg-gradient-to-r from-primary/5 to-accent/5">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  {type === 'terms' ? (
                    <svg
                      className="w-5 h-5 sm:w-6 sm:h-6 text-primary"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                  ) : (
                    <svg
                      className="w-5 h-5 sm:w-6 sm:h-6 text-primary"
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
                  )}
                </div>
                <div>
                  <h2
                    id="legal-modal-title"
                    className="text-xl sm:text-2xl font-bold text-text font-heading"
                  >
                    {content.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-text-light mt-0.5">
                    Last updated: {content.lastUpdated}
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-text-light hover:text-text hover:bg-gray-100 rounded-lg transition-colors"
                aria-label="Close modal"
              >
                <svg
                  className="w-5 h-5 sm:w-6 sm:h-6"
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
              </button>
            </div>

            {/* Content Area */}
            <div className="flex flex-1 overflow-hidden">
              {/* Table of Contents - Desktop */}
              <div className="hidden lg:block w-64 border-r border-gray-200 overflow-y-auto bg-gray-50">
                <div className="p-6">
                  <h3 className="text-sm font-semibold text-text-light uppercase tracking-wider mb-4">
                    Contents
                  </h3>
                  <nav className="space-y-1">
                    {content.sections.map((section, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          const element = document.getElementById(
                            `section-${index}`,
                          );
                          element?.scrollIntoView({ behavior: 'smooth' });
                          setActiveSection(`section-${index}`);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                          activeSection === `section-${index}`
                            ? 'bg-primary text-white font-medium'
                            : 'text-text-light hover:bg-white hover:text-text'
                        }`}
                      >
                        {section.title}
                      </button>
                    ))}
                  </nav>
                </div>
              </div>

              {/* Main Content */}
              <div className="flex-1 overflow-y-auto">
                <div className="px-6 sm:px-8 py-6 sm:py-8">
                  {/* Introduction */}
                  <div className="prose prose-sm sm:prose max-w-none mb-8">
                    <p className="text-sm sm:text-base text-text-light leading-relaxed">
                      {content.introduction}
                    </p>
                  </div>

                  {/* Sections */}
                  <div className="space-y-8 sm:space-y-10">
                    {content.sections.map((section, index) => (
                      <section
                        key={index}
                        id={`section-${index}`}
                        className="scroll-mt-6"
                      >
                        <div className="flex items-start gap-3 mb-4">
                          <div className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center text-white font-bold text-sm sm:text-base">
                            {index + 1}
                          </div>
                          <div>
                            <h3 className="text-lg sm:text-xl font-bold text-text font-heading">
                              {section.title}
                            </h3>
                            {section.subtitle && (
                              <p className="text-xs sm:text-sm text-text-light mt-1">
                                {section.subtitle}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="pl-0 sm:pl-13 space-y-4">
                          {section.content.map((paragraph, pIndex) => (
                            <div key={pIndex}>
                              {typeof paragraph === 'string' ? (
                                <p className="text-sm sm:text-base text-text leading-relaxed">
                                  {paragraph}
                                </p>
                              ) : (
                                <div className="space-y-3">
                                  {paragraph.intro && (
                                    <p className="text-sm sm:text-base text-text leading-relaxed">
                                      {paragraph.intro}
                                    </p>
                                  )}
                                  {paragraph.list && (
                                    <ul className="space-y-2 ml-4">
                                      {paragraph.list.map((item, iIndex) => (
                                        <li
                                          key={iIndex}
                                          className="flex items-start gap-2 text-sm sm:text-base text-text"
                                        >
                                          <svg
                                            className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0 mt-0.5"
                                            fill="currentColor"
                                            viewBox="0 0 20 20"
                                          >
                                            <path
                                              fillRule="evenodd"
                                              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                              clipRule="evenodd"
                                            />
                                          </svg>
                                          <span>{item}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  )}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </section>
                    ))}
                  </div>

                  {/* Contact Section */}
                  <div className="mt-10 sm:mt-12 p-4 sm:p-6 bg-gradient-to-r from-primary/5 to-accent/5 rounded-xl border border-primary/10">
                    <div className="flex items-start gap-3">
                      <svg
                        className="w-5 h-5 sm:w-6 sm:h-6 text-primary flex-shrink-0 mt-0.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                      <div>
                        <h4 className="text-base sm:text-lg font-semibold text-text mb-2">
                          Questions or Concerns?
                        </h4>
                        <p className="text-xs sm:text-sm text-text-light mb-3">
                          If you have any questions about{' '}
                          {content.title.toLowerCase()}, please contact us:
                        </p>
                        <a
                          href="mailto:legal@whispa.me"
                          className="inline-flex items-center gap-2 text-sm sm:text-base text-primary hover:text-primary-600 font-medium transition-colors"
                        >
                          legal@whispa.me
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M14 5l7 7m0 0l-7 7m7-7H3"
                            />
                          </svg>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between px-6 sm:px-8 py-4 border-t border-gray-200 bg-gray-50">
              <p className="text-xs sm:text-sm text-text-light">
                © {new Date().getFullYear()} Whispa. All rights reserved.
              </p>
              <button
                onClick={onClose}
                className="px-4 sm:px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-600 transition-colors text-sm sm:text-base font-medium"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

// Terms of Service Content
const termsContent = {
  title: 'Terms of Service',
  lastUpdated: 'October 25, 2025',
  introduction:
    'Welcome to Whispa. These Terms of Service ("Terms") govern your access to and use of Whispa\'s services, including our website, mobile applications, and any related services (collectively, the "Service"). By accessing or using our Service, you agree to be bound by these Terms. If you do not agree to these Terms, please do not use our Service.',
  sections: [
    {
      title: 'Acceptance of Terms',
      subtitle: 'Your Agreement to These Terms',
      content: [
        'By creating an account or using Whispa, you acknowledge that you have read, understood, and agree to be bound by these Terms and our Privacy Policy. These Terms apply to all users of the Service, including users who contribute content, information, and other materials or services.',
        'We reserve the right to update and change these Terms by posting updates and changes to our website. You are advised to check the Terms from time to time for any updates or changes that may impact you.',
      ],
    },
    {
      title: 'Description of Service',
      subtitle: 'What Whispa Offers',
      content: [
        'Whispa is an anonymous feedback platform that allows users to receive honest, candid feedback from others. Users can create personalized boards, share links, and collect anonymous or attributed messages from their network.',
        {
          intro: 'The Service includes but is not limited to:',
          list: [
            'User profile creation and management',
            'Anonymous message collection and responses',
            'Customizable feedback boards and questions',
            'Public and private reply options',
            'Email notifications and account management',
            'Content moderation and reporting tools',
          ],
        },
      ],
    },
    {
      title: 'Eligibility and Account Registration',
      subtitle: 'Who Can Use Whispa',
      content: [
        "You must be at least 13 years old to use Whispa. If you are under 18, you must have your parent or legal guardian's permission to use the Service.",
        'When you create an account, you must provide accurate, complete, and current information. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.',
        'You agree to notify us immediately of any unauthorized access to or use of your account. We will not be liable for any loss or damage arising from your failure to maintain account security.',
      ],
    },
    {
      title: 'User Conduct and Prohibited Activities',
      subtitle: 'Community Guidelines',
      content: [
        {
          intro:
            'You agree not to use the Service to engage in any of the following prohibited activities:',
          list: [
            'Posting content that is unlawful, harmful, threatening, abusive, harassing, defamatory, vulgar, obscene, or otherwise objectionable',
            'Impersonating any person or entity, or falsely stating or misrepresenting your affiliation with any person or entity',
            'Posting content that infringes any patent, trademark, trade secret, copyright, or other proprietary rights',
            'Posting unsolicited or unauthorized advertising, promotional materials, spam, or any other form of solicitation',
            'Transmitting any material that contains software viruses or any other computer code designed to interrupt or destroy any system',
            'Interfering with or disrupting the Service or servers or networks connected to the Service',
            'Harvesting or collecting email addresses or other contact information of other users',
            'Using automated systems or software to extract data from the Service ("scraping")',
          ],
        },
        'We reserve the right to investigate and take appropriate legal action against anyone who violates these provisions, including removing content, suspending or terminating accounts, and reporting to law enforcement authorities.',
      ],
    },
    {
      title: 'Content and Intellectual Property',
      subtitle: 'Ownership and License',
      content: [
        'You retain ownership of any content you post to Whispa. However, by posting content, you grant Whispa a worldwide, non-exclusive, royalty-free license to use, copy, reproduce, process, adapt, modify, publish, transmit, display, and distribute such content in any and all media or distribution methods.',
        'All content on Whispa, including but not limited to text, graphics, logos, icons, images, audio clips, and software, is the property of Whispa or its content suppliers and is protected by United States and international copyright laws.',
        'The Whispa name, logo, and all related names, logos, product and service names, designs, and slogans are trademarks of Whispa. You must not use such marks without our prior written permission.',
      ],
    },
    {
      title: 'Privacy and Data Protection',
      subtitle: 'How We Handle Your Information',
      content: [
        'Your privacy is important to us. Please review our Privacy Policy to understand how we collect, use, and protect your personal information.',
        'While we strive to protect your information, we cannot guarantee absolute security. You acknowledge that you provide your personal information at your own risk.',
        'Anonymous messages sent through Whispa are designed to protect sender identity. However, we may disclose sender information if required by law or to protect the rights, property, or safety of Whispa, our users, or others.',
      ],
    },
    {
      title: 'Content Moderation and Removal',
      subtitle: 'Our Right to Moderate',
      content: [
        'We reserve the right, but not the obligation, to monitor, review, and remove any content that violates these Terms or is otherwise objectionable in our sole discretion.',
        'We may use automated systems and human moderators to detect and remove prohibited content. However, we do not guarantee that all objectionable content will be identified or removed.',
        'If you believe content violates these Terms or is otherwise inappropriate, please report it using our in-app reporting tools or by contacting us at support@whispa.me.',
      ],
    },
    {
      title: 'Termination',
      subtitle: 'Ending Your Relationship with Whispa',
      content: [
        'You may terminate your account at any time by accessing your account settings. Upon termination, your right to use the Service will immediately cease.',
        'We may suspend or terminate your account and access to the Service at any time, with or without cause, with or without notice, effective immediately. Reasons for termination may include, but are not limited to, violation of these Terms, fraudulent activity, or prolonged inactivity.',
        'Upon termination, we may delete your account and all associated content. We are not obligated to retain any of your content after termination.',
      ],
    },
    {
      title: 'Disclaimers and Limitations of Liability',
      subtitle: 'Important Legal Information',
      content: [
        'THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.',
        'WHISPA DOES NOT WARRANT THAT THE SERVICE WILL BE UNINTERRUPTED, SECURE, OR ERROR-FREE, OR THAT DEFECTS WILL BE CORRECTED. WE DO NOT WARRANT OR MAKE ANY REPRESENTATIONS REGARDING THE USE OR THE RESULTS OF THE USE OF THE SERVICE.',
        'TO THE MAXIMUM EXTENT PERMITTED BY LAW, WHISPA SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS OR REVENUES, WHETHER INCURRED DIRECTLY OR INDIRECTLY, OR ANY LOSS OF DATA, USE, GOODWILL, OR OTHER INTANGIBLE LOSSES.',
      ],
    },
    {
      title: 'Indemnification',
      subtitle: 'Your Responsibility',
      content: [
        'You agree to indemnify, defend, and hold harmless Whispa, its officers, directors, employees, agents, and affiliates from and against any claims, liabilities, damages, losses, and expenses, including reasonable legal fees, arising out of or in any way connected with:',
        {
          intro: '',
          list: [
            'Your access to or use of the Service',
            'Your violation of these Terms',
            'Your violation of any third-party rights, including intellectual property, privacy, or other proprietary rights',
            'Any content you post or share on the Service',
          ],
        },
      ],
    },
    {
      title: 'Governing Law and Dispute Resolution',
      subtitle: 'Legal Framework',
      content: [
        'These Terms shall be governed by and construed in accordance with the laws of the State of Delaware, United States, without regard to its conflict of law provisions.',
        'Any disputes arising out of or relating to these Terms or the Service shall be resolved through binding arbitration in accordance with the Commercial Arbitration Rules of the American Arbitration Association.',
        'You agree to waive any right to a jury trial or to participate in a class action lawsuit against Whispa.',
      ],
    },
    {
      title: 'Changes to Terms',
      subtitle: 'How We Update These Terms',
      content: [
        'We reserve the right to modify these Terms at any time. When we make changes, we will update the "Last Updated" date at the top of these Terms and notify you via email or through the Service.',
        'Your continued use of the Service after any such changes constitutes your acceptance of the new Terms. If you do not agree to the modified Terms, you must stop using the Service.',
      ],
    },
  ],
};

// Privacy Policy Content
const privacyContent = {
  title: 'Privacy Policy',
  lastUpdated: 'October 25, 2025',
  introduction:
    'At Whispa, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our Service. Please read this policy carefully to understand our practices regarding your personal data and how we will treat it.',
  sections: [
    {
      title: 'Information We Collect',
      subtitle: 'What Data We Gather',
      content: [
        {
          intro:
            'We collect several types of information from and about users of our Service:',
          list: [
            'Account Information: Name, username, email address, and password when you register',
            'Profile Information: Bio, avatar, and other optional profile details you provide',
            'Content: Questions, messages, replies, and other content you create or share',
            'Usage Data: Information about how you use the Service, including pages visited, features used, and time spent',
            'Device Information: IP address, browser type, operating system, device identifiers, and mobile network information',
            'Location Data: General geographic location based on IP address',
            'Communications: Messages you send to us or other users through the Service',
          ],
        },
      ],
    },
    {
      title: 'How We Use Your Information',
      subtitle: 'Our Purposes for Data Processing',
      content: [
        {
          intro: 'We use the information we collect to:',
          list: [
            'Provide, maintain, and improve our Service',
            'Create and manage your account',
            'Process and deliver your messages and responses',
            'Send you technical notices, updates, and support messages',
            'Respond to your comments, questions, and customer service requests',
            'Monitor and analyze usage patterns and trends',
            'Detect, prevent, and address technical issues, fraud, and security threats',
            'Personalize your experience and deliver content relevant to your interests',
            'Send you promotional materials and updates about new features (with your consent)',
            'Comply with legal obligations and enforce our Terms of Service',
          ],
        },
      ],
    },
    {
      title: 'Anonymous Messages',
      subtitle: 'How Anonymity Works',
      content: [
        'Whispa is designed to facilitate anonymous feedback. When a user sends an anonymous message, we do not display their identity to the recipient.',
        'However, we do store certain technical information (such as IP addresses and timestamps) for security and abuse prevention purposes. This information is not displayed to users but may be accessed by our team or disclosed to law enforcement if required by law.',
        'If you choose to reply publicly (non-anonymously), your name and profile information will be visible to others.',
      ],
    },
    {
      title: 'Information Sharing and Disclosure',
      subtitle: 'When We Share Your Data',
      content: [
        {
          intro:
            'We do not sell your personal information. We may share your information in the following circumstances:',
          list: [
            'Service Providers: With third-party vendors who perform services on our behalf (e.g., hosting, analytics, email delivery)',
            'Legal Requirements: When required by law, subpoena, or legal process',
            'Safety and Protection: To protect the rights, property, and safety of Whispa, our users, or others',
            'Business Transfers: In connection with a merger, acquisition, or sale of assets',
            'With Your Consent: When you explicitly authorize us to share your information',
          ],
        },
      ],
    },
    {
      title: 'Data Security',
      subtitle: 'How We Protect Your Information',
      content: [
        'We implement industry-standard security measures to protect your personal information from unauthorized access, use, or disclosure. These measures include encryption, secure servers, and access controls.',
        'However, no method of transmission over the Internet or electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your personal information, we cannot guarantee its absolute security.',
        'You are responsible for maintaining the confidentiality of your account credentials. Please notify us immediately if you suspect any unauthorized access to your account.',
      ],
    },
    {
      title: 'Data Retention',
      subtitle: 'How Long We Keep Your Data',
      content: [
        'We retain your personal information for as long as necessary to provide the Service and fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required or permitted by law.',
        'When you delete your account, we will delete or anonymize your personal information within 30 days, except where we are required to retain it for legal, regulatory, or security purposes.',
        'Anonymous messages may be retained even after account deletion, as they are designed to be decoupled from sender identity.',
      ],
    },
    {
      title: 'Your Rights and Choices',
      subtitle: 'Control Over Your Data',
      content: [
        {
          intro:
            'Depending on your location, you may have certain rights regarding your personal information:',
          list: [
            'Access: Request a copy of the personal information we hold about you',
            'Correction: Request that we correct inaccurate or incomplete information',
            'Deletion: Request that we delete your personal information',
            'Objection: Object to our processing of your personal information',
            'Portability: Request that we transfer your data to another service',
            'Opt-Out: Unsubscribe from marketing communications at any time',
          ],
        },
        'To exercise any of these rights, please contact us at privacy@whispa.me. We will respond to your request within 30 days.',
      ],
    },
    {
      title: 'Cookies and Tracking Technologies',
      subtitle: 'How We Use Cookies',
      content: [
        'We use cookies and similar tracking technologies to collect information about your browsing activities and to personalize your experience. Cookies are small data files stored on your device.',
        {
          intro: 'We use the following types of cookies:',
          list: [
            'Essential Cookies: Required for the Service to function properly',
            'Analytical Cookies: Help us understand how users interact with the Service',
            'Functional Cookies: Remember your preferences and settings',
            'Advertising Cookies: Deliver relevant ads based on your interests (with your consent)',
          ],
        },
        'You can control cookies through your browser settings. However, disabling cookies may affect your ability to use certain features of the Service.',
      ],
    },
    {
      title: 'Third-Party Services',
      subtitle: 'External Links and Integrations',
      content: [
        'Our Service may contain links to third-party websites, applications, or services that are not owned or controlled by Whispa. We are not responsible for the privacy practices of these third parties.',
        'We may use third-party analytics services (such as Google Analytics) to help us understand how users interact with the Service. These services may collect information about your use of the Service and other websites.',
        'We encourage you to review the privacy policies of any third-party services you access through our Service.',
      ],
    },
    {
      title: "Children's Privacy",
      subtitle: 'Protecting Minors',
      content: [
        'Our Service is not intended for children under the age of 13. We do not knowingly collect personal information from children under 13. If you are a parent or guardian and believe your child has provided us with personal information, please contact us immediately.',
        'If we discover that we have collected personal information from a child under 13 without parental consent, we will take steps to delete that information as quickly as possible.',
        'Users between 13 and 18 should have parental or guardian permission before using the Service.',
      ],
    },
    {
      title: 'International Data Transfers',
      subtitle: 'Cross-Border Data Processing',
      content: [
        'Your information may be transferred to, and maintained on, computers located outside of your state, province, country, or other governmental jurisdiction where data protection laws may differ.',
        'If you are located outside the United States and choose to provide information to us, please note that we transfer the data to the United States and process it there.',
        'By using the Service, you consent to the transfer of your information to the United States and other jurisdictions as necessary to provide the Service.',
      ],
    },
    {
      title: 'Changes to This Privacy Policy',
      subtitle: 'Policy Updates',
      content: [
        'We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. When we make changes, we will update the "Last Updated" date at the top of this policy.',
        'We will notify you of any material changes by posting the new Privacy Policy on this page and, where appropriate, sending you an email notification.',
        'Your continued use of the Service after any changes to this Privacy Policy constitutes your acceptance of the revised policy.',
      ],
    },
  ],
};
