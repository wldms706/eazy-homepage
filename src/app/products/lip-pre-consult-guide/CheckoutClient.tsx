'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { loadTossPayments } from '@tosspayments/tosspayments-sdk';
import { createClient } from '@/lib/supabase/client';
import { fbqTrack, fbqInitWithUser } from '@/lib/fbq';

const clientKey = process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY || '';
const PRODUCT_ID = 'lip-pre-consult-guide';
const PRODUCT_NAME = '입술 반영구 사전상담지';
const PRICE = 33000;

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
    if (!clientKey) setError('결제 시스템 설정이 완료되지 않았습니다.');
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
    if (name.trim().length < 2) return '성함을 정확히 입력해주세요.';
    const phoneClean = phone.replace(/-/g, '');
    if (!/^01[0-9]{8,9}$/.test(phoneClean)) return '휴대폰 번호 11자리를 입력해주세요.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return '이메일 주소를 정확히 입력해주세요.';
    if (!agree) return '환불 불가 안내에 동의해주세요.';
    return '';
  };

  const handlePayment = async () => {
    if (!userId) {
      router.push('/login?next=/products/lip-pre-consult-guide');
      return;
    }
    const v = validate();
    if (v) { setError(v); return; }

    setLoading(true);
    setError('');
    const phoneClean = phone.replace(/-/g, '');

    fbqInitWithUser({ email, phone: phoneClean, name });
    fbqTrack('InitiateCheckout', {
      content_ids: [PRODUCT_ID],
      content_name: PRODUCT_NAME,
      content_type: 'product',
      content_category: 'document',
      value: PRICE,
      currency: 'KRW',
      num_items: 1,
    });

    try {
      const tossPayments = await loadTossPayments(clientKey);
      const orderId = `ORDER_${PRODUCT_ID}_${Date.now()}`;
      sessionStorage.setItem('order_buyer', JSON.stringify({
        name, phone: phoneClean, email, userId,
        productId: PRODUCT_ID, productName: PRODUCT_NAME, amount: PRICE,
      }));

      const payment = tossPayments.payment({ customerKey: `customer_${phoneClean}` });
      await payment.requestPayment({
        method: 'CARD',
        amount: { currency: 'KRW', value: PRICE },
        orderId,
        orderName: PRODUCT_NAME,
        customerName: name,
        customerEmail: email,
        customerMobilePhone: phoneClean,
        successUrl: `${window.location.origin}/payment/success`,
        failUrl: `${window.location.origin}/payment/fail`,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : '결제 요청에 실패했습니다.';
      if (!message.includes('취소') && !message.includes('PAY_PROCESS_CANCELED')) setError(message);
      setLoading(false);
    }
  };

  return (
    <div style={{ background: '#fff', border: '1px solid #EBEBEB', borderRadius: 16, padding: 24, color: '#1a1a1a', textAlign: 'left' }}>
      <h2 style={{ fontSize: '1.2rem', fontWeight: 900, marginBottom: 16 }}>신청자 정보</h2>

      <div style={{ marginBottom: 12 }}>
        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: 6 }}>성함 *</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="홍길동"
          style={{ width: '100%', padding: '12px 14px', border: '1px solid #EBEBEB', borderRadius: 10, fontSize: '0.95rem', fontFamily: 'inherit' }} />
      </div>

      <div style={{ marginBottom: 12 }}>
        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: 6 }}>휴대폰 번호 *</label>
        <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="01012345678"
          style={{ width: '100%', padding: '12px 14px', border: '1px solid #EBEBEB', borderRadius: 10, fontSize: '0.95rem', fontFamily: 'inherit' }} />
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: 6 }}>이메일 *</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="example@email.com"
          style={{ width: '100%', padding: '12px 14px', border: '1px solid #EBEBEB', borderRadius: 10, fontSize: '0.95rem', fontFamily: 'inherit' }} />
      </div>

      <div style={{ background: '#FAFAFA', borderRadius: 10, padding: 16, marginBottom: 16 }}>
        <p style={{ fontSize: '0.85rem', color: '#666', marginBottom: 8 }}>신청 상품</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.9rem', fontWeight: 600, lineHeight: 1.5 }}>{PRODUCT_NAME}</span>
          <span style={{ fontSize: '1.05rem', fontWeight: 900, whiteSpace: 'nowrap' }}>{PRICE.toLocaleString()}원</span>
        </div>
        <hr style={{ border: 'none', borderTop: '1px solid #EBEBEB', margin: '12px 0' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.95rem', fontWeight: 700 }}>총 결제 금액 <span style={{ fontSize: '0.75em', color: '#888', fontWeight: 600 }}>(부가세 포함)</span></span>
          <span style={{ fontSize: '1.3rem', fontWeight: 900, color: '#B23A48' }}>{PRICE.toLocaleString()}원</span>
        </div>
      </div>

      <div style={{ marginBottom: 16, padding: 14, background: '#FFF5F5', border: '1px solid #FFD0D0', borderRadius: 10 }}>
        <label style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: '0.85rem', cursor: 'pointer' }}>
          <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} style={{ marginTop: 2, accentColor: '#B91C1C' }} />
          <span>
            <strong style={{ color: '#B91C1C' }}>디지털 자료 환불 불가에 동의합니다</strong>
            <br />
            <span style={{ color: '#666', fontSize: '0.8rem', lineHeight: 1.7, display: 'inline-block', marginTop: 4 }}>
              결제 즉시 6페이지 자료 전체가 열람 가능해집니다. 디지털 자료 특성상 환불이 불가한 점 양해 부탁드립니다.
            </span>
          </span>
        </label>
      </div>

      {error && (
        <div style={{ padding: 12, background: '#FFF5F5', border: '1px solid #FFE0E0', borderRadius: 8, fontSize: '0.85rem', color: '#FF4444', marginBottom: 12 }}>
          {error}
        </div>
      )}

      <button
        onClick={handlePayment}
        disabled={loading || checkingAuth}
        style={{
          width: '100%',
          padding: '18px',
          background: loading || checkingAuth ? '#ccc' : 'linear-gradient(135deg, #B23A48 0%, #E05A6A 100%)',
          color: '#fff', border: 'none', borderRadius: 12,
          fontSize: '1.05rem', fontWeight: 900,
          cursor: loading || checkingAuth ? 'not-allowed' : 'pointer',
          boxShadow: '0 8px 20px rgba(178,58,72,0.3)',
        }}
      >
        {checkingAuth ? '확인 중...' : loading ? '결제창 여는 중...' : !userId ? '🔑 로그인하고 신청하기' : `💋 ${PRICE.toLocaleString()}원 결제하기`}
      </button>

      <p style={{ marginTop: 12, fontSize: '0.75rem', color: '#888', textAlign: 'center', lineHeight: 1.6 }}>
        {!checkingAuth && !userId
          ? '결제 내역 확인·자료 열람을 위해 로그인이 필요해요.'
          : '결제 시스템: 토스페이먼츠 (안전한 결제)'}
      </p>
    </div>
  );
}
