'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { loadTossPayments } from '@tosspayments/tosspayments-sdk';
import { createClient } from '@/lib/supabase/client';
import { fbqTrack, fbqInitWithUser } from '@/lib/fbq';

const clientKey = process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY || '';

type PlanKey = 'solo' | 'bundle';

const PLANS: Record<PlanKey, {
  id: string; name: string; price: number;
  label: string; sub: string; features: string[];
  badge?: string;
}> = {
  solo: {
    id: 'higgsfield-class',
    name: '힉스필드로 이미지→영상 만들기',
    price: 64900,
    label: 'HIGGSFIELD ONLY',
    sub: '힉스필드 강의만 · 4강',
    features: ['힉스필드 활용 예시', '가입 & 이미지→영상 변환', '내 모습 영상화 · 얼굴 바꾸기'],
  },
  bundle: {
    id: 'higgsfield-plus-reels',
    name: '힉스필드 + 릴스 강의 세트',
    price: 253900,
    label: '+ REELS BUNDLE',
    sub: '힉스필드 4강 + 릴스 8강 · 2만원 할인',
    features: ['힉스필드 4강 전체', '릴스 강의 8강 전체', '릴스 교재·GPTs·메타광고 자료'],
    badge: '💰 20,000원 할인',
  },
};

export type BundleDeal = {
  price: number;        // 특가 적용가 (예: 209000)
  originalPrice: number;// 정상가 (253900)
  isLaunch: boolean;    // 특가 적용 중 여부 (50명 미달)
  remaining: number;    // 남은 자리
  limit: number;        // 한정 명수 (50)
};

