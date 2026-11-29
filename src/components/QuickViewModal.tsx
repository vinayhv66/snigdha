'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product, ProductVariant } from '@/data/products';
import { X, ShieldCheck, Droplet, Star, Award, ArrowRight, MessageCircle } from 'lucide-react';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({ product, onClose }) => {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(
    product ? product.variants[1] || product.variants[0] : null
  );

  if (!product) return null;

  const currentVar = selectedVariant || product.variants[0];
  const whatsappUrl =
    'https://wa.me/916360914244?text=' +
    encodeURIComponent(
      `Hi Snigdha, I would like to order ${product.name} (${currentVar.volume}) - ₹${currentVar.price}.`
    );

  return (
    <div className="modal-overlay" onClick={onClose} aria-modal="true" role="dialog">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close product preview">
          <X size={18} />
        </button>

        <div className="modal-product-grid">
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                width: '100%',
                height: '260px',
                background: 'var(--bg-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '1.25rem',
                marginBottom: '1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
              }}
            >
              <Image
                src={product.image}
                alt={product.name}
                fill
                style={{ objectFit: 'contain', padding: '1rem' }}
                sizes="(max-width: 767px) 90vw, 340px"
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  background: 'var(--primary-forest-surface)',
                  padding: '0.4rem 0.85rem',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  color: 'var(--primary-forest)',
                }}
              >
                <Award size={14} />
                <span>Unrefined &amp; Pure</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  background: 'var(--bg-subtle)',
                  padding: '0.4rem 0.85rem',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  color: 'var(--veg-green)',
                }}
              >
                <ShieldCheck size={14} />
                <span>Lab Tested</span>
              </div>
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.4rem', flexWrap: 'wrap' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                <Droplet size={12} /> {product.origin}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.2rem', color: 'var(--gold-accent)', fontWeight: 700, fontSize: '0.85rem' }}>
                <Star size={13} fill="currentColor" /> {product.rating}
              </span>
            </div>

            <h2 style={{ fontSize: '1.65rem', marginBottom: '0.25rem', color: 'var(--primary-forest-dark)' }}>
              {product.name}
            </h2>

            <p style={{ fontSize: '0.9rem', color: 'var(--wood-brown)', fontWeight: 600, marginBottom: '0.75rem' }}>
              {product.subtitle}
            </p>

            <p style={{ fontSize: '0.9rem', marginBottom: '1.1rem', lineHeight: '1.6', color: 'var(--text-muted)' }}>
              {product.longDesc}
            </p>

            <div style={{ marginBottom: '1.1rem' }}>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: 'var(--primary-forest-dark)', marginBottom: '0.45rem' }}>
                Select Pack Size:
              </label>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {product.variants.map((v) => (
                  <button
                    type="button"
                    key={v.sku}
                    className={`volume-pill ${currentVar.sku === v.sku ? 'active' : ''}`}
                    onClick={() => setSelectedVariant(v)}
                  >
                    {v.volume} — ₹{v.price}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                style={{ width: '100%', padding: '0.9rem 1.4rem' }}
              >
                <MessageCircle size={16} />
                <span>Order on WhatsApp • ₹{currentVar.price}</span>
              </a>
            </div>

            <Link
              href={`/products/${product.id}`}
              onClick={onClose}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '0.82rem',
                fontWeight: 700,
                color: 'var(--primary-forest)',
                marginBottom: '1rem',
              }}
            >
              <span>View full product details</span>
              <ArrowRight size={13} />
            </Link>

            <div style={{ marginTop: '0.75rem', borderTop: '1px solid var(--border-refined)', paddingTop: '1rem' }}>
              <h4 style={{ fontSize: '0.85rem', color: 'var(--wood-brown-dark)', marginBottom: '0.25rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Nutrition (Per 100ml)
              </h4>

              <div style={{ overflowX: 'auto' }}>
                <table className="nutrition-table">
                  <tbody>
                    <tr>
                      <td>Energy</td>
                      <td>{product.nutrition.energyKcal} kcal</td>
                      <td>Total Fat</td>
                      <td>{product.nutrition.totalFatG} g</td>
                    </tr>
                    <tr>
                      <td>Saturated Fat</td>
                      <td>{product.nutrition.saturatedFatG} g</td>
                      <td>Unsaturated Fat</td>
                      <td>{product.nutrition.unsaturatedFatG} g</td>
                    </tr>
                    <tr>
                      <td>Trans Fat</td>
                      <td>0.00 g</td>
                      <td>Cholesterol</td>
                      <td>0.00 g</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div style={{ marginTop: '1rem', background: 'var(--bg-main)', padding: '0.9rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-refined)' }}>
              <strong style={{ fontSize: '0.8rem', color: 'var(--wood-brown)' }}>Storage:</strong>
              <p style={{ fontSize: '0.8rem', marginTop: '0.2rem', color: 'var(--text-muted)' }}>
                {product.storageInstructions}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
