'use client';

import { useState, useEffect } from 'react';
import HomepagePayPal from '@/components/HomepagePayPal';
import { useRouter } from 'next/navigation';
import { loadTossPayments } from '@tosspayments/tosspayments-sdk';
import { createClient } from '@/lib/supabase/client';
import { fbqTrack, fbqInitWithUser } from '@/lib/fbq';

const clientKey = process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY || '';

const PRODUCT_ID = 'homepage-standard';
const PRODUCT_NAME = '뷰티샵 홈페이지 만들기 · STANDARD';
const PRICE = 1100000;                          // 부가세 포함 실제 결제 금액
const SUPPLY = Math.round(PRICE / 1.1);         // 공급가액 1,000,000
const VAT = PRICE - SUPPLY;                     // 부가세 100,000

export default function CheckoutClient() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [shopName, setShopName] = useState('');
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [userId, setUserId] = useState<string | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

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
      router.push('/login?next=/products/homepage-standard');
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
      content_category: 'homepage',
      value: PRICE,
      currency: 'KRW',
      num_items: 1,
    });

    try {
      const tossPayments = await loadTossPayments(clientKey);
      const orderId = `ORDER_${PRODUCT_ID}_${Date.now()}`;

      sessionStorage.setItem('order_buyer', JSON.stringify({
        name, phone: phoneClean, email, userId,
        productId: PRODUCT_ID, productName: PRODUCT_NAME, amount: PRICE, shopName,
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
  const row = {
    display: 'flex', justifyContent: 'space-between',
    alignItems: 'baseline', gap: 8, flexWrap: 'wrap' as const,
  };

  return (
    <div style={{
      background: '#fff', border: '1px solid #EBEBEB',
      borderRadius: 20, padding: '32px 28px', textAlign: 'left',
    }}>
      <p style={{ fontSize: '0.7rem', fontWeight: 800, color: '#2A5FFF', letterSpacing: '2.5px', marginBottom: 8 }}>
        APPLICATION FORM
      </p>
      <h3 style={{ fontSize: '1.35rem', fontWeight: 900, marginBottom: 22, letterSpacing: '-0.03em', color: '#1a1a1a' }}>
        신청자 정보 입력
      </h3>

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
        <p style={{ fontSize: '0.75rem', color: '#999', lineHeight: 1.7, marginTop: 8, wordBreak: 'keep-all' }}>
          로그인하신 계정으로 자동 연결돼요. 결제 내역은 내 강의실에서 확인하실 수 있습니다.
        </p>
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
        <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#2A5FFF', letterSpacing: '2px', marginBottom: 12 }}>
          ORDER SUMMARY
        </div>
        <div style={row}>
          <span style={{ fontSize: '0.92rem', fontWeight: 600, color: '#444' }}>홈페이지 제작 · STANDARD</span>
          <span style={{ fontSize: '0.95rem', fontWeight: 700, color: '#444', whiteSpace: 'nowrap' }}>{SUPPLY.toLocaleString()}원</span>
        </div>
        <div style={{ ...row, marginTop: 8 }}>
          <span style={{ fontSize: '0.82rem', color: '#888' }}>부가세 (VAT 10%)</span>
          <span style={{ fontSize: '0.9rem', fontWeight: 600, color: '#666' }}>{VAT.toLocaleString()}원</span>
        </div>
        <div style={{ borderTop: '1px solid #D6E3FF', margin: '12px 0 10px' }} />
        <div style={row}>
          <span style={{ fontSize: '0.92rem', fontWeight: 800, color: '#1a1a1a' }}>총 결제금액</span>
          <span style={{ fontSize: '1.5rem', fontWeight: 900, color: '#1a1a1a', whiteSpace: 'nowrap', letterSpacing: '-0.02em' }}>
            {PRICE.toLocaleString()}<span style={{ fontSize: '0.6em', fontWeight: 700, color: '#888', marginLeft: 3 }}>원</span>
          </span>
        </div>
        <p style={{ fontSize: '0.72rem', color: '#999', marginTop: 8, lineHeight: 1.6 }}>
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
            결제 완료 → 24시간 내 카톡 상담 → 기획안 확정 → 제작·배포.
            착수 전(기획 확정 전)까지 100% 환불 가능하며, 착수 후에는 진행률에 따라 부분 환불됩니다.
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
        {checkingAuth ? '확인 중...' : loading ? '결제창 여는 중...' : !userId ? '🔑 로그인하고 신청하기' : `💻 ${PRICE.toLocaleString()}원 신청 & 결제하기`}
      </button>

      <HomepagePayPal productId={PRODUCT_ID} name={name} phone={phone} email={email}
        shopName={shopName} agree={agree} userId={userId}
        disabled={loading || checkingAuth} onBusyChange={setLoading} />

      <p style={{ marginTop: 12, fontSize: '0.72rem', color: '#AAA', textAlign: 'center', lineHeight: 1.6, letterSpacing: '0.5px' }}>
        {!checkingAuth && !userId
          ? 'LOGIN REQUIRED · 로그인 후 신청할 수 있어요'
          : 'SECURED BY TOSSPAYMENTS · 토스페이먼츠 안전결제 · 카드 할부 가능'}
      </p>
    </div>
  );
}
