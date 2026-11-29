import type { Metadata } from 'next';
import Link from 'next/link';
import { JewelryHeader } from '@/components/JewelryHeader';
import { Footer } from '@/components/Footer';
import { Trees, Sun, Droplet, Flame, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Our 4-Step Wooden Mill Process | Snigdha Pure Oils',
  description:
    'Discover how Snigdha extracts unrefined cooking oils using sun-dried seeds, hardwood Mara Ghaana mills below 38°C, and natural cotton cloth filtration.',
  alternates: {
    canonical: 'https://snigdhaorganics.com/our-process',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function OurProcessPage() {
  const steps = [
    {
      icon: <Sun size={20} color="var(--wood-brown)" />,
      bg: 'var(--bg-subtle)',
      title: '1. Sun-Dried Seeds (No Sulfur)',
      desc: 'Seeds and coconuts are dried naturally under sunlight on clean raised platforms—zero sulfur fumigation or chemical preservatives.',
    },
    {
      icon: <Trees size={20} color="var(--primary-forest)" />,
      bg: 'var(--primary-forest-surface)',
      title: '2. Pressed in Wooden Mills',
      desc: 'Crushed in traditional hardwood mortars that naturally absorb friction warmth, preventing nutrient breakdown.',
    },
    {
      icon: <Flame size={20} color="var(--gold-accent)" />,
      bg: 'var(--gold-subtle)',
      title: '3. Strictly Below 38°C',
      desc: 'Slow 14 RPM pressing keeps oil at room temperature so natural Vitamin E, antioxidants, and fresh aroma stay intact.',
    },
    {
      icon: <Droplet size={20} color="var(--veg-green)" />,
      bg: 'var(--primary-forest-surface)',
      title: '4. Settled & Cloth Filtered',
      desc: 'Oil rests for 48 hours and passes through unbleached cotton cloth before bottling in glass. No bleaching or deodorizing.',
    },
  ];

  return (
    <div className="snigdha-app">
      <JewelryHeader />

      <main style={{ padding: '40px 0 64px', background: 'var(--bg-main)' }}>
        <div className="container-luxe" style={{ maxWidth: '940px' }}>
          <div style={{ textAlign: 'center', marginBottom: '36px' }}>
            <span className="luxe-tag">
              <Trees size={13} color="var(--wood-brown)" />
              <span>4-Step Wooden Mill Process</span>
            </span>
            <h1
              style={{
                fontSize: 'clamp(2rem, 4.5vw, 2.9rem)',
                color: 'var(--primary-forest-dark)',
                marginTop: '12px',
                marginBottom: '10px',
                lineHeight: 1.15,
              }}
            >
              How We Make Pure Wood-Pressed Oil
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '15px', maxWidth: '620px', margin: '0 auto' }}>
              Simple, transparent small-batch pressing—with zero chemical solvents, zero bleaching earth, and zero heat refining.
            </p>
          </div>

          <div className="responsive-2col" style={{ marginBottom: '32px' }}>
            {steps.map((step, idx) => (
              <div
                key={idx}
                style={{
                  background: '#ffffff',
                  borderRadius: '16px',
                  border: '1px solid var(--border-refined)',
                  padding: '22px',
                  boxShadow: 'var(--shadow-subtle)',
                }}
              >
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '10px',
                    background: step.bg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '14px',
                  }}
                >
                  {step.icon}
                </div>
                <h2 style={{ fontFamily: "'Inter', sans-serif", fontSize: '16px', fontWeight: 700, color: 'var(--primary-forest-dark)', marginBottom: '6px' }}>
                  {step.title}
                </h2>
                <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.6, margin: 0 }}>
                  {step.desc}
                </p>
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
              boxShadow: 'var(--shadow-subtle)',
            }}
          >
            <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 1.9rem)', color: 'var(--primary-forest-dark)', marginBottom: '8px' }}>
              Taste the Difference in Everyday Cooking
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '14.5px', maxWidth: '500px', margin: '0 auto 20px' }}>
              Bottled fresh in glass—browse our oils and order directly on WhatsApp.
            </p>
            <Link href="/shop" className="btn-luxe-primary" style={{ padding: '12px 24px', fontSize: '14px' }}>
              <span>View Our Oils</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
