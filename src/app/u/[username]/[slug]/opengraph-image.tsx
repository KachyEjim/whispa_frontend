/**
 * Open Graph Image Generator
 * Generates dynamic OG images for board links
 * This creates the preview image shown on social media
 */

import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Whispa Board';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

// Card themes matching the main app
const CARD_THEMES = [
  {
    id: 'whispa-classic',
    borderGradient:
      'linear-gradient(135deg, #FF6F3C 0%, #FFC93C 50%, #155E75 100%)',
    headerBg:
      'linear-gradient(180deg, rgba(255,111,60,0.05) 0%, rgba(255,201,60,0.03) 50%, transparent 100%)',
    bodyBg:
      'linear-gradient(180deg, rgba(255,111,60,0.02) 0%, transparent 50%, rgba(255,201,60,0.02) 100%)',
    textColor: '#1a1a1a',
    accent: '#FF6F3C',
    bgColor: '#ffffff',
    isDark: false,
  },
  {
    id: 'midnight-dark',
    borderGradient:
      'linear-gradient(135deg, #a855f7 0%, #ec4899 50%, #a855f7 100%)',
    headerBg:
      'linear-gradient(180deg, rgba(168,85,247,0.1) 0%, rgba(236,72,153,0.05) 50%, transparent 100%)',
    bodyBg:
      'linear-gradient(180deg, rgba(168,85,247,0.05) 0%, transparent 50%, rgba(236,72,153,0.05) 100%)',
    textColor: '#ffffff',
    accent: '#a855f7',
    bgColor: '#1f2937',
    isDark: true,
  },
  {
    id: 'ocean-wave',
    borderGradient:
      'linear-gradient(135deg, #22d3ee 0%, #3b82f6 50%, #6366f1 100%)',
    headerBg:
      'linear-gradient(180deg, rgba(34,211,238,0.1) 0%, rgba(59,130,246,0.05) 50%, transparent 100%)',
    bodyBg:
      'linear-gradient(180deg, rgba(34,211,238,0.05) 0%, transparent 50%, rgba(59,130,246,0.05) 100%)',
    textColor: '#0c4a6e',
    accent: '#06b6d4',
    bgColor: '#ffffff',
    isDark: false,
  },
  {
    id: 'sunset-glow',
    borderGradient:
      'linear-gradient(135deg, #fb7185 0%, #fb923c 50%, #fbbf24 100%)',
    headerBg:
      'linear-gradient(180deg, rgba(251,113,133,0.1) 0%, rgba(251,146,60,0.05) 50%, transparent 100%)',
    bodyBg:
      'linear-gradient(180deg, rgba(251,113,133,0.05) 0%, transparent 50%, rgba(251,146,60,0.05) 100%)',
    textColor: '#7c2d12',
    accent: '#fb923c',
    bgColor: '#ffffff',
    isDark: false,
  },
  {
    id: 'forest-green',
    borderGradient:
      'linear-gradient(135deg, #34d399 0%, #10b981 50%, #14b8a6 100%)',
    headerBg:
      'linear-gradient(180deg, rgba(52,211,153,0.1) 0%, rgba(16,185,129,0.05) 50%, transparent 100%)',
    bodyBg:
      'linear-gradient(180deg, rgba(52,211,153,0.05) 0%, transparent 50%, rgba(16,185,129,0.05) 100%)',
    textColor: '#064e3b',
    accent: '#10b981',
    bgColor: '#ffffff',
    isDark: false,
  },
  {
    id: 'neon-cyber',
    borderGradient:
      'linear-gradient(135deg, #d946ef 0%, #22d3ee 50%, #d946ef 100%)',
    headerBg:
      'linear-gradient(180deg, rgba(217,70,239,0.2) 0%, rgba(34,211,238,0.1) 50%, transparent 100%)',
    bodyBg:
      'linear-gradient(180deg, rgba(217,70,239,0.1) 0%, transparent 50%, rgba(34,211,238,0.1) 100%)',
    textColor: '#ffffff',
    accent: '#d946ef',
    bgColor: '#111827',
    isDark: true,
  },
];

export default async function Image({
  params,
}: {
  params: { username: string; slug: string };
}) {
  try {
    // Fetch board data
    const apiUrl =
      process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4001/api';
    const response = await fetch(
      `${apiUrl}/u/${params.username}/${params.slug}`,
    );

    if (!response.ok) {
      throw new Error('Board not found');
    }

    const board = await response.json();
    const theme = CARD_THEMES[board.selectedTheme || 0];

    return new ImageResponse(
      (
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)',
            padding: '60px',
          }}
        >
          {/* Card Container */}
          <div
            style={{
              width: '100%',
              maxWidth: '900px',
              height: '450px',
              display: 'flex',
              flexDirection: 'column',
              background: theme.bgColor,
              borderRadius: '24px',
              padding: '0',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
              border: '4px solid transparent',
              backgroundImage: `${theme.bgColor}, ${theme.borderGradient}`,
              backgroundOrigin: 'border-box',
              backgroundClip: 'padding-box, border-box',
              overflow: 'hidden',
            }}
          >
            {/* Header with gradient */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                padding: '48px 48px 32px 48px',
                background: theme.headerBg,
              }}
            >
              {/* Logo and Whispa branding */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  marginBottom: '32px',
                }}
              >
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    background: `${theme.accent}33`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '28px',
                  }}
                >
                  💭
                </div>
                <div
                  style={{
                    fontSize: '20px',
                    fontWeight: '600',
                    color: theme.textColor,
                    opacity: 0.8,
                  }}
                >
                  Whispa Question
                </div>
              </div>

              {/* Question text with quotes */}
              <div
                style={{
                  display: 'flex',
                  position: 'relative',
                  paddingLeft: '24px',
                  paddingRight: '24px',
                }}
              >
                <div
                  style={{
                    fontSize: '42px',
                    fontWeight: '700',
                    color: theme.textColor,
                    lineHeight: '1.3',
                    display: 'flex',
                  }}
                >
                  {board.title.length > 100
                    ? board.title.substring(0, 100) + '...'
                    : board.title}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div
              style={{
                marginTop: 'auto',
                padding: '24px 48px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderTop: theme.isDark
                  ? '1px solid #374151'
                  : '1px solid #e5e7eb',
              }}
            >
              <div
                style={{
                  fontSize: '16px',
                  color: theme.isDark ? '#9ca3af' : '#6b7280',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                ✨ Powered by <span style={{ fontWeight: '600' }}>Whispa</span>
              </div>
              <div
                style={{
                  fontSize: '16px',
                  color: theme.accent,
                  fontWeight: '600',
                }}
              >
                @{params.username}
              </div>
            </div>
          </div>
        </div>
      ),
      {
        ...size,
      },
    );
  } catch (error) {
    console.error('Error generating OG image:', error);

    // Fallback image
    return new ImageResponse(
      (
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, #FF6F3C 0%, #155E75 100%)',
            fontSize: '60px',
            fontWeight: 'bold',
            color: 'white',
          }}
        >
          Whispa
        </div>
      ),
      {
        ...size,
      },
    );
  }
}
