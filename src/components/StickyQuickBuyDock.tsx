'use client';

import React, { useState, useEffect, useRef } from 'react';
import { PRODUCTS } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { Check, ShoppingBag } from 'lucide-react';

export const StickyQuickBuyDock: React.FC = () => {
  const { addToCart, openCart, totalCount, total, isOpen } = useCart();
  const [visible, setVisible] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const rafRef = useRef<number | null>(null);

  const trioPack = PRODUCTS.find((p) => p.id === 'western-ghats-trio-pack') || PRODUCTS[0];
  const trioVariant = trioPack.variants[0];

  useEffect(() => {
    const handleScroll = () => {
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(() => {
        const currentY = window.scrollY;
        if (currentY > 420) {
          setVisible(true);
        } else if (currentY < 260) {
          setVisible(false);
        }
        rafRef.current = null;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  if (isOpen) return null;

  const handleClick = () => {
    if (totalCount > 0) {
      openCart();
      return;
    }
    addToCart(trioPack, trioVariant, 1);
    setJustAdded(true);
    setTimeout(() => {
      setJustAdded(false);
    }, 800);
  };

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '16px',
        left: '50%',
        transform: visible ? 'translateX(-50%) translateY(0)' : 'translateX(-50%) translateY(24px)',
        opacity: visible ? 1 : 0,
        visibility: visible ? 'visible' : 'hidden',
        pointerEvents: visible ? 'auto' : 'none',
        transition: 'opacity 0.22s ease, transform 0.22s ease, visibility 0.22s',
        zIndex: 850,
        width: 'calc(100% - 32px)',
        maxWidth: '400px',
      }}
    >
      <button
        type="button"
        onClick={handleClick}
        aria-label={totalCount > 0 ? `View bag with ${totalCount} items` : 'Quick buy Trio Pack for ₹1699'}
        style={{
          width: '100%',
          background: justAdded ? '#1e6b47' : '#1a3628',
          color: '#ffffff',
          borderRadius: '10px',
          padding: '13px 18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          fontWeight: 600,
          fontSize: '13px',
          boxShadow: '0 10px 28px rgba(17, 33, 25, 0.28)',
          border: '1px solid rgba(255, 255, 255, 0.12)',
        }}
      >
        {justAdded ? (
          <>
            <Check size={16} strokeWidth={3} />
            <span>Added Trio Pack to Bag</span>
          </>
        ) : totalCount > 0 ? (
          <>
            <ShoppingBag size={15} />
            <span>View Bag ({totalCount}) • ₹{total}</span>
          </>
        ) : (
          <span>Quick Buy: 3 × 1L Trio Pack — ₹1,699</span>
        )}
      </button>
    </div>
  );
};
