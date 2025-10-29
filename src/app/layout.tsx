import { AuthProvider } from '@/components/auth';
import { ToastProvider } from '@/components/ui/Toast';
import { StoreProvider } from '@/lib/store/StoreProvider';
import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  variable: '--font-jakarta',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Whispa - Anonymous Questions Platform',
  description:
    'Ask questions anonymously and get authentic answers from anyone',
  keywords: ['anonymous', 'questions', 'answers', 'Q&A', 'community'],
  authors: [{ name: 'Whispa Team' }],
  icons: {
    icon: '/logo3.jpeg',
    apple: '/logo3.jpeg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${plusJakarta.variable} antialiased font-sans`}>
        <StoreProvider>
          <AuthProvider>
            <ToastProvider>{children}</ToastProvider>
          </AuthProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
