import '@/styles/globals.css';
import '@/styles/components.css';
import '@/styles/sections.css';
import { Schibsted_Grotesk } from 'next/font/google';
import { SITE } from '@/data/siteData';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import StickyMobileCTA from '@/components/StickyMobileCTA';
import CookieConsent from '@/components/CookieConsent';
import AnalyticsTracker from '@/components/AnalyticsTracker';

/* The font is served from our own domain */
const schibsted = Schibsted_Grotesk({ subsets: ['latin'], variable: '--font-schibsted', display: 'swap' });

/* Title, description, canonical and share data come from each page (data/pageMeta.js) */
export const metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.name,
  twitter: { card: 'summary_large_image' },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  verification: { google: '9wmTYpxeLxDDxqCHWLdWPRAbZrIR7hp51DD1jQ-yxe8' },
  other: {
    'geo.region': 'CH-ZH',
    'geo.placename': 'Dübendorf',
    'geo.position': '47.3969;8.6183',
    ICBM: '47.3969, 8.6183',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#c9e9f8',
};

export default function RootLayout({ children }) {
  return (
    <html lang="de-CH" className={schibsted.variable}>
      <body>
        <a href="#main" className="skipLink">Zum Inhalt springen</a>
        <CookieConsent />
        <AnalyticsTracker />
        <SiteHeader />
        {children}
        <SiteFooter />
        <StickyMobileCTA />
      </body>
    </html>
  );
}
