'use client';

import React from 'react';
import Link from 'next/link';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { ShieldCheck, MessageCircle, Phone, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer
      style={{
        background: '#0f291c',
        color: '#f3f4f6',
        padding: '52px 20px 48px',
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
      }}
    >
      <div style={{ maxWidth: '1120px', margin: '0 auto', textAlign: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px' }}>
          <BrandLogo variant="light" size="lg" />
        </div>

        <p
          style={{
            color: '#d1d5db',
            fontSize: '14px',
            maxWidth: '480px',
            margin: '0 auto 18px',
            lineHeight: 1.6,
          }}
        >
          100% Pure Wood-Pressed Cooking Oils sourced from the Malnad region. Fresh, unrefined, and packed in glass bottles.
          <br /><span lang="kn">ಮಲ್ನಾಡಿನ ರೈತ ಕುಟುಂಬಗಳಿಂದ ನೇರವಾಗಿ — ಶುದ್ಧ ಮರದಕಲ್ಲು ಎಣ್ಣೆ.</span>
        </p>

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '12px 24px',
            flexWrap: 'wrap',
            fontSize: '13.5px',
            marginBottom: '22px',
          }}
        >
          <a
            href="tel:+916360914244"
            style={{ color: '#ffffff', display: 'inline-flex', alignItems: 'center', gap: '6px', fontWeight: 600 }}
          >
            <Phone size={14} />
            <span>+91 63609 14244</span>
          </a>
          <a
            href="mailto:care@snigdhaorganics.com"
            style={{ color: '#ffffff', display: 'inline-flex', alignItems: 'center', gap: '6px', fontWeight: 500 }}
          >
            <Mail size={14} />
            <span>care@snigdhaorganics.com</span>
          </a>
          <a
            href="https://wa.me/916360914244?text=Hi%20Snigdha"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: '#86efac',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              fontWeight: 700,
            }}
          >
            <MessageCircle size={14} />
            <span>Order on WhatsApp</span>
          </a>
          <a
            href="https://www.instagram.com/snigdhaorganics/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Snigdha Organics on Instagram"
            style={{ color: '#ffffff', display: 'inline-flex', alignItems: 'center', gap: '5px', fontWeight: 600 }}
          >
            <span aria-hidden="true" style={{ fontSize: '13px', fontWeight: 800 }}>IG</span>
            <span>Instagram</span>
          </a>
          <a
            href="https://www.facebook.com/share/1GhBHWh6MJ/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Snigdha Organics on Facebook"
            style={{ color: '#ffffff', display: 'inline-flex', alignItems: 'center', gap: '5px', fontWeight: 600 }}
          >
            <span aria-hidden="true" style={{ fontSize: '13px', fontWeight: 800 }}>f</span>
            <span>Facebook</span>
          </a>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '12px 20px',
            flexWrap: 'wrap',
            fontSize: '13.5px',
            fontWeight: 500,
            marginBottom: '14px',
          }}
        >
          <Link href="/shop" style={{ color: '#f3f4f6' }}>Our Oils</Link>
          <Link href="/oil-guide" style={{ color: '#f3f4f6' }}>Oil Guide</Link>
          <Link href="/our-process" style={{ color: '#f3f4f6' }}>Process</Link>
          <Link href="/our-story" style={{ color: '#f3f4f6' }}>Our Story</Link>
          <Link href="/track-batch" style={{ color: '#f3f4f6' }}>Verify Batch</Link>
          <Link href="/contact" style={{ color: '#f3f4f6' }}>Contact</Link>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '10px 18px',
            flexWrap: 'wrap',
            fontSize: '12.5px',
            color: '#d1d5db',
            marginBottom: '22px',
          }}
        >
          <Link href="/privacy-policy" style={{ color: '#e5e7eb' }}>Privacy Policy</Link>
          <Link href="/terms" style={{ color: '#e5e7eb' }}>Terms &amp; Conditions</Link>
          <Link href="/disclaimer" style={{ color: '#e5e7eb' }}>Disclaimer</Link>
          <Link href="/sitemap.xml" style={{ color: '#e5e7eb' }}>Sitemap</Link>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '8px',
            fontSize: '12px',
            color: '#d1d5db',
            paddingTop: '18px',
            borderTop: '1px solid rgba(255, 255, 255, 0.12)',
            flexWrap: 'wrap',
          }}
        >
          <ShieldCheck size={14} color="#86efac" />
          <span>FSSAI Lic: 12423008000492</span>
          <span>•</span>
          <span>Made in India</span>
          <span>•</span>
          <span>© 2026 Snigdha Agro Naturals</span>
        </div>
      </div>
    </footer>
  );
};
