import type { Metadata } from 'next';
import { PRODUCTS } from '@/data/products';
import { JewelryHeader } from '@/components/JewelryHeader';
import { Footer } from '@/components/Footer';
import { ShopCatalogClient } from '@/components/ShopCatalogClient';

export const metadata: Metadata = {
  title: 'Coconut Oil Price & Wood-Pressed Coconut Oil | Snigdha',
  description:
    'Buy pure, virgin and cold-pressed coconut oil for cooking, hair and skin. Check 500ml and 1 litre coconut oil prices and 5L cans, delivered across Karnataka.',
  alternates: {
    canonical: 'https://snigdhaorganics.com/shop',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ShopPage() {
  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Snigdha Wood-Pressed Cooking Oils',
    itemListElement: PRODUCTS.map((p, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: `https://snigdhaorganics.com/products/${p.id}`,
      name: p.name,
    })),
  };

  return (
    <div className="snigdha-app" style={{ background: 'var(--bg-main)', minHeight: '100vh' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(itemListJsonLd).replace(/</g, '\\u003c'),
        }}
      />

      <JewelryHeader />

      <main className="container-luxe" style={{ paddingTop: '32px', paddingBottom: '64px' }}>
        <div style={{ textAlign: 'center', marginBottom: '22px' }}>
          <h1
            style={{
              fontFamily: "var(--font-display), 'Plus Jakarta Sans', sans-serif",
              fontSize: 'clamp(1.85rem, 3.8vw, 2.45rem)',
              fontWeight: 800,
              color: '#111827',
              margin: '0 0 6px',
            }}
          >
            All Wood-Pressed Oils
          </h1>
          <p style={{ color: '#374151', fontSize: '15px', margin: 0 }}>
            Pressed fresh below 38°C • Message us on WhatsApp to order
          </p>
        </div>

        <ShopCatalogClient />
      </main>

      <Footer />
    </div>
  );
}
