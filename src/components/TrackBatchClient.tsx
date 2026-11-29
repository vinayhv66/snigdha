'use client';

import React, { useState } from 'react';
import { BATCH_DATABASE, BatchData } from '@/data/products';
import {
  LocationPinStitchIcon,
  CalendarStitchIcon,
  FarmerStitchIcon,
  PdfDocumentStitchIcon,
  ShieldLaurelStitchIcon,
} from '@/components/ui/StitchIcons';
import { Check, AlertCircle } from 'lucide-react';

export const TrackBatchClient: React.FC = () => {
  const [batchCodeInput, setBatchCodeInput] = useState('WG-COC-2026');
  const [currentBatch, setCurrentBatch] = useState<BatchData | null>(BATCH_DATABASE['WG-COC-2026']);
  const [notFound, setNotFound] = useState(false);
  const [loading, setLoading] = useState(false);
  const [reportNotice, setReportNotice] = useState<string | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = batchCodeInput.trim().toUpperCase();
    if (!clean) return;
    setLoading(true);
    setReportNotice(null);
    setTimeout(() => {
      const exact = BATCH_DATABASE[clean];
      const partial = Object.values(BATCH_DATABASE).find((b) => b.batchCode.includes(clean));
      const match = exact || partial || null;
      setCurrentBatch(match);
      setNotFound(!match);
      setLoading(false);
    }, 250);
  };

  const handleQuickSelect = (code: string) => {
    setBatchCodeInput(code);
    setReportNotice(null);
    setNotFound(false);
    setCurrentBatch(BATCH_DATABASE[code]);
  };

  return (
    <>
      <form onSubmit={handleSearch} style={{ marginBottom: '20px' }}>
        <div style={{ marginBottom: '12px' }}>
          <input
            type="text"
            aria-label="Enter bottle batch code"
            value={batchCodeInput}
            onChange={(e) => setBatchCodeInput(e.target.value)}
            placeholder="Enter Batch Code (e.g. WG-COC-2026)"
            style={{
              width: '100%',
              padding: '14px 16px',
              borderRadius: '10px',
              border: '1.5px solid #14532d',
              fontSize: '15px',
              fontWeight: 600,
              color: '#111827',
              background: '#ffffff',
              outline: 'none',
            }}
          />
        </div>

        <button
          type="submit"
          style={{
            width: '100%',
            padding: '13px 24px',
            borderRadius: '8px',
            background: '#14532d',
            color: '#ffffff',
            fontSize: '13.5px',
            fontWeight: 700,
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
          }}
        >
          Verify Batch
        </button>
      </form>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '26px' }}>
        <span style={{ fontSize: '12.5px', color: '#b45309', fontWeight: 700 }}>Sample codes:</span>
        {['WG-COC-2026', 'WG-GND-108', 'WG-SES-772'].map((code) => (
          <button
            key={code}
            type="button"
            onClick={() => handleQuickSelect(code)}
            style={{
              fontSize: '12.5px',
              fontWeight: 600,
              color: batchCodeInput.toUpperCase() === code ? '#14532d' : '#111827',
              background: batchCodeInput.toUpperCase() === code ? '#e8f3ec' : '#ffffff',
              padding: '5px 12px',
              borderRadius: '6px',
              border: `1px solid ${batchCodeInput.toUpperCase() === code ? '#14532d' : '#cbd5ce'}`,
            }}
          >
            {code}
          </button>
        ))}
      </div>

      {loading ? (
        <div style={{ background: '#ffffff', borderRadius: '16px', padding: '24px', border: '1px solid #dce4de' }}>
          <div className="snigdha-skeleton" style={{ width: '50%', height: '24px', borderRadius: '8px', marginBottom: '12px' }} />
          <div className="snigdha-skeleton" style={{ width: '100%', height: '56px', borderRadius: '10px', marginBottom: '10px' }} />
          <div className="snigdha-skeleton" style={{ width: '100%', height: '56px', borderRadius: '10px' }} />
        </div>
      ) : notFound ? (
        <div
          style={{
            background: '#ffffff',
            borderRadius: '16px',
            padding: '24px',
            border: '1px solid rgba(185, 28, 28, 0.25)',
            textAlign: 'center',
          }}
        >
          <AlertCircle size={32} color="#b91c1c" style={{ margin: '0 auto 10px' }} />
          <h2 style={{ fontSize: '1.25rem', color: '#111827', marginBottom: '6px' }}>Batch Not Found</h2>
          <p style={{ fontSize: '14px', color: '#374151', margin: 0 }}>
            We couldn&apos;t match &ldquo;{batchCodeInput}&rdquo;. Try one of the sample codes above or message your bottle photo on WhatsApp (+91 98450 12492).
          </p>
        </div>
      ) : currentBatch ? (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginBottom: '18px' }}>
            <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: '#15803d', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff' }}>
              <Check size={16} strokeWidth={3} />
            </div>
            <span style={{ fontSize: '19px', fontWeight: 700, color: '#14532d' }}>
              Batch Verified • {currentBatch.batchCode}
            </span>
          </div>

          <div
            style={{
              background: '#ffffff',
              borderRadius: '16px',
              padding: '24px',
              boxShadow: 'var(--shadow-card)',
              border: '1px solid #dce4de',
              marginBottom: '28px',
            }}
          >
            <h2 style={{ fontSize: '1.35rem', color: '#111827', marginBottom: '18px' }}>
              {currentBatch.productName}
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <LocationPinStitchIcon size={22} color="#b45309" />
                <div style={{ fontSize: '14.5px', color: '#111827' }}>
                  <strong>Farm Origin:</strong> {currentBatch.farmLocation}
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <CalendarStitchIcon size={22} color="#b45309" />
                <div style={{ fontSize: '14.5px', color: '#111827' }}>
                  <strong>Harvest &amp; Pressing:</strong> {currentBatch.harvestDate} → {currentBatch.pressingDate}
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <FarmerStitchIcon size={22} color="#b45309" />
                <div style={{ fontSize: '14.5px', color: '#111827' }}>
                  <strong>Farmer Collective:</strong> {currentBatch.farmerName}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                setReportNotice(
                  `Lab Purity Summary (${currentBatch.batchCode}): ${currentBatch.purityPct} • ${currentBatch.pressingTemp} • FSSAI ${currentBatch.fssaiNumber}.`
                )
              }
              style={{
                width: '100%',
                marginTop: '22px',
                padding: '13px 18px',
                borderRadius: '8px',
                background: '#14532d',
                color: '#ffffff',
                fontSize: '13.5px',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
              }}
            >
              <PdfDocumentStitchIcon size={17} color="#ffffff" />
              <span>View Lab Purity Summary</span>
            </button>

            {reportNotice && (
              <div
                style={{
                  marginTop: '12px',
                  padding: '12px',
                  borderRadius: '8px',
                  background: '#e8f3ec',
                  border: '1px solid rgba(20, 83, 45, 0.25)',
                  fontSize: '13px',
                  color: '#111827',
                  fontWeight: 600,
                }}
              >
                {reportNotice}
              </div>
            )}
          </div>

          <div style={{ textAlign: 'center' }}>
            <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
              <ShieldLaurelStitchIcon size={44} color="#14532d" />
              <span style={{ fontSize: '13.5px', fontWeight: 700, color: '#111827' }}>
                100% Farm-to-Bottle Traceable
              </span>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
};
