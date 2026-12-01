'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { X, CheckCircle2, Truck, MessageCircle, ArrowRight, Zap } from 'lucide-react';
import { PRODUCTS } from '@/data/products';

interface DirectOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DirectOrderModal: React.FC<DirectOrderModalProps> = ({ isOpen, onClose }) => {
  const [selectedProduct, setSelectedProduct] = useState(PRODUCTS[0]);
  const [selectedVolume, setSelectedVolume] = useState<'500 ml' | '1000 ml'>('1000 ml');
  const [quantity, setQuantity] = useState(1);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'upi'>('upi');
  const [formError, setFormError] = useState<string | null>(null);
  const [orderPlaced, setOrderPlaced] = useState(false);

  if (!isOpen) return null;

  const selectedVariant =
    selectedProduct.variants.find((v) => v.volume === selectedVolume) ||
    selectedProduct.variants[1] ||
    selectedProduct.variants[0];

  const currentPrice = selectedVariant.price;
  const originalPrice = selectedVariant.originalPrice;
  const totalPrice = currentPrice * quantity;
  const shippingFee = totalPrice >= 499 ? 0 : 49;
  const finalTotal = totalPrice + shippingFee;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !address.trim()) {
      setFormError('Please enter your name, mobile number, and delivery address.');
      return;
    }
    setFormError(null);
    setOrderPlaced(true);
  };

  const handleWhatsAppQuickOrder = () => {
    const msg = `Hi Snigdha! I'd like to order:
Product: ${selectedProduct.name} (${selectedVolume})
Quantity: ${quantity}
Total: ₹${finalTotal}
Payment: ${paymentMethod === 'upi' ? 'UPI' : 'Cash on Delivery'}
Name: ${name || 'Customer'}
Phone: ${phone || 'N/A'}
Address: ${address || 'Will share on WhatsApp'}`;
    window.open(`https://wa.me/916360914244?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  };

  const handleResetAndClose = () => {
    setOrderPlaced(false);
    setFormError(null);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick Order"
      onClick={handleResetAndClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 2000,
        background: 'rgba(15, 30, 21, 0.65)',
        backdropFilter: 'blur(4px)',
        WebkitBackdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: '#ffffff',
          borderRadius: '16px',
          maxWidth: '460px',
          width: '100%',
          maxHeight: '90vh',
          overflowY: 'auto',
          boxShadow: '0 24px 60px rgba(17, 33, 25, 0.24)',
          border: '1px solid rgba(22, 29, 25, 0.1)',
          position: 'relative',
          animation: 'slideUp 0.22s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '16px 20px',
            borderBottom: '1px solid rgba(22, 29, 25, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: '#f7f4ee',
            borderTopLeftRadius: '16px',
            borderTopRightRadius: '16px',
          }}
        >
          <span
            style={{
              color: '#1a3628',
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <Zap size={13} color="#9b6d3b" fill="#9b6d3b" />
            <span>1-Min Quick Order</span>
          </span>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close quick order"
            style={{ color: '#526058', padding: '4px' }}
          >
            <X size={20} />
          </button>
        </div>

        {orderPlaced ? (
          <div style={{ padding: '32px 24px', textAlign: 'center' }}>
            <div
              style={{
                width: '58px',
                height: '58px',
                borderRadius: '50%',
                background: '#eaf6ef',
                color: '#108448',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 14px',
              }}
            >
              <CheckCircle2 size={34} />
            </div>
            <h3 style={{ fontSize: '26px', color: '#13281c', marginBottom: '8px' }}>
              Order Confirmed!
            </h3>
            <p style={{ fontSize: '13.5px', color: '#526058', marginBottom: '18px' }}>
              Thank you, <strong>{name}</strong>. Your freshly pressed oil will be packed and dispatched from Thirthahalli, Malnad Region. Updates will be sent to <strong>{phone}</strong>.
            </p>
            <div
              style={{
                background: '#faf8f4',
                padding: '14px',
                borderRadius: '12px',
                textAlign: 'left',
                fontSize: '12.5px',
                marginBottom: '20px',
                border: '1px solid rgba(20, 32, 25, 0.08)',
              }}
            >
              <div style={{ fontWeight: 700, color: '#142019', marginBottom: '4px' }}>
                {selectedProduct.name} ({selectedVolume}) × {quantity}
              </div>
              <div style={{ color: '#526058' }}>
                Total Payable: <strong>₹{finalTotal}</strong> ({paymentMethod === 'cod' ? 'Cash on Delivery' : 'UPI'})
              </div>
              <div style={{ color: '#526058', marginTop: '4px' }}>Delivery Address: {address}</div>
            </div>
            <button
              type="button"
              onClick={handleResetAndClose}
              style={{
                width: '100%',
                background: '#1f4730',
                color: '#ffffff',
                padding: '12px',
                borderRadius: '9999px',
                fontWeight: 700,
                fontSize: '13.5px',
              }}
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handlePlaceOrder} style={{ padding: '20px' }}>
            {/* 1. Oil Selector */}
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '11.5px', fontWeight: 700, color: '#526058', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>
                1. Pick Your Oil
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                {PRODUCTS.slice(0, 3).map((p) => {
                  const isSelected = selectedProduct.id === p.id;
                  const price1L = p.variants.find((v) => v.volume === '1000 ml')?.price || p.variants[0].price;
                  return (
                    <button
                      type="button"
                      key={p.id}
                      onClick={() => setSelectedProduct(p)}
                      style={{
                        border: isSelected ? '2px solid #1f4730' : '1px solid rgba(20,32,25,0.12)',
                        background: isSelected ? '#eef5f0' : '#faf8f4',
                        borderRadius: '12px',
                        padding: '8px 6px',
                        textAlign: 'center',
                      }}
                    >
                      <div style={{ position: 'relative', width: '40px', height: '40px', margin: '0 auto 4px' }}>
                        <Image src={p.image} alt={p.name} fill style={{ objectFit: 'contain' }} sizes="40px" />
                      </div>
                      <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#142019' }}>
                        {p.category.charAt(0).toUpperCase() + p.category.slice(1)}
                      </div>
                      <div style={{ fontSize: '11px', color: '#7a4f2d', fontWeight: 600 }}>
                        ₹{price1L}/L
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Size & Qty */}
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', marginBottom: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '11.5px', fontWeight: 700, color: '#526058', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '6px' }}>
                  2. Bottle Size
                </label>
                <div style={{ display: 'flex', gap: '6px' }}>
                  {(['500 ml', '1000 ml'] as const).map((vol) => {
                    const isSelected = selectedVolume === vol;
                    return (
                      <button
                        type="button"
                        key={vol}
                        onClick={() => setSelectedVolume(vol)}
                        style={{
                          background: isSelected ? '#1f4730' : '#ffffff',
                          color: isSelected ? '#ffffff' : '#142019',
                          border: isSelected ? '1px solid #1f4730' : '1px solid rgba(20,32,25,0.18)',
                          borderRadius: '9999px',
                          padding: '6px 12px',
                          fontSize: '12px',
                          fontWeight: 700,
                        }}
                      >
                        {vol}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '11.5px', fontWeight: 700, color: '#526058', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '6px' }}>
                  Quantity
                </label>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    border: '1px solid rgba(20,32,25,0.18)',
                    borderRadius: '9999px',
                    padding: '2px 4px',
                  }}
                >
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    style={{ width: '28px', height: '28px', fontWeight: 700, color: '#142019' }}
                  >
                    −
                  </button>
                  <span style={{ fontSize: '13px', fontWeight: 700, padding: '0 8px' }}>{quantity}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity(quantity + 1)}
                    style={{ width: '28px', height: '28px', fontWeight: 700, color: '#142019' }}
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* 3. Delivery Details */}
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '11.5px', fontWeight: 700, color: '#526058', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>
                3. Delivery Address
              </label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <input
                  type="text"
                  placeholder="Full Name *"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid rgba(20,32,25,0.16)', fontSize: '13.5px', fontFamily: 'inherit' }}
                />
                <input
                  type="tel"
                  placeholder="10-Digit Mobile / WhatsApp Number *"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid rgba(20,32,25,0.16)', fontSize: '13.5px', fontFamily: 'inherit' }}
                />
                <textarea
                  placeholder="House/Flat No, Area, City & Pincode *"
                  required
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid rgba(20,32,25,0.16)', fontSize: '13.5px', fontFamily: 'inherit', resize: 'none' }}
                />
              </div>
            </div>

            {/* 4. Payment */}
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '11.5px', fontWeight: 700, color: '#526058', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>
                4. Payment Method
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('upi')}
                  style={{
                    border: paymentMethod === 'upi' ? '2px solid #1f4730' : '1px solid rgba(20,32,25,0.14)',
                    background: paymentMethod === 'upi' ? '#eef5f0' : '#ffffff',
                    borderRadius: '10px',
                    padding: '9px 8px',
                    fontSize: '12px',
                    fontWeight: 700,
                    color: '#142019',
                  }}
                >
                  UPI / GPay / PhonePe
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('cod')}
                  style={{
                    border: paymentMethod === 'cod' ? '2px solid #1f4730' : '1px solid rgba(20,32,25,0.14)',
                    background: paymentMethod === 'cod' ? '#eef5f0' : '#ffffff',
                    borderRadius: '10px',
                    padding: '9px 8px',
                    fontSize: '12px',
                    fontWeight: 700,
                    color: '#142019',
                  }}
                >
                  Cash on Delivery (COD)
                </button>
              </div>
            </div>

            {formError && (
              <div style={{ color: '#b91c1c', fontSize: '12px', fontWeight: 600, marginBottom: '10px' }}>
                {formError}
              </div>
            )}

            {/* Total Strip */}
            <div
              style={{
                background: '#faf8f4',
                border: '1px solid rgba(20,32,25,0.08)',
                borderRadius: '12px',
                padding: '12px 14px',
                marginBottom: '14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ fontSize: '11.5px', color: '#526058' }}>
                  Total ({shippingFee === 0 ? 'Free Shipping' : '₹49 Shipping below ₹499'}):
                </div>
                <div style={{ fontSize: '18px', fontWeight: 800, color: '#142019' }}>
                  ₹{finalTotal}{' '}
                  <span style={{ fontSize: '12px', fontWeight: 500, color: '#7c8a82', textDecoration: 'line-through' }}>
                    ₹{originalPrice * quantity}
                  </span>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11.5px', color: '#108448', fontWeight: 700 }}>
                <Truck size={14} />
                <span>1–3 Day Delivery</span>
              </div>
            </div>

            <button
              type="submit"
              style={{
                width: '100%',
                background: '#1a3628',
                color: '#ffffff',
                padding: '13px',
                borderRadius: '8px',
                fontWeight: 600,
                fontSize: '14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                marginBottom: '10px',
              }}
            >
              <span>Place Order • ₹{finalTotal}</span>
              <ArrowRight size={16} />
            </button>

            <button
              type="button"
              onClick={handleWhatsAppQuickOrder}
              style={{
                width: '100%',
                background: '#f7f4ee',
                color: '#1a3628',
                padding: '11px',
                borderRadius: '8px',
                fontWeight: 600,
                fontSize: '12.5px',
                border: '1px solid rgba(22, 29, 25, 0.14)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
              }}
            >
              <MessageCircle size={15} />
              <span>Order via WhatsApp Instead</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
