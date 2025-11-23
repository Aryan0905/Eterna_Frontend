import './globals.css';
import React from 'react';
import { Providers } from '@/features/providers/Providers';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { MobileNav } from '@/components/ui/MobileNav';
import HeaderStrip from '@/components/HeaderStrip';

export const metadata = {
  title: 'Axiom Pulse Replica',
  description: 'Realtime token pulse dashboard (Axiom Pulse clone)',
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
