'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { loadTossPayments } from '@tosspayments/tosspayments-sdk';
import { createClient } from '@/lib/supabase/client';
import { fbqTrack, fbqInitWithUser } from '@/lib/fbq';

const clientKey = process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY || '';
const PRODUCT_ID = 'reels-class';
const PRODUCT_NAME = '따라만 하면 매출로 연결되는 릴스 만들기';
const PRICE = 209000;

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
    if (!clientKey) {
      setError('결제 시스템 설정이 완료되지 않았습니다.');
    }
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
    if (!agree) return '환불 불가 조건에 동의해주세요.';
    return '';
  };

  const handlePayment = async () => {
    if (!userId) {
      router.push('/login?next=/products/reels-class');
      return;
    }

    const v = validate();
    if (v) {
      setError(v);
      return;
    }

    setLoading(true);
    setError('');

    const phoneClean = phone.replace(/-/g, '');

    // 메타 픽셀 · 고급 매칭 (이메일/폰/이름 → 매칭 품질 대폭 개선)
    fbqInitWithUser({ email, phone: phoneClean, name });

    // 메타 픽셀 · 결제 시도 이벤트 (구매 의도자)
    fbqTrack('InitiateCheckout', {
      content_ids: [PRODUCT_ID],
      content_name: PRODUCT_NAME,
      content_type: 'product',
      content_category: 'course',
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
      console.error('결제 요청 실패:', err);
      const message = err instanceof Error ? err.message : '결제 요청에 실패했습니다.';
      if (!message.includes('취소') && !message.includes('PAY_PROCESS_CANCELED')) {
        setError(message);
      }
      setLoading(false);
    }
  };

  return (
    <div style={{ background: '#fff', border: '1px solid #EBEBEB', borderRadius: 16, padding: 24, color: '#1a1a1a', textAlign: 'left' }}>
      <h2 style={{ fontSize: '1.2rem', fontWeight: 900, marginBottom: 16 }}>주문자 정보</h2>

      <div style={{ marginBottom: 12 }}>
        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: 6 }}>성함 *</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="홍길동"
          style={{ width: '100%', padding: '12px 14px', border: '1px solid #EBEBEB', borderRadius: 10, fontSize: '0.95rem', fontFamily: 'inherit' }}
        />
      </div>

      <div style={{ marginBottom: 12 }}>
        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: 6 }}>휴대폰 번호 *</label>
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="01012345678"
          style={{ width: '100%', padding: '12px 14px', border: '1px solid #EBEBEB', borderRadius: 10, fontSize: '0.95rem', fontFamily: 'inherit' }}
        />
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: 6 }}>이메일 *</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="example@email.com"
          style={{ width: '100%', padding: '12px 14px', border: '1px solid #EBEBEB', borderRadius: 10, fontSize: '0.95rem', fontFamily: 'inherit' }}
        />
        <p style={{ fontSize: '0.75rem', color: '#888', marginTop: 4 }}>※ 결제 영수증과 강의 안내가 발송됩니다</p>
      </div>

      <div style={{ background: '#FAFAFA', borderRadius: 10, padding: 16, marginBottom: 16 }}>
        <p style={{ fontSize: '0.85rem', color: '#666', marginBottom: 8 }}>주문 상품</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.9rem', fontWeight: 600, lineHeight: 1.5 }}>{PRODUCT_NAME}</span>
          <span style={{ fontSize: '1.05rem', fontWeight: 900, whiteSpace: 'nowrap' }}>{PRICE.toLocaleString()}원</span>
        </div>
        <hr style={{ border: 'none', borderTop: '1px solid #EBEBEB', margin: '12px 0' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.95rem', fontWeight: 700 }}>총 결제 금액</span>
          <span style={{ fontSize: '1.3rem', fontWeight: 900, color: '#DC2743' }}>{PRICE.toLocaleString()}원</span>
        </div>
      </div>

      <div style={{ background: '#FAFAFA', borderRadius: 10, padding: 16, marginBottom: 16 }}>
        <p style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: 8 }}>결제수단</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <input type="radio" id="card" name="method" defaultChecked style={{ accentColor: '#DC2743' }} />
          <label htmlFor="card" style={{ fontSize: '0.95rem' }}>신용카드</label>
        </div>
      </div>

      <div style={{ marginBottom: 16, padding: 14, background: '#FFF5F5', border: '1px solid #FFD0D0', borderRadius: 10 }}>
        <label style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: '0.85rem', cursor: 'pointer' }}>
          <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} style={{ marginTop: 2, accentColor: '#B91C1C' }} />
          <span>
            <strong style={{ color: '#B91C1C' }}>결제와 동시에 환불이 불가함을 확인했습니다</strong>
            <br />
            <span style={{ color: '#666', fontSize: '0.8rem' }}>디지털 강의 특성상 결제 즉시 영상이 제공되며, 이후 환불·취소가 일체 불가능합니다.</span>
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
          background: loading || checkingAuth
            ? '#ccc'
            : 'linear-gradient(135deg, #DC2743 0%, #BC1888 100%)',
          color: '#fff',
          border: 'none',
          borderRadius: 12,
          fontSize: '1.05rem',
          fontWeight: 900,
          cursor: loading || checkingAuth ? 'not-allowed' : 'pointer',
          transition: 'opacity 0.2s',
          boxShadow: '0 8px 20px rgba(220,39,67,0.3)',
        }}
      >
        {checkingAuth ? '확인 중...' : loading ? '결제창 여는 중...' : !userId ? '🔑 로그인하고 결제하기' : `🎬 ${PRICE.toLocaleString()}원 결제하기`}
      </button>

      <p style={{ marginTop: 12, fontSize: '0.75rem', color: '#888', textAlign: 'center', lineHeight: 1.6 }}>
        {!checkingAuth && !userId
          ? '구매한 강의를 언제든 다시 보려면 로그인이 필요해요.'
          : '결제 시스템: 토스페이먼츠 (안전한 결제)'}
      </p>
    </div>
  );
}
