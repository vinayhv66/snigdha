import type { Metadata } from 'next';
import Link from 'next/link';
import { JewelryHeader } from '@/components/JewelryHeader';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Privacy Policy | Snigdha Pure Wood-Pressed Oils',
  description:
    'Privacy Policy for Snigdha Agro Naturals explaining information collection, cookies, Google AdSense advertising disclosures, and contact enquiry handling.',
  alternates: {
    canonical: 'https://snigdhaorganics.com/privacy-policy',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="snigdha-app">
      <JewelryHeader />

      <main style={{ padding: '48px 0 72px', background: 'var(--bg-main)' }}>
        <div className="container-luxe" style={{ maxWidth: '820px' }}>
          <div style={{ marginBottom: '28px' }}>
            <span className="luxe-tag">Legal &amp; Transparency</span>
            <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', color: 'var(--primary-forest-dark)', marginTop: '10px', marginBottom: '8px' }}>
              Privacy Policy
            </h1>
            <p style={{ fontSize: '13.5px', color: 'var(--text-light)' }}>
              Last updated: November 2026 • Snigdha Agro Naturals
            </p>
          </div>

          <div style={{ background: '#ffffff', borderRadius: '14px', border: '1px solid var(--border-refined)', padding: '28px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <section>
              <h2 style={{ fontSize: '1.35rem', color: 'var(--primary-forest-dark)', marginBottom: '6px' }}>1. Information We Collect</h2>
              <p>
                Snigdha Agro Naturals (&ldquo;Snigdha&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;) operates https://snigdhaorganics.com as an informational and product showcase website. We do not collect online card or payment credentials on this website. When you contact us via our enquiry form, email (care@snigdhaorganics.com), phone, or WhatsApp (+91 63609 14244), we use the name, phone number, email address, or delivery details you voluntarily provide solely to respond to your enquiry or fulfill your WhatsApp order.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: '1.35rem', color: 'var(--primary-forest-dark)', marginBottom: '6px' }}>2. Log Files &amp; Cookies</h2>
              <p>
                Like most websites, standard server logs may record non-personally identifiable technical information such as browser type, device type, referring pages, and timestamps to maintain site reliability and security. Cookies may be used to remember basic preferences and deliver relevant content.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: '1.35rem', color: 'var(--primary-forest-dark)', marginBottom: '6px' }}>3. Google AdSense &amp; Third-Party Advertising Partners</h2>
              <p>
                We may display advertisements served by Google AdSense and its certified third-party ad networks. Third-party vendors, including Google, use cookies (such as the DoubleClick/AdSense cookie) to serve ads based on a visitor&apos;s prior visits to this website or other websites on the internet.
              </p>
              <p style={{ marginTop: '8px' }}>
                Visitors may opt out of personalized advertising by visiting{' '}
                <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary-forest)', textDecoration: 'underline' }}>
                  Google Ads Settings
                </a>{' '}
                or by visiting{' '}
                <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary-forest)', textDecoration: 'underline' }}>
                  aboutads.info
                </a>
                .
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: '1.35rem', color: 'var(--primary-forest-dark)', marginBottom: '6px' }}>4. Data Sharing &amp; Retention</h2>
              <p>
                We do not sell, rent, or trade your personal contact details to third parties. Contact information shared for WhatsApp order coordination is retained only as long as needed to deliver your products, provide customer care, and meet Indian regulatory record-keeping requirements.
              </p>
            </section>

            <section>
              <h2 style={{ fontSize: '1.35rem', color: 'var(--primary-forest-dark)', marginBottom: '6px' }}>5. Your Rights &amp; Contact</h2>
              <p>
                You may request access to, correction of, or deletion of any personal details you have shared with us by writing to{' '}
                <a href="mailto:care@snigdhaorganics.com" style={{ color: 'var(--primary-forest)', textDecoration: 'underline' }}>
                  care@snigdhaorganics.com
                </a>{' '}
                or visiting our <Link href="/contact" style={{ color: 'var(--primary-forest)', textDecoration: 'underline' }}>Contact page</Link>.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
