import type { Metadata } from 'next';
import Link from 'next/link';
import { JewelryHeader } from '@/components/JewelryHeader';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Disclaimer | Snigdha Pure Wood-Pressed Oils',
  description:
    'Food, culinary, and informational disclaimer for Snigdha Agro Naturals wood-pressed cooking oils.',
  alternates: {
    canonical: 'https://snigdhaorganics.com/disclaimer',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function DisclaimerPage() {
  return (
    <div className="snigdha-app">
      <JewelryHeader />

      <main style={{ padding: '48px 0 72px', background: 'var(--bg-main)' }}>
        <div className="container-luxe" style={{ maxWidth: '820px' }}>
          <div style={{ marginBottom: '28px' }}>
            <span className="luxe-tag">Editorial &amp; Food Notice</span>
            <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', color: 'var(--primary-forest-dark)', marginTop: '10px', marginBottom: '8px' }}>
              Disclaimer
            </h1>
            <p style={{ fontSize: '13.5px', color: 'var(--text-light)' }}>
              Snigdha Agro Naturals • FSSAI Central Lic: 12423008000492
            </p>
          </div>

          <div style={{ background: '#ffffff', borderRadius: '14px', border: '1px solid var(--border-refined)', padding: '28px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <section>
              <h2 style={{ fontSize: '1.35rem', color: 'var(--primary-forest-dark)', marginBottom: '6px' }}>1. General Culinary Information</h2>
              <p>
                All guides, culinary notes, nutritional tables, and oil comparisons on https://snigdhaorganics.com are published in good faith for general informational and household cooking purposes only.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: '1.35rem', color: 'var(--primary-forest-dark)', marginBottom: '6px' }}>2. Not Medical Advice</h2>
              <p>
                Snigdha wood-pressed oils are natural food products and are not intended to diagnose, treat, cure, or prevent any disease or medical condition. If you have food allergies (such as peanut/groundnut or sesame allergies), cardiovascular conditions, or specific dietary restrictions, please consult a qualified healthcare professional before changing your diet.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: '1.35rem', color: 'var(--primary-forest-dark)', marginBottom: '6px' }}>3. External Links &amp; Advertising</h2>
              <p>
                Our site may display third-party advertisements (such as Google AdSense) or link to external services like WhatsApp. We do not endorse or assume responsibility for third-party content or privacy practices outside our domain. For questions, please reach out via our{' '}
                <Link href="/contact" style={{ color: 'var(--primary-forest)', textDecoration: 'underline' }}>Contact page</Link>.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
