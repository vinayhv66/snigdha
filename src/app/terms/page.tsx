import type { Metadata } from 'next';
import Link from 'next/link';
import { JewelryHeader } from '@/components/JewelryHeader';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Terms & Conditions | Snigdha Pure Wood-Pressed Oils',
  description:
    'Terms and Conditions governing the use of snigdhaorganics.com, product information, WhatsApp orders, and intellectual property of Snigdha Agro Naturals.',
  alternates: {
    canonical: 'https://snigdhaorganics.com/terms',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function TermsPage() {
  return (
    <div className="snigdha-app">
      <JewelryHeader />

      <main style={{ padding: '48px 0 72px', background: 'var(--bg-main)' }}>
        <div className="container-luxe" style={{ maxWidth: '820px' }}>
          <div style={{ marginBottom: '28px' }}>
            <span className="luxe-tag">Website Usage Terms</span>
            <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', color: 'var(--primary-forest-dark)', marginTop: '10px', marginBottom: '8px' }}>
              Terms &amp; Conditions
            </h1>
            <p style={{ fontSize: '13.5px', color: 'var(--text-light)' }}>
              Last updated: November 2026 • Snigdha Agro Naturals
            </p>
          </div>

          <div style={{ background: '#ffffff', borderRadius: '14px', border: '1px solid var(--border-refined)', padding: '28px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <section>
              <h2 style={{ fontSize: '1.35rem', color: 'var(--primary-forest-dark)', marginBottom: '6px' }}>1. Acceptance of Terms</h2>
              <p>
                By accessing and browsing https://snigdhaorganics.com, you agree to comply with these Terms &amp; Conditions and all applicable laws of India. If you do not agree with any part of these terms, please discontinue use of this website.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: '1.35rem', color: 'var(--primary-forest-dark)', marginBottom: '6px' }}>2. Product Information &amp; WhatsApp Orders</h2>
              <p>
                This website provides product specifications, origin details, and indicative retail pricing for Snigdha wood-pressed oils. No automated online checkout or payment processing occurs on this site. All orders are confirmed directly via WhatsApp (+91 63609 14244) or phone, subject to fresh batch availability and serviceable delivery locations.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: '1.35rem', color: 'var(--primary-forest-dark)', marginBottom: '6px' }}>3. Natural Product Variations</h2>
              <p>
                Because Snigdha oils are cold wood-pressed in small agricultural batches without artificial bleaching or stabilizers, slight natural variations in color, aroma, and winter solidification (for coconut oil below 24°C) are normal characteristics of unrefined oil.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: '1.35rem', color: 'var(--primary-forest-dark)', marginBottom: '6px' }}>4. Intellectual Property</h2>
              <p>
                All brand emblems, photography, written guides, and layout elements published on this website belong to Snigdha Agro Naturals and may not be copied, republished, or redistributed for commercial use without prior written permission.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: '1.35rem', color: 'var(--primary-forest-dark)', marginBottom: '6px' }}>5. Governing Law &amp; Contact</h2>
              <p>
                These terms are governed by the laws of India, with jurisdiction in Karnataka. For questions, contact us at{' '}
                <a href="mailto:care@snigdhaorganics.com" style={{ color: 'var(--primary-forest)', textDecoration: 'underline' }}>
                  care@snigdhaorganics.com
                </a>{' '}
                or visit our <Link href="/contact" style={{ color: 'var(--primary-forest)', textDecoration: 'underline' }}>Contact page</Link>.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
