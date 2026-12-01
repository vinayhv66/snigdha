import type { Metadata } from 'next';
import Link from 'next/link';
import { OIL_GUIDE_DATA } from '@/data/oilGuideData';
import { JewelryHeader } from '@/components/JewelryHeader';
import { Footer } from '@/components/Footer';
import { Flame, ArrowRight, MessageCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Indian Kitchen Cooking Oil Guide | Snigdha Pure Oils',
  description:
    'Choose the right wood-pressed oil for cooking in Karnataka. Compare coconut, groundnut, sesame, mustard, and safflower oils. ತೆಂಗಿನ ಎಣ್ಣೆ, ಶೇಂಗಾ ಎಣ್ಣೆ, ಎಳ್ಳೆಣ್ಣೆ, ಸಾಸಿವೆ ಎಣ್ಣೆ ಮತ್ತು ಕುಸುಬೆ ಎಣ್ಣೆ.',
  alternates: {
    canonical: 'https://snigdhaorganics.com/oil-guide',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function OilGuidePage() {
  const whatsappUrl =
    'https://wa.me/916360914244?text=' +
    encodeURIComponent('Hi Snigdha, can you help me pick the right wood-pressed oil for my kitchen?');

  return (
    <div className="snigdha-app">
      <JewelryHeader />

      <main style={{ padding: '40px 0 64px', background: 'var(--bg-main)' }}>
        <div className="container-luxe" style={{ maxWidth: '940px' }}>
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <span className="luxe-tag">
              <Flame size={13} color="var(--wood-brown)" />
              <span>Indian Kitchen Oil Guide</span>
            </span>
            <h1
              style={{
                fontSize: 'clamp(1.9rem, 4.5vw, 2.7rem)',
                color: 'var(--primary-forest-dark)',
                marginTop: '12px',
                marginBottom: '10px',
                lineHeight: 1.15,
              }}
            >
              Which Oil Fits Your Cooking?
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '15px', maxWidth: '620px', margin: '0 auto' }}>
              From deep frying snacks and daily sabzi-roti to chutneys and hair care—pick the right wood-pressed oil in 30 seconds.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px' }}>
            {OIL_GUIDE_DATA.map((oil, idx) => (
              <div
                key={idx}
                className="responsive-guide-card"
                style={{
                  background: '#ffffff',
                  borderRadius: '16px',
                  border: '1px solid var(--border-refined)',
                  padding: '22px',
                  boxShadow: 'var(--shadow-subtle)',
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
                    <span
                      style={{
                        fontSize: '11.5px',
                        fontWeight: 700,
                        background: 'var(--primary-emerald-surface)',
                        color: 'var(--primary-emerald)',
                        padding: '3px 10px',
                        borderRadius: '6px',
                      }}
                    >
                      {oil.smokePoint}
                    </span>
                    <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--veg-green)' }}>
                      ✓ {oil.stability}
                    </span>
                  </div>

                  <h2 style={{ fontSize: '1.45rem', color: 'var(--primary-forest-dark)', marginBottom: '6px' }}>
                    {oil.name}
                  </h2>

                  <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '10px' }}>
                    <strong>Best for:</strong> {oil.bestFor}
                  </p>

                  <div
                    style={{
                      fontSize: '13px',
                      color: 'var(--wood-brown-dark)',
                      background: 'var(--bg-main)',
                      padding: '10px 12px',
                      borderRadius: '8px',
                    }}
                  >
                    <strong>Taste &amp; Aroma:</strong> {oil.tasteProfile}
                  </div>
                </div>

                <div className="responsive-guide-divider" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '14px' }}>
                  <div>
                    <div style={{ fontSize: '11.5px', color: 'var(--text-light)', fontWeight: 700, textTransform: 'uppercase', marginBottom: '4px' }}>
                      Nutrition Highlight
                    </div>
                    <p style={{ fontSize: '14px', color: 'var(--primary-forest-dark)', fontWeight: 600, margin: 0 }}>
                      {oil.nutritionHighlight}
                    </p>
                  </div>

                  <Link
                    href={`/products/${oil.slug}`}
                    className="btn-luxe-primary"
                    style={{ padding: '10px 18px', fontSize: '13px', width: 'fit-content' }}
                  >
                    <span>View Sizes &amp; Price</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              textAlign: 'center',
              background: '#ffffff',
              borderRadius: '16px',
              border: '1px solid var(--border-refined)',
              padding: '28px 20px',
            }}
          >
            <h2 style={{ fontSize: '1.6rem', color: 'var(--primary-forest-dark)', marginBottom: '6px' }}>
              Need Help Choosing?
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '16px' }}>
              Ask us directly on WhatsApp and we&apos;ll help you pick the right oil for your daily cooking.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-wood"
              style={{ padding: '12px 22px', fontSize: '14px' }}
            >
              <MessageCircle size={16} />
              <span>Ask on WhatsApp</span>
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
