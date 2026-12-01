'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How is wood-pressed oil better than regular refined supermarket oil?',
      a: 'Refined oils use high heat (200°C+) and chemical solvents like hexane, stripping away natural nutrients and aroma. Snigdha presses seeds slowly in wooden mills below 38°C—keeping Vitamin E, antioxidants, and real taste intact.',
    },
    {
      q: 'Why does Snigdha Coconut Oil turn white or solidify in winter?',
      a: 'Pure, unrefined coconut oil naturally solidifies below 24°C. It is physical proof that there are no mineral oils or chemicals mixed in. Just place the glass bottle in warm water for 2 minutes before pouring.',
    },
    {
      q: 'Can I use Wood-Pressed Groundnut Oil for deep frying?',
      a: 'Yes. Groundnut oil has a high natural smoke point (~225°C), making it ideal for daily tadka, puris, bajjis, dosas, and pakoras without leaving food feeling heavy.',
    },
    {
      q: 'How long do these oils stay fresh without preservatives?',
      a: 'Store them in a cool, dry kitchen shelf away from direct sunlight. Our glass-packed oils stay naturally fresh for 9 to 12 months (Sesame Oil up to 18 months).',
    },
    {
      q: 'How do I place an order?',
      a: 'Simply tap any "Order on WhatsApp" button or message +91 63609 14244 with your chosen oil, pack size, and delivery address. Our team confirms dispatch directly with you via WhatsApp.',
    },
    {
      q: 'Is Snigdha Coconut Oil suitable for cooking, hair and skin?',
      a: 'Yes. Snigdha cold wood-pressed coconut oil is an edible, unrefined virgin coconut oil for daily cooking, hair massage and skin care. Store it in a cool, dry place and warm the glass bottle gently if it solidifies in winter.',
    },
    {
      q: 'What is the coconut oil 1 litre price?',
      a: 'The 1000ml Snigdha cold wood-pressed coconut oil is currently priced at ₹649. Visit the coconut oil product page or confirm the latest pack price through WhatsApp.',
    },
  ];

  return (
    <section id="faq" style={{ padding: 'clamp(48px, 6vw, 72px) 0', background: '#f8faf9' }} aria-label="Frequently Asked Questions">
      <div className="container-luxe">
        <div style={{ maxWidth: '760px', margin: '0 auto' }}>
          <div style={{ marginBottom: '26px', textAlign: 'center' }}>
            <div style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#b45309', marginBottom: '6px' }}>
              Questions &amp; Answers
            </div>
            <h2
              style={{
                fontFamily: "var(--font-display), 'Plus Jakarta Sans', sans-serif",
                fontSize: 'clamp(1.65rem, 3vw, 2.2rem)',
                fontWeight: 800,
                marginBottom: '4px',
                color: '#111827',
              }}
            >
              Common Questions
            </h2>
          </div>

          <div
            style={{
              background: '#ffffff',
              border: '1px solid #dce4de',
              borderRadius: '14px',
              overflow: 'hidden',
            }}
          >
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  style={{
                    borderBottom: idx < faqs.length - 1 ? '1px solid #e5ebe7' : 'none',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    style={{
                      width: '100%',
                      padding: '18px 20px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      textAlign: 'left',
                      gap: '12px',
                    }}
                    aria-expanded={isOpen}
                  >
                    <span style={{ fontSize: '15px', fontWeight: 700, color: '#111827', lineHeight: 1.45 }}>
                      {faq.q}
                    </span>
                    <ChevronDown
                      size={18}
                      color={isOpen ? '#14532d' : '#374151'}
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease',
                        flexShrink: 0,
                      }}
                    />
                  </button>

                  {isOpen && (
                    <div
                      style={{
                        padding: '0 20px 18px',
                        fontSize: '14px',
                        color: '#374151',
                        lineHeight: 1.65,
                      }}
                    >
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
