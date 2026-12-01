import type { Metadata } from 'next';
import Link from 'next/link';
import { JewelryHeader } from '@/components/JewelryHeader';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Wood-Pressed Oil in Shivamogga (Shimoga) | Snigdha',
  description: 'Buy pure wood-pressed coconut, groundnut and sesame oil in Shivamogga. Fresh Malnad batches delivered across Shimoga town and nearby areas.',
  alternates: { canonical: 'https://snigdhaorganics.com/wood-pressed-oil-shivamogga' },
};

export default function ShivamoggaOilPage() {
  const whatsapp = 'https://wa.me/916360914244?text=' + encodeURIComponent('Hi Snigdha, I want to order wood-pressed oil in Shivamogga.');

  return (
    <div className="snigdha-app">
      <JewelryHeader />
      <main style={{ padding: '48px 0 64px', background: 'var(--bg-main)' }}>
        <div className="container-luxe" style={{ maxWidth: '920px' }}>
          <span className="luxe-tag">Shivamogga · Shimoga · Malnad Karnataka</span>
          <h1 style={{ marginTop: '14px', fontSize: 'clamp(2rem, 5vw, 3.2rem)', color: 'var(--primary-forest-dark)' }}>
            Wood-Pressed Oil in Shivamogga
          </h1>
          <p style={{ maxWidth: '720px', fontSize: '17px', marginTop: '14px', lineHeight: 1.75 }}>
            Snigdha supplies fresh, unrefined wood-pressed coconut, groundnut and sesame oil to Shivamogga (Shimoga) customers from the Malnad region.
          </p>

          <section style={{ marginTop: '34px', background: '#fff', border: '1px solid var(--border-refined)', borderRadius: '16px', padding: '24px' }}>
            <h2>Choose the right oil for your kitchen</h2>
            <p style={{ marginTop: '10px' }}>Coconut oil works well for cooking and traditional household care. Groundnut oil is suitable for frying and dosa or puri preparation, while sesame oil is commonly used for chutney pudi, pickles and seasoning.</p>
            <h2 style={{ marginTop: '24px' }}>Delivery and ordering</h2>
            <p style={{ marginTop: '8px' }}>Send your delivery area and required pack size on WhatsApp. Availability, courier charge and delivery timing will be confirmed before dispatch.</p>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '18px' }}>
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" style={{ background: '#14532d', color: '#fff', borderRadius: '8px', padding: '12px 18px', fontWeight: 700 }}>Order on WhatsApp</a>
              <Link href="/products/wood-pressed-coconut-oil" style={{ border: '1px solid #14532d', color: '#14532d', borderRadius: '8px', padding: '12px 18px', fontWeight: 700 }}>Coconut Oil</Link>
            </div>
          </section>

          <section style={{ marginTop: '24px' }}>
            <h2>Popular searches</h2>
            <p style={{ marginTop: '8px' }}>Wood pressed oil Shivamogga · Wood pressed coconut oil Shimoga · Pure coconut oil Shivamogga · Cold pressed coconut oil Karnataka · Thengina enne · Shenga enne · Ellu enne</p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
