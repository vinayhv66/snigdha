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
  title: 'Snigdha | Pure Wood-Pressed Cooking Oils from Karnataka Farms',
  description:
    'Explore pure cold wood-pressed Coconut, Groundnut, Sesame, Mustard & Safflower oils from Karnataka farms. Unrefined, chemical-free, and bottled in glass. Order directly on WhatsApp.',
  keywords: [
    'wood pressed oil karnataka',
    'cold pressed coconut oil',
    'wood pressed groundnut oil',
    'mara ghaana oil bangalore',
    'thengina enne',
    'shenga enne karnataka',
    'ellu enne wood pressed',
    'snigdha oils',
    'unrefined cooking oil',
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
      'Zero heat refining, zero hexane solvents. Freshly wood-pressed oils from Karnataka farms bottled in glass.',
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
      'Freshly pressed in wooden mills by Karnataka farmers. Unrefined, chemical-free, lab-tested.',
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
          'Producers of pure wood-pressed cooking oils sourced directly from Karnataka farmer families.',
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
          addressLocality: 'Tiptur & Chamarajanagar',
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
