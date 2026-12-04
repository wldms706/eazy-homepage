'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { loadTossPayments } from '@tosspayments/tosspayments-sdk';
import { createClient } from '@/lib/supabase/client';
import { fbqTrack, fbqInitWithUser } from '@/lib/fbq';

const clientKey = process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY || '';

// 상품 id는 'silhang-making' 그대로 유지한다.
// 바꾸면 기존 구매자와 다른 상품으로 기록돼 내 강의실(/my-courses)에서 자료가 안 보인다.
const PRODUCT_ID = 'silhang-making';
const PRODUCT_NAME = 'EAZY SETUP · 뷰티샵 매출 구조 실행 패키지';
// 1:1 컨설팅을 먼저 결제하신 원장님의 잔금 결제 페이지.
// 이지셋업 공급가에서 이미 내신 1:1 금액을 빼고, 남은 금액에만 부가세를 붙인다.
const FULL_SUPPLY = 3000000;                     // 이지셋업 정상 공급가
const CREDIT = 165000;                           // 이미 결제하신 1:1 컨설팅 금액
const BASE_SUPPLY = FULL_SUPPLY - CREDIT;        // 2,835,000
const BASE_VAT = Math.round(BASE_SUPPLY * 0.1);  // 부가세 283,500
const BASE_PRICE = BASE_SUPPLY + BASE_VAT;       // 3,118,500

// 촬영 대행 출장비 (선택) — 서울 기준 거리별
// supply = 공급가, price = 부가세 포함 실제 가산액
// ⚠️ 금액·구간을 바꾸려면 여기와 src/lib/products.ts의 addOns를 함께 수정해야 합니다.
// 계좌이체 안내
// ⚠️ bank/number를 채우면 화면에 계좌가 바로 표시되고, 비워두면 카톡으로 문의하도록 안내한다.
// 계좌이체도 세금계산서·현금영수증을 반드시 발행한다 (컨설팅업은 현금영수증 의무발행업종).
const BANK = {
  bank: '카카오뱅크',
  number: '3333-05-8769984',
  holder: '정지은',
};
const KAKAO_CHANNEL = 'http://pf.kakao.com/_yCZQn';

type AddOn = { id: string; label: string; sub: string; supply: number; price: number };
const ADD_ONS: AddOn[] = [
  { id: 'none',  label: '촬영 대행 없이 진행',      sub: '원장님이 찍어 보내주신 소재로 편집·광고 진행', supply: 0,       price: 0 },
  { id: 'seoul', label: '서울 · 경기권',            sub: '서울 기준 100km 이내',                        supply: 400000,  price: 440000 },
  { id: 'tier2', label: '서울 기준 100~200km',      sub: '충청 · 강원권',                               supply: 500000,  price: 550000 },
  { id: 'tier3', label: '서울 기준 200~300km',      sub: '전북 · 경북권',                               supply: 600000,  price: 660000 },
  { id: 'tier4', label: '서울 기준 300km 이상',     sub: '부산 · 경남 · 전남권',                        supply: 700000,  price: 770000 },
];

