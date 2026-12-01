import type { Metadata } from 'next';
import Link from 'next/link';
import { JewelryHeader } from '@/components/JewelryHeader';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Wood-Pressed Oil in Thirthahalli – Buy Fresh | Snigdha',
  description: 'Buy pure wood-pressed coconut, groundnut and sesame oil in Thirthahalli and Malnad. Fresh wooden-mill batches, glass bottles and direct WhatsApp ordering.',
  alternates: { canonical: 'https://snigdhaorganics.com/wood-pressed-oil-thirthahalli' },
};

export default function ThirthahalliOilPage() {
  const whatsapp = 'https://wa.me/916360914244?text=' + encodeURIComponent('Hi Snigdha, I want to order wood-pressed oil in Thirthahalli.');

  return (
    <div className="snigdha-app">
      <JewelryHeader />
      <main style={{ padding: '48px 0 64px', background: 'var(--bg-main)' }}>
        <div className="container-luxe" style={{ maxWidth: '920px' }}>
          <span className="luxe-tag">Thirthahalli · Malnad Region · Karnataka</span>
          <h1 style={{ marginTop: '14px', fontSize: 'clamp(2rem, 5vw, 3.2rem)', color: 'var(--primary-forest-dark)' }}>
            Wood-Pressed Oil in Thirthahalli
          </h1>
          <p style={{ maxWidth: '720px', fontSize: '17px', marginTop: '14px', lineHeight: 1.75 }}>
            Looking for pure wood-pressed oil in Thirthahalli? Snigdha produces unrefined coconut, groundnut and sesame oils in small wooden-mill batches for Malnad and Karnataka kitchens.
          </p>

          <section style={{ marginTop: '34px', background: '#fff', border: '1px solid var(--border-refined)', borderRadius: '16px', padding: '24px' }}>
            <h2>Fresh oil for Thirthahalli kitchens</h2>
            <p style={{ marginTop: '10px' }}>Coconut oil suits everyday Malnad cooking and coastal-style dishes, while groundnut and sesame oils are practical choices for frying, tadka, chutney pudi and pickles. Every batch is pressed slowly in a wooden mill and packed in glass bottles.</p>
            <h2 style={{ marginTop: '24px' }}>Order directly</h2>
            <p style={{ marginTop: '8px' }}>Share your oil choice, pack size and delivery address on WhatsApp. Our team will confirm availability and delivery before dispatch.</p>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '18px' }}>
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" style={{ background: '#14532d', color: '#fff', borderRadius: '8px', padding: '12px 18px', fontWeight: 700 }}>Order on WhatsApp</a>
              <Link href="/shop" style={{ border: '1px solid #14532d', color: '#14532d', borderRadius: '8px', padding: '12px 18px', fontWeight: 700 }}>View Our Oils</Link>
            </div>
          </section>

          <section style={{ marginTop: '24px' }}>
            <h2>Popular searches</h2>
            <p style={{ marginTop: '8px' }}>Wood pressed coconut oil Thirthahalli · Cold pressed coconut oil Karnataka · Pure coconut oil for cooking · Coconut oil for hair · Thengina enne · Kobbarienne · Mara Ghaana oil</p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
