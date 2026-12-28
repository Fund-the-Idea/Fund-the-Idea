import type { Metadata, Viewport } from 'next';
import { Walter_Turncoat, Shantell_Sans } from 'next/font/google';
import './globals.css';
import { SITE_CONFIG } from '@/data/config';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppFab } from '@/components/ui/WhatsAppFab';
import { BackgroundAtmosphere } from '@/components/ui/BackgroundAtmosphere';
import { ScrollObserver } from '@/components/ui/ScrollObserver';
import { CursorFollower } from '@/components/ui/CursorFollower';

const walterTurncoat = Walter_Turncoat({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
  variable: '--font-crayon',
});

const shantellSans = Shantell_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-hand',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://fundtheidea.com'),
  title: 'Fund The Idea — Connecting Ideas with Capital, Development & Growth',
  description: SITE_CONFIG.description,
  icons: {
    icon: '/icon.png',
    apple: '/icon.png',
  },
  openGraph: {
    title: 'Fund The Idea — Connecting Ideas with Capital, Development & Growth',
    description: SITE_CONFIG.description,
    images: ['/logo.png'],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#f8f6f1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${walterTurncoat.variable} ${shantellSans.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                document.documentElement.setAttribute('data-bg', 'spotlight');
              } catch (e) {}
              if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
                navigator.serviceWorker.getRegistrations().then(function(regs) {
                  for (var reg of regs) { reg.unregister(); }
                });
              }
              if (typeof window !== 'undefined' && 'caches' in window) {
                caches.keys().then(function(names) {
                  for (var name of names) { caches.delete(name); }
                });
              }
            `,
          }}
        />
        <CursorFollower />
        <ScrollObserver />
        <BackgroundAtmosphere />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppFab />
      </body>
    </html>
  );
}