export default function CheckoutClient() {
  const router = useRouter();
  const [addOnId, setAddOnId] = useState('none');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [shopName, setShopName] = useState('');
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [userId, setUserId] = useState<string | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [copied, setCopied] = useState(false);

  const addOn = ADD_ONS.find((a) => a.id === addOnId) ?? ADD_ONS[0];
  const TOTAL = BASE_PRICE + addOn.price;
  const TOTAL_SUPPLY = BASE_SUPPLY + addOn.supply;
  const TOTAL_VAT = TOTAL - TOTAL_SUPPLY;

  useEffect(() => {
    if (!clientKey) setError('결제 시스템 설정이 완료되지 않았습니다.');
    // 로그인은 필수가 아니지만, 로그인 상태면 주문에 회원 정보를 연결한다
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
    // 로그인 필수 — 주문을 회원 계정에 연결해야 내 강의실에서 보인다
    if (!userId) {
      router.push('/login?next=/products/eazy-setup-balance');
      return;
    }
    const v = validate();
    if (v) { setError(v); return; }

    setLoading(true);
    setError('');
    const phoneClean = phone.replace(/-/g, '');
    const orderName = addOn.price > 0
      ? `EAZY SETUP 잔금 + 촬영 대행(${addOn.label})`
      : 'EAZY SETUP 잔금 · 1:1 컨설팅 차감';

    fbqInitWithUser({ email, phone: phoneClean, name });
    fbqTrack('InitiateCheckout', {
      content_ids: [PRODUCT_ID],
      content_name: PRODUCT_NAME,
      content_type: 'product',
      content_category: 'setup',
      value: TOTAL,
      currency: 'KRW',
      num_items: 1,
    });

    try {
      const tossPayments = await loadTossPayments(clientKey);
      const orderId = `ORDER_${PRODUCT_ID}_${Date.now()}`;

      sessionStorage.setItem('order_buyer', JSON.stringify({
        name, phone: phoneClean, email, userId,
        productId: PRODUCT_ID, productName: orderName, amount: TOTAL,
        shopName, addOnId: addOn.id,
      }));

      const payment = tossPayments.payment({ customerKey: `customer_${phoneClean}` });
      await payment.requestPayment({
        method: 'CARD',
        amount: { currency: 'KRW', value: TOTAL },
        orderId,
        orderName,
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
  const labelBase = {
    display: 'block', fontSize: '0.78rem', fontWeight: 700, marginBottom: 8,
    letterSpacing: '1.5px', color: 'rgba(255,255,255,0.65)', textTransform: 'uppercase' as const,
  };
  const rowBase = {
    display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
    gap: 8, flexWrap: 'wrap' as const,
  };

  return (
    <div style={{
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid rgba(255,255,255,0.08)',
      borderRadius: 20,
      padding: '32px 28px',
      color: '#fff',
      textAlign: 'left',
    }}>
      <p style={{ fontSize: '0.7rem', fontWeight: 700, color: '#2A5FFF', letterSpacing: '2.5px', marginBottom: 8, textTransform: 'uppercase' }}>Checkout</p>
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
        <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.7, marginTop: 8, wordBreak: 'keep-all' }}>
          로그인하신 계정으로 자동 연결돼요. 결제 후 <strong style={{ color: 'rgba(255,255,255,0.7)' }}>내 강의실</strong>에서
          언제든 다시 보시고, 폼 작성·미팅 예약도 이어서 하실 수 있어요.
        </p>
      </div>

      <div style={{ marginBottom: 22 }}>
        <label style={labelBase}>샵 이름</label>
        <input type="text" value={shopName} onChange={(e) => setShopName(e.target.value)} placeholder="예: 지은브로우 강남점" style={fieldBase} />
      </div>

      {/* 촬영 대행 옵션 */}
      <div style={{ marginBottom: 22 }}>
        <label style={labelBase}>촬영 대행 (선택)</label>
        <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.7, marginBottom: 12, wordBreak: 'keep-all' }}>
          패키지에 촬영은 포함되지 않습니다. 촬영까지 맡기실 경우 매장 위치에 따라 출장비가 더해집니다.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {ADD_ONS.map((a) => {
            const selected = a.id === addOnId;
            return (
              <label
                key={a.id}
                style={{
                  display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer',
                  padding: '14px 16px', borderRadius: 12,
                  background: selected ? 'rgba(42,95,255,0.12)' : 'rgba(255,255,255,0.04)',
                  border: `1px solid ${selected ? 'rgba(42,95,255,0.55)' : 'rgba(255,255,255,0.1)'}`,
                  transition: 'background 0.15s, border-color 0.15s',
                }}
              >
                <input
                  type="radio"
                  name="addon"
                  value={a.id}
                  checked={selected}
                  onChange={() => setAddOnId(a.id)}
                  style={{ accentColor: '#2A5FFF', flexShrink: 0 }}
                />
                <span style={{ flex: 1, minWidth: 0 }}>
                  <span style={{ display: 'block', fontSize: '0.92rem', fontWeight: 700, color: selected ? '#fff' : 'rgba(255,255,255,0.85)', wordBreak: 'keep-all' }}>{a.label}</span>
                  <span style={{ display: 'block', fontSize: '0.75rem', color: 'rgba(255,255,255,0.42)', marginTop: 3, wordBreak: 'keep-all' }}>{a.sub}</span>
                </span>
                <span style={{ fontSize: '0.9rem', fontWeight: 800, whiteSpace: 'nowrap', color: a.price > 0 ? '#fff' : 'rgba(255,255,255,0.4)' }}>
                  {a.price > 0 ? `+${a.price.toLocaleString()}원` : '0원'}
                </span>
              </label>
            );
          })}
        </div>
        <p style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.35)', lineHeight: 1.7, marginTop: 10, wordBreak: 'keep-all' }}>
          * 출장비는 서울 · 경기권 40만원부터 시작하고, 서울에서 100km 멀어질 때마다 10만원씩 가산됩니다. (위 금액은 모두 부가세 포함)
        </p>
      </div>

      {/* 주문 요약 */}
      <div style={{
        background: 'rgba(42,95,255,0.08)',
        border: '1px solid rgba(42,95,255,0.25)',
        borderRadius: 12,
        padding: '16px 18px',
        marginBottom: 20,
      }}>
        <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#2A5FFF', letterSpacing: '2px', marginBottom: 12 }}>ORDER SUMMARY</div>

        <div style={rowBase}>
          <span style={{ fontSize: '0.92rem', fontWeight: 600, lineHeight: 1.5, color: 'rgba(255,255,255,0.85)' }}>EAZY SETUP 실행 패키지</span>
          <span style={{ fontSize: '0.95rem', fontWeight: 700, whiteSpace: 'nowrap', color: 'rgba(255,255,255,0.85)' }}>{FULL_SUPPLY.toLocaleString()}원</span>
        </div>

        <div style={{ ...rowBase, marginTop: 8 }}>
          <span style={{ fontSize: '0.92rem', fontWeight: 600, lineHeight: 1.5, color: '#8FE0A8', wordBreak: 'keep-all' }}>
            1:1 컨설팅 기결제 차감
          </span>
          <span style={{ fontSize: '0.95rem', fontWeight: 700, whiteSpace: 'nowrap', color: '#8FE0A8' }}>
            −{CREDIT.toLocaleString()}원
          </span>
        </div>

        <div style={{ ...rowBase, marginTop: 8 }}>
          <span style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.55)' }}>차감 후 금액</span>
          <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'rgba(255,255,255,0.7)' }}>{BASE_SUPPLY.toLocaleString()}원</span>
        </div>

        {addOn.price > 0 && (
          <div style={{ ...rowBase, marginTop: 8 }}>
            <span style={{ fontSize: '0.92rem', fontWeight: 600, lineHeight: 1.5, color: 'rgba(255,255,255,0.85)', wordBreak: 'keep-all' }}>촬영 대행 · {addOn.label}</span>
            <span style={{ fontSize: '0.95rem', fontWeight: 700, whiteSpace: 'nowrap', color: 'rgba(255,255,255,0.85)' }}>{addOn.supply.toLocaleString()}원</span>
          </div>
        )}

        <div style={{ ...rowBase, marginTop: 8 }}>
          <span style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.55)' }}>부가세 (VAT 10%)</span>
          <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'rgba(255,255,255,0.7)' }}>{TOTAL_VAT.toLocaleString()}원</span>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.15)', margin: '12px 0 10px' }} />

        <div style={rowBase}>
          <span style={{ fontSize: '0.92rem', fontWeight: 700, color: '#fff' }}>총 결제금액</span>
          <span style={{ fontSize: '1.5rem', fontWeight: 800, whiteSpace: 'nowrap', color: '#fff', letterSpacing: '-0.02em' }}>
            {TOTAL.toLocaleString()}<span style={{ fontSize: '0.6em', fontWeight: 600, color: 'rgba(255,255,255,0.6)', marginLeft: 3 }}>원</span>
          </span>
        </div>
        <p style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.4)', marginTop: 8, lineHeight: 1.6 }}>
          부가세 포함 금액입니다 · 세금계산서 발행 가능
        </p>
      </div>

      <label style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: '0.85rem', cursor: 'pointer', marginBottom: 18, padding: 14, background: 'rgba(255,255,255,0.03)', borderRadius: 10 }}>
        <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} style={{ marginTop: 3, accentColor: '#2A5FFF' }} />
        <span style={{ color: 'rgba(255,255,255,0.75)', lineHeight: 1.7 }}>
          <strong style={{ color: '#fff' }}>진행 방식과 환불 규정을 확인했습니다</strong>
          <br />
          <span style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.5)' }}>
            결제 완료 → 담당자 연락(1~2일 내) → 진행 일정·준비물 안내 → 세팅 착수.
            <br />
            환불은 <strong style={{ color: 'rgba(255,255,255,0.75)' }}>시작 전 100% 가능</strong>하며, <strong style={{ color: 'rgba(255,255,255,0.75)' }}>기획을 위한 온라인 1:1 미팅이 시작된 이후에는 환불이 불가</strong>합니다.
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
          transition: 'background 0.15s',
          fontFamily: 'inherit',
        }}
        onMouseOver={(e) => { if (!loading && !checkingAuth) e.currentTarget.style.background = 'linear-gradient(135deg, #1E4FE0 0%, #4A72F0 100%)'; }}
        onMouseOut={(e) => { if (!loading && !checkingAuth) e.currentTarget.style.background = 'linear-gradient(135deg, #2A5FFF 0%, #5B82FF 100%)'; }}
      >
        {checkingAuth ? '확인 중...' : loading ? '결제창 여는 중...' : !userId ? '🔑 로그인하고 결제하기' : `${TOTAL.toLocaleString()}원 결제하기 →`}
      </button>

      <p style={{ marginTop: 12, fontSize: '0.72rem', color: 'rgba(255,255,255,0.35)', textAlign: 'center', lineHeight: 1.6, letterSpacing: '1px' }}>
        {!checkingAuth && !userId
          ? 'LOGIN REQUIRED · 로그인 후 결제할 수 있어요'
          : 'SECURED BY TOSSPAYMENTS · 토스페이먼츠 안전결제 · 카드 할부 가능'}
      </p>

      {/* 계좌이체 안내 */}
      <div style={{
        marginTop: 26,
        paddingTop: 24,
        borderTop: '1px solid rgba(255,255,255,0.1)',
      }}>
        <p style={{ fontSize: '0.7rem', fontWeight: 700, color: 'rgba(255,255,255,0.5)', letterSpacing: '2px', marginBottom: 10, textTransform: 'uppercase' }}>
          Bank Transfer
        </p>
        <h4 style={{ fontSize: '1.02rem', fontWeight: 800, marginBottom: 10, letterSpacing: '-0.02em' }}>
          계좌이체를 원하시면
        </h4>
        <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.55)', lineHeight: 1.8, marginBottom: 16, wordBreak: 'keep-all' }}>
