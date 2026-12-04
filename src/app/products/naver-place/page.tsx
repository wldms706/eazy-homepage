import type { Metadata } from 'next';
import Link from 'next/link';
import CheckoutClient from './CheckoutClient';

export const metadata: Metadata = {
  title: '네이버 플레이스 개설 · 예약 오픈 대행 | EAZY',
  description: '샵인샵·사업자 미보유로 플레이스를 못 내셨거나, 플레이스는 있는데 예약을 못 여신 원장님을 위한 대행 서비스. 개설 20만원 / 예약 오픈 10만원.',
  alternates: { canonical: 'https://www.jjeen-eazy.com/products/naver-place' },
};

export const dynamic = 'force-dynamic';

const CASES = [
  {
    emoji: '🏠',
    title: '샵인샵이라 사업자가 없어요',
    desc: '남의 샵 안에서 일하고 있어서 사업자등록이 안 되고, 그래서 플레이스도 못 냈습니다.',
  },
  {
    emoji: '🚫',
    title: '업종이 안 맞아서 계속 반려돼요',
    desc: '신청은 했는데 심사에서 계속 막힙니다. 뭘 고쳐야 하는지 모르겠어요.',
  },
  {
    emoji: '📵',
    title: '플레이스는 있는데 예약이 안 열려요',
    desc: '전화 문의만 오고, 네이버에서 바로 예약이 안 되니 손님이 그냥 나갑니다.',
  },
];

const PLACE_WORK = [
  '플레이스 신규 등록 (가능한 경로로 진행)',
  '업종 · 지역 키워드 세팅',
  '소개글 · 대표사진 · 시술 정보 정리',
  '검색했을 때 걸리도록 기본 노출 세팅',
];

const BOOKING_WORK = [
  '네이버 예약 신청 및 플레이스 연동',
  '시술 메뉴 · 가격 · 소요시간 등록',
  '예약 가능 시간 · 휴무 · 규칙 세팅',
  '예약금 설정 (원하시는 경우)',
];

const PROCESS = [
  { step: '1', title: '결제', desc: '필요한 항목을 고르고 결제', duration: '즉시' },
  { step: '2', title: '카톡 연락', desc: '24시간 내 연락 · 필요한 정보와 서류 안내', duration: '1일' },
  { step: '3', title: '세팅 진행', desc: '등록 · 심사 대응 · 정보 입력까지 대신 처리', duration: '3~7일' },
  { step: '4', title: '확인 후 완료', desc: '원장님이 최종 확인하시면 마무리', duration: '즉시' },
];

const FAQS = [
  {
    q: '사업자등록이 정말 없어도 되나요?',
    a: '상황에 따라 다릅니다. 샵인샵·프리랜서 형태에 따라 가능한 경로가 달라서, 결제 후 원장님 상황을 먼저 확인하고 진행합니다. 확인 결과 어떤 방법으로도 불가능하면 전액 환불해드려요.',
  },
  {
    q: '얼마나 걸리나요?',
    a: '보통 3~7일입니다. 네이버 심사가 필요한 경우 심사 기간에 따라 더 걸릴 수 있고, 반려되면 사유를 확인해서 다시 신청해드립니다.',
  },
  {
    q: '둘 다 필요하면 어떻게 하나요?',
    a: '패키지로 하시면 됩니다. 따로 신청하면 30만원인데 패키지는 27만원이에요. 플레이스가 없으신 상태에서 예약까지 여셔야 한다면 패키지가 맞습니다.',
  },
  {
    q: '세팅 후에 제가 직접 관리할 수 있나요?',
    a: '네. 계정은 원장님 것이고, 세팅이 끝나면 어디서 무엇을 바꾸면 되는지 알려드립니다.',
  },
  {
    q: '환불되나요?',
    a: '착수 전까지는 100% 환불 가능합니다. 등록·신청이 진행된 뒤에는 환불이 어렵습니다.',
  },
];

