'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { loadTossPayments } from '@tosspayments/tosspayments-sdk';
import { createClient } from '@/lib/supabase/client';

const clientKey = process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY || '';
const PRODUCT_ID = 'pre-consult-guide-de';
const PRODUCT_NAME = 'Beratungsleitfaden (Deutsch)';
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
    if (!clientKey) setError('Zahlungssystem ist nicht konfiguriert.');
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
    if (name.trim().length < 2) return 'Bitte geben Sie Ihren Namen ein.';
    const phoneClean = phone.replace(/[-\s]/g, '');
    if (phoneClean.length < 8) return 'Bitte geben Sie eine gültige Telefonnummer ein.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Bitte geben Sie eine gültige E-Mail ein.';
    if (!agree) return 'Bitte stimmen Sie der Nicht-Rückerstattungsrichtlinie zu.';
    return '';
  };

  const handlePayment = async () => {
    if (!userId) {
      router.push('/login?next=/products/pre-consult-guide-de');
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
      const message = err instanceof Error ? err.message : 'Zahlung fehlgeschlagen.';
      if (!message.includes('취소') && !message.includes('PAY_PROCESS_CANCELED')) setError(message);
      setLoading(false);
    }
  };

  return (
    <div style={{ background: '#fff', border: '1px solid #EBEBEB', borderRadius: 16, padding: 24 }}>
      <h2 style={{ fontSize: '1.2rem', fontWeight: 900, marginBottom: 16 }}>Käuferinformationen</h2>

      <div style={{ marginBottom: 12 }}>
        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: 6 }}>Name *</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ihr Name" style={{ width: '100%', padding: '12px 14px', border: '1px solid #EBEBEB', borderRadius: 10, fontSize: '0.95rem' }} />
      </div>
      <div style={{ marginBottom: 12 }}>
        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: 6 }}>Telefon *</label>
        <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+49 123 4567890" style={{ width: '100%', padding: '12px 14px', border: '1px solid #EBEBEB', borderRadius: 10, fontSize: '0.95rem' }} />
      </div>
      <div style={{ marginBottom: 16 }}>
        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: 6 }}>E-Mail *</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="beispiel@email.com" style={{ width: '100%', padding: '12px 14px', border: '1px solid #EBEBEB', borderRadius: 10, fontSize: '0.95rem' }} />
        <p style={{ fontSize: '0.75rem', color: '#888', marginTop: 4 }}>※ Quittung und Download-Link werden hierhin gesendet</p>
      </div>

      <div style={{ background: '#FAFAFA', borderRadius: 10, padding: 16, marginBottom: 16 }}>
        <p style={{ fontSize: '0.85rem', color: '#666', marginBottom: 8 }}>Bestellung</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.95rem', fontWeight: 600 }}>{PRODUCT_NAME}</span>
          <span style={{ fontSize: '1.1rem', fontWeight: 900 }}>{PRICE.toLocaleString()} KRW</span>
        </div>
        <hr style={{ border: 'none', borderTop: '1px solid #EBEBEB', margin: '12px 0' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.95rem', fontWeight: 700 }}>Gesamt</span>
          <span style={{ fontSize: '1.3rem', fontWeight: 900, color: '#2A5FFF' }}>{PRICE.toLocaleString()} KRW</span>
        </div>
        <p style={{ marginTop: 8, fontSize: '0.75rem', color: '#888' }}>≈ ca. €19 EUR / $21 USD</p>
      </div>

      <div style={{ background: '#FAFAFA', borderRadius: 10, padding: 16, marginBottom: 16 }}>
        <p style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: 8 }}>Zahlungsmethode</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <input type="radio" id="card" name="method" defaultChecked style={{ accentColor: '#2A5FFF' }} />
          <label htmlFor="card" style={{ fontSize: '0.95rem' }}>Kreditkarte (Visa / Master / Amex)</label>
        </div>
      </div>

      <div style={{ marginBottom: 16, padding: 14, background: '#FFF5F5', border: '1px solid #FFD0D0', borderRadius: 10 }}>
        <label style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: '0.85rem', cursor: 'pointer' }}>
          <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} style={{ marginTop: 2, accentColor: '#B91C1C' }} />
          <span>
            <strong style={{ color: '#B91C1C' }}>Ich verstehe und stimme zu: Keine Rückerstattung.</strong>
            <br />
            <span style={{ color: '#666', fontSize: '0.8rem' }}>Dies ist ein digitales Produkt. Die Datei wird unmittelbar nach der Zahlung bereitgestellt, und Rückerstattungen sind nicht möglich.</span>
          </span>
        </label>
      </div>

      {error && <div style={{ padding: 12, background: '#FFF5F5', border: '1px solid #FFE0E0', borderRadius: 8, fontSize: '0.85rem', color: '#FF4444', marginBottom: 12 }}>{error}</div>}

      <button onClick={handlePayment} disabled={loading || checkingAuth}
        style={{ width: '100%', padding: '16px', background: loading || checkingAuth ? '#ccc' : '#2A5FFF', color: '#fff', border: 'none', borderRadius: 12, fontSize: '1rem', fontWeight: 800, cursor: loading || checkingAuth ? 'not-allowed' : 'pointer' }}>
        {checkingAuth ? 'Prüfung...' : loading ? 'Zahlung wird geöffnet...' : !userId ? 'Anmelden & Zahlen' : `${PRICE.toLocaleString()} KRW Zahlen`}
      </button>

      <p style={{ marginTop: 12, fontSize: '0.75rem', color: '#888', textAlign: 'center', lineHeight: 1.6 }}>
        {!checkingAuth && !userId ? 'Eine Anmeldung ist erforderlich, um Ihren Kauf zu speichern.' : 'Zahlungen über Toss Payments (Sichere Kasse)'}
      </p>
    </div>
  );
}