카드 결제 대신 계좌이체로도 진행하실 수 있어요. 아래 금액은 <strong style={{ color: 'rgba(255,255,255,0.8)' }}>1:1 컨설팅 금액이 이미 차감된 잔금</strong>입니다.
          입금 확인 후 <strong style={{ color: 'rgba(255,255,255,0.8)' }}>세금계산서(또는 현금영수증)를 발행</strong>해드립니다.
        </p>

        {/* 지금 선택한 옵션 기준 입금액 */}
        <div style={{
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(255,255,255,0.12)',
          borderRadius: 12,
          padding: '16px 18px',
          marginBottom: 14,
        }}>
          <div style={{ ...rowBase, marginBottom: BANK.number ? 12 : 0 }}>
            <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)' }}>입금하실 금액</span>
            <span style={{ fontSize: '1.15rem', fontWeight: 800, color: '#fff', whiteSpace: 'nowrap' }}>
              {TOTAL.toLocaleString()}원
            </span>
          </div>

          {BANK.number ? (
            <>
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.12)', paddingTop: 12, display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: '1rem', fontWeight: 800, color: '#fff', letterSpacing: '-0.01em', marginBottom: 4 }}>
                    {BANK.bank} {BANK.number}
                  </p>
                  <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.5)' }}>
                    예금주 · {BANK.holder}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(BANK.number.replace(/-/g, ''));
                      setCopied(true);
                      setTimeout(() => setCopied(false), 2000);
                    } catch {
                      // 클립보드가 막힌 브라우저 — 손님이 직접 선택해 복사하면 된다
                    }
                  }}
                  style={{
                    background: copied ? 'rgba(42,95,255,0.3)' : 'rgba(255,255,255,0.1)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    color: '#fff', borderRadius: 10,
                    padding: '9px 14px', fontSize: '0.8rem', fontWeight: 700,
                    cursor: 'pointer', whiteSpace: 'nowrap', fontFamily: 'inherit',
                  }}
                >
                  {copied ? '✓ 복사됨' : '복사'}
                </button>
              </div>
            </>
          ) : (
            <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.8, marginTop: 10, wordBreak: 'keep-all' }}>
              계좌번호는 카톡 채널로 안내드려요. 아래 버튼으로 문의해주시면 바로 알려드립니다.
            </p>
          )}
        </div>

        <a
          href={KAKAO_CHANNEL}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'block', width: '100%', textAlign: 'center',
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.18)',
            color: 'rgba(255,255,255,0.9)',
            padding: '14px 20px', borderRadius: 12,
            fontSize: '0.92rem', fontWeight: 700,
            textDecoration: 'none', letterSpacing: '-0.01em',
          }}
        >
          💬 {BANK.number ? '입금 완료 알리기 · 세금계산서 신청' : '계좌이체 문의하기'}
        </a>

        <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.38)', lineHeight: 1.8, marginTop: 14, wordBreak: 'keep-all' }}>
          입금 시 <strong style={{ color: 'rgba(255,255,255,0.55)' }}>입금자명을 신청자 성함과 같게</strong> 해주세요.
          세금계산서가 필요하시면 사업자등록증 사본을, 현금영수증을 원하시면 휴대폰 번호를 알려주시면 됩니다.
        </p>

        <p style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.3)', lineHeight: 1.7, marginTop: 12 }}>
          찐이지 뷰티샵 비지니스 컨설팅 · 대표 정지은 · 사업자등록번호 542-02-03878
        </p>
      </div>
    </div>
  );
}
