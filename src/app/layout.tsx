import type { Metadata, Viewport } from 'next';
import { Instrument_Sans, Archivo, Figtree } from 'next/font/google';
import './globals.css';
import { SITE_CONFIG } from '@/data/config';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppFab } from '@/components/ui/WhatsAppFab';
import { BackgroundAtmosphere } from '@/components/ui/BackgroundAtmosphere';
import { ScrollObserver } from '@/components/ui/ScrollObserver';
import { CursorFollower } from '@/components/ui/CursorFollower';

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-sans',
});

const archivo = Archivo({
  subsets: ['latin'],
  weight: 'variable',
  axes: ['wdth'],
  display: 'swap',
  variable: '--font-lm-display',
});

const figtree = Figtree({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-lm-sans',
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
  themeColor: '#0C1B48',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${instrumentSans.variable} ${archivo.variable} ${figtree.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                document.documentElement.setAttribute('data-bg', 'grid');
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
