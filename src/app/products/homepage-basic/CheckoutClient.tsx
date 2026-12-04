'use client';

import { useState, useEffect } from 'react';
import HomepagePayPal from '@/components/HomepagePayPal';
import { useRouter } from 'next/navigation';
import { loadTossPayments } from '@tosspayments/tosspayments-sdk';
import { createClient } from '@/lib/supabase/client';
import { fbqTrack, fbqInitWithUser } from '@/lib/fbq';

const clientKey = process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY || '';

type PlanKey = 'basic' | 'plus';

const PLANS: Record<PlanKey, {
  id: string; name: string; price: number;
  label: string; sub: string; features: string[];
}> = {
  basic: {
    id: 'homepage-basic',
    name: '뷰티샵 홈페이지 만들기 · BASIC',
    price: 550000,
    label: 'BASIC',
    sub: '1페이지 · 국내·해외 원장님',
    features: ['자체 도메인·모바일 반응형', '구글·네이버 검색 최적화', '카톡·전화·폼 연결'],
  },
  plus: {
    id: 'homepage-plus',
    name: '뷰티샵 홈페이지 만들기 · PLUS',
    price: 880000,
    label: 'PLUS',
    sub: '2페이지 이상 · 해외+아카데미 포함',
    features: ['BASIC 전체 포함', '해외 손님용 페이지 (영문/일문 등)', '아카데미·수강생 모집 페이지'],
  },
};

