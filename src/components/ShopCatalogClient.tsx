'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PRODUCTS, ProductVariant } from '@/data/products';
import { MessageCircle, Star } from 'lucide-react';

const getWhatsAppOrderUrl = (productName: string, volume: string, price: number) => {
  const msg = `Hi Snigdha, I would like to order ${productName} (${volume}) - ₹${price}. Please share availability.`;
  return `https://wa.me/919845012492?text=${encodeURIComponent(msg)}`;
};

export const ShopCatalogClient: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const [selectedVariants, setSelectedVariants] = useState<Record<string, ProductVariant>>(() => {
    const init: Record<string, ProductVariant> = {};
    PRODUCTS.forEach((p) => {
      init[p.id] = p.variants[1] || p.variants[0];
    });
    return init;
  });

  const handleVariantChange = (productId: string, variant: ProductVariant) => {
    setSelectedVariants((prev) => ({ ...prev, [productId]: variant }));
  };

  const categories = [
    { id: 'all', label: 'All Oils' },
    { id: 'coconut', label: 'Coconut' },
    { id: 'groundnut', label: 'Groundnut' },
    { id: 'sesame', label: 'Sesame' },
    { id: 'mustard', label: 'Mustard' },
    { id: 'safflower', label: 'Safflower' },
    { id: 'bundles', label: 'Combos' },
  ];

  const filteredProducts =
    activeCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '26px' }}>
        {categories.map((cat) => (
          <button
            type="button"
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            style={{
              padding: '8px 14px',
              borderRadius: '8px',
              fontSize: '13px',
              fontWeight: 600,
              border: `1px solid ${activeCategory === cat.id ? '#14532d' : '#cbd5ce'}`,
              background: activeCategory === cat.id ? '#14532d' : '#ffffff',
              color: activeCategory === cat.id ? '#ffffff' : '#111827',
              transition: 'all 0.15s ease',
            }}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))',
          gap: '18px',
        }}
      >
        {filteredProducts.map((prod) => {
          const currentVariant = selectedVariants[prod.id] || prod.variants[0];

          return (
            <article
              key={prod.id}
              className="card-interactive"
              style={{
                background: '#ffffff',
                borderRadius: '14px',
                border: '1px solid #dce4de',
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <Link
                  href={`/products/${prod.id}`}
                  style={{
                    display: 'flex',
                    width: '100%',
                    height: '190px',
                    borderRadius: '10px',
                    overflow: 'hidden',
                    background: '#eef3ef',
                    marginBottom: '12px',
                    position: 'relative',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Image
                    src={prod.image}
                    alt={prod.name}
                    fill
                    style={{ objectFit: 'contain', padding: '10px' }}
                    sizes="(max-width: 767px) 92vw, 340px"
                  />
                </Link>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px', marginBottom: '4px' }}>
                  <Link href={`/products/${prod.id}`}>
                    <h2
                      style={{
                        fontSize: '1.15rem',
                        fontFamily: "var(--font-display), 'Plus Jakarta Sans', sans-serif",
                        color: '#111827',
                        fontWeight: 700,
                        margin: 0,
                        lineHeight: 1.3,
                      }}
                    >
                      {prod.name}
                    </h2>
                  </Link>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '3px', color: '#b45309', fontSize: '12.5px', fontWeight: 700, flexShrink: 0 }}>
                    <Star size={13} fill="currentColor" />
                    <span>{prod.rating}</span>
                  </div>
                </div>

                <p style={{ fontSize: '13.5px', color: '#374151', margin: '0 0 12px', lineHeight: 1.5 }}>
                  {prod.tagline}
                </p>

                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '14px' }}>
                  {prod.variants.map((v) => {
                    const isSelected = currentVariant.sku === v.sku;
                    return (
                      <button
                        type="button"
                        key={v.sku}
                        onClick={() => handleVariantChange(prod.id, v)}
                        style={{
                          padding: '6px 11px',
                          borderRadius: '6px',
                          fontSize: '12px',
                          fontWeight: 600,
                          border: isSelected ? '1px solid #14532d' : '1px solid #cbd5ce',
                          background: isSelected ? '#14532d' : '#f8faf9',
                          color: isSelected ? '#ffffff' : '#111827',
                        }}
                      >
                        {v.volume}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div
                style={{
                  borderTop: '1px solid #e5ebe7',
                  paddingTop: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px',
                }}
              >
                <span style={{ fontSize: '20px', fontWeight: 800, color: '#111827' }}>
                  ₹{currentVariant.price}
                </span>

                <a
                  href={getWhatsAppOrderUrl(prod.name, currentVariant.volume, currentVariant.price)}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    padding: '10px 14px',
                    borderRadius: '8px',
                    fontWeight: 600,
                    fontSize: '13px',
                    background: '#14532d',
                    color: '#ffffff',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <MessageCircle size={14} />
                  <span>WhatsApp Order</span>
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
};
