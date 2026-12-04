import type { Metadata } from 'next';
import Link from 'next/link';
import CheckoutClient from './CheckoutClient';
import { createAdminClient } from '@/lib/supabase/admin';
import { isConsultingOpen } from '@/lib/launch';

type ClassReview = {
  id: number;
  user_name: string | null;
  shop_name: string | null;   // 실전 클래스 후기에서는 '지역'으로 쓰인다
  rating: number | null;
  content: string | null;
  created_at: string;
};

// 후기 작성자 이름은 첫 글자만 노출 (정지은 → 정**)
// 라이브 후기(LiveReviewPreview)와 같은 규칙을 쓴다
function maskName(name: string | null): string {
  if (!name) return '익명';
  if (name.length <= 1) return name;
  return name[0] + '*'.repeat(name.length - 1);
}

// 승인된 실전 클래스 후기만 노출 (작성 직후는 pending → 관리자 승인 후 게시)
async function getReviews(): Promise<ClassReview[]> {
  try {
    const admin = createAdminClient();
    const { data } = await admin
      .from('live_reviews')
      .select('id, user_name, shop_name, rating, content, created_at')
      .eq('review_type', 'consulting')
      .eq('status', 'approved')
      .order('created_at', { ascending: false })
      .limit(12);
    return (data ?? []) as ClassReview[];
  } catch {
    // 후기 조회가 실패해도 판매 페이지 자체는 열려야 한다
    return [];
  }
}

export const metadata: Metadata = {
  title: 'EAZY 1:1 뷰티샵 매출 구조 실전 클래스 · 60분 온라인 | EAZY',
  description: '가게 운영에 어려움이 있다면. 60분 온라인 1:1 실전 클래스로 원장님 매장의 매출 구조를 함께 분석하고 실행 우선순위를 배웁니다. 15만원 (부가세 별도).',
  alternates: { canonical: 'https://www.jjeen-eazy.com/products/consulting' },
};

export const dynamic = 'force-dynamic';

const PAINS = [
  { q: '릴스는 열심히 올리는데 매출이 왜 안 오르죠?' },
  { q: '광고를 돌려봤는데 문의로 안 이어져요.' },
  { q: '뭐부터 손대야 할지 정말 모르겠어요.' },
  { q: '경쟁샵과 뭐가 다른지 나도 모르겠어요.' },
];

const INCLUDES = [
  { idx: '01', title: '매출 파이프라인 분석 실습', desc: '노출 → 유입 → 문의 → 예약 → 재방문. 어느 구간에서 새고 있는지 정확히 찾아냅니다.' },
  { idx: '02', title: '경쟁 포지셔닝 분석', desc: '지역·업종 내 원장님 매장의 위치와 차별화 포인트를 정리합니다.' },
  { idx: '03', title: '릴스·블로그·홈페이지 통합 이해', desc: '개별 채널이 아니라 하나의 매출 파이프라인으로 연결되게 재설계.' },
  { idx: '04', title: '수업 후 요약 문서', desc: '수업 내용을 문서로 정리해서 이메일로 보내드립니다. 두고두고 참고 가능.' },
];

const PROCESS = [
  { step: '01', title: '결제 · 신청', desc: '이 페이지에서 결제 → 구글 폼 작성 → 일정 예약까지 한 번에', duration: '즉시' },
  { step: '02', title: '사전 자료 분석', desc: '원장님 인스타 · 블로그 · 네이버 플레이스 · 원장님만의 스토리 분석', duration: '~수업 전' },
  { step: '03', title: '60분 온라인 수업', desc: '예약 일정에 맞춰 이메일로 Zoom 링크 발송 · 화면 공유 실습', duration: '60분' },
  { step: '04', title: '요약 문서 전달', desc: '수업 내용 요약 문서 · 수업 종료 후 바로 지급', duration: '즉시' },
];

