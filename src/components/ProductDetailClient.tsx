'use client';

import React, { useState } from 'react';
import { Product, ProductVariant } from '@/data/products';
import { MessageCircle, Phone } from 'lucide-react';

export const ProductDetailClient: React.FC<{ product: Product }> = ({ product }) => {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(
    product.variants[1] || product.variants[0]
  );

  const whatsappUrl =
    'https://wa.me/916360914244?text=' +
    encodeURIComponent(
      `Hi Snigdha, I would like to order ${product.name} (${selectedVariant.volume}) - ₹${selectedVariant.price}.`
    );

  return (
    <>
      <div style={{ marginBottom: '18px' }}>
        <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '8px' }}>
          Select Pack Size
        </label>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {product.variants.map((v) => (
            <button
              type="button"
              key={v.sku}
              className={`volume-pill ${selectedVariant.sku === v.sku ? 'active' : ''}`}
              onClick={() => setSelectedVariant(v)}
            >
              {v.volume} — ₹{v.price}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: '20px' }}>
        <span style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary-forest-dark)' }}>
          ₹{selectedVariant.price}
        </span>
        <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
          for {selectedVariant.volume}
        </span>
      </div>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '24px', flexWrap: 'wrap' }}>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-luxe-primary"
          style={{ flex: '1 1 220px', padding: '13px 22px', fontSize: '14px' }}
        >
          <MessageCircle size={17} />
          <span>Order on WhatsApp • ₹{selectedVariant.price}</span>
        </a>

        <a
          href="tel:+916360914244"
          style={{
            background: '#ffffff',
            color: '#171c1c',
            border: '1px solid var(--border-refined)',
            borderRadius: '8px',
            padding: '13px 18px',
            fontSize: '13.5px',
            fontWeight: 600,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '7px',
          }}
        >
          <Phone size={15} />
          <span>Call +91 63609 14244</span>
        </a>
      </div>
    </>
  );
};
