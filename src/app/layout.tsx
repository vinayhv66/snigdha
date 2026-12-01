import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, Inter } from 'next/font/google';
import './globals.css';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#14532d',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://snigdhaorganics.com'),
  title: 'Snigdha | Wood-Pressed Oil in Thirthahalli, Karnataka | Malnad Region',
  description:
    'Buy 100% pure wood-pressed Coconut, Groundnut, Sesame, Mustard & Safflower oil from Thirthahalli, Malnad region, Karnataka. Cold-pressed below 38°C, unrefined, bottled in glass, and delivered across Karnataka. ತೀರ್ಥಹಳ್ಳಿ ಮಲ್ನಾಡಿನ ಶುದ್ಧ ಮರದ ಗಾಣ ಎಣ್ಣೆ — ಕೇವಲ 38°C ಕೆಳಗೆ ಪ್ರೆಸ್ ಮಾಡಲಾಗಿದೆ.',
  keywords: [
    'wood pressed oil thirthahalli',
    'wood pressed oil in thirthahalli',
    'wood pressed coconut oil thirthahalli',
    'cold pressed oil karnataka',
    'wood pressed oil karnataka',
    'mara ghaana oil bangalore',
    'thengina enne',
    'shenga enne karnataka',
    'ellu enne wood pressed',
    'snigdha oils',
    'unrefined cooking oil',
    'ಕನ್ನಡ ಮರುವೆಣ್ಣೆ',
    'ತೀರ್ಥಹಳ್ಳಿ ಮರದ ಎಣ್ಣೆ',
    'ತೀರ್ಥಹಳ್ಳಿ ಕೊಬ್ಬರಿ ಎಣ್ಣೆ',
    'ತೆಂಗಿನ ಎಣ್ಣೆ ತೀರ್ಥಹಳ್ಳಿ',
    'ಶೇಂಗಾ ಎಣ್ಣೆ ಕರ್ನಾಟಕ',
    'cold pressed coconut oil',
    'pure coconut oil',
    'virgin coconut oil',
    'extra virgin coconut oil',
    'edible coconut oil',
    'coconut oil for cooking',
    'coconut oil for hair',
    'best coconut oil for hair',
    'virgin coconut oil for hair',
    'coconut oil for face',
    'coconut oil for skin',
    'coconut oil benefits',
    'coconut oil price',
    'coconut oil 1 litre price',
  ],
  authors: [{ name: 'Snigdha Agro Naturals', url: 'https://snigdhaorganics.com' }],
  creator: 'Snigdha Agro Naturals',
  publisher: 'Snigdha Agro Naturals',
  applicationName: 'Snigdha Pure Oils',
  alternates: {
    canonical: 'https://snigdhaorganics.com',
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  verification: {
    google: 'SLzu6dhx4eYFcuNJTOLPMMrPfSg0-XcgWk00LfuYmNA',
  },
  openGraph: {
    title: 'Snigdha | Pure Wood-Pressed Cooking Oils',
    description:
      'Zero heat refining, zero hexane solvents. Freshly wood-pressed oils from the Malnad region bottled in glass.',
    url: 'https://snigdhaorganics.com',
    siteName: 'Snigdha Pure Oils',
    images: [
      {
        url: '/assets/images/authentic_coconut.jpg',
        width: 1200,
        height: 1200,
        alt: 'Snigdha Pure Wood-Pressed Coconut Oil',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Snigdha | Pure Wood-Pressed Cooking Oils',
    description:
      'Freshly pressed in wooden mills from Malnad-region farms. Unrefined, chemical-free, lab-tested.',
    images: ['/assets/images/authentic_coconut.jpg'],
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
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://snigdhaorganics.com/#organization',
        name: 'Snigdha Agro Naturals',
        url: 'https://snigdhaorganics.com',
        logo: 'https://snigdhaorganics.com/assets/images/user_emblem_tight.png',
        description:
          'Producers of pure wood-pressed cooking oils sourced directly from Malnad-region farming families.',
        telephone: '+91-6360914244',
        sameAs: [
          'https://www.instagram.com/snigdhaorganics/',
          'https://www.facebook.com/share/1GhBHWh6MJ/',
        ],
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: '+91-6360914244',
          contactType: 'Customer Service',
          areaServed: 'IN',
          availableLanguage: ['English', 'Kannada', 'Hindi'],
        },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Thirthahalli, Malnad Region',
          addressRegion: 'Karnataka',
          addressCountry: 'IN',
        },
      },
      {
        '@type': 'WebSite',
        '@id': 'https://snigdhaorganics.com/#website',
        url: 'https://snigdhaorganics.com',
        name: 'Snigdha Pure Wood-Pressed Oils',
        publisher: {
          '@id': 'https://snigdhaorganics.com/#organization',
        },
      },
      {
        '@type': 'LocalBusiness',
        '@id': 'https://snigdhaorganics.com/#business',
        name: 'Snigdha Agro Naturals',
        url: 'https://snigdhaorganics.com',
        telephone: '+91-6360914244',
        email: 'care@snigdhaorganics.com',
        areaServed: [
          'Thirthahalli',
          'Shivamogga',
          'Sagara',
          'Hosanagara',
          'Udupi',
          'Mangaluru',
          'Kundapura',
          'Karnataka',
        ],
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Thirthahalli',
          addressRegion: 'Karnataka',
          postalCode: '577432',
          addressCountry: 'IN',
        },
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${inter.variable}`}
      data-scroll-behavior="smooth"
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>
        {children}
        <WhatsAppFloat />
      </body>
    </html>
  );
}
