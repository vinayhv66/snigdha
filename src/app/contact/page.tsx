import type { Metadata } from 'next';
import { JewelryHeader } from '@/components/JewelryHeader';
import { Footer } from '@/components/Footer';
import { ContactFormClient } from '@/components/ContactFormClient';
import { Phone, Mail, MapPin, ShieldCheck, MessageSquare, MessageCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact & WhatsApp Orders | Snigdha Pure Wood-Pressed Oils',
  description:
    'Contact Snigdha Agro Naturals via WhatsApp (+91 63609 14244), phone, or email (care@snigdhaorganics.com) for home orders, 5L cans, and bulk enquiries.',
  alternates: {
    canonical: 'https://snigdhaorganics.com/contact',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ContactPage() {
  return (
    <div className="snigdha-app">
      <JewelryHeader />

      <main style={{ padding: '40px 0 64px', background: 'var(--bg-main)' }}>
        <div className="container-luxe" style={{ maxWidth: '940px' }}>
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <span className="luxe-tag">
              <MessageSquare size={13} color="var(--wood-brown)" />
              <span>WhatsApp Orders &amp; Contact</span>
            </span>
            <h1
              style={{
                fontSize: 'clamp(1.9rem, 4.5vw, 2.7rem)',
                color: 'var(--primary-forest-dark)',
                marginTop: '12px',
                marginBottom: '10px',
              }}
            >
              Contact Snigdha
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '15px', maxWidth: '580px', margin: '0 auto' }}>
              For home orders, 5L cans, or bulk kitchen enquiries, message us directly on WhatsApp or reach out below.
              <br /><span lang="kn">ಮನೆಕೆಲಸಕ್ಕಾಗಿ ಎಣ್ಣೆ ಅಥವಾ ದೊಡ್ಡ ಕ್ಯಾನ್ ಬೇಕೆಂದರೆ WhatsApp ಮೂಲಕ ಸಂಪರ್ಕಿಸಿ.</span>
            </p>
          </div>

          <div className="responsive-pdp-grid" style={{ gap: '24px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <a
                href="https://wa.me/916360914244?text=Hi%20Snigdha"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  background: '#14532d',
                  color: '#ffffff',
                  borderRadius: '14px',
                  padding: '20px',
                  display: 'block',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fde68a', fontWeight: 700, fontSize: '12.5px', marginBottom: '6px' }}>
                  <MessageCircle size={16} />
                  <span>WhatsApp Orders &amp; Support</span>
                </div>
                <div style={{ fontSize: '1.35rem', fontWeight: 700, fontFamily: 'var(--font-display), sans-serif' }}>
                  +91 63609 14244
                </div>
                <p style={{ fontSize: '13.5px', color: '#e5e7eb', marginTop: '4px', marginBottom: 0 }}>
                  Mon – Sat: 9:00 AM – 7:00 PM IST • Tap to chat on WhatsApp
                </p>
              </a>

              <a
                href="tel:+916360914244"
                style={{
                  background: '#ffffff',
                  borderRadius: '14px',
                  border: '1px solid var(--border-refined)',
                  padding: '20px',
                  boxShadow: 'var(--shadow-subtle)',
                  display: 'block',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary-forest)', fontWeight: 700, fontSize: '13px', marginBottom: '6px' }}>
                  <Phone size={16} />
                  <span>Phone Call</span>
                </div>
                <div style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--primary-forest-dark)' }}>
                  +91 63609 14244
                </div>
              </a>

              <a
                href="mailto:care@snigdhaorganics.com"
                style={{
                  background: '#ffffff',
                  borderRadius: '14px',
                  border: '1px solid var(--border-refined)',
                  padding: '20px',
                  boxShadow: 'var(--shadow-subtle)',
                  display: 'block',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--wood-brown)', fontWeight: 700, fontSize: '13px', marginBottom: '6px' }}>
                  <Mail size={16} />
                  <span>Email</span>
                </div>
                <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--primary-forest-dark)' }}>
                  care@snigdhaorganics.com
                </div>
              </a>

              <div
                style={{
                  background: '#ffffff',
                  borderRadius: '14px',
                  border: '1px solid var(--border-refined)',
                  padding: '20px',
                  boxShadow: 'var(--shadow-subtle)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary-forest)', fontWeight: 700, fontSize: '13px', marginBottom: '6px' }}>
                  <MapPin size={16} />
                  <span>Pressing &amp; Bottling Unit</span>
                </div>
                <div style={{ fontSize: '13.5px', color: 'var(--text-dark)', lineHeight: 1.6 }}>
                  Snigdha Agro Naturals, Thirthahalli, Malnad Region, Karnataka – 577432, India.
                </div>
                <div style={{ marginTop: '12px', paddingTop: '10px', borderTop: '1px solid var(--border-ultra-light)', fontSize: '12.5px', color: 'var(--primary-forest)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <ShieldCheck size={14} />
                  <span>FSSAI Central Lic: 12423008000492</span>
                </div>
              </div>
            </div>

            <div
              style={{
                background: '#ffffff',
                borderRadius: '16px',
                border: '1px solid var(--border-refined)',
                padding: '24px',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <h2 style={{ fontSize: '1.5rem', color: 'var(--primary-forest-dark)', marginBottom: '4px' }}>
                Send Us a Note
              </h2>
              <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', marginBottom: '18px' }}>
                Prefer email or callback? Leave your details below.
              </p>

              <ContactFormClient />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
