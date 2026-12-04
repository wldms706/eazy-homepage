'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { loadTossPayments } from '@tosspayments/tosspayments-sdk';
import { createClient } from '@/lib/supabase/client';

const clientKey = process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY || '';
const PRODUCT_ID = 'pre-consult-guide-en';
const PRODUCT_NAME = 'Pre-Consultation Guide (English)';
const PRICE = 31900;

export default function CheckoutClient() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [checkingAuth, setCheckingAuth] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    if (!clientKey) setError('Payment system not configured.');
    const supabase = createClient();
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) {
        setUserId(user.id);
        if (user.email) setEmail(user.email);
      }
      setCheckingAuth(false);
    });
  }, []);

  const validate = () => {
    if (name.trim().length < 2) return 'Please enter your name.';
    const phoneClean = phone.replace(/[-\s]/g, '');
    if (phoneClean.length < 8) return 'Please enter a valid phone number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Please enter a valid email.';
    if (!agree) return 'Please agree to the no-refund policy.';
    return '';
  };

  const handlePayment = async () => {
    if (!userId) {
      router.push('/login?next=/products/pre-consult-guide-en');
      return;
    }
    const v = validate();
    if (v) { setError(v); return; }
    setLoading(true);
    setError('');
    try {
      const tossPayments = await loadTossPayments(clientKey);
      const phoneClean = phone.replace(/[-\s]/g, '');
      const orderId = `ORDER_${PRODUCT_ID}_${Date.now()}`;
      sessionStorage.setItem('order_buyer', JSON.stringify({ name, phone: phoneClean, email, userId, productId: PRODUCT_ID, productName: PRODUCT_NAME, amount: PRICE }));
      const payment = tossPayments.payment({ customerKey: `customer_${phoneClean}` });
      await payment.requestPayment({
        method: 'CARD',
        amount: { currency: 'KRW', value: PRICE },
        orderId, orderName: PRODUCT_NAME,
        customerName: name, customerEmail: email, customerMobilePhone: phoneClean,
        successUrl: `${window.location.origin}/payment/success`,
        failUrl: `${window.location.origin}/payment/fail`,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Payment failed.';
      if (!message.includes('취소') && !message.includes('PAY_PROCESS_CANCELED')) setError(message);
      setLoading(false);
    }
  };

  return (
    <div style={{ background: '#fff', border: '1px solid #EBEBEB', borderRadius: 16, padding: 24 }}>
      <h2 style={{ fontSize: '1.2rem', fontWeight: 900, marginBottom: 16 }}>Buyer Information</h2>

      <div style={{ marginBottom: 12 }}>
        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: 6 }}>Name *</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" style={{ width: '100%', padding: '12px 14px', border: '1px solid #EBEBEB', borderRadius: 10, fontSize: '0.95rem' }} />
      </div>
      <div style={{ marginBottom: 12 }}>
        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: 6 }}>Phone *</label>
        <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+1 234 567 8900" style={{ width: '100%', padding: '12px 14px', border: '1px solid #EBEBEB', borderRadius: 10, fontSize: '0.95rem' }} />
      </div>
      <div style={{ marginBottom: 16 }}>
        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: 6 }}>Email *</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="example@email.com" style={{ width: '100%', padding: '12px 14px', border: '1px solid #EBEBEB', borderRadius: 10, fontSize: '0.95rem' }} />
        <p style={{ fontSize: '0.75rem', color: '#888', marginTop: 4 }}>※ Receipt and download link will be sent here</p>
      </div>

      <div style={{ background: '#FAFAFA', borderRadius: 10, padding: 16, marginBottom: 16 }}>
        <p style={{ fontSize: '0.85rem', color: '#666', marginBottom: 8 }}>Order</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.95rem', fontWeight: 600 }}>{PRODUCT_NAME}</span>
          <span style={{ fontSize: '1.1rem', fontWeight: 900 }}>{PRICE.toLocaleString()} KRW</span>
        </div>
        <hr style={{ border: 'none', borderTop: '1px solid #EBEBEB', margin: '12px 0' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.95rem', fontWeight: 700 }}>Total</span>
          <span style={{ fontSize: '1.3rem', fontWeight: 900, color: '#2A5FFF' }}>{PRICE.toLocaleString()} KRW</span>
        </div>
        <p style={{ marginTop: 8, fontSize: '0.75rem', color: '#888' }}>≈ approx. $21 USD / €19 EUR</p>
      </div>

      <div style={{ background: '#FAFAFA', borderRadius: 10, padding: 16, marginBottom: 16 }}>
        <p style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: 8 }}>Payment Method</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <input type="radio" id="card" name="method" defaultChecked style={{ accentColor: '#2A5FFF' }} />
          <label htmlFor="card" style={{ fontSize: '0.95rem' }}>Credit Card (Visa / Master / Amex)</label>
        </div>
      </div>

      <div style={{ marginBottom: 16, padding: 14, background: '#FFF5F5', border: '1px solid #FFD0D0', borderRadius: 10 }}>
        <label style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: '0.85rem', cursor: 'pointer' }}>
          <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} style={{ marginTop: 2, accentColor: '#B91C1C' }} />
          <span>
            <strong style={{ color: '#B91C1C' }}>I understand and agree: No refunds.</strong>
            <br />
            <span style={{ color: '#666', fontSize: '0.8rem' }}>This is a digital product. The file is delivered immediately after payment, and refunds are not possible.</span>
          </span>
        </label>
      </div>

      {error && <div style={{ padding: 12, background: '#FFF5F5', border: '1px solid #FFE0E0', borderRadius: 8, fontSize: '0.85rem', color: '#FF4444', marginBottom: 12 }}>{error}</div>}

      <button onClick={handlePayment} disabled={loading || checkingAuth}
        style={{ width: '100%', padding: '16px', background: loading || checkingAuth ? '#ccc' : '#2A5FFF', color: '#fff', border: 'none', borderRadius: 12, fontSize: '1rem', fontWeight: 800, cursor: loading || checkingAuth ? 'not-allowed' : 'pointer' }}>
        {checkingAuth ? 'Checking...' : loading ? 'Opening payment...' : !userId ? 'Login & Pay' : `Pay ${PRICE.toLocaleString()} KRW`}
      </button>

      <p style={{ marginTop: 12, fontSize: '0.75rem', color: '#888', textAlign: 'center', lineHeight: 1.6 }}>
        {!checkingAuth && !userId ? 'Login is required to keep your purchase in your account.' : 'Payments by Toss Payments (Secure checkout)'}
      </p>
    </div>
  );
}
