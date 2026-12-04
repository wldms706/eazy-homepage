'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { loadTossPayments } from '@tosspayments/tosspayments-sdk';
import { createClient } from '@/lib/supabase/client';
import { fbqTrack, fbqInitWithUser } from '@/lib/fbq';
import { SECOND_SEMINAR_PRICE, SECOND_SEMINAR_PRODUCT_ID, SECOND_SEMINAR_NAME, SECOND_SEMINAR_PATH, SECOND_SEMINAR_REFUND_TEXT, SECOND_SEMINAR_REFUND_VERSION, SECOND_SEMINAR_REFUND_CONTACT, SECOND_SEMINAR_SALES_END } from '@/lib/seminar-survey';

const clientKey = process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY || '';



export default function CheckoutClient({ second = false }: { second?: boolean }) {
  const PRICE = second ? SECOND_SEMINAR_PRICE : 149000;
  const PRODUCT_ID = second ? SECOND_SEMINAR_PRODUCT_ID : 'banfluencer-seminar';
  const PRODUCT_NAME = second ? SECOND_SEMINAR_NAME : '반영구 대전환 세미나 · 반플루언서';
  const router = useRouter();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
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
    if (!agree) return '안내 사항에 동의해주세요.';
    if (second && Date.now() >= new Date(SECOND_SEMINAR_SALES_END).getTime()) return '2차 세미나 온라인 결제가 마감되었습니다.';
    return '';
  };

  const handlePayment = async () => {
    if (!userId) {
      router.push(`/login?next=${encodeURIComponent(second ? SECOND_SEMINAR_PATH : '/banfluencer')}`);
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
      content_category: 'seminar',
      value: PRICE,
      currency: 'KRW',
      num_items: 1,
    });

    try {
      const availabilityResponse = await fetch(`/api/seminar/availability${second ? '?session=2' : ''}`, { cache: 'no-store' });
      if (!availabilityResponse.ok) throw new Error('좌석 확인이 지연되고 있습니다. 잠시 후 다시 시도해주세요.');
      if ((await availabilityResponse.json()).soldOut) {
        setError(second ? '2차 세미나 추가 모집이 마감되었습니다.' : '1차 세미나가 마감되었습니다. 아래 12/10 2차 세미나를 확인해주세요.');
        setLoading(false);
        router.refresh();
        return;
      }
      const tossPayments = await loadTossPayments(clientKey);
      const orderId = `ORDER_${PRODUCT_ID}_${Date.now()}`;

      sessionStorage.setItem('order_buyer', JSON.stringify({
        name, phone: phoneClean, email, userId,
        productId: PRODUCT_ID, productName: PRODUCT_NAME, amount: PRICE,
        ...(second ? { refundTermsVersion: SECOND_SEMINAR_REFUND_VERSION, agreed: true } : {}),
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
    width: '100%', padding: '15px 16px',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.16)',
    borderRadius: 12, fontSize: 16,
    color: '#fff', fontFamily: 'inherit', outline: 'none',
  } as const;
  const label = {
    display: 'block', fontSize: '0.76rem', fontWeight: 800,
    marginBottom: 8, letterSpacing: '1.2px', color: 'rgba(255,255,255,0.6)',
  } as const;

  if (checkingAuth || !userId) {
    return (
      <div style={{ padding: '24px 20px', border: '1px solid rgba(255,255,255,0.16)', borderRadius: 16, textAlign: 'center' }}>
        <p style={{ color: '#fff', marginBottom: 16 }}>로그인 후 참가자 정보를 입력해주세요.</p>
        <button
          onClick={handlePayment}
          disabled={checkingAuth}
          style={{ width: '100%', padding: 16, border: 0, borderRadius: 12, background: '#E8C455', color: '#1a1400', fontSize: 16, fontWeight: 800, cursor: 'pointer' }}
        >
          {checkingAuth ? '로그인 확인 중...' : '로그인하고 신청하기'}
        </button>
      </div>
    );
  }

  return (
    <div style={{
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid rgba(255,255,255,0.1)',
      borderRadius: 20, padding: 'clamp(26px,5vw,34px) clamp(22px,4vw,28px)', textAlign: 'left',
    }}>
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
      <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, marginBottom: 22 }}>
        {second ? '결제 완료 후 12/10 전용 2차 신청서를 꼭 제출해주세요.' : '결제 완료 후 사전 설문을 꼭 작성하고 제출해주세요.'}<br />
        약 2분 · 샵 정보와 강의에서 해결하고 싶은 고민을 남겨주세요.
      </p>

      <div style={{
        background: 'rgba(255,255,255,0.05)',
        border: '1px solid rgba(255,255,255,0.12)',
        borderRadius: 12, padding: '18px 20px', marginBottom: 20,
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8, flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.92rem', fontWeight: 700, color: 'rgba(255,255,255,0.85)' }}>
            {second ? '2차 세미나 할인가' : '최초 얼리버드 참가비'}
          </span>
          <span style={{ fontSize: '1.5rem', fontWeight: 900, color: '#fff', whiteSpace: 'nowrap', letterSpacing: '-0.02em' }}>
            {PRICE.toLocaleString()}<span style={{ fontSize: '0.6em', fontWeight: 700, color: 'rgba(255,255,255,0.6)', marginLeft: 3 }}>원</span>
          </span>
        </div>
        <p style={{ fontSize: '0.76rem', color: 'rgba(255,255,255,0.45)', marginTop: 8, lineHeight: 1.7 }}>
          {second ? '부가세 포함 · 12/10(목) 2차 세미나 참가비' : '부가세 포함 · 4시간 세미나 + 30일 콘텐츠 워크시트 포함'}
        </p>
      </div>

      {second && <details style={{ padding: 16, marginBottom: 16, border: '1px solid #e8c455', borderRadius: 12, color: '#fff', fontSize: 14, lineHeight: 1.7 }}>
        <summary style={{ cursor: 'pointer', fontWeight: 700 }}>취소·환불 안내 확인하기</summary>
        <p style={{ marginTop: 12 }}>{SECOND_SEMINAR_REFUND_TEXT}</p>
        <p style={{ marginTop: 12 }}>환불 요청은 <a href={SECOND_SEMINAR_REFUND_CONTACT} target="_blank" rel="noopener noreferrer" style={{ color: '#e8c455' }}>찐이지 카카오채널</a>로 성함·연락처·주문번호를 보내주세요. 카드 취소 반영 시점은 카드사에 따라 다릅니다.</p>
      </details>}
      {second && <p style={{ color: '#ffe19a', fontSize: 14, lineHeight: 1.6, marginBottom: 16 }}>11월 10일부터 신규 결제 시 단순 변심·개인 사정에 따른 취소·환불이 제한됩니다. 자세한 기준은 위 안내를 확인해주세요.</p>}

      <label style={{
        display: 'flex', alignItems: 'flex-start', gap: 10,
        fontSize: '0.85rem', cursor: 'pointer', marginBottom: 18,
        padding: 14, background: 'rgba(255,255,255,0.04)', borderRadius: 10,
      }}>
        <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} style={{ marginTop: 3, accentColor: '#C9A227' }} />
        <span style={{ color: 'rgba(255,255,255,0.75)', lineHeight: 1.7 }}>
          <strong style={{ color: '#fff' }}>{second ? '2차 일정과 신규 결제일별 취소·환불 기준을 확인하고 동의합니다' : '안내 사항을 확인했습니다'}</strong>
          <br />
          <span style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.5)' }}>
            {second ? <>2026년 12월 10일(목) · 낮 12시~오후 4시 (변동 가능) · 슈피겐홀 · 봉은사로 446 슈피겐HQ A동 지하2층.</> : <>10월 26일(월) 12:00~16:00 · 롯데월드타워 SKY31 · 좌석 72석 한정. 주차는 지원되지 않습니다.</>}
          </span>
        </span>
      </label>

      {error && (
        <div style={{ padding: 12, background: 'rgba(255,68,68,0.1)', border: '1px solid rgba(255,68,68,0.3)', borderRadius: 8, fontSize: '0.85rem', color: '#FF9C9C', marginBottom: 14 }}>
          {error}
        </div>
      )}

      <button
        onClick={handlePayment}
        disabled={loading || checkingAuth || (second && !agree)}
        style={{
          width: '100%', padding: '19px',
          background: loading || checkingAuth || (second && !agree) ? '#444' : 'linear-gradient(135deg, #C9A227 0%, #E8C455 100%)',
          color: loading || checkingAuth ? '#999' : '#1a1400',
          border: 'none', borderRadius: 12,
          fontSize: '1.05rem', fontWeight: 900, letterSpacing: '-0.01em',
          cursor: loading || checkingAuth ? 'not-allowed' : 'pointer',
          fontFamily: 'inherit',
        }}
      >
        {checkingAuth ? '확인 중...' : loading ? '결제창 여는 중...' : !userId ? '🔑 로그인하고 신청하기' : `${PRICE.toLocaleString()}원 · ${second ? '12/10 2차 결제하기' : '자리 잡기'} →`}
      </button>

      <p style={{ marginTop: 12, fontSize: '0.72rem', color: 'rgba(255,255,255,0.35)', textAlign: 'center', lineHeight: 1.6, letterSpacing: '0.5px' }}>
        {!checkingAuth && !userId
          ? 'LOGIN REQUIRED · 로그인 후 신청할 수 있어요'
          : 'SECURED BY TOSSPAYMENTS · 토스페이먼츠 안전결제 · 카드 할부 가능'}
      </p>
    </div>
  );
}
