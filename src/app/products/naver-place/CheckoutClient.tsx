'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { loadTossPayments } from '@tosspayments/tosspayments-sdk';
import { createClient } from '@/lib/supabase/client';
import { fbqTrack, fbqInitWithUser } from '@/lib/fbq';

const clientKey = process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY || '';

type PlanKey = 'bundle' | 'place' | 'booking';

const PLANS: Record<PlanKey, {
  id: string; name: string; price: number;
  label: string; sub: string; features: string[];
  badge?: string; was?: number;
}> = {
  bundle: {
    id: 'naver-place-bundle',
    name: '네이버 플레이스 개설 + 예약 오픈 패키지',
    price: 270000,
    was: 300000,
    badge: '3만원 할인',
    label: '개설 + 예약 오픈',
    sub: '플레이스도 없고, 예약도 열어야 하는 분',
    features: ['플레이스 신규 등록부터 예약 오픈까지 한 번에', '따로 신청하면 30만원'],
  },
  place: {
    id: 'naver-place-setup',
    name: '네이버 플레이스 개설 대행',
    price: 200000,
    label: '플레이스 개설',
    sub: '샵인샵 · 사업자 없어서 못 내신 분',
    features: ['플레이스 신규 등록', '업종·키워드 세팅', '소개글·대표사진 정리'],
  },
  booking: {
    id: 'naver-booking-setup',
    name: '네이버 예약 오픈 대행',
    price: 100000,
    label: '예약 오픈',
    sub: '플레이스는 있는데 예약을 못 여신 분',
    features: ['네이버 예약 신청·연동', '시술 메뉴·가격 등록', '예약 시간·규칙 세팅'],
  },
};

