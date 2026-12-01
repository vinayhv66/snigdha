'use client';

import React, { useState } from 'react';
import { Truck, ShieldCheck, Clock, FileText, CheckCircle2, ArrowRight, PackageCheck, AlertCircle } from 'lucide-react';

export const OrderDetailsSection: React.FC = () => {
  const [trackingInput, setTrackingInput] = useState('');
  const [trackedStatus, setTrackedStatus] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = trackingInput.trim();
    if (!cleaned || cleaned.length < 4) {
      setTrackedStatus({
        type: 'err',
        text: 'Please enter a valid Order ID (e.g. SNG-8492) or 10-digit mobile number.',
      });
      return;
    }
    setTrackedStatus({
      type: 'ok',
      text: `Order #${cleaned.toUpperCase()} • Packed fresh in Thirthahalli, Malnad Region. Live courier tracking link is sent via WhatsApp on dispatch.`,
    });
  };

  const details = [
    {
      icon: <Clock size={18} color="#1a3628" />,
      title: 'Pressed Fresh Weekly',
      desc: 'Milled in small batches within 48 hours of dispatch—never stored in bulk plastic drums.',
    },
    {
      icon: <ShieldCheck size={18} color="#1e6b47" />,
      title: 'Cushioned Glass Bottles',
      desc: 'Heavy glass bottles in 5-ply protective sleeves. Instant free replacement if damaged in transit.',
    },
    {
      icon: <Truck size={18} color="#8c6239" />,
      title: '1–3 Day Delivery • UPI & COD',
      desc: '1–2 days in Bengaluru & Mysuru, 2–3 days across major Indian cities. Free shipping above ₹499.',
    },
    {
      icon: <FileText size={18} color="#1a3628" />,
      title: 'Batch Report Included',
      desc: 'Every box lists the Karnataka farmer collective, pressing date, and batch verification code.',
    },
  ];

  return (
    <section
      id="order-details"
      aria-label="Delivery and Order Tracking"
      style={{ padding: '44px 0' }}
    >
      <div className="container-luxe">
        <div style={{ marginBottom: '26px' }}>
          <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#9b6d3b', marginBottom: '6px' }}>
            Fulfillment &amp; Packaging
          </div>
          <h2
            style={{
              fontFamily: "var(--font-cormorant), 'Cormorant Garamond', Georgia, serif",
              fontSize: 'clamp(1.75rem, 3.2vw, 2.3rem)',
              fontWeight: 600,
              color: '#112119',
              margin: 0,
            }}
          >
            Delivered Fresh in Glass
          </h2>
        </div>

        <div className="order-details-grid">
          {details.map((item, idx) => (
            <div
              key={idx}
              style={{
                background: '#ffffff',
                borderRadius: '12px',
                padding: '20px',
                border: '1px solid rgba(22, 29, 25, 0.1)',
              }}
            >
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  background: '#efeae0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '12px',
                }}
              >
                {item.icon}
              </div>
              <h3
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '14.5px',
                  fontWeight: 600,
                  color: '#112119',
                  marginBottom: '6px',
                }}
              >
                {item.title}
              </h3>
              <p style={{ fontSize: '13px', color: '#5a635d', lineHeight: 1.55, margin: 0 }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Clean Order Lookup */}
        <div
          style={{
            background: '#ffffff',
            borderRadius: '12px',
            border: '1px solid rgba(22, 29, 25, 0.1)',
            padding: '18px 20px',
            marginTop: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <PackageCheck size={18} color="#1a3628" />
              <span style={{ fontSize: '13.5px', fontWeight: 600, color: '#161d19' }}>
                Track Existing Order
              </span>
            </div>

            <form onSubmit={handleTrack} style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', flex: '1 1 320px', maxWidth: '520px' }}>
              <input
                type="text"
                placeholder="Order ID (e.g. SNG-8492) or Mobile No."
                value={trackingInput}
                onChange={(e) => setTrackingInput(e.target.value)}
                style={{
                  flex: '1 1 200px',
                  padding: '9px 14px',
                  borderRadius: '8px',
                  border: '1px solid rgba(22, 29, 25, 0.18)',
                  fontSize: '13.5px',
                  fontFamily: 'inherit',
                  outline: 'none',
                }}
              />
              <button
                type="submit"
                style={{
                  background: '#1a3628',
                  color: '#ffffff',
                  padding: '9px 18px',
                  borderRadius: '8px',
                  fontSize: '13px',
                  fontWeight: 600,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <span>Check Status</span>
                <ArrowRight size={14} />
              </button>
            </form>
          </div>

          {trackedStatus && (
            <div
              style={{
                padding: '10px 14px',
                background: trackedStatus.type === 'ok' ? '#eef2ee' : '#fdf2f2',
                border: `1px solid ${trackedStatus.type === 'ok' ? 'rgba(26, 54, 40, 0.2)' : 'rgba(185, 28, 28, 0.2)'}`,
                borderRadius: '8px',
                fontSize: '12.5px',
                color: '#161d19',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '8px',
              }}
            >
              {trackedStatus.type === 'ok' ? (
                <CheckCircle2 size={16} color="#1e6b47" style={{ marginTop: '2px', flexShrink: 0 }} />
              ) : (
                <AlertCircle size={16} color="#b91c1c" style={{ marginTop: '2px', flexShrink: 0 }} />
              )}
              <span>{trackedStatus.text}</span>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .order-details-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 14px;
        }
        @media (min-width: 600px) {
          .order-details-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (min-width: 960px) {
          .order-details-grid {
            grid-template-columns: repeat(4, 1fr);
            gap: 16px;
          }
        }
      `}</style>
    </section>
  );
};
