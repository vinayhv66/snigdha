'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MessageCircle, ArrowRight } from 'lucide-react';

export const LuxeProductHero: React.FC = () => {
  const whatsappUrl =
    'https://wa.me/916360914244?text=' +
    encodeURIComponent('Hi Snigdha, I would like to order wood-pressed cooking oils.');

  return (
    <section
      id="showcase"
      aria-label="Snigdha Wood-Pressed Oils"
      style={{
        padding: 'clamp(36px, 5vw, 60px) 0',
        background: '#ffffff',
        borderBottom: '1px solid #dce4de',
      }}
    >
      <div className="container-luxe">
        <div className="hero-grid">
          <div className="hero-copy">
            <div
              style={{
                display: 'inline-block',
                fontSize: '12px',
                fontWeight: 700,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: '#92400e',
                background: '#fef3c7',
                padding: '5px 12px',
                borderRadius: '6px',
                marginBottom: '16px',
              }}
            >
              Wood-Pressed in the Malnad Region • Small Batches
            </div>

            <h1
              style={{
                fontFamily: "var(--font-display), 'Plus Jakarta Sans', sans-serif",
                fontSize: 'clamp(2rem, 4.2vw, 3.1rem)',
                fontWeight: 800,
                lineHeight: 1.12,
                color: '#111827',
                marginBottom: '16px',
                letterSpacing: '-0.025em',
              }}
            >
              Pure Wood-Pressed Coconut & Cooking Oils in Karnataka
              <br />
              <span lang="kn" style={{ fontSize: '0.72em', color: '#14532d', fontWeight: 700 }}>ತೀರ್ಥಹಳ್ಳಿಯ ಶುದ್ಧ ಮರದ ಗಾಣ ಎಣ್ಣೆ — ಪ್ರತಿದಿನದ ಪಾಕಶಾಲೆಗೆ</span>
            </h1>

            <p
              style={{
                fontSize: '16px',
                color: '#374151',
                lineHeight: 1.65,
                marginBottom: '26px',
                maxWidth: '470px',
              }}
            >
              Pressed slowly below 38°C in traditional wooden mills with zero refining or hexane chemicals. Packed fresh in glass bottles—order directly on WhatsApp.
              <br /><span lang="kn">ಸಾವಯವ ಬೀಜ ಮತ್ತು ತೆಂಗಿನಕಾಯಿ — ಶುದ್ಧ ಮರದ ಗಾಣದಲ್ಲಿ ನಿಧಾನವಾಗಿ ಹಿಂಡಿ.</span>
            </p>

            <div className="hero-cta-row">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-luxe-primary"
                style={{
                  padding: '13px 24px',
                  fontSize: '14.5px',
                }}
              >
                <MessageCircle size={17} />
                <span>Order on WhatsApp</span>
              </a>

              <Link
                href="#collection"
                style={{
                  background: '#ffffff',
                  color: '#111827',
                  padding: '13px 22px',
                  borderRadius: '8px',
                  fontWeight: 600,
                  fontSize: '14.5px',
                  border: '1.5px solid #cbd5ce',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                }}
              >
                <span>Explore Our Oils</span>
                <ArrowRight size={15} />
              </Link>
            </div>

            <div className="hero-meta-strip">
              <span>100% Unrefined</span>
              <span className="hero-dot">•</span>
              <span>Glass Bottles Only</span>
              <span className="hero-dot">•</span>
              <span>Malnad Region, Karnataka</span>
            </div>
          </div>

          <div className="hero-media-card">
            <Image
              src="/assets/images/snigdha_landscape_hero.jpg"
              alt="Snigdha pure wood-pressed oils with wooden mill and fresh coconuts"
              fill
              style={{
                objectFit: 'cover',
                objectPosition: 'center',
              }}
              priority
              quality={92}
              sizes="(max-width: 767px) 100vw, 540px"
            />
          </div>
        </div>
      </div>

      <style>{`
        .hero-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 30px;
          align-items: center;
        }
        .hero-copy {
          text-align: left;
        }
        .hero-cta-row {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 24px;
        }
        .hero-meta-strip {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 8px 12px;
          padding-top: 16px;
          border-top: 1px solid #e5ebe7;
          font-size: 13px;
          font-weight: 600;
          color: #374151;
        }
        .hero-dot {
          color: #b45309;
        }
        .hero-media-card {
          position: relative;
          width: 100%;
          height: 260px;
          border-radius: 14px;
          overflow: hidden;
          background: #eef3ef;
          border: 1px solid #dce4de;
          box-shadow: 0 12px 30px rgba(17, 24, 39, 0.08);
        }
        @media (max-width: 480px) {
          .hero-cta-row > a {
            flex: 1 1 100%;
          }
        }
        @media (min-width: 768px) {
          .hero-grid {
            grid-template-columns: 1fr 1fr;
            gap: 48px;
          }
          .hero-media-card {
            height: 400px;
          }
        }
      `}</style>
    </section>
  );
};