const FAQS = [
  { q: '결제 후 언제 수업받을 수 있나요?', a: '결제 즉시 다음 화면에서 구글 폼 작성과 일정 예약이 진행됩니다. 원장님이 직접 편하신 날짜·시간을 선택하시고, 예약된 날짜에 이메일로 Zoom 링크가 발송돼요. 보통 결제 후 3~7일 이내 수업이 이뤄집니다.' },
  { q: '해외에서도 신청 가능한가요?', a: '네, Zoom/Google Meet으로 진행되기 때문에 어디서든 가능합니다. 예약 시 원장님 현지 시간대로 일정 잡으시면 됩니다.' },
  { q: '준비물이 있나요?', a: '결제 후 구글 폼에서 원장님 인스타·블로그·플레이스 링크와 원장님만의 스토리를 알려주시면 됩니다. 그 정보로 사전 분석을 진행합니다.' },
  { q: '요약 문서는 언제 받나요?', a: '수업 종료 후 바로 지급됩니다. 수업 내용을 문서로 정리해 이메일로 전달드려요.' },
  { q: '이후 추가 수업도 가능한가요?', a: '네, 이번 수업 결과가 만족스러우시면 추가 심화 클래스 또는 실행 코칭(월간)으로 이어질 수 있어요. 강요는 절대 없습니다.' },
  { q: '환불이 가능한가요?', a: '수업 진행 전(사전 분석 시작 전)까지는 100% 환불 가능합니다. 수업이 진행된 후에는 환불이 어렵습니다.' },
];

