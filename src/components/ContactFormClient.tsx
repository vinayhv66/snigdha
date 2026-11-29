'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';

export const ContactFormClient: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div style={{ textAlign: 'center', padding: '32px 16px' }}>
        <CheckCircle2 size={44} color="var(--veg-green)" style={{ margin: '0 auto 12px' }} />
        <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-forest-dark)', marginBottom: '6px' }}>
          Message Received!
        </h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '14px', margin: 0 }}>
          Thank you for writing to us. Our team will reach out shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div>
        <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: 'var(--primary-forest-dark)', marginBottom: '5px' }}>
          Full Name *
        </label>
        <input
          type="text"
          required
          placeholder="e.g. Karthik Sharma"
          style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid var(--border-refined)', fontSize: '14px', outline: 'none' }}
        />
      </div>

      <div>
        <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: 'var(--primary-forest-dark)', marginBottom: '5px' }}>
          Mobile / WhatsApp Number *
        </label>
        <input
          type="tel"
          required
          placeholder="e.g. +91 98765 43210"
          style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid var(--border-refined)', fontSize: '14px', outline: 'none' }}
        />
      </div>

      <div>
        <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: 'var(--primary-forest-dark)', marginBottom: '5px' }}>
          Email Address *
        </label>
        <input
          type="email"
          required
          placeholder="e.g. karthik@example.com"
          style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid var(--border-refined)', fontSize: '14px', outline: 'none' }}
        />
      </div>

      <div>
        <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: 'var(--primary-forest-dark)', marginBottom: '5px' }}>
          Your Question or Enquiry *
        </label>
        <textarea
          required
          rows={4}
          placeholder="Tell us what you need..."
          style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid var(--border-refined)', fontSize: '14px', outline: 'none', resize: 'vertical', fontFamily: 'inherit' }}
        />
      </div>

      <button type="submit" className="btn-luxe-primary" style={{ padding: '12px 20px', width: '100%' }}>
        <span>Send Message</span>
        <Send size={15} />
      </button>
    </form>
  );
};
