'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PRODUCTS, Product } from '@/data/products';
import { MessageCircle, ArrowRight, Info } from 'lucide-react';

interface SignatureCollectionProps {
  onQuickView?: (product: Product) => void;
}

const USE_CASES: Record<string, string> = {
  'wood-pressed-coconut-oil': 'Daily cooking, coastal dishes & hair care',
  'wood-pressed-groundnut-oil': 'Deep frying, snacks, dosas & curries',
  'wood-pressed-sesame-oil': 'Chutney pudi, pickles & body massage',
};

const getWhatsAppOrderUrl = (productName: string, volume: string, price: number) => {
  const msg = `Hi Snigdha, I would like to order ${productName} (${volume}) - ₹${price}. Please share availability.`;
  return `https://wa.me/916360914244?text=${encodeURIComponent(msg)}`;
};

export const SignatureCollection: React.FC<SignatureCollectionProps> = ({ onQuickView }) => {
  const [selectedVolumes, setSelectedVolumes] = useState<Record<string, string>>({
    'wood-pressed-coconut-oil': '1000 ml',
    'wood-pressed-groundnut-oil': '1000 ml',
    'wood-pressed-sesame-oil': '1000 ml',
  });

  const mainProducts = PRODUCTS.slice(0, 3);
  const trioProduct = PRODUCTS.find((p) => p.id === 'western-ghats-trio-pack');

  const handleVolumeSelect = (productId: string, vol: string) => {
    setSelectedVolumes((prev) => ({ ...prev, [productId]: vol }));
  };

  return (
    <section
      id="collection"
      aria-label="Signature Wood-Pressed Oils"
      style={{ padding: 'clamp(48px, 6vw, 72px) 0', background: '#f8faf9' }}
    >
      <div className="container-luxe">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '12px',
            marginBottom: '28px',
          }}
        >
          <div>
            <div style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#b45309', marginBottom: '6px' }}>
              Fresh Harvest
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
              Our Cooking Oils
            </h2>
          </div>

          <Link
            href="/shop"
            className="nav-item-link"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '14px',
              fontWeight: 700,
              color: '#14532d',
            }}
          >
            <span>View all oils &amp; 5L cans</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="product-cards-responsive-container">
          {mainProducts.map((product) => {
            const currentVol = selectedVolumes[product.id] || '1000 ml';
            const variant =
              product.variants.find((v) => v.volume === currentVol) ||
              product.variants[1] ||
              product.variants[0];

            return (
              <article key={product.id} className="stitch-product-card card-interactive">
                <div
                  className="stitch-card-image-wrap"
                  onClick={() => onQuickView?.(product)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && onQuickView?.(product)}
                  aria-label={`View details for ${product.name}`}
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    style={{ objectFit: 'contain', padding: '12px' }}
                    sizes="(max-width: 767px) 120px, 340px"
                  />
                </div>

                <div className="stitch-card-content">
                  <div>
                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '8px' }}>
                      <h3
                        onClick={() => onQuickView?.(product)}
                        style={{
                          fontFamily: "var(--font-display), 'Plus Jakarta Sans', sans-serif",
                          fontSize: '1.15rem',
                          fontWeight: 700,
                          lineHeight: 1.3,
                          color: '#111827',
                          margin: '0 0 3px',
                          cursor: 'pointer',
                        }}
                      >
                        {product.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onQuickView?.(product)}
                        aria-label={`Nutrition and details for ${product.name}`}
                        style={{ color: '#4b5563', padding: '2px', flexShrink: 0 }}
                      >
                        <Info size={17} />
                      </button>
                    </div>

                    <div style={{ fontSize: '12.5px', color: '#b45309', fontWeight: 700, marginBottom: '4px' }}>
                      {product.subtitle}
                    </div>
                    <p style={{ fontSize: '13.5px', color: '#374151', margin: '0 0 14px', lineHeight: 1.5 }}>
                      {USE_CASES[product.id] || product.tagline}
                    </p>
                  </div>

                  <div>
                    <div style={{ display: 'flex', gap: '6px', marginBottom: '12px', flexWrap: 'wrap' }}>
                      {product.variants.slice(0, 2).map((v) => {
                        const isSelected = variant.sku === v.sku;
                        return (
                          <button
                            key={v.sku}
                            type="button"
                            onClick={() => handleVolumeSelect(product.id, v.volume)}
                            style={{
                              background: isSelected ? '#14532d' : '#f8faf9',
                              color: isSelected ? '#ffffff' : '#111827',
                              border: isSelected
                                ? '1px solid #14532d'
                                : '1px solid #cbd5ce',
                              borderRadius: '6px',
                              padding: '6px 12px',
                              fontSize: '12.5px',
                              fontWeight: 600,
                              transition: 'all 0.15s ease',
                            }}
                          >
                            {v.volume}
                          </button>
                        );
                      })}
                    </div>

                    <div style={{ marginBottom: '14px' }}>
                      <span style={{ fontSize: '1.3rem', fontWeight: 800, color: '#111827' }}>
                        ₹{variant.price}
                      </span>
                      <span style={{ fontSize: '12.5px', color: '#4b5563', marginLeft: '6px', fontWeight: 500 }}>
                        / {variant.volume}
                      </span>
                    </div>

                    <a
                      href={getWhatsAppOrderUrl(product.name, variant.volume, variant.price)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-luxe-primary"
                      style={{
                        width: '100%',
                        padding: '11px 14px',
                        fontSize: '13.5px',
                      }}
                    >
                      <MessageCircle size={15} />
                      <span>Order on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {trioProduct && (
          <div
            style={{
              marginTop: '24px',
              background: '#14532d',
              color: '#ffffff',
              borderRadius: '14px',
              padding: '26px 28px',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '20px',
            }}
          >
            <div style={{ maxWidth: '580px' }}>
              <div style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#fde68a', marginBottom: '6px' }}>
                Complete Kitchen Set
              </div>
              <h3 style={{ fontSize: '1.35rem', fontWeight: 700, color: '#ffffff', margin: '0 0 4px' }}>
                Karnataka Harvest Trio (3 × 1L)
              </h3>
              <p style={{ fontSize: '14px', color: '#e5e7eb', margin: 0 }}>
                1L Coconut + 1L Groundnut + 1L Sesame Oil in glass bottles — covers everyday home cooking.
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '18px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '1.45rem', fontWeight: 800, color: '#ffffff' }}>
                ₹{trioProduct.variants[0].price}
              </span>
              <a
                href={getWhatsAppOrderUrl(
                  trioProduct.name,
                  trioProduct.variants[0].volume,
                  trioProduct.variants[0].price
                )}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  background: '#ffffff',
                  color: '#111827',
                  padding: '12px 20px',
                  borderRadius: '8px',
                  fontSize: '13.5px',
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px',
                  whiteSpace: 'nowrap',
                }}
              >
                <MessageCircle size={16} color="#14532d" />
                <span>Order Trio on WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .product-cards-responsive-container {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .stitch-product-card {
          background: #ffffff;
          border-radius: 14px;
          padding: 16px;
          display: flex;
          align-items: stretch;
          gap: 16px;
          border: 1px solid #dce4de;
          height: 100%;
        }
        .stitch-card-image-wrap {
          position: relative;
          width: 112px;
          min-height: 152px;
          background: #eef3ef;
          border-radius: 10px;
          flex-shrink: 0;
          cursor: pointer;
          overflow: hidden;
        }
        .stitch-card-content {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        @media (min-width: 768px) {
          .product-cards-responsive-container {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 24px;
          }
          .stitch-product-card {
            flex-direction: column;
            padding: 20px;
          }
          .stitch-card-image-wrap {
            width: 100%;
            height: 230px;
          }
        }
      `}</style>
    </section>
  );
};
