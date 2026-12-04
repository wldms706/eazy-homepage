'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { loadTossPayments } from '@tosspayments/tosspayments-sdk';
import { createClient } from '@/lib/supabase/client';
import { fbqTrack, fbqInitWithUser } from '@/lib/fbq';

const clientKey = process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY || '';
const PRODUCT_ID = 'consulting-1on1';
const PRODUCT_NAME = 'EAZY 1:1 뷰티샵 매출 구조 실전 클래스';
const BASE_PRICE = 150000;                    // 공급가액 (부가세 별도)
const VAT = Math.round(BASE_PRICE * 0.1);     // 부가세 10% = 15,000
const PRICE = BASE_PRICE + VAT;               // 실제 결제 금액 = 165,000

export default function CheckoutClient() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [shopName, setShopName] = useState('');
  const [industry, setIndustry] = useState('');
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
    if (shopName.trim().length < 1) return '샵 이름을 입력해주세요.';
    if (industry.trim().length < 1) return '업종을 선택해주세요.';
    if (!agree) return '진행 방식에 동의해주세요.';
    return '';
  };

  const handlePayment = async () => {
    if (!userId) {
      router.push('/login?next=/products/consulting');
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
      content_category: 'consulting',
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
        shopName, industry,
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
      if (!message.includes('취소') && !message.includes('PAY_PROCESS_CANCELED')) setError(message);
      setLoading(false);
    }
  };

  const fieldBase = {
    width: '100%',
    padding: '14px 16px',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.14)',
    borderRadius: 12,
    fontSize: '0.95rem',
    color: '#fff',
    fontFamily: 'inherit',
    outline: 'none',
  } as const;
  const labelBase = { display: 'block', fontSize: '0.78rem', fontWeight: 700, marginBottom: 8, letterSpacing: '1.5px', color: 'rgba(255,255,255,0.65)', textTransform: 'uppercase' as const };

  return (
    <div style={{
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid rgba(255,255,255,0.08)',
      borderRadius: 20,
      padding: '32px 28px',
      color: '#fff',
      textAlign: 'left',
    }}>
      <p style={{ fontSize: '0.7rem', fontWeight: 700, color: '#2A5FFF', letterSpacing: '2.5px', marginBottom: 8, textTransform: 'uppercase' }}>Application Form</p>
      <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: 22, letterSpacing: '-0.03em' }}>신청자 정보 입력</h3>

      <div style={{ marginBottom: 16 }}>
        <label style={labelBase}>성함</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="홍길동" style={fieldBase} />
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={labelBase}>휴대폰 번호</label>
        <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="01012345678" style={fieldBase} />
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={labelBase}>이메일</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="example@email.com" style={fieldBase} />
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={labelBase}>샵 이름</label>
        <input type="text" value={shopName} onChange={(e) => setShopName(e.target.value)} placeholder="예: 지은브로우 강남점" style={fieldBase} />
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={labelBase}>업종</label>
        <select value={industry} onChange={(e) => setIndustry(e.target.value)} style={{ ...fieldBase, background: 'rgba(255,255,255,0.05)' }}>
          <option value="" style={{ background: '#0a0a0a' }}>— 선택 —</option>
          <option value="반영구" style={{ background: '#0a0a0a' }}>반영구</option>
          <option value="에스테틱" style={{ background: '#0a0a0a' }}>에스테틱</option>
          <option value="네일" style={{ background: '#0a0a0a' }}>네일</option>
          <option value="속눈썹" style={{ background: '#0a0a0a' }}>속눈썹</option>
          <option value="왁싱" style={{ background: '#0a0a0a' }}>왁싱</option>
          <option value="헤어" style={{ background: '#0a0a0a' }}>헤어</option>
          <option value="피부관리" style={{ background: '#0a0a0a' }}>피부관리</option>
          <option value="기타" style={{ background: '#0a0a0a' }}>기타</option>
        </select>
      </div>

      <div style={{
        background: 'rgba(42,95,255,0.08)',
        border: '1px solid rgba(42,95,255,0.25)',
        borderRadius: 12,
        padding: '16px 18px',
        marginBottom: 20,
      }}>
        <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#2A5FFF', letterSpacing: '2px', marginBottom: 10 }}>ORDER SUMMARY</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.92rem', fontWeight: 600, lineHeight: 1.5, color: 'rgba(255,255,255,0.85)' }}>{PRODUCT_NAME}</span>
          <span style={{ fontSize: '0.95rem', fontWeight: 700, whiteSpace: 'nowrap', color: 'rgba(255,255,255,0.85)' }}>{BASE_PRICE.toLocaleString()}원</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
          <span style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.55)' }}>부가세 (VAT 10%)</span>
          <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'rgba(255,255,255,0.7)' }}>{VAT.toLocaleString()}원</span>
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.15)', margin: '12px 0 10px' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.92rem', fontWeight: 700, color: '#fff' }}>총 결제금액</span>
          <span style={{ fontSize: '1.4rem', fontWeight: 800, whiteSpace: 'nowrap', color: '#fff', letterSpacing: '-0.02em' }}>{PRICE.toLocaleString()}<span style={{ fontSize: '0.65em', fontWeight: 600, color: 'rgba(255,255,255,0.6)', marginLeft: 3 }}>원</span></span>
        </div>
      </div>

      <label style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: '0.85rem', cursor: 'pointer', marginBottom: 18, padding: 14, background: 'rgba(255,255,255,0.03)', borderRadius: 10 }}>
        <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} style={{ marginTop: 3, accentColor: '#2A5FFF' }} />
        <span style={{ color: 'rgba(255,255,255,0.75)', lineHeight: 1.7 }}>
          <strong style={{ color: '#fff' }}>진행 방식을 확인했습니다</strong>
          <br />
          <span style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.5)' }}>
            결제 완료 후 구글 폼 작성 → 일정 예약 → 예약된 날짜에 이메일로 Zoom 링크 발송 → 60분 온라인 상담 → 요약 문서 즉시 전달.
          </span>
        </span>
      </label>

      {error && (
        <div style={{ padding: 12, background: 'rgba(255,68,68,0.08)', border: '1px solid rgba(255,68,68,0.3)', borderRadius: 8, fontSize: '0.85rem', color: '#FF8888', marginBottom: 14 }}>
          {error}
        </div>
      )}

      <button
        onClick={handlePayment}
        disabled={loading || checkingAuth}
        style={{
          width: '100%',
          padding: '18px',
          background: loading || checkingAuth ? '#333' : 'linear-gradient(135deg, #2A5FFF 0%, #5B82FF 100%)',
          color: '#fff',
          border: 'none',
          borderRadius: 12,
          fontSize: '1.02rem',
          fontWeight: 800,
          letterSpacing: '-0.01em',
          cursor: loading || checkingAuth ? 'not-allowed' : 'pointer',
          transition: 'transform 0.15s, background 0.15s',
        }}
        onMouseOver={(e) => { if (!loading && !checkingAuth) e.currentTarget.style.background = 'linear-gradient(135deg, #1E4FE0 0%, #4A72F0 100%)'; }}
        onMouseOut={(e) => { if (!loading && !checkingAuth) e.currentTarget.style.background = 'linear-gradient(135deg, #2A5FFF 0%, #5B82FF 100%)'; }}
      >
        {checkingAuth ? '확인 중...' : loading ? '결제창 여는 중...' : !userId ? '🔑 로그인하고 신청' : `신청하고 결제하기 · ${PRICE.toLocaleString()}원 →`}
      </button>

      <p style={{ marginTop: 12, fontSize: '0.72rem', color: 'rgba(255,255,255,0.35)', textAlign: 'center', lineHeight: 1.6, letterSpacing: '1px' }}>
        {!checkingAuth && !userId ? 'LOGIN REQUIRED · 로그인 후 신청 가능' : 'SECURED BY TOSSPAYMENTS · 토스페이먼츠 안전결제'}
      </p>
    </div>
  );
}
