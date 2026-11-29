'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { MessageCircle, Menu, X, ArrowRight, ShieldCheck } from 'lucide-react';

export const JewelryHeader: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '/shop', label: 'Our Oils' },
    { href: '/oil-guide', label: 'Oil Guide' },
    { href: '/our-process', label: 'Process' },
    { href: '/track-batch', label: 'Verify Batch' },
    { href: '/contact', label: 'Contact' },
  ];

  const whatsappUrl =
    'https://wa.me/919845012492?text=' +
    encodeURIComponent('Hi Snigdha, I would like to order wood-pressed oils.');

  return (
    <>
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 100,
          background: 'rgba(255, 255, 255, 0.96)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: '1px solid #dce4de',
        }}
      >
        <div className="container-luxe header-bar-grid">
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <BrandLogo size="md" />
          </div>

          <nav
            className="stitch-desktop-nav"
            aria-label="Main Navigation"
            style={{ display: 'none', alignItems: 'center', justifyContent: 'center', gap: '28px' }}
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="nav-item-link"
                style={{
                  fontSize: '14px',
                  fontWeight: 600,
                  color: '#111827',
                  whiteSpace: 'nowrap',
                }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '10px' }}>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: '#14532d',
                color: '#ffffff',
                padding: '9px 16px',
                borderRadius: '8px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                fontWeight: 600,
                fontSize: '13.5px',
                minHeight: '38px',
                whiteSpace: 'nowrap',
              }}
            >
              <MessageCircle size={15} />
              <span>WhatsApp Order</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className="mobile-hamburger-btn"
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '8px',
                color: '#111827',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(17, 24, 39, 0.5)',
            zIndex: 950,
          }}
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      <div
        aria-hidden={!mobileMenuOpen}
        style={{
          position: 'fixed',
          top: 0,
          right: 0,
          bottom: 0,
          width: '82%',
          maxWidth: '320px',
          background: '#ffffff',
          zIndex: 1000,
          boxShadow: '-8px 0 30px rgba(0, 0, 0, 0.16)',
          transform: mobileMenuOpen ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
          padding: '24px 20px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <BrandLogo size="md" />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              style={{ padding: '6px', color: '#111827' }}
            >
              <X size={21} />
            </button>
          </div>

          <nav style={{ display: 'flex', flexDirection: 'column' }}>
            {[
              { href: '/', label: 'Home' },
              { href: '/shop', label: 'Our Oils' },
              { href: '/oil-guide', label: 'Oil Guide' },
              { href: '/our-process', label: 'Our Process' },
              { href: '/our-story', label: 'Our Story' },
              { href: '/track-batch', label: 'Verify Batch' },
              { href: '/contact', label: 'Contact Details' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '13px 0',
                  fontSize: '15px',
                  fontWeight: 600,
                  color: '#111827',
                  borderBottom: '1px solid #e5ebe7',
                }}
              >
                <span>{item.label}</span>
                <ArrowRight size={15} color="#14532d" />
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              width: '100%',
              background: '#14532d',
              color: '#ffffff',
              padding: '13px',
              borderRadius: '8px',
              fontWeight: 600,
              fontSize: '14px',
              marginBottom: '12px',
            }}
          >
            <MessageCircle size={16} />
            <span>Order on WhatsApp</span>
          </a>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', justifyContent: 'center', fontSize: '12px', color: '#374151' }}>
            <ShieldCheck size={14} color="#15803d" />
            <span>FSSAI Lic: 12423008000492</span>
          </div>
        </div>
      </div>

      <style>{`
        .header-bar-grid {
          height: 68px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }
        @media (min-width: 900px) {
          .header-bar-grid {
            display: grid;
            grid-template-columns: 1fr auto 1fr;
          }
          .stitch-desktop-nav { display: flex !important; }
          .mobile-hamburger-btn { display: none !important; }
        }
      `}</style>
    </>
  );
};
