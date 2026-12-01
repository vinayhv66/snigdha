import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PRODUCTS } from '@/data/products';
import { JewelryHeader } from '@/components/JewelryHeader';
import { Footer } from '@/components/Footer';
import { ProductDetailClient } from '@/components/ProductDetailClient';
import { Star, ShieldCheck, Trees, Flame, Award, MapPin } from 'lucide-react';

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    return {
      title: 'Product Not Found | Snigdha Pure Oils',
      robots: { index: false, follow: false },
    };
  }

  return {
    title: product.id === 'wood-pressed-coconut-oil'
      ? 'Wood-Pressed Coconut Oil in Thirthahalli – 1L ₹649 | Snigdha'
      : `${product.name} (${product.subtitle}) | Snigdha Pure Oils`,
    description: product.id === 'wood-pressed-coconut-oil'
      ? 'Pure thengina enne (ತೆಂಗಿನ ಎಣ್ಣೆ), cold wood-pressed coconut oil for cooking, hair and skin. 500 ml, 1 L and 5 L glass packs from Thirthahalli, Karnataka.'
      : `${product.shortDesc} Available in ${product.variants.map((v) => v.volume).join(', ')}. Pressed in wooden mills in ${product.origin}.`,
    alternates: {
      canonical: `https://snigdhaorganics.com/products/${product.id}`,
    },
    openGraph: {
      title: `${product.name} | Snigdha Pure Wood-Pressed Oils`,
      description: product.shortDesc,
      url: `https://snigdhaorganics.com/products/${product.id}`,
      images: [{ url: product.image, width: 1200, height: 1200, alt: product.name }],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  const defaultVariant = product.variants[1] || product.variants[0];

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: `https://snigdhaorganics.com${product.image}`,
    description: product.longDesc,
    brand: {
      '@type': 'Brand',
      name: 'Snigdha',
    },
    offers: {
      '@type': 'Offer',
      price: String(defaultVariant.price),
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
      url: `https://snigdhaorganics.com/products/${product.id}`,
    },
  };

  return (
    <div className="snigdha-app">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productJsonLd).replace(/</g, '\\u003c'),
        }}
      />

      <JewelryHeader />

      <main style={{ padding: '24px 0 64px', background: 'var(--bg-main)' }}>
        <div className="container-luxe">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '20px', flexWrap: 'wrap' }}>
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/shop">Our Oils</Link>
            <span>/</span>
            <span style={{ color: 'var(--primary-forest-dark)', fontWeight: 700 }}>{product.name}</span>
          </div>

          <div className="responsive-pdp-grid" style={{ marginBottom: '40px' }}>
            <div
              style={{
                background: '#ffffff',
                borderRadius: '16px',
                border: '1px solid var(--border-refined)',
                padding: '20px',
                boxShadow: 'var(--shadow-subtle)',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: 'clamp(240px, 42vw, 360px)',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  background: 'var(--bg-subtle)',
                  marginBottom: '16px',
                  position: 'relative',
                }}
              >
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  style={{ objectFit: 'contain', padding: '16px' }}
                  sizes="(max-width: 767px) 92vw, 480px"
                  priority
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'var(--primary-forest-surface)', padding: '6px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: 600, color: 'var(--primary-forest)' }}>
                  <Award size={14} />
                  <span>100% Unrefined</span>
                </div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'var(--bg-subtle)', padding: '6px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: 600, color: 'var(--veg-green)' }}>
                  <ShieldCheck size={14} />
                  <span>Lab Tested Batch</span>
                </div>
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px', flexWrap: 'wrap' }}>
                <span className="luxe-tag">{product.origin}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--gold-accent)', fontWeight: 700, fontSize: '13.5px' }}>
                  <Star size={14} fill="currentColor" />
                  <span>{product.rating}</span>
                  <span style={{ color: 'var(--text-light)', fontSize: '12.5px' }}>({product.reviewsCount} reviews)</span>
                </div>
              </div>

              <h1 style={{ fontSize: 'clamp(1.85rem, 3.8vw, 2.5rem)', color: 'var(--primary-forest-dark)', marginBottom: '4px', lineHeight: 1.15 }}>
                {product.name}
              </h1>

              <p style={{ fontSize: '14.5px', color: 'var(--wood-brown)', fontWeight: 600, marginBottom: '12px' }}>
                {product.subtitle}
              </p>

              <p style={{ fontSize: '15px', color: 'var(--text-muted)', lineHeight: 1.65, marginBottom: '20px' }}>
                {product.longDesc}
              </p>

              <ProductDetailClient product={product} />

              <div className="responsive-2col" style={{ background: '#ffffff', borderRadius: '12px', padding: '16px', border: '1px solid var(--border-ultra-light)', gap: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
                  <Trees size={16} color="var(--wood-brown)" />
                  <span><strong>Method:</strong> {product.extractionMethod}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
                  <Flame size={16} color="var(--gold-accent)" />
                  <span><strong>Best For:</strong> {product.smokePoint}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
                  <MapPin size={16} color="var(--primary-forest)" />
                  <span><strong>Origin:</strong> {product.origin}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
                  <ShieldCheck size={16} color="var(--veg-green)" />
                  <span><strong>FSSAI:</strong> 12423008000492</span>
                </div>
              </div>
            </div>
          </div>

          <div style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid var(--border-refined)', padding: '24px', boxShadow: 'var(--shadow-subtle)' }}>
            <h2 style={{ fontSize: '1.5rem', color: 'var(--primary-forest-dark)', marginBottom: '6px' }}>
              Nutritional Information (Per 100ml)
            </h2>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '14px' }}>
              100% pure, unrefined &amp; free of synthetic additives. Serving size: 5ml (1 tsp).
            </p>

            <div style={{ overflowX: 'auto' }}>
              <table className="nutrition-table">
                <thead>
                  <tr>
                    <th>Nutrient</th>
                    <th>Per 100ml</th>
                    <th>Nutrient</th>
                    <th>Per 100ml</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Energy</strong></td>
                    <td>{product.nutrition.energyKcal} kcal</td>
                    <td><strong>Dietary Fibre</strong></td>
                    <td>0.00 g</td>
                  </tr>
                  <tr>
                    <td><strong>Protein</strong></td>
                    <td>0.00 g</td>
                    <td><strong>Added Sugars</strong></td>
                    <td>0.00 g</td>
                  </tr>
                  <tr>
                    <td><strong>Total Fat</strong></td>
                    <td>{product.nutrition.totalFatG} g</td>
                    <td><strong>Trans Fat</strong></td>
                    <td>0.00 g</td>
                  </tr>
                  <tr>
                    <td><strong>Saturated Fat</strong></td>
                    <td>{product.nutrition.saturatedFatG} g</td>
                    <td><strong>Unsaturated Fat</strong></td>
                    <td>{product.nutrition.unsaturatedFatG} g</td>
                  </tr>
                  <tr>
                    <td><strong>Cholesterol</strong></td>
                    <td>0.00 g</td>
                    <td><strong>Ingredients</strong></td>
                    <td>{product.ingredients}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div style={{ marginTop: '18px', background: 'var(--bg-main)', padding: '14px', borderRadius: '12px', border: '1px solid var(--border-ultra-light)' }}>
              <strong style={{ color: 'var(--wood-brown)', fontSize: '13px' }}>Storage Tip:</strong>
              <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', marginTop: '4px', marginBottom: 0 }}>
                {product.storageInstructions}
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