export default function CheckoutClient() {
  const router = useRouter();
  const [plan, setPlan] = useState<PlanKey>('bundle');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [shopName, setShopName] = useState('');
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [userId, setUserId] = useState<string | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  const selected = PLANS[plan];
  const PRICE = selected.price;

  useEffect(() => {
    if (!clientKey) setError('결제 시스템 설정이 완료되지 않았습니다.');
    const supabase = createClient();
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) {
        setUserId(user.id);
        if (user.email) setEmail((prev) => prev || user.email!);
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
    if (!agree) return '진행 방식에 동의해주세요.';
    return '';
  };

  const handlePayment = async () => {
    if (!userId) {
      router.push('/login?next=/products/naver-place');
      return;
    }
    const v = validate();
    if (v) { setError(v); return; }

    setLoading(true);
    setError('');
    const phoneClean = phone.replace(/-/g, '');

    fbqInitWithUser({ email, phone: phoneClean, name });
    fbqTrack('InitiateCheckout', {
      content_ids: [selected.id],
      content_name: selected.name,
      content_type: 'product',
      content_category: 'naver',
      value: PRICE,
      currency: 'KRW',
      num_items: 1,
    });

    try {
      const tossPayments = await loadTossPayments(clientKey);
      const orderId = `ORDER_${selected.id}_${Date.now()}`;

      sessionStorage.setItem('order_buyer', JSON.stringify({
        name, phone: phoneClean, email, userId,
        productId: selected.id, productName: selected.name, amount: PRICE, shopName,
      }));

      const payment = tossPayments.payment({ customerKey: `customer_${phoneClean}` });
      await payment.requestPayment({
        method: 'CARD',
        amount: { currency: 'KRW', value: PRICE },
        orderId,
        orderName: selected.name,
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

  const field = {
    width: '100%', padding: '14px 16px',
    background: '#fff', border: '1px solid #DDD',
    borderRadius: 12, fontSize: '0.95rem',
    color: '#1a1a1a', fontFamily: 'inherit', outline: 'none',
  } as const;
  const label = {
    display: 'block', fontSize: '0.78rem', fontWeight: 800,
    marginBottom: 8, letterSpacing: '1px', color: '#666',
  } as const;

  return (
    <div style={{
      background: '#fff', border: '1px solid #EBEBEB',
      borderRadius: 20, padding: '30px 26px', textAlign: 'left',
    }}>
      {/* 플랜 선택 */}
      <p style={{ ...label, marginBottom: 12 }}>어떤 게 필요하세요?</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
        {(Object.keys(PLANS) as PlanKey[]).map((k) => {
          const p = PLANS[k];
          const on = k === plan;
          return (
            <label key={k} style={{
              display: 'flex', alignItems: 'flex-start', gap: 12, cursor: 'pointer',
              padding: '16px 18px', borderRadius: 14,
              background: on ? '#F5F8FF' : '#FAFAFA',
              border: `1px solid ${on ? '#2A5FFF' : '#EBEBEB'}`,
            }}>
              <input
                type="radio" name="plan" checked={on}
                onChange={() => setPlan(k)}
                style={{ marginTop: 4, accentColor: '#2A5FFF', flexShrink: 0 }}
              />
              <span style={{ flex: 1, minWidth: 0 }}>
                <span style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap', alignItems: 'baseline' }}>
                  <strong style={{ fontSize: '1rem', fontWeight: 800 }}>
                    {p.label}
                    {p.badge && (
                      <span style={{
                        display: 'inline-block', marginLeft: 8,
                        fontSize: '0.68rem', fontWeight: 900,
                        background: '#03C75A', color: '#fff',
                        padding: '2px 8px', borderRadius: 100, verticalAlign: 'middle',
                      }}>
                        {p.badge}
                      </span>
                    )}
                  </strong>
                  <strong style={{ fontSize: '1.05rem', fontWeight: 900, color: '#2A5FFF', whiteSpace: 'nowrap' }}>
                    {p.was && (
                      <span style={{ fontSize: '0.78em', color: '#AAA', textDecoration: 'line-through', fontWeight: 700, marginRight: 6 }}>
                        {p.was.toLocaleString()}원
                      </span>
                    )}
                    {p.price.toLocaleString()}원
                  </strong>
                </span>
                <span style={{ display: 'block', fontSize: '0.84rem', color: '#888', marginTop: 4, wordBreak: 'keep-all' }}>
                  {p.sub}
                </span>
                <span style={{ display: 'block', fontSize: '0.82rem', color: '#666', marginTop: 8, lineHeight: 1.7, wordBreak: 'keep-all' }}>
                  {p.features.map((f) => `· ${f}`).join('\n')}
                </span>
              </span>
            </label>
          );
        })}
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={label}>성함</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="홍길동" style={field} />
      </div>
      <div style={{ marginBottom: 16 }}>
        <label style={label}>휴대폰 번호</label>
        <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="01012345678" style={field} />
      </div>
      <div style={{ marginBottom: 16 }}>
        <label style={label}>이메일</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="example@email.com" style={field} />
      </div>
      <div style={{ marginBottom: 22 }}>
        <label style={label}>샵 이름</label>
        <input type="text" value={shopName} onChange={(e) => setShopName(e.target.value)} placeholder="예: 지은브로우 강남점" style={field} />
      </div>

      {/* 주문 요약 */}
      <div style={{
        background: '#F5F8FF', border: '1px solid #D6E3FF',
        borderRadius: 12, padding: '16px 18px', marginBottom: 20,
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8, flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.92rem', fontWeight: 700, color: '#444' }}>{selected.name}</span>
          <span style={{ fontSize: '1.4rem', fontWeight: 900, color: '#1a1a1a', whiteSpace: 'nowrap' }}>
            {PRICE.toLocaleString()}<span style={{ fontSize: '0.6em', fontWeight: 700, color: '#888', marginLeft: 3 }}>원</span>
          </span>
        </div>
        <p style={{ fontSize: '0.75rem', color: '#999', marginTop: 8, lineHeight: 1.6 }}>
          부가세 포함 금액입니다 · 세금계산서 발행 가능
        </p>
      </div>

      <label style={{
        display: 'flex', alignItems: 'flex-start', gap: 10,
        fontSize: '0.85rem', cursor: 'pointer', marginBottom: 18,
        padding: 14, background: '#FAFAFA', borderRadius: 10,
      }}>
        <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} style={{ marginTop: 3, accentColor: '#2A5FFF' }} />
        <span style={{ color: '#555', lineHeight: 1.7 }}>
          <strong style={{ color: '#1a1a1a' }}>진행 방식을 확인했습니다</strong>
          <br />
          <span style={{ fontSize: '0.78rem', color: '#888' }}>
            결제 완료 → 카톡으로 연락 → 필요한 정보·서류 안내 → 세팅 진행.
            착수 전까지는 100% 환불 가능합니다.
          </span>
        </span>
      </label>

      {error && (
        <div style={{ padding: 12, background: '#FFF0F0', border: '1px solid #FFCCCC', borderRadius: 8, fontSize: '0.85rem', color: '#CC3333', marginBottom: 14 }}>
          {error}
        </div>
      )}

      <button
        onClick={handlePayment}
        disabled={loading || checkingAuth}
        style={{
          width: '100%', padding: '18px',
          background: loading || checkingAuth ? '#CCC' : 'linear-gradient(135deg, #2A5FFF 0%, #5B82FF 100%)',
          color: '#fff', border: 'none', borderRadius: 12,
          fontSize: '1.02rem', fontWeight: 900, letterSpacing: '-0.01em',
          cursor: loading || checkingAuth ? 'not-allowed' : 'pointer',
          fontFamily: 'inherit',
        }}
      >
        {checkingAuth ? '확인 중...' : loading ? '결제창 여는 중...' : !userId ? '🔑 로그인하고 신청하기' : `${PRICE.toLocaleString()}원 신청 & 결제하기`}
      </button>

      <p style={{ marginTop: 12, fontSize: '0.72rem', color: '#AAA', textAlign: 'center', lineHeight: 1.6, letterSpacing: '0.5px' }}>
        {!checkingAuth && !userId
          ? 'LOGIN REQUIRED · 로그인 후 신청할 수 있어요'
          : 'SECURED BY TOSSPAYMENTS · 토스페이먼츠 안전결제'}
      </p>
    </div>
  );
}