export default function CheckoutClient() {
  const router = useRouter();
  const [plan, setPlan] = useState<PlanKey>('basic');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [shopName, setShopName] = useState('');
  const [industry, setIndustry] = useState('');
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const selectedPlan = PLANS[plan];
  const PRODUCT_ID = selectedPlan.id;
  const PRODUCT_NAME = selectedPlan.name;
  const PRICE = selectedPlan.price;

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
    if (shopName.trim().length < 1) return '샵 이름을 입력해주세요.';
    if (industry.trim().length < 1) return '업종을 선택해주세요.';
    if (!agree) return '서비스 이용 안내에 동의해주세요.';
    return '';
  };

  const handlePayment = async () => {
    if (!userId) {
      router.push('/login?next=/products/homepage-basic');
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

    // 메타 픽셀 · 고급 매칭 + 결제 시도 이벤트
    fbqInitWithUser({ email, phone: phoneClean, name });
    fbqTrack('InitiateCheckout', {
      content_ids: [PRODUCT_ID],
      content_name: PRODUCT_NAME,
      content_type: 'product',
      content_category: 'service',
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
        // 서비스 신청 부가 정보 (SuccessClient에서 사용 가능)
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
      if (!message.includes('취소') && !message.includes('PAY_PROCESS_CANCELED')) {
        setError(message);
      }
      setLoading(false);
    }
  };

  return (
    <div style={{ background: '#fff', border: '1px solid #EBEBEB', borderRadius: 16, padding: 24, color: '#1a1a1a', textAlign: 'left' }}>
      {/* 상품 선택 · BASIC vs PLUS */}
      <h2 style={{ fontSize: '1.2rem', fontWeight: 900, marginBottom: 12 }}>1. 상품 선택</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 24 }}>
        {(Object.keys(PLANS) as PlanKey[]).map((key) => {
          const p = PLANS[key];
          const active = plan === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setPlan(key)}
              style={{
                textAlign: 'left',
                padding: '18px 16px',
                background: active ? 'linear-gradient(135deg, #F0F5FF 0%, #E1EBFF 100%)' : '#FAFAFA',
                border: active ? '2px solid #2A5FFF' : '2px solid #EBEBEB',
                borderRadius: 12,
                cursor: 'pointer',
                transition: 'all 0.15s',
                position: 'relative',
                fontFamily: 'inherit',
              }}
            >
              {active && (
                <span style={{
                  position: 'absolute', top: 10, right: 10,
                  fontSize: '0.72rem', fontWeight: 900, color: '#fff',
                  background: '#2A5FFF', padding: '3px 8px', borderRadius: 100,
                }}>✓ 선택</span>
              )}
              <p style={{ fontSize: '0.72rem', fontWeight: 900, color: active ? '#2A5FFF' : '#999', letterSpacing: '1.5px', marginBottom: 6 }}>
                {p.label}
              </p>
              <p style={{ fontSize: '1.15rem', fontWeight: 900, color: '#1a1a1a', marginBottom: 4 }}>
                {(p.price / 10000).toFixed(0)}만원
              </p>
              <p style={{ fontSize: '0.72rem', color: '#666', marginBottom: 10 }}>
                부가세 포함
              </p>
              <p style={{ fontSize: '0.82rem', fontWeight: 700, color: '#333', lineHeight: 1.5, marginBottom: 8, wordBreak: 'keep-all' }}>
                {p.sub}
              </p>
              <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
                {p.features.map((f, i) => (
                  <li key={i} style={{ fontSize: '0.75rem', color: '#555', lineHeight: 1.7, paddingLeft: 12, position: 'relative', wordBreak: 'keep-all' }}>
                    <span style={{ position: 'absolute', left: 0, color: active ? '#2A5FFF' : '#999' }}>·</span>
                    {f}
                  </li>
                ))}
              </ul>
            </button>
          );
        })}
      </div>

      <h2 style={{ fontSize: '1.2rem', fontWeight: 900, marginBottom: 16 }}>2. 신청자 정보</h2>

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

      <div style={{ marginBottom: 12 }}>
        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: 6 }}>이메일 *</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="example@email.com"
          style={{ width: '100%', padding: '12px 14px', border: '1px solid #EBEBEB', borderRadius: 10, fontSize: '0.95rem', fontFamily: 'inherit' }} />
      </div>

      <div style={{ marginBottom: 12 }}>
        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: 6 }}>샵 이름 *</label>
        <input type="text" value={shopName} onChange={(e) => setShopName(e.target.value)} placeholder="예: 지은브로우 강남점"
          style={{ width: '100%', padding: '12px 14px', border: '1px solid #EBEBEB', borderRadius: 10, fontSize: '0.95rem', fontFamily: 'inherit' }} />
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: 6 }}>업종 *</label>
        <select value={industry} onChange={(e) => setIndustry(e.target.value)}
          style={{ width: '100%', padding: '12px 14px', border: '1px solid #EBEBEB', borderRadius: 10, fontSize: '0.95rem', fontFamily: 'inherit', background: '#fff' }}>
          <option value="">— 선택 —</option>
          <option value="반영구">반영구</option>
          <option value="에스테틱">에스테틱</option>
          <option value="네일">네일</option>
          <option value="속눈썹">속눈썹</option>
          <option value="왁싱">왁싱</option>
          <option value="헤어">헤어</option>
          <option value="피부관리">피부관리</option>
          <option value="기타">기타</option>
        </select>
        <p style={{ fontSize: '0.75rem', color: '#888', marginTop: 4 }}>※ 홈페이지 톤·매너 참고용으로 사용됩니다</p>
      </div>

      <div style={{ background: '#FAFAFA', borderRadius: 10, padding: 16, marginBottom: 16 }}>
        <p style={{ fontSize: '0.85rem', color: '#666', marginBottom: 8 }}>신청 상품</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.9rem', fontWeight: 600, lineHeight: 1.5 }}>{PRODUCT_NAME}</span>
          <span style={{ fontSize: '1.05rem', fontWeight: 900, whiteSpace: 'nowrap' }}>{PRICE.toLocaleString()}원</span>
        </div>
        <hr style={{ border: 'none', borderTop: '1px solid #EBEBEB', margin: '12px 0' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.95rem', fontWeight: 700 }}>총 결제 금액</span>
          <span style={{ fontSize: '1.3rem', fontWeight: 900, color: '#2A5FFF' }}>{PRICE.toLocaleString()}원</span>
        </div>
      </div>

      <div style={{ marginBottom: 16, padding: 14, background: '#F0F7FF', border: '1px solid #C7DCFF', borderRadius: 10 }}>
        <label style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: '0.85rem', cursor: 'pointer' }}>
          <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} style={{ marginTop: 2, accentColor: '#2A5FFF' }} />
          <span>
            <strong style={{ color: '#1D4ED8' }}>서비스 진행 방식을 확인했습니다</strong>
            <br />
            <span style={{ color: '#555', fontSize: '0.8rem', lineHeight: 1.7, display: 'inline-block', marginTop: 4 }}>
              결제 완료 후 <strong>24시간 이내</strong> 원장님이 직접 카카오톡 채널로 연락드려 상담·기획을 진행합니다.
              기획 확정 후 <strong>2~3주 내</strong> 완성됩니다. 착수 전(기획 확정 전)까지 100% 환불 가능합니다.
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
          background: loading || checkingAuth ? '#ccc' : 'linear-gradient(135deg, #2A5FFF 0%, #5B82FF 100%)',
          color: '#fff', border: 'none', borderRadius: 12,
          fontSize: '1.05rem', fontWeight: 900,
          cursor: loading || checkingAuth ? 'not-allowed' : 'pointer',
          transition: 'opacity 0.2s',
          boxShadow: '0 8px 20px rgba(42,95,255,0.3)',
        }}
      >
        {checkingAuth ? '확인 중...' : loading ? '결제창 여는 중...' : !userId ? '🔑 로그인하고 신청하기' : `🏠 ${PRICE.toLocaleString()}원 신청 & 결제하기`}
      </button>

      <HomepagePayPal productId={PRODUCT_ID} name={name} phone={phone} email={email}
        shopName={shopName} agree={agree} userId={userId}
        disabled={loading || checkingAuth} onBusyChange={setLoading} />

      <p style={{ marginTop: 12, fontSize: '0.75rem', color: '#888', textAlign: 'center', lineHeight: 1.6 }}>
        {!checkingAuth && !userId
          ? '신청 후 진행 상황을 확인하려면 로그인이 필요해요.'
          : '결제 시스템: 토스페이먼츠 (안전한 결제)'}
      </p>
    </div>
  );
}
