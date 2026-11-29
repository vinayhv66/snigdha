'use client';

import React from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle, ShieldCheck } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const whatsappUrl =
    'https://wa.me/919845012492?text=' +
    encodeURIComponent('Hi Snigdha, I would like to place an order or enquire about your wood-pressed oils.');

  const steps = [
    { num: '01', text: 'Pick your oil and pack size (500 ml, 1L, or 5L can).' },
    { num: '02', text: 'Send your delivery address and PIN code on WhatsApp.' },
    { num: '03', text: 'Confirm directly with our team—packed fresh at our Tiptur mill.' },
  ];

  return (
    <section
      id="contact-us"
      aria-label="Contact Details and WhatsApp Orders"
      style={{ padding: 'clamp(48px, 6vw, 72px) 0', background: '#f8faf9' }}
    >
      <div className="container-luxe">
        <div style={{ marginBottom: '28px' }}>
          <div
            style={{
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: '#b45309',
              marginBottom: '6px',
            }}
          >
            WhatsApp Orders &amp; Contact
          </div>
          <h2
            style={{
              fontFamily: "var(--font-display), 'Plus Jakarta Sans', sans-serif",
              fontSize: 'clamp(1.65rem, 3vw, 2.2rem)',
              fontWeight: 800,
              color: '#111827',
              margin: '0 0 6px',
            }}
          >
            Order Directly on WhatsApp
          </h2>
          <p style={{ fontSize: '15px', color: '#374151', maxWidth: '540px', margin: 0 }}>
            We take all orders personally via WhatsApp or phone so every batch is packed fresh for your kitchen.
          </p>
        </div>

        <div className="responsive-2col" style={{ alignItems: 'stretch' }}>
          <div
            style={{
              background: '#14532d',
              color: '#ffffff',
              borderRadius: '14px',
              padding: '28px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '24px',
              height: '100%',
            }}
          >
            <div>
              <div style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#fde68a', marginBottom: '8px' }}>
                How to Order
              </div>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#ffffff', marginBottom: '18px' }}>
                Quick, Simple &amp; Personal
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {steps.map((s) => (
                  <div key={s.num} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                    <span
                      style={{
                        fontFamily: "var(--font-display), 'Plus Jakarta Sans', sans-serif",
                        fontSize: '1rem',
                        fontWeight: 700,
                        color: '#fde68a',
                        lineHeight: 1.4,
                        flexShrink: 0,
                      }}
                    >
                      {s.num}
                    </span>
                    <span style={{ fontSize: '14px', color: '#f3f4f6', lineHeight: 1.55 }}>{s.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: '#ffffff',
                color: '#111827',
                padding: '13px 20px',
                borderRadius: '8px',
                fontWeight: 700,
                fontSize: '14px',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                width: 'fit-content',
              }}
            >
              <MessageCircle size={17} color="#14532d" />
              <span>Message +91 98450 12492</span>
            </a>
          </div>

          <div
            style={{
              background: '#ffffff',
              borderRadius: '14px',
              border: '1px solid #dce4de',
              padding: '28px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '20px',
              height: '100%',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <a
                href="tel:+919845012492"
                className="nav-item-link"
                style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}
              >
                <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: '#eef3ef', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Phone size={18} color="#14532d" />
                </div>
                <div>
                  <div style={{ fontSize: '12.5px', fontWeight: 600, color: '#4b5563' }}>Phone &amp; WhatsApp</div>
                  <div style={{ fontSize: '15.5px', fontWeight: 700, color: '#111827' }}>+91 98450 12492</div>
                </div>
              </a>

              <a
                href="mailto:care@snigdhaorganics.com"
                className="nav-item-link"
                style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}
              >
                <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: '#fef3c7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Mail size={18} color="#b45309" />
                </div>
                <div>
                  <div style={{ fontSize: '12.5px', fontWeight: 600, color: '#4b5563' }}>Email</div>
                  <div style={{ fontSize: '15.5px', fontWeight: 600, color: '#111827' }}>care@snigdhaorganics.com</div>
                </div>
              </a>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: '#eef3ef', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <MapPin size={18} color="#14532d" />
                </div>
                <div>
                  <div style={{ fontSize: '12.5px', fontWeight: 600, color: '#4b5563' }}>Pressing &amp; Bottling Unit</div>
                  <div style={{ fontSize: '14px', color: '#111827', lineHeight: 1.5 }}>
                    Snigdha Agro Naturals, Chamarajanagar Organic Belt &amp; Tiptur Mill, Karnataka – 571313
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: '#fef3c7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Clock size={18} color="#b45309" />
                </div>
                <div>
                  <div style={{ fontSize: '12.5px', fontWeight: 600, color: '#4b5563' }}>Hours</div>
                  <div style={{ fontSize: '14px', color: '#111827' }}>Monday – Saturday, 9:00 AM – 7:00 PM IST</div>
                </div>
              </div>
            </div>

            <div
              style={{
                paddingTop: '14px',
                borderTop: '1px solid #e5ebe7',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '12.5px',
                fontWeight: 600,
                color: '#14532d',
              }}
            >
              <ShieldCheck size={15} color="#15803d" />
              <span>FSSAI Central Lic: 12423008000492</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
