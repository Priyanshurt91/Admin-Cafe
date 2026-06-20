import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/Providers';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: {
    default: 'BrewNest Admin — Café Management Dashboard',
    template: '%s | BrewNest Admin',
  },
  description: 'Premium QR-based café ordering & management system. Manage orders, menu, analytics, and kitchen operations in real-time.',
  keywords: ['café', 'admin', 'dashboard', 'QR ordering', 'restaurant management'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
