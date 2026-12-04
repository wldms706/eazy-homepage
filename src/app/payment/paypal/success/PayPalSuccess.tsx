'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { formatUSD } from '@/lib/paypal';

type Receipt = { orderId: string; productName: string; amount: number; nextStepUrl: string; nextStepLabel: string; nextStepDesc: string };

export default function PayPalSuccess() {
  const params = useSearchParams();
  const orderId = params.get('orderId');
  const paymentKey = params.get('paymentKey');
  const amount = params.get('amount');
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const [error, setError] = useState('');
  const [loginRequired, setLoginRequired] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let active = true;
    async function confirm() {
      setError(''); setLoginRequired(false);
      if (!orderId || !paymentKey || !amount) { setError('결제 정보가 누락되었습니다. 관리자에게 문의해주세요.'); return; }
      try {
        const res = await fetch('/api/payments/paypal/confirm', { method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ orderId, paymentKey, amount: Number(amount) }) });
        const data = await res.json();
        if (!active) return;
        if (!res.ok) { setLoginRequired(res.status === 401); throw new Error(data.error); }
        setReceipt(data);
      } catch (e) {
        if (active) setError(e instanceof Error ? e.message : '결제 확인이 지연되고 있습니다. 다시 확인해주세요.');
      }
    }
    void confirm();
    return () => { active = false; };
  }, [orderId, paymentKey, amount, attempt]);
  const action = { display: 'block', padding: 16, borderRadius: 10, background: '#003087', color: '#fff', fontWeight: 800, textAlign: 'center' as const, textDecoration: 'none', marginTop: 20 };
  return <main style={{ maxWidth: 600, margin: '100px auto', padding: 28, color: '#172B4D' }}>
    <p style={{ color: '#0070BA', fontWeight: 900 }}>EAZY · PayPal</p>
    <h1 style={{ fontSize: 28, margin: '16px 0' }}>{receipt ? '홈페이지 제작 결제가 완료됐어요' : error ? '결제 확인이 필요해요' : '결제를 확인하고 있어요…'}</h1>
    {receipt ? <>
      <p>{receipt.productName}</p>
      <p style={{ fontSize: 24, fontWeight: 800, margin: '16px 0' }}>{formatUSD(receipt.amount)}</p>
      <p style={{ fontSize: 13, wordBreak: 'break-all', color: '#64748B' }}>주문번호: {receipt.orderId}</p>
      <p style={{ marginTop: 22, lineHeight: 1.8 }}>{receipt.nextStepDesc}</p>
      <a href={receipt.nextStepUrl} style={action}>{receipt.nextStepLabel}</a>
      <Link href="/my-courses" style={{ display: 'block', marginTop: 20 }}>내 구매 내역 보기 →</Link>
    </> : error ? <>
      <p role="alert" style={{ lineHeight: 1.8 }}>{error}</p>
      <p style={{ marginTop: 16, lineHeight: 1.8 }}>새로 결제하지 마세요. 아래 버튼은 기존 결제의 승인 결과만 다시 확인합니다.</p>
      {loginRequired ? <Link href={`/login?next=${encodeURIComponent(`/payment/paypal/success?${params.toString()}`)}`} style={action}>결제한 계정으로 로그인</Link>
        : <button onClick={() => setAttempt(n => n + 1)} style={{ ...action, width: '100%', border: 0, cursor: 'pointer' }}>결제 결과 다시 확인</button>}
      <p style={{ fontSize: 13, marginTop: 18, wordBreak: 'break-all' }}>주문번호: {orderId || '-'}</p>
    </> : <p>잠시만 기다려주세요. 승인과 주문 저장을 확인 중입니다.</p>}
  </main>;
}