export default function CheckoutClient({
  bundleDeal,
  lockPlan,
  nextPath = '/products/higgsfield-class',
}: {
  bundleDeal?: BundleDeal;
  // 세트 전용 페이지처럼 상품이 하나로 고정된 경우 — 상품 선택 UI를 숨김
  lockPlan?: PlanKey;
  // 비로그인 상태에서 로그인 후 돌아올 경로
  nextPath?: string;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  // ?plan=solo 로 들어오면 힉스필드 단독(64,900원)을 기본 선택 (칼럼 CTA 등)
  const [plan, setPlan] = useState<PlanKey>(lockPlan ?? (searchParams.get('plan') === 'solo' ? 'solo' : 'bundle'));
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [checkingAuth, setCheckingAuth] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);

  const selectedPlan = PLANS[plan];
  const PRODUCT_ID = selectedPlan.id;
  const PRODUCT_NAME = selectedPlan.name;
  // 세트(bundle) + 라이브 특가 적용 중이면 특가로, 아니면 정상가
  const dealActive = plan === 'bundle' && !!bundleDeal?.isLaunch;
  const PRICE = dealActive ? bundleDeal!.price : selectedPlan.price;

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
    if (!agree) return '수강 안내에 동의해주세요.';
    return '';
  };

  const handlePayment = async () => {
    if (!userId) {
      router.push(`/login?next=${encodeURIComponent(nextPath)}`);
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
      content_category: 'video',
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
      {/* 🔴 라이브 특가 배너 · 세트 선착순 50명 */}
      {bundleDeal?.isLaunch && (
        <div style={{
          background: 'linear-gradient(135deg, #FF3B30 0%, #FF6B57 100%)',
          color: '#fff', borderRadius: 14, padding: '16px 18px', marginBottom: 20, textAlign: 'center',
          boxShadow: '0 8px 20px rgba(255,59,48,0.3)',
        }}>
          <p style={{ fontSize: '0.78rem', fontWeight: 900, letterSpacing: '1.5px', marginBottom: 6 }}>
            🔴 오늘 라이브 특가 · 선착순 {bundleDeal.limit}명
          </p>
          <p style={{ fontSize: '1.15rem', fontWeight: 900, lineHeight: 1.4, wordBreak: 'keep-all', marginBottom: 6 }}>
            세트를 <span style={{ textDecoration: 'line-through', opacity: 0.7, fontWeight: 700 }}>{bundleDeal.originalPrice.toLocaleString()}원</span>{' '}
            → <span style={{ color: '#FFE082' }}>{bundleDeal.price.toLocaleString()}원</span>
          </p>
          <p style={{ fontSize: '0.85rem', fontWeight: 800, background: 'rgba(0,0,0,0.15)', borderRadius: 100, padding: '5px 14px', display: 'inline-block' }}>
            🔥 딱 {bundleDeal.remaining}자리 남았어요
          </p>
        </div>
      )}

      {/* 상품 선택 · SOLO vs BUNDLE (lockPlan이면 숨김) */}
      {!lockPlan && (
      <>
      <style dangerouslySetInnerHTML={{ __html: `
        .ckt-plans { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 24px; }
        /* 좁은 화면에선 단독/세트를 위아래로 (2단이면 글자가 너무 눌림) */
        @media (max-width: 430px) { .ckt-plans { grid-template-columns: 1fr; } }
      ` }} />
      <h2 style={{ fontSize: '1.2rem', fontWeight: 900, marginBottom: 12 }}>1. 상품 선택</h2>
      <div className="ckt-plans">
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
                background: active
                  ? key === 'bundle'
                    ? 'linear-gradient(135deg, #FFF8E1 0%, #FFE082 100%)'
                    : 'linear-gradient(135deg, #F0F5FF 0%, #E1EBFF 100%)'
                  : '#FAFAFA',
                border: active
                  ? key === 'bundle' ? '2px solid #FFC107' : '2px solid #2A5FFF'
                  : '2px solid #EBEBEB',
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
                  background: key === 'bundle' ? '#C0571A' : '#2A5FFF',
                  padding: '3px 8px', borderRadius: 100,
                }}>✓ 선택</span>
              )}
              {p.badge && !active && (
                <span style={{
                  position: 'absolute', top: 10, right: 10,
                  fontSize: '0.68rem', fontWeight: 900, color: '#C0571A',
                  background: '#FFF8E1',
                  padding: '3px 8px', borderRadius: 100,
                }}>{p.badge}</span>
              )}
              <p style={{ fontSize: '0.72rem', fontWeight: 900, color: active ? (key === 'bundle' ? '#C0571A' : '#2A5FFF') : '#999', letterSpacing: '1.5px', marginBottom: 6 }}>
                {p.label}
              </p>
              {key === 'bundle' && bundleDeal?.isLaunch ? (
                <p style={{ marginBottom: 4 }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#999', textDecoration: 'line-through', marginRight: 6 }}>
                    {bundleDeal.originalPrice.toLocaleString()}원
                  </span>
                  <span style={{ fontSize: '1.15rem', fontWeight: 900, color: '#E5322A' }}>
                    {bundleDeal.price.toLocaleString()}원
                  </span>
                </p>
              ) : (
                <p style={{ fontSize: '1.15rem', fontWeight: 900, color: '#1a1a1a', marginBottom: 4 }}>
                  {p.price.toLocaleString()}원
                </p>
              )}
              <p style={{ fontSize: '0.72rem', color: '#666', marginBottom: 10 }}>
                {key === 'bundle' && bundleDeal?.isLaunch ? `부가세 포함 · 선착순 ${bundleDeal.remaining}자리` : '부가세 포함'}
              </p>
              <p style={{ fontSize: '0.82rem', fontWeight: 700, color: '#333', lineHeight: 1.5, marginBottom: 8, wordBreak: 'keep-all' }}>
                {p.sub}
              </p>
              <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
                {p.features.map((f, i) => (
                  <li key={i} style={{ fontSize: '0.75rem', color: '#555', lineHeight: 1.7, paddingLeft: 12, position: 'relative', wordBreak: 'keep-all' }}>
                    <span style={{ position: 'absolute', left: 0, color: active ? (key === 'bundle' ? '#C0571A' : '#2A5FFF') : '#999' }}>·</span>
                    {f}
                  </li>
                ))}
              </ul>
            </button>
          );
        })}
      </div>
      </>
      )}

      <h2 style={{ fontSize: '1.2rem', fontWeight: 900, marginBottom: 16 }}>
        {lockPlan ? '신청자 정보' : '2. 신청자 정보'}
      </h2>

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
          <span style={{ fontSize: '1.3rem', fontWeight: 900, color: '#2A5FFF' }}>{PRICE.toLocaleString()}원</span>
        </div>
      </div>

      <div style={{ marginBottom: 16, padding: 14, background: '#F0F7FF', border: '1px solid #C7DCFF', borderRadius: 10 }}>
        <label style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: '0.85rem', cursor: 'pointer' }}>
          <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} style={{ marginTop: 2, accentColor: '#2A5FFF' }} />
          <span>
            <strong style={{ color: '#1D4ED8' }}>수강 안내에 동의합니다</strong>
            <br />
            <span style={{ color: '#555', fontSize: '0.8rem', lineHeight: 1.7, display: 'inline-block', marginTop: 4 }}>
              결제 즉시 <strong>내 강의실</strong>에서 강의 시청 가능. 디지털 콘텐츠 특성상 결제 후 환불이 어려운 점 양해 부탁드립니다.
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
          boxShadow: '0 8px 20px rgba(42,95,255,0.3)',
        }}
      >
        {checkingAuth ? '확인 중...' : loading ? '결제창 여는 중...' : !userId ? '🔑 로그인하고 신청하기' : `🎬 ${PRICE.toLocaleString()}원 결제하기`}
      </button>

      <p style={{ marginTop: 12, fontSize: '0.75rem', color: '#888', textAlign: 'center', lineHeight: 1.6 }}>
        {!checkingAuth && !userId
          ? '결제 내역 확인·강의 시청을 위해 로그인이 필요해요.'
          : '결제 시스템: 토스페이먼츠 (안전한 결제)'}
      </p>
    </div>
  );
}
