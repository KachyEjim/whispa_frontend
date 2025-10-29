/**
 * Board Display Page
 * Public view of a board with replies
 * Server Component - handles metadata generation only
 */

import { ToastProvider } from '@/components/ui/Toast';
import { API_URL } from '@/lib/api/baseApi';
import { Metadata } from 'next';
import { BoardPageClient } from './BoardPageClient';

// Generate metadata for Open Graph (social media previews)
export async function generateMetadata({
  params,
}: {
  params: { username: string; slug: string };
}): Promise<Metadata> {
  try {
    const apiUrl = API_URL;
    const response = await fetch(
      `${apiUrl}/u/${params.username}/${params.slug}`,
      {
        cache: 'no-store',
      },
    );

    if (!response.ok) {
      return {
        title: 'Board Not Found | Whispa',
        description: 'This board could not be found.',
      };
    }

    const board = await response.json();
    const boardUrl = `/u/${params.username}/${params.slug}`;

    return {
      title: `${board.title} | Whispa`,
      description:
        board.content || `Answer ${params.username}'s question on Whispa`,
      openGraph: {
        title: board.title,
        description:
          board.content || `Answer ${params.username}'s question on Whispa`,
        url: boardUrl,
        siteName: 'Whispa',
        images: [
          {
            url: `${boardUrl}/opengraph-image`,
            width: 1200,
            height: 630,
            alt: board.title,
          },
        ],
        type: 'website',
      },
      twitter: {
        card: 'summary_large_image',
        title: board.title,
        description:
          board.content || `Answer ${params.username}'s question on Whispa`,
        images: [`${boardUrl}/opengraph-image`],
        creator: `@${params.username}`,
      },
    };
  } catch (error) {
    console.error('Error generating metadata:', error);
    return {
      title: 'Whispa',
      description: 'Anonymous questions and answers',
    };
  }
}

export default function BoardPage({
  params,
}: {
  params: { username: string; slug: string };
}) {
  return (
    <ToastProvider>
      <BoardPageClient username={params.username} slug={params.slug} />
    </ToastProvider>
  );
}
