import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Luxe Salon | Premium Hair & Beauty Experience',
  description: 'Experience luxury hair and beauty services with AI-powered styling recommendations. Book your appointment at Luxe Salon for professional haircuts, coloring, styling, and spa treatments.',
  keywords: 'salon, hair, beauty, luxury, AI styling, haircut, coloring, spa, professional',
  authors: [{ name: 'Luxe Salon' }],
  openGraph: {
    title: 'Luxe Salon | Premium Hair & Beauty Experience',
    description: 'Experience luxury hair and beauty services with AI-powered styling recommendations.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}