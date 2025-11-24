import './globals.css';
import React from 'react';
import { Providers } from '@/features/providers/Providers';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { MobileNav } from '@/components/ui/MobileNav';
import HeaderStrip from '@/components/HeaderStrip';

export const metadata = {
  title: 'Axiom Trade Token Discovery | Real-time Crypto Dashboard',
  description: 'Pixel-perfect replica of Axiom Trade token discovery table. Real-time token tracking, advanced filtering, and interactive UI. Built with Next.js 14, TypeScript, and Tailwind CSS.',
  keywords: ['axiom trade', 'crypto dashboard', 'token discovery', 'real-time trading', 'blockchain', 'defi', 'next.js', 'typescript'],
  authors: [{ name: 'Aryan Gupta', url: 'https://github.com/Aryan0905' }],
  creator: 'Aryan Gupta',
  publisher: 'Aryan Gupta',
  openGraph: {
    title: 'Axiom Trade Token Discovery Dashboard',
    description: 'Real-time token tracking with advanced analytics and pixel-perfect UI',
    url: 'https://eternafrontend-wheat.vercel.app',
    siteName: 'Axiom Token Discovery',
    images: [
      {
        url: '/MainPage.png',
        width: 1200,
        height: 630,
        alt: 'Axiom Token Discovery Dashboard',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Axiom Trade Token Discovery',
    description: 'Real-time crypto token tracking dashboard',
    images: ['/MainPage.png'],
    creator: '@Aryan0905',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/favicon.ico',
  },
  manifest: '/manifest.json',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-background text-zinc-200 font-sans selection:bg-primary/30">
        <Providers>
          <div className="flex flex-col h-dvh w-full overflow-hidden">
            <Header />

            <main className="flex-1 min-h-0 w-full relative">
              <HeaderStrip />
              {children}
            </main>

            <div className="hidden md:block relative z-50">
              <Footer />
            </div>

            <MobileNav />
          </div>
        </Providers>
      </body>
    </html>
  );
}
