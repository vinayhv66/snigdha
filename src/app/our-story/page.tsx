import type { Metadata } from 'next';
import Link from 'next/link';
import { JewelryHeader } from '@/components/JewelryHeader';
import { Footer } from '@/components/Footer';
import { Trees, Heart, MapPin, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Our Story & Malnad Region Farmers | Snigdha Pure Oils',
  description:
    'Learn how Snigdha partners with farming families across the Malnad region to craft pure Mara Ghaana wood-pressed cooking oils.',
  alternates: {
    canonical: 'https://snigdhaorganics.com/our-story',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function OurStoryPage() {
  return (
    <div className="snigdha-app">
      <JewelryHeader />

      <main style={{ padding: '40px 0 64px', background: 'var(--bg-main)' }}>
        <div className="container-luxe" style={{ maxWidth: '900px' }}>
          <div style={{ textAlign: 'center', marginBottom: '36px' }}>
            <span className="luxe-tag">
              <Heart size={13} color="var(--wood-brown)" />
              <span>Malnad Region Farmers &amp; Craft</span>
            </span>
            <h1
              style={{
                fontSize: 'clamp(2rem, 4.5vw, 3rem)',
                color: 'var(--primary-forest-dark)',
                marginTop: '12px',
                marginBottom: '12px',
                lineHeight: 1.15,
              }}
            >
              Real Cooking Oil, Straight From the Malnad Region
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '15.5px', maxWidth: '640px', margin: '0 auto' }}>
              We started Snigdha with one straightforward goal: replace heavily refined, hexane-extracted supermarket oils with fresh, honest wood-pressed oils made by local farming families.
            </p>
          </div>

          <div
            style={{
              background: '#ffffff',
              borderRadius: '16px',
              border: '1px solid var(--border-refined)',
              padding: '24px',
              marginBottom: '24px',
              boxShadow: 'var(--shadow-subtle)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--primary-forest)', fontWeight: 700, fontSize: '12px', textTransform: 'uppercase', marginBottom: '8px' }}>
              <MapPin size={15} />
              <span>Single-Origin Sourcing</span>
            </div>
            <h2 style={{ fontSize: 'clamp(1.45rem, 3vw, 1.9rem)', color: 'var(--primary-forest-dark)', marginBottom: '10px' }}>
              Grown Across the Malnad Region
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '14.5px', lineHeight: 1.65, marginBottom: '20px' }}>
              Our coconuts, groundnuts, sesame seeds, and safflower come directly from partner farming families across the Malnad region of Karnataka. Seeds are naturally sun-dried before pressing.
              <br /><span lang="kn">ತೀರ್ಥಹಳ್ಳಿ ಮತ್ತು ಮಲ್ನಾಡಿನ ರೈತ ಕುಟುಂಬಗಳಿಂದ ತೆಂಗಿನಕಾಯಿ, ಶೇಂಗಾ, ಎಳ್ಳು ಮತ್ತು ಕುಸುಬೆ ಬೀಜವನ್ನು ನೇರವಾಗಿ ಪಡೆಯಲಾಗುತ್ತದೆ.</span>
            </p>

            <div className="responsive-3col" style={{ borderTop: '1px solid var(--border-ultra-light)', paddingTop: '18px', textAlign: 'center' }}>
              <div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--wood-brown)', fontFamily: 'var(--font-display), sans-serif' }}>100%</div>
                <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Sulfur-Free Sun Drying</div>
              </div>
              <div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary-forest)', fontFamily: 'var(--font-display), sans-serif' }}>34 Families</div>
                <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Malnad Region Partner Farms</div>
              </div>
              <div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--gold-accent)', fontFamily: 'var(--font-display), sans-serif' }}>&lt; 38°C</div>
                <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Cold Wooden Mill Pressing</div>
              </div>
            </div>
          </div>

          <div
            style={{
              background: '#ffffff',
              borderRadius: '16px',
              border: '1px solid var(--border-refined)',
              padding: '24px',
              marginBottom: '28px',
              boxShadow: 'var(--shadow-subtle)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--wood-brown)', fontWeight: 700, fontSize: '12px', textTransform: 'uppercase', marginBottom: '8px' }}>
              <Trees size={15} />
              <span>Traditional Mara Ghaana</span>
            </div>
            <h2 style={{ fontSize: 'clamp(1.45rem, 3vw, 1.9rem)', color: 'var(--primary-forest-dark)', marginBottom: '10px' }}>
              Why Wooden Pressing Matters
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '14.5px', lineHeight: 1.65, marginBottom: '10px' }}>
              Unlike steel expellers that heat oil up to 85°C and commercial refineries that run above 200°C, wooden mortars absorb friction heat and rotate slowly at 14 RPM.
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: '14.5px', lineHeight: 1.65, margin: 0 }}>
              The result is pure, unbleached oil with its natural aroma, Vitamin E, and healthy fatty acids intact—ready for everyday Indian cooking.
            </p>
          </div>

          <div style={{ textAlign: 'center' }}>
            <Link href="/shop" className="btn-luxe-primary" style={{ padding: '13px 26px', fontSize: '14px' }}>
              <span>Explore Our Pure Oils</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
