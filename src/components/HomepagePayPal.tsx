'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { loadTossPayments } from '@tosspayments/tosspayments-sdk';
import { paypalCents, formatUSD, PAYPAL_COUNTRIES } from '@/lib/paypal';

type Props = {
  productId: string; name: string; phone: string; email: string; shopName: string;
  agree: boolean; userId: string | null; disabled: boolean; onBusyChange: (busy: boolean) => void;
};

const regionNames = new Intl.DisplayNames(['ko'], { type: 'region' });
const countries = PAYPAL_COUNTRIES.map(code => ({ code, name: regionNames.of(code) || code }))
  .sort((a, b) => a.name.localeCompare(b.name, 'ko'));

export default function HomepagePayPal(props: Props) {
  const router = useRouter();
  const [country, setCountry] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const cents = paypalCents(props.productId);
  if (cents === null) return null;

  const pay = async () => {
    if (!props.userId) {
      router.push(`/login?next=${encodeURIComponent(`/products/${props.productId}#paypal`)}`);
      return;
    }
    if (!country || props.name.trim().length < 2 || !props.shopName.trim()
      || !/^[0-9]{8,15}$/.test(props.phone.replace(/[\s()+-]/g, ''))
      || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(props.email.trim()) || !props.agree) {
      setError('위 신청자 정보와 진행 방식 동의를 확인하고, 거주 국가를 선택해주세요. 해외 연락처는 국가번호와 함께 입력해주세요.');
      return;
    }
    setBusy(true); props.onBusyChange(true); setError('');
    try {
      const res = await fetch('/api/payments/paypal/create', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: props.productId, name: props.name, phone: props.phone,
          email: props.email, shopName: props.shopName, agree: props.agree, country }),
      });
      const order = await res.json();
      if (!res.ok) throw new Error(order.error || 'PayPal 결제를 준비하지 못했습니다.');
      const toss = await loadTossPayments(order.clientKey);
      await toss.payment({ customerKey: order.customerKey }).requestPayment({
        method: 'FOREIGN_EASY_PAY', amount: { currency: 'USD', value: order.amount },
        orderId: order.orderId, orderName: order.orderName,
        customerName: order.name, customerEmail: order.email,
        successUrl: `${window.location.origin}/payment/paypal/success`,
        failUrl: `${window.location.origin}/payment/paypal/fail?productId=${props.productId}`,
        foreignEasyPay: { provider: 'PAYPAL', country: order.country,
          products: [{ name: order.orderName, quantity: 1, unitAmount: order.amount,
            currency: 'USD', description: 'Custom beauty salon website design and development service' }] },
      });
    } catch (e) {
      const message = e instanceof Error ? e.message : 'PayPal 결제창을 열지 못했습니다.';
      if (!/CANCELED|취소/.test(message)) setError(message);
    } finally {
      setBusy(false); props.onBusyChange(false);
    }
  };

  return (
    <section id="paypal" aria-label="PayPal 해외결제" style={{ scrollMarginTop: 100, marginTop: 20, padding: 18, border: '1px solid #D7E5F5', background: '#F5F9FF', borderRadius: 12 }}>
      <h4 style={{ margin: '0 0 8px', fontSize: '1rem', fontWeight: 800, color: '#003087' }}>해외에서 결제하시나요?</h4>
      <p style={{ fontSize: '0.82rem', lineHeight: 1.7, color: '#536277', margin: '0 0 12px' }}>
        PayPal로 달러 결제가 가능해요. 위 연락처에 국가번호를 포함해 입력해주세요. (예: +1 202 555 0123)
      </p>
      <label style={{ display: 'block', fontSize: '0.83rem', fontWeight: 700, color: '#304258' }}>
        거주 국가 / Country
        <select value={country} onChange={e => setCountry(e.target.value)} disabled={props.disabled || busy}
          style={{ display: 'block', width: '100%', marginTop: 7, marginBottom: 14, padding: 12, border: '1px solid #CCD8E5', borderRadius: 8, background: '#fff', color: '#1a1a1a', fontSize: 15 }}>
          <option value="">국가를 선택해주세요</option>
          {countries.map(({ code, name }) => <option key={code} value={code}>{name}</option>)}
        </select>
      </label>
      <p style={{ margin: '0 0 12px', color: '#003087', fontWeight: 800, fontSize: '1.1rem' }}>PayPal 결제금액 {formatUSD(cents / 100)}</p>
      {error && <p role="alert" style={{ color: '#B42318', fontSize: '0.82rem', lineHeight: 1.6, marginBottom: 12 }}>{error}</p>}
      <button type="button" onClick={pay} disabled={props.disabled || busy}
        style={{ width: '100%', padding: 16, background: props.disabled || busy ? '#DADFE5' : '#FFC439', color: '#003087', border: 0, borderRadius: 10, fontSize: '1rem', fontWeight: 900, cursor: props.disabled || busy ? 'not-allowed' : 'pointer' }}>
        {busy ? 'PayPal 여는 중…' : props.userId ? `PayPal로 ${formatUSD(cents / 100)} 결제` : '로그인하고 PayPal로 결제'}
      </button>
      <p style={{ fontSize: '0.72rem', color: '#64748B', lineHeight: 1.6, margin: '10px 0 0' }}>위 달러 금액으로 청구됩니다. 카드사의 환전 환율·수수료에 따라 실제 청구액이 달라질 수 있어요.</p>
    </section>
  );
}
