import type { Metadata } from 'next';
import { JewelryHeader } from '@/components/JewelryHeader';
import { LuxeProductHero } from '@/components/LuxeProductHero';
import { HomeCollectionIsland } from '@/components/HomeCollectionIsland';
import { ContactSection } from '@/components/ContactSection';
import { ReviewsSection } from '@/components/ReviewsSection';
import { FAQSection } from '@/components/FAQSection';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Wood-Pressed Coconut Oil in Thirthahalli | Snigdha',
  description:
    'Buy pure wood-pressed coconut oil in Thirthahalli and across Karnataka. Cold-pressed, virgin coconut oil for cooking, hair and skin in 500 ml, 1 L and 5 L glass packs. ತೆಂಗಿನ ಎಣ್ಣೆ, ಕೊಡಗೊಂಡಿ ಎಣ್ಣೆ.',
  alternates: {
    canonical: 'https://snigdhaorganics.com',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Home() {
  const whyPoints = [
    {
      num: '01',
      title: 'Cold Pressed Below 38°C',
      desc: 'Slow wooden rotation prevents friction heat, keeping natural Vitamin E, antioxidants, and taste intact.',
    },
    {
      num: '02',
      title: 'Single-Origin & Zero Hexane',
      desc: 'Pure sun-dried seeds and coconuts from the Malnad region. No chemical solvents, bleaching, or blending.',
    },
    {
      num: '03',
      title: 'Glass Bottled & Traceable',
      desc: 'Zero plastic leaching. Every bottle carries a batch code linking directly to its farm harvest and lab check.',
    },
  ];

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How is wood-pressed oil better than regular refined supermarket oil?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Refined oils use high heat (200°C+) and chemical solvents like hexane, stripping away natural nutrients and aroma. Snigdha presses seeds slowly in wooden mills below 38°C—keeping Vitamin E, antioxidants, and real taste intact.',
        },
      },
      {
        '@type': 'Question',
        name: 'Why does Snigdha Coconut Oil turn white or solidify in winter?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Pure, unrefined coconut oil naturally solidifies below 24°C. Just place the glass bottle in warm water for 2 minutes before pouring.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can I use Wood-Pressed Groundnut Oil for deep frying?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. Groundnut oil has a high natural smoke point (~225°C), making it ideal for daily tadka, puris, bajjis, dosas, and pakoras.',
        },
      },
      {
        '@type': 'Question',
        name: 'How do I place an order?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Simply tap any Order on WhatsApp button or message +91 63609 14244 with your chosen oil, pack size, and delivery address.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can coconut oil be used for face and overnight skin care?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Pure, unrefined coconut oil can be used for facial massage or overnight skin care by people who tolerate it. Patch test first, use a small amount, and avoid it if it causes clogged pores or irritation.',
        },
      },
      {
        '@type': 'Question',
        name: 'What is the price of pure virgin coconut oil?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Snigdha 500ml pure virgin wood-pressed coconut oil is ₹349 and the 1000ml pack is ₹649. The 5L edible coconut oil can is ₹2999.',
        },
      },
    ],
  };

  return (
    <div className="snigdha-app">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c'),
        }}
      />

      <JewelryHeader />

      <main>
        <LuxeProductHero />

        <HomeCollectionIsland />

        <section
          aria-label="Why Wood-Pressed Oil"
          style={{
            padding: 'clamp(48px, 6vw, 72px) 0',
            background: '#ffffff',
            borderTop: '1px solid #dce4de',
            borderBottom: '1px solid #dce4de',
          }}
        >
          <div className="container-luxe">
            <div style={{ marginBottom: '28px' }}>
              <div style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#b45309', marginBottom: '6px' }}>
                The Difference
              </div>
              <h2
                style={{
                  fontFamily: "var(--font-display), 'Plus Jakarta Sans', sans-serif",
                  fontSize: 'clamp(1.65rem, 3vw, 2.2rem)',
                  fontWeight: 800,
                  color: '#111827',
                  margin: 0,
                }}
              >
                Why Switch From Refined Oil
              </h2>
            </div>

            <div className="responsive-3col">
              {whyPoints.map((pt) => (
                <div
                  key={pt.num}
                  style={{
                    background: '#f8faf9',
                    borderRadius: '12px',
                    padding: '24px',
                    border: '1px solid #dce4de',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: "var(--font-display), 'Plus Jakarta Sans', sans-serif",
                        fontSize: '1.35rem',
                        fontWeight: 800,
                        color: '#b45309',
                        marginBottom: '10px',
                      }}
                    >
                      {pt.num}
                    </div>
                    <h3 style={{ fontFamily: "var(--font-display), 'Plus Jakarta Sans', sans-serif", fontSize: '16px', fontWeight: 700, color: '#111827', marginBottom: '8px' }}>
                      {pt.title}
                    </h3>
                    <p style={{ fontSize: '14px', color: '#374151', margin: 0, lineHeight: 1.6 }}>
                      {pt.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ContactSection />

        <ReviewsSection />

        <FAQSection />
      </main>

      <Footer />
    </div>
  );
}
