import type { Metadata } from 'next';
import { JewelryHeader } from '@/components/JewelryHeader';
import { Footer } from '@/components/Footer';
import { TrackBatchClient } from '@/components/TrackBatchClient';

export const metadata: Metadata = {
  title: 'Verify Your Bottle Batch & Farm Origin | Snigdha Pure Oils',
  description:
    'Enter the batch code on your Snigdha wood-pressed oil bottle to verify farm origin, harvest date, pressing date, and FSSAI purity details.',
  alternates: {
    canonical: 'https://snigdhaorganics.com/track-batch',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function TrackBatchPage() {
  return (
    <div className="snigdha-app" style={{ background: 'var(--bg-main)', minHeight: '100vh' }}>
      <JewelryHeader />

      <main style={{ padding: '40px 16px 72px', maxWidth: '540px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <h1
            style={{
              fontFamily: "var(--font-display), 'Plus Jakarta Sans', sans-serif",
              fontSize: 'clamp(1.85rem, 4.5vw, 2.45rem)',
              fontWeight: 800,
              color: '#111827',
              margin: '0 0 8px',
              lineHeight: 1.15,
            }}
          >
            Verify Your Bottle Batch
          </h1>
          <p style={{ fontSize: '15px', color: '#374151', margin: 0 }}>
            Enter the batch code printed on your bottle to check farm origin and pressing details.
          </p>
        </div>

        <TrackBatchClient />
      </main>

      <Footer />
    </div>
  );
}
