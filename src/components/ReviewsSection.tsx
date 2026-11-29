'use client';

import React from 'react';
import { Star, ShieldCheck } from 'lucide-react';

export const ReviewsSection: React.FC = () => {
  const reviews = [
    {
      name: 'Ananya Natarajan',
      location: 'Malleswaram, Bengaluru',
      rating: 5,
      title: 'Genuinely pure — solidifies naturally in winter',
      quote:
        'Switched our home kitchen from supermarket coconut oil to Snigdha 6 months ago. Clean fresh copra aroma, no burnt smell, and it solidifies below 24°C just like real unrefined oil should.',
    },
    {
      name: 'Raghavendra & Suma',
      location: 'Jayalakshmipuram, Mysuru',
      rating: 5,
      title: 'Lighter dosas and pakoras without heaviness',
      quote:
        'We use the 1L Groundnut Oil for all daily tadka and weekend frying. Food feels much lighter and less greasy, and the glass bottle packaging arrived completely intact.',
    },
    {
      name: 'Prashanth Kulkarni',
      location: 'Vidyanagar, Hubballi',
      rating: 5,
      title: 'Authentic sesame oil for chutney pudi & massage',
      quote:
        'You can actually smell the real sesame and palm jaggery blend. Great with morning idli-dose chutney pudi, and my parents also use it for joint massage.',
    },
  ];

  return (
    <section
      id="reviews"
      style={{
        padding: 'clamp(48px, 6vw, 72px) 0',
        background: '#ffffff',
        borderTop: '1px solid #dce4de',
        borderBottom: '1px solid #dce4de',
      }}
      aria-label="Customer Reviews"
    >
      <div className="container-luxe">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '12px',
            marginBottom: '26px',
          }}
        >
          <div>
            <div style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#b45309', marginBottom: '6px' }}>
              Customer Notes
            </div>
            <h2
              style={{
                fontFamily: "var(--font-display), 'Plus Jakarta Sans', sans-serif",
                fontSize: 'clamp(1.65rem, 3vw, 2.2rem)',
                fontWeight: 800,
                margin: 0,
                color: '#111827',
              }}
            >
              Trusted by 2,400+ Indian Households
            </h2>
          </div>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: '#f8faf9',
              padding: '8px 14px',
              borderRadius: '8px',
              border: '1px solid #dce4de',
            }}
          >
            <div style={{ display: 'flex', color: '#b45309' }}>
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} fill="currentColor" />
              ))}
            </div>
            <strong style={{ fontSize: '13.5px', color: '#111827' }}>4.9 / 5</strong>
            <span style={{ fontSize: '13px', color: '#374151' }}>Verified Buyers</span>
          </div>
        </div>

        <div className="reviews-responsive-grid">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              style={{
                background: '#f8faf9',
                border: '1px solid #dce4de',
                borderRadius: '12px',
                padding: '22px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                height: '100%',
              }}
            >
              <div>
                <div style={{ display: 'flex', color: '#b45309', gap: '2px', marginBottom: '10px' }}>
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-display), 'Plus Jakarta Sans', sans-serif",
                    fontSize: '15.5px',
                    fontWeight: 700,
                    color: '#111827',
                    lineHeight: 1.4,
                    marginBottom: '8px',
                  }}
                >
                  &ldquo;{rev.title}&rdquo;
                </h3>
                <p style={{ fontSize: '14px', color: '#374151', lineHeight: 1.6, marginBottom: '18px' }}>
                  {rev.quote}
                </p>
              </div>

              <div
                style={{
                  borderTop: '1px solid #dce4de',
                  paddingTop: '12px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <div>
                  <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#111827' }}>{rev.name}</div>
                  <div style={{ fontSize: '12.5px', color: '#4b5563' }}>{rev.location}</div>
                </div>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '12px',
                    color: '#14532d',
                    fontWeight: 700,
                    whiteSpace: 'nowrap',
                  }}
                >
                  <ShieldCheck size={14} />
                  Verified
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
