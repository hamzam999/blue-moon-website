import type { Metadata, Viewport } from 'next';
import './globals.css';
import { fraunces, inter } from '@/lib/fonts';
import { hotel } from '@/data/hotel';
import { siteUrl, ogImage } from '@/lib/seo';
import { MotionProvider } from '@/components/MotionProvider';
import { BookingProvider } from '@/components/BookingProvider';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { MobileBar } from '@/components/MobileBar';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Blue Moon Residency | Hotel in Sector 45, Gurugram', template: '%s | Blue Moon Residency' },
  description: 'Clean A/C rooms from Rs 1,800 a night in Sector 45, Gurugram, near HUDA City Centre Metro. Free Wi-Fi, 24-hour desk and restaurant. Rated 4.5 on Google.',
  applicationName: hotel.shortName,
  openGraph: { type: 'website', siteName: hotel.name, locale: 'en_IN', images: [{ url: ogImage, width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image', images: [ogImage] },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: '#0b7589', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        <MotionProvider>
          <BookingProvider>
            <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-3 focus:font-semibold">Skip to content</a>
            <Header />
            <main id="main">{children}</main>
            <Footer />
            <MobileBar />
          </BookingProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