export default async function ConsultingPage() {
  const reviews = await getReviews();
  const open = isConsultingOpen();
  return (
    <div className="rd-root" style={{
      background: '#0a0a0a',
      color: '#fff',
      minHeight: '100vh',
      fontFamily: "'SUIT', -apple-system, BlinkMacSystemFont, 'Pretendard', sans-serif",
      WebkitFontSmoothing: 'antialiased',
      letterSpacing: '-0.012em',
      lineHeight: 1.7,
    }}>
      {/* Header */}
      <header style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, background: 'rgba(10,10,10,0.85)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ maxWidth: 1120, margin: '0 auto', padding: '0 clamp(24px,6vw,48px)', height: 62, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/" style={{ fontSize: '1.05rem', fontWeight: 900, color: '#fff', textDecoration: 'none', letterSpacing: '0.05em' }}>EAZY.</Link>
          <Link href="/" style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', textDecoration: 'none' }}>← 홈</Link>
        </div>
      </header>

      {/* HERO */}
      <section style={{ padding: 'clamp(140px,22vw,220px) 0 clamp(60px,9vw,100px)' }}>
        <div style={{ maxWidth: 1120, margin: '0 auto', padding: '0 clamp(24px,6vw,48px)' }}>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 'clamp(28px,4vw,40px)' }}>
            <div style={{ width: 32, height: 1, background: '#2A5FFF' }} />
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '2.5px', color: '#2A5FFF', textTransform: 'uppercase' }}>1:1 Class · 매출 구조 실전</span>
          </div>

          <h1 style={{ fontSize: 'clamp(34px,7.5vw,60px)', fontWeight: 800, lineHeight: 1.12, letterSpacing: '-0.05em', wordBreak: 'keep-all', marginBottom: 'clamp(40px,6vw,64px)' }}>
            <span style={{ color: 'rgba(255,255,255,0.55)' }}>가게 운영에</span><br />
            어려움이 있다면?<br />
            <span style={{ color: '#2A5FFF' }}>60분 안에 매출 구조를 함께 배워요.</span>
          </h1>

          <div style={{ display: 'grid', gap: 'clamp(20px,3vw,32px)', maxWidth: 620 }}>
            <div style={{ paddingTop: 'clamp(24px,3.5vw,32px)', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 12 }}>
                <span style={{ fontSize: 'clamp(30px,6vw,44px)', fontWeight: 800, letterSpacing: '-0.04em' }}>150,000<span style={{ fontSize: '0.5em', fontWeight: 600, color: 'rgba(255,255,255,0.6)', marginLeft: 4 }}>원</span></span>
                <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginLeft: 6 }}>· 부가세 별도 (VAT 10%) · 결제 165,000원</span>
              </div>
            </div>

            <div style={{ display: 'grid', gap: 'clamp(12px,2vw,18px)' }}>
              {[
                { k: 'FORMAT', v: '온라인 · 1:1 (Zoom / Google Meet)' },
                { k: 'DURATION', v: '60분 수업 (사전 분석 + 요약 문서 포함)' },
                { k: 'DELIVERY', v: open ? '결제 즉시 일정 예약 · 수업 당일 Zoom 링크 이메일' : '10월 예약 마감 · 재오픈 일정 추후 안내' },
              ].map((m, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'baseline', gap: 18, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '2.5px', color: 'rgba(255,255,255,0.5)', minWidth: 92 }}>{m.k}</span>
                  <span style={{ fontSize: 'clamp(15px,3.4vw,17px)', fontWeight: 700, color: '#fff', lineHeight: 1.55 }}>{m.v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HERO 인용 */}
      <section style={{ padding: 'clamp(72px,11vw,120px) 0 clamp(40px,6vw,60px)' }}>
        <div style={{ maxWidth: 720, margin: '0 auto', padding: '0 clamp(24px,6vw,48px)' }}>
          <p style={{ fontSize: 'clamp(22px,4.6vw,34px)', fontWeight: 800, lineHeight: 1.4, letterSpacing: '-0.03em', wordBreak: 'keep-all', textAlign: 'center' }}>
            <span style={{ color: '#2A5FFF', fontFamily: 'Georgia, serif', fontWeight: 400, fontSize: '1.5em', lineHeight: 0, verticalAlign: '-0.2em' }}>&ldquo;</span>
            {' '}뭘 해야 할지 모르겠어서{' '}
            <br />
            자꾸 이것저것 시도만 하게 된다면{' '}
            <span style={{ color: '#2A5FFF', fontFamily: 'Georgia, serif', fontWeight: 400, fontSize: '1.5em', lineHeight: 0, verticalAlign: '-0.2em' }}>&rdquo;</span>
          </p>
        </div>
      </section>

      {/* PROBLEM — 채팅 UI */}
      <section style={{ padding: 'clamp(120px,18vw,200px) 0' }}>
        <div style={{ maxWidth: 720, margin: '0 auto', padding: '0 clamp(24px,6vw,48px)' }}>
          <span style={{ display: 'inline-block', fontSize: 11, fontWeight: 700, letterSpacing: '2.5px', textTransform: 'uppercase', color: '#2A5FFF', marginBottom: 'clamp(20px,3vw,28px)' }}>Problem</span>
          <h2 style={{ fontSize: 'clamp(28px,6vw,44px)', fontWeight: 800, lineHeight: 1.18, letterSpacing: '-0.04em', wordBreak: 'keep-all', marginBottom: 'clamp(48px,7vw,72px)' }}>
            지금 원장님도<br />
            이렇게 답답하시죠?
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(24px,4vw,32px)' }}>
            {PAINS.map((p, i) => (
              <div key={i} style={{
                alignSelf: 'flex-start',
                maxWidth: 'min(85%, 480px)',
                background: 'rgba(255,255,255,0.09)',
                padding: 'clamp(16px,2.8vw,20px) clamp(20px,3vw,25px)',
                borderRadius: 26,
                borderBottomLeftRadius: 10,
                fontSize: 'clamp(15px,3.4vw,17px)',
                lineHeight: 1.55,
                fontWeight: 500,
                wordBreak: 'keep-all',
              }}>
                {p.q}
              </div>
            ))}
          </div>

          {/* Divider */}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 14, padding: 'clamp(56px,9vw,80px) 0' }}>
            <div style={{ flex: '0 1 56px', height: 1, background: 'rgba(255,255,255,0.14)' }} />
            <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: '2.5px', color: '#2A5FFF', textTransform: 'uppercase', flexShrink: 0 }}>The Answer</span>
            <div style={{ flex: '0 1 56px', height: 1, background: 'rgba(255,255,255,0.14)' }} />
          </div>

          {/* Answer */}
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontSize: 'clamp(24px,5.5vw,38px)', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.3, marginBottom: 'clamp(24px,3.5vw,32px)', wordBreak: 'keep-all' }}>
              문제는 <span style={{ color: '#2A5FFF' }}>&ldquo;구조&rdquo;</span>를 못 봤을 뿐이에요.
            </p>
            <p style={{ fontSize: 'clamp(14px,2.9vw,17px)', lineHeight: 1.85, color: 'rgba(255,255,255,0.55)', wordBreak: 'keep-all', maxWidth: 520, margin: '0 auto' }}>
              릴스 · 광고 · 블로그 · 홈페이지 · 재방문<br />
              이 모든 게 하나의 파이프라인으로 연결됐을 때<br />
              매출이 나옵니다.
            </p>
          </div>
        </div>
      </section>

      {/* POSITION - Before/After */}
      <section style={{ padding: 'clamp(120px,18vw,200px) 0', background: '#fff', color: '#111' }}>
        <div style={{ maxWidth: 720, margin: '0 auto', padding: '0 clamp(24px,6vw,48px)' }}>
          <div style={{ textAlign: 'center', padding: 'clamp(40px,7vw,72px) 0' }}>
            <span style={{ display: 'inline-block', fontSize: 11, fontWeight: 700, letterSpacing: '2.5px', textTransform: 'uppercase', color: '#2A5FFF', marginBottom: 'clamp(20px,3vw,28px)' }}>Positioning</span>

            <p style={{ fontSize: 'clamp(22px,5vw,34px)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.3, color: 'rgba(0,0,0,0.22)', marginBottom: 'clamp(24px,4vw,40px)', wordBreak: 'keep-all' }}>
              <span style={{ display: 'inline-block', position: 'relative' }}>
                이것저것 다 시도해보는 클래스
                <span style={{ position: 'absolute', top: '54%', left: -4, right: -4, height: 2, background: 'rgba(0,0,0,0.22)' }} />
              </span>
            </p>

            <p style={{ fontSize: 'clamp(28px,6vw,46px)', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.2, color: '#2A5FFF', marginBottom: 'clamp(28px,4.5vw,44px)', wordBreak: 'keep-all' }}>
              매출 구조 이해 → 실행 순서 → 우선순위 정리
            </p>

            <p style={{ fontSize: 'clamp(15px,3vw,17px)', lineHeight: 1.9, color: 'rgba(0,0,0,0.6)', maxWidth: 540, margin: '0 auto', wordBreak: 'keep-all' }}>
              시간이 없는 원장님에게 필요한 건<br />
              <strong style={{ color: '#111' }}>&ldquo;뭘 먼저 해야 하는가&rdquo;</strong>에 대한 답입니다.
            </p>
          </div>
        </div>
      </section>

      {/* INCLUDES */}
      <section style={{ padding: 'clamp(120px,18vw,200px) 0' }}>
        <div style={{ maxWidth: 720, margin: '0 auto', padding: '0 clamp(24px,6vw,48px)' }}>
          <span style={{ display: 'inline-block', fontSize: 11, fontWeight: 700, letterSpacing: '2.5px', textTransform: 'uppercase', color: '#2A5FFF', marginBottom: 'clamp(20px,3vw,28px)' }}>What&apos;s Included</span>
          <h2 style={{ fontSize: 'clamp(28px,6vw,44px)', fontWeight: 800, lineHeight: 1.18, letterSpacing: '-0.04em', wordBreak: 'keep-all', marginBottom: 'clamp(48px,7vw,72px)' }}>
            60분 안에<br />얻어가시는 것들
          </h2>

          <div>
            {INCLUDES.map((it, i) => (
              <div key={i} style={{
                display: 'flex',
                gap: 'clamp(20px,4vw,32px)',
                padding: 'clamp(24px,4vw,36px) 0',
                borderTop: '1px solid rgba(255,255,255,0.08)',
                alignItems: 'baseline',
              }}>
                <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '1px', color: 'rgba(255,255,255,0.35)', flexShrink: 0, paddingTop: 4, minWidth: 32 }}>{it.idx}</span>
                <div>
                  <div style={{ fontSize: 'clamp(18px,3.8vw,22px)', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.4, marginBottom: 8, wordBreak: 'keep-all' }}>
                    {it.title}
                  </div>
                  <div style={{ fontSize: 'clamp(14px,2.9vw,16px)', lineHeight: 1.75, color: 'rgba(255,255,255,0.6)', wordBreak: 'keep-all' }}>
                    {it.desc}
                  </div>
                </div>
              </div>
            ))}
            <div style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }} />
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section style={{ padding: 'clamp(120px,18vw,200px) 0', background: '#fff', color: '#111' }}>
        <div style={{ maxWidth: 720, margin: '0 auto', padding: '0 clamp(24px,6vw,48px)' }}>
          <span style={{ display: 'inline-block', fontSize: 11, fontWeight: 700, letterSpacing: '2.5px', textTransform: 'uppercase', color: '#2A5FFF', marginBottom: 'clamp(20px,3vw,28px)' }}>Process</span>
          <h2 style={{ fontSize: 'clamp(28px,6vw,44px)', fontWeight: 800, lineHeight: 1.18, letterSpacing: '-0.04em', wordBreak: 'keep-all', marginBottom: 'clamp(48px,7vw,72px)' }}>
            결제부터 수업 완료까지<br />전 과정 안내
          </h2>

          <div>
            {PROCESS.map((p, i) => (
              <div key={i} style={{
                display: 'flex',
                gap: 'clamp(20px,4vw,32px)',
                padding: 'clamp(24px,4vw,36px) 0',
                borderTop: '1px solid rgba(0,0,0,0.08)',
                alignItems: 'baseline',
              }}>
                <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '1px', color: 'rgba(0,0,0,0.35)', flexShrink: 0, paddingTop: 4, minWidth: 32 }}>{p.step}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, flexWrap: 'wrap', marginBottom: 8 }}>
                    <div style={{ fontSize: 'clamp(18px,3.8vw,22px)', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.4, wordBreak: 'keep-all' }}>
                      {p.title}
                    </div>
                    <span style={{ fontSize: 11, fontWeight: 700, color: '#2A5FFF', background: 'rgba(42,95,255,0.1)', padding: '3px 10px', borderRadius: 100, letterSpacing: '0.5px' }}>{p.duration}</span>
                  </div>
                  <div style={{ fontSize: 'clamp(14px,2.9vw,16px)', lineHeight: 1.75, color: 'rgba(0,0,0,0.6)', wordBreak: 'keep-all' }}>
                    {p.desc}
                  </div>
                </div>
              </div>
            ))}
            <div style={{ borderBottom: '1px solid rgba(0,0,0,0.08)' }} />
          </div>
        </div>
      </section>

      {/* AUTHORITY */}
      <section style={{ padding: 'clamp(120px,18vw,200px) 0' }}>
        <div style={{ maxWidth: 720, margin: '0 auto', padding: '0 clamp(24px,6vw,48px)' }}>
          <span style={{ display: 'inline-block', fontSize: 11, fontWeight: 700, letterSpacing: '2.5px', textTransform: 'uppercase', color: '#2A5FFF', marginBottom: 'clamp(20px,3vw,28px)' }}>Consultant</span>
          <h2 style={{ fontSize: 'clamp(28px,6vw,44px)', fontWeight: 800, lineHeight: 1.18, letterSpacing: '-0.04em', wordBreak: 'keep-all', marginBottom: 'clamp(32px,5vw,48px)' }}>
            10억 매출을 만들면서<br />배운 <span style={{ color: '#2A5FFF' }}>매출 구조</span>를<br />60분에 담았습니다
          </h2>

          <p style={{ fontSize: 'clamp(15px,3.2vw,18px)', lineHeight: 1.9, color: 'rgba(255,255,255,0.65)', wordBreak: 'keep-all', marginBottom: 'clamp(40px,6vw,60px)' }}>
            반영구 &ldquo;정감브로우&rdquo; 7년 운영 · 뉴질랜드 반영구 시술 6개월 · 블로그 기반 10억 매출<br />
            지금까지 원장님 매장 방문 코칭 <strong style={{ color: '#fff' }}>1회 440만원</strong>에 진행해온 1:1 클래스를,<br />
            더 많은 원장님이 받으실 수 있도록 <strong style={{ color: '#2A5FFF' }}>1회 15만원 온라인 (부가세 별도)</strong>으로 열었습니다.
          </p>

          <div style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))' }}>
            {[
              { k: '운영 경력', v: '7년+' },
              { k: '누적 매출', v: '10억+' },
              { k: '릴스 강의 매출', v: '8,000만+' },
              { k: '오프라인 코칭가', v: '440만원' },
            ].map((s, i) => (
              <div key={i} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: '18px 20px', textAlign: 'center' }}>
                <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '1.5px', color: 'rgba(255,255,255,0.4)', marginBottom: 6, textTransform: 'uppercase' }}>{s.k}</div>
                <div style={{ fontSize: 'clamp(18px,3.5vw,22px)', fontWeight: 800, color: '#2A5FFF', letterSpacing: '-0.02em' }}>{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* REVIEWS · 수강 후기 */}
      <section id="reviews" style={{ padding: 'clamp(120px,18vw,200px) 0', background: '#fff', color: '#111' }}>
        <div style={{ maxWidth: 720, margin: '0 auto', padding: '0 clamp(24px,6vw,48px)' }}>
          <div style={{ textAlign: 'center', marginBottom: 'clamp(36px,5vw,52px)' }}>
            <span style={{ display: 'inline-block', fontSize: 11, fontWeight: 700, letterSpacing: '2.5px', textTransform: 'uppercase', color: '#2A5FFF', marginBottom: 16 }}>Reviews</span>
            <h2 style={{ fontSize: 'clamp(24px,5vw,36px)', fontWeight: 800, lineHeight: 1.3, letterSpacing: '-0.03em', wordBreak: 'keep-all' }}>
              먼저 들으신 원장님들의 후기
            </h2>
          </div>

          {reviews.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {reviews.map((r) => (
                <div key={r.id} style={{
                  background: '#FAFAFA', border: '1px solid #EBEBEB',
                  borderRadius: 16, padding: 'clamp(20px,3.5vw,26px)',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12, flexWrap: 'wrap' }}>
                    <strong style={{ fontSize: '0.95rem', fontWeight: 800, color: '#111' }}>
                      {maskName(r.user_name)} <span style={{ color: '#999', fontWeight: 600, fontSize: '0.85rem' }}>원장님</span>
                    </strong>
                    {r.shop_name && (
                      <span style={{ fontSize: '0.85rem', color: '#888' }}>· {r.shop_name}</span>
                    )}
                    {r.rating != null && (
                      <span style={{ fontSize: '0.85rem', color: '#FFB400', letterSpacing: 1 }}>
                        {'★'.repeat(Math.max(1, Math.min(5, r.rating)))}
                      </span>
                    )}
                    <span style={{ fontSize: '0.78rem', color: '#AAA', marginLeft: 'auto' }}>
                      {new Date(r.created_at).toLocaleDateString('ko-KR')}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.95rem', lineHeight: 1.85, color: '#444', wordBreak: 'keep-all', whiteSpace: 'pre-line' }}>
                    {r.content}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div style={{
              background: '#FAFAFA', border: '1px dashed #DDD', borderRadius: 16,
              padding: 'clamp(32px,5vw,44px) 24px', textAlign: 'center',
            }}>
              <p style={{ fontSize: '0.95rem', color: '#888', lineHeight: 1.9, wordBreak: 'keep-all' }}>
                아직 등록된 후기가 없습니다.<br />
                수업을 들으셨다면 다음 원장님을 위해 첫 후기를 남겨주세요.
              </p>
            </div>
          )}

          {/* 후기 남기기 */}
          <div style={{ textAlign: 'center', marginTop: 'clamp(28px,4vw,40px)' }}>
            <Link href="/products/consulting/write-review" style={{
              display: 'inline-block',
              background: '#111', color: '#fff',
              padding: '16px 34px', borderRadius: 100,
              fontSize: '0.95rem', fontWeight: 800,
              textDecoration: 'none', letterSpacing: '-0.01em',
            }}>
              ✍️ 후기 남기기
            </Link>
            <p style={{ fontSize: '0.8rem', color: '#999', marginTop: 14, lineHeight: 1.7 }}>
              수업을 들으신 원장님만 작성하실 수 있어요 · 확인 후 게시됩니다
            </p>
          </div>
        </div>
      </section>

      {/* CTA · 결제 폼 */}
      <section id="buy" style={{ padding: 'clamp(120px,18vw,200px) 0' }}>
        <div style={{ maxWidth: 620, margin: '0 auto', padding: '0 clamp(24px,6vw,48px)' }}>
          <div style={{ textAlign: 'center', marginBottom: 'clamp(40px,6vw,60px)' }}>
            <span style={{ display: 'inline-block', fontSize: 11, fontWeight: 700, letterSpacing: '2.5px', textTransform: 'uppercase', color: '#2A5FFF', marginBottom: 'clamp(20px,3vw,28px)' }}>{open ? 'Apply Now' : 'Sold Out'}</span>
            <h2 style={{ fontSize: 'clamp(28px,6vw,44px)', fontWeight: 800, lineHeight: 1.18, letterSpacing: '-0.04em', wordBreak: 'keep-all', marginBottom: 16 }}>
              {open ? '지금 신청하세요' : '10월 1:1 컨설팅 예약이 마감되었습니다'}
            </h2>
            <p style={{ fontSize: 'clamp(14px,2.9vw,16px)', color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, wordBreak: 'keep-all' }}>
              {open
                ? '결제 후 바로 일정 예약 · 수업 당일 Zoom 링크 이메일 발송.'
                : '10월 예약이 마감되어 신규 신청을 받지 않습니다.'}
            </p>
          </div>

          {open ? (
            <CheckoutClient />
          ) : (
            <div style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 20, padding: 'clamp(32px,6vw,44px) 24px', textAlign: 'center',
            }}>
              <p style={{ fontSize: '0.8rem', fontWeight: 800, color: '#FFE082', letterSpacing: '1.5px', marginBottom: 12 }}>
                OCTOBER SOLD OUT
              </p>
              <p style={{ fontSize: 'clamp(26px,6vw,36px)', fontWeight: 900, letterSpacing: '-0.03em', marginBottom: 14 }}>
                재오픈 일정은 추후 안내합니다
              </p>
              <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.85, marginBottom: 26, wordBreak: 'keep-all' }}>
                오픈 소식을 가장 먼저 받고 싶으시면<br />
                카카오톡 채널을 추가해주세요.
              </p>
              <a
                href="http://pf.kakao.com/_yCZQn"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-block', background: '#FEE500', color: '#191919',
                  fontWeight: 900, fontSize: '0.98rem',
                  padding: '16px 32px', borderRadius: 100, textDecoration: 'none',
                }}
              >
                💬 카카오톡 채널 안내
              </a>
            </div>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: '0 0 clamp(120px,18vw,200px)' }}>
        <div style={{ maxWidth: 720, margin: '0 auto', padding: '0 clamp(24px,6vw,48px)' }}>
          <span style={{ display: 'inline-block', fontSize: 11, fontWeight: 700, letterSpacing: '2.5px', textTransform: 'uppercase', color: '#2A5FFF', marginBottom: 'clamp(20px,3vw,28px)' }}>FAQ</span>
          <h2 style={{ fontSize: 'clamp(28px,6vw,44px)', fontWeight: 800, lineHeight: 1.18, letterSpacing: '-0.04em', wordBreak: 'keep-all', marginBottom: 'clamp(48px,7vw,72px)' }}>
            자주 묻는 질문
          </h2>

          <div>
            {FAQS.map((f, i) => (
              <details key={i} style={{
                borderTop: '1px solid rgba(255,255,255,0.08)',
                padding: 'clamp(22px,3.5vw,30px) 0',
              }}>
                <summary style={{
                  cursor: 'pointer',
                  fontSize: 'clamp(16px,3.4vw,19px)',
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  lineHeight: 1.5,
                  listStyle: 'none',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  gap: 20,
                  wordBreak: 'keep-all',
                }}>
                  {f.q}
                  <span style={{ color: '#2A5FFF', fontSize: '1.2rem', fontWeight: 400, flexShrink: 0 }}>+</span>
                </summary>
                <p style={{ marginTop: 16, fontSize: 'clamp(14px,2.9vw,16px)', lineHeight: 1.85, color: 'rgba(255,255,255,0.65)', wordBreak: 'keep-all' }}>
                  {f.a}
                </p>
              </details>
            ))}
            <div style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }} />
          </div>

          <div style={{ marginTop: 40, padding: '18px 22px', background: 'rgba(42,95,255,0.06)', border: '1px solid rgba(42,95,255,0.2)', borderRadius: 12, textAlign: 'center' }}>
            <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.75)', lineHeight: 1.7 }}>
              💬 결제 전 궁금하신 점은{' '}
              <a href="http://pf.kakao.com/_yCZQn" target="_blank" rel="noopener noreferrer" style={{ color: '#2A5FFF', fontWeight: 800, textDecoration: 'underline' }}>
                카카오톡 채널
              </a>
              로 편하게 물어봐 주세요.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '32px 24px', textAlign: 'center', fontSize: '0.75rem', color: 'rgba(255,255,255,0.35)', letterSpacing: '0.5px' }}>
        <p>EAZY · 대표 정지은 · wldms706@gmail.com</p>
      </footer>
    </div>
  );
}