export default function NaverPlacePage() {
  return (
    <div style={{
      background: '#FAFAFA',
      minHeight: '100vh',
      fontFamily: "'SUIT', -apple-system, BlinkMacSystemFont, 'Pretendard', sans-serif",
      WebkitFontSmoothing: 'antialiased',
      letterSpacing: '-0.012em',
      lineHeight: 1.7,
      color: '#1a1a1a',
      wordBreak: 'keep-all',
    }}>
      <header style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, background: 'rgba(17,17,17,0.95)', backdropFilter: 'blur(20px)' }}>
        <div style={{ maxWidth: 720, margin: '0 auto', padding: '0 24px', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/" style={{ fontSize: '1.2rem', fontWeight: 900, color: '#fff', border: '2px solid rgba(255,255,255,0.3)', padding: '4px 12px', borderRadius: 8, textDecoration: 'none' }}>EAZY.</Link>
          <Link href="/" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', textDecoration: 'none' }}>← 홈</Link>
        </div>
      </header>

      <main style={{ maxWidth: 720, margin: '0 auto', padding: '100px 24px 80px' }}>
        {/* Hero */}
        <section style={{ textAlign: 'center', marginBottom: 44 }}>
          <p style={{ fontSize: '0.72rem', fontWeight: 800, color: '#03C75A', letterSpacing: '2.5px', marginBottom: 14 }}>
            NAVER PLACE
          </p>
          <h1 style={{ fontSize: 'clamp(1.6rem, 5.5vw, 2.1rem)', fontWeight: 900, lineHeight: 1.4, letterSpacing: '-0.035em', marginBottom: 16 }}>
            네이버에서 검색되고,<br />
            바로 <span style={{ color: '#03C75A' }}>예약까지</span> 되게
          </h1>
          <p style={{ fontSize: '0.95rem', color: '#666', lineHeight: 1.9 }}>
            손님은 네이버에서 찾고, 네이버에서 예약합니다.<br />
            그 자리가 없으면 아무리 알려도 그냥 지나가요.
          </p>
        </section>

        {/* 이런 분 */}
        <section style={{ marginBottom: 44 }}>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 900, marginBottom: 18, letterSpacing: '-0.03em' }}>이런 원장님을 위한 서비스예요</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {CASES.map((c) => (
              <div key={c.title} style={{
                background: '#fff', border: '1px solid #EBEBEB', borderRadius: 14,
                padding: '18px 20px', display: 'flex', gap: 14, alignItems: 'flex-start',
              }}>
                <span style={{ fontSize: '1.3rem', flexShrink: 0, lineHeight: 1.3 }}>{c.emoji}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: '0.95rem', fontWeight: 800, marginBottom: 5 }}>{c.title}</p>
                  <p style={{ fontSize: '0.87rem', color: '#888', lineHeight: 1.7 }}>{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 두 가지 상품 */}
        <section style={{ marginBottom: 44 }}>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 900, marginBottom: 18, letterSpacing: '-0.03em' }}>뭘 해드리나요</h2>

          {/* 패키지 */}
          <div style={{
            background: 'linear-gradient(135deg, #03C75A 0%, #24D26E 100%)',
            borderRadius: 16, padding: '24px 22px', marginBottom: 12, color: '#fff',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10, flexWrap: 'wrap', marginBottom: 12 }}>
              <span style={{ fontSize: '1.05rem', fontWeight: 900 }}>
                개설 + 예약 오픈
                <span style={{
                  display: 'inline-block', marginLeft: 8, fontSize: '0.68rem', fontWeight: 900,
                  background: 'rgba(0,0,0,0.25)', padding: '3px 9px', borderRadius: 100, verticalAlign: 'middle',
                }}>
                  3만원 할인
                </span>
              </span>
              <span style={{ whiteSpace: 'nowrap' }}>
                <span style={{ fontSize: '0.85rem', textDecoration: 'line-through', opacity: 0.6, marginRight: 6 }}>300,000원</span>
                <span style={{ fontSize: '1.25rem', fontWeight: 900 }}>270,000원</span>
              </span>
            </div>
            <p style={{ fontSize: '0.9rem', lineHeight: 1.8, opacity: 0.95, wordBreak: 'keep-all' }}>
              플레이스도 없고 예약도 열어야 하신다면 이게 제일 낫습니다.
              등록부터 예약 세팅까지 한 번에 끝내드려요.
            </p>
          </div>

          <div style={{ background: '#fff', border: '1px solid #EBEBEB', borderRadius: 16, padding: '24px 22px', marginBottom: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10, flexWrap: 'wrap', marginBottom: 14, paddingBottom: 14, borderBottom: '1px solid #F0F0F0' }}>
              <span style={{ fontSize: '1.05rem', fontWeight: 900 }}>플레이스 개설</span>
              <span style={{ fontSize: '1.15rem', fontWeight: 900, color: '#03C75A', whiteSpace: 'nowrap' }}>200,000원</span>
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 9 }}>
              {PLACE_WORK.map((w) => (
                <li key={w} style={{ fontSize: '0.9rem', color: '#555', display: 'flex', gap: 10, lineHeight: 1.7 }}>
                  <span style={{ color: '#03C75A', fontWeight: 900, flexShrink: 0 }}>✓</span>
                  <span>{w}</span>
                </li>
              ))}
            </ul>
          </div>

          <div style={{ background: '#fff', border: '1px solid #EBEBEB', borderRadius: 16, padding: '24px 22px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10, flexWrap: 'wrap', marginBottom: 14, paddingBottom: 14, borderBottom: '1px solid #F0F0F0' }}>
              <span style={{ fontSize: '1.05rem', fontWeight: 900 }}>예약 오픈</span>
              <span style={{ fontSize: '1.15rem', fontWeight: 900, color: '#03C75A', whiteSpace: 'nowrap' }}>100,000원</span>
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 9 }}>
              {BOOKING_WORK.map((w) => (
                <li key={w} style={{ fontSize: '0.9rem', color: '#555', display: 'flex', gap: 10, lineHeight: 1.7 }}>
                  <span style={{ color: '#03C75A', fontWeight: 900, flexShrink: 0 }}>✓</span>
                  <span>{w}</span>
                </li>
              ))}
            </ul>
          </div>

          <p style={{ fontSize: '0.85rem', color: '#888', lineHeight: 1.8, marginTop: 14, wordBreak: 'keep-all' }}>
            ※ 플레이스가 아직 없으시면 <strong style={{ color: '#444' }}>개설부터</strong> 하셔야 예약을 열 수 있어요. 둘 다 필요하시면 <strong style={{ color: '#03C75A' }}>패키지(27만원)</strong>가 3만원 저렴합니다.
          </p>
        </section>

        {/* 진행 절차 */}
        <section style={{ marginBottom: 44 }}>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 900, marginBottom: 18, letterSpacing: '-0.03em' }}>진행 절차</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {PROCESS.map((s) => (
              <div key={s.step} style={{
                display: 'flex', alignItems: 'flex-start', gap: 14,
                background: '#fff', border: '1px solid #EBEBEB', borderRadius: 12, padding: '16px 18px',
              }}>
                <span style={{
                  background: '#03C75A', color: '#fff', width: 24, height: 24, borderRadius: '50%',
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 900, fontSize: '0.78rem', flexShrink: 0, marginTop: 2,
                }}>{s.step}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: '0.93rem', fontWeight: 800 }}>{s.title}</p>
                  <p style={{ fontSize: '0.83rem', color: '#888', marginTop: 3, lineHeight: 1.7 }}>{s.desc}</p>
                </div>
                <span style={{ fontSize: '0.75rem', color: '#AAA', whiteSpace: 'nowrap', marginTop: 4 }}>{s.duration}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 결제 */}
        <section id="checkout" style={{ marginBottom: 44 }}>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 900, marginBottom: 18, letterSpacing: '-0.03em' }}>신청하기</h2>
          <CheckoutClient />
        </section>

        {/* FAQ */}
        <section style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 900, marginBottom: 18, letterSpacing: '-0.03em' }}>자주 묻는 질문</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {FAQS.map((f) => (
              <div key={f.q} style={{ background: '#fff', border: '1px solid #EBEBEB', borderRadius: 14, padding: '18px 20px' }}>
                <p style={{ fontSize: '0.93rem', fontWeight: 800, marginBottom: 8 }}>Q. {f.q}</p>
                <p style={{ fontSize: '0.88rem', color: '#666', lineHeight: 1.85 }}>{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <p style={{ fontSize: '0.8rem', color: '#AAA', textAlign: 'center', lineHeight: 1.9 }}>
          궁금한 점은{' '}
          <a href="http://pf.kakao.com/_yCZQn" target="_blank" rel="noopener noreferrer" style={{ color: '#888', textDecoration: 'underline' }}>
            카카오톡 채널
          </a>
          로 문의해주세요.<br />
          <Link href="/refund-policy" style={{ color: '#888', textDecoration: 'underline' }}>환불 규정 보기</Link>
        </p>
      </main>
    </div>
  );
}
