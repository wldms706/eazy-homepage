import type { Metadata } from 'next';
import Link from 'next/link';
import CheckoutClient from './CheckoutClient';

export const metadata: Metadata = {
  title: '뷰티샵 홈페이지 만들기 · BASIC 신청 | EAZY',
  description: '구글·네이버 검색되는 1인샵 홈페이지 · 반응형 · 자체 도메인 · 예약/문의 폼까지. 국내·해외 원장님 모두 신청 가능. 550,000원(부가세 포함) 신청 & 결제 페이지.',
  alternates: { canonical: 'https://www.jjeen-eazy.com/products/homepage-basic' },
};

const INCLUDED = [
  { icon: '🌐', title: '자체 도메인 연결', desc: '카페24·가비아 등 원장님 도메인에 연결' },
  { icon: '📱', title: '모바일 반응형', desc: '모든 기기에서 완벽하게 보이도록 최적화' },
  { icon: '🔍', title: '구글·네이버 검색 최적화', desc: '"지역+시술" 키워드로 국내·해외 검색 노출되도록 세팅' },
  { icon: '💬', title: '카톡·전화·폼 연결', desc: '고객이 원하는 방식으로 문의·예약 가능' },
  { icon: '📊', title: '방문 통계 도구 세팅', desc: '구글 애널리틱스·네이버 서치어드바이저까지' },
  { icon: '🔄', title: '기획·수정 무제한', desc: '착수 전까지 원장님이 만족할 때까지 상담' },
];

const PROCESS = [
  { step: '1', title: '결제 완료', desc: '이 페이지에서 550,000원 결제 (부가세 포함)', duration: '즉시' },
  { step: '2', title: '카톡 상담', desc: '24시간 내 원장님이 직접 연락 · 요구사항 정리', duration: '1~2일' },
  { step: '3', title: '기획안 확정', desc: '레이아웃·톤&매너·콘텐츠 확정', duration: '3~5일' },
  { step: '4', title: '제작 & 배포', desc: '실제 제작 → 도메인 연결 → 오픈', duration: '2~3주' },
];

export default function HomepageBasicPage() {
  return (
    <div style={{ background: '#fff', minHeight: '100vh' }}>
      {/* Header */}
      <header style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, background: 'rgba(17,17,17,0.95)', backdropFilter: 'blur(20px)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/" style={{ fontSize: '1.2rem', fontWeight: 900, color: '#fff', border: '2px solid rgba(255,255,255,0.3)', padding: '4px 12px', borderRadius: 8, textDecoration: 'none' }}>EAZY.</Link>
          <Link href="/homepage-service" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', textDecoration: 'none' }}>← 홈페이지 서비스</Link>
        </div>
      </header>

      {/* Hero */}
      <section style={{
        background: 'linear-gradient(135deg, #1a1a1a 0%, #1a2555 50%, #1a1a1a 100%)',
        color: '#fff', padding: '140px 24px 70px', textAlign: 'center',
      }}>
        <div style={{ maxWidth: 780, margin: '0 auto' }}>
          <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.65)', letterSpacing: '3px', textTransform: 'uppercase', fontWeight: 800, marginBottom: 20 }}>
            HOMEPAGE · BASIC
          </p>
          <h1 style={{ fontSize: 'clamp(1.7rem, 5vw, 2.7rem)', fontWeight: 900, lineHeight: 1.35, marginBottom: 20, wordBreak: 'keep-all' }}>
            고객이 검색해서 찾아오는<br />
            <span style={{ color: '#5B82FF' }}>1인샵 홈페이지</span>, 이제 대행해드려요
          </h1>
          <p style={{ fontSize: 'clamp(0.95rem, 2.4vw, 1.1rem)', color: 'rgba(255,255,255,0.85)', lineHeight: 1.85, marginBottom: 30, wordBreak: 'keep-all', fontWeight: 600 }}>
            디자인·제작·도메인 연결·검색 세팅까지 원스톱.<br />
            <strong style={{ color: '#FFE082' }}>국내·해외 원장님 모두</strong> 신청 가능해요.
          </p>

          <div style={{ display: 'inline-flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
            <div style={{ background: 'rgba(91,130,255,0.15)', border: '1px solid rgba(91,130,255,0.4)', borderRadius: 100, padding: '10px 22px', fontSize: '0.9rem', fontWeight: 800, color: '#5B82FF' }}>
              💰 BASIC · 550,000원
            </div>
            <div style={{ background: 'rgba(255,224,130,0.15)', border: '1px solid rgba(255,224,130,0.4)', borderRadius: 100, padding: '10px 22px', fontSize: '0.9rem', fontWeight: 800, color: '#FFE082' }}>
              ✨ PLUS · 880,000원
            </div>
          </div>
          <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.55)', marginTop: 10, letterSpacing: '0.3px' }}>
            모두 부가세 포함 · 2페이지 이상(해외/아카데미)은 PLUS
          </p>
        </div>
      </section>

      {/* 포함 사항 */}
      <section style={{ padding: '70px 24px', background: '#fff' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <p style={{ fontSize: '0.8rem', fontWeight: 800, color: '#2A5FFF', letterSpacing: '2px', textTransform: 'uppercase', textAlign: 'center', marginBottom: 12 }}>
            What&apos;s Included
          </p>
          <h2 style={{ fontSize: 'clamp(1.4rem, 4vw, 1.9rem)', fontWeight: 900, textAlign: 'center', lineHeight: 1.4, marginBottom: 40, wordBreak: 'keep-all' }}>
            BASIC 550,000원에 다 포함돼요 <span style={{ fontSize: '0.7em', color: '#666', fontWeight: 700 }}>(부가세 포함)</span>
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 14 }}>
            {INCLUDED.map((item, i) => (
              <div key={i} style={{ background: '#FAFAFA', border: '1px solid #EBEBEB', borderRadius: 14, padding: '22px 20px' }}>
                <div style={{ fontSize: '1.8rem', marginBottom: 10 }}>{item.icon}</div>
                <p style={{ fontSize: '1rem', fontWeight: 900, marginBottom: 6, color: '#1a1a1a' }}>{item.title}</p>
                <p style={{ fontSize: '0.85rem', color: '#666', lineHeight: 1.7 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 진행 프로세스 */}
      <section style={{ padding: '70px 24px', background: '#F5F7FF' }}>
        <div style={{ maxWidth: 780, margin: '0 auto' }}>
          <p style={{ fontSize: '0.8rem', fontWeight: 800, color: '#2A5FFF', letterSpacing: '2px', textTransform: 'uppercase', textAlign: 'center', marginBottom: 12 }}>
            Process · 진행 순서
          </p>
          <h2 style={{ fontSize: 'clamp(1.4rem, 4vw, 1.9rem)', fontWeight: 900, textAlign: 'center', lineHeight: 1.4, marginBottom: 40, wordBreak: 'keep-all' }}>
            <span style={{ color: '#2A5FFF' }}>결제 → 상담 → 완성</span>까지
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {PROCESS.map((p, i) => (
              <div key={i} style={{ background: '#fff', border: '1px solid #E1E9FF', borderRadius: 14, padding: '22px 24px', display: 'flex', alignItems: 'flex-start', gap: 18 }}>
                <div style={{ background: 'linear-gradient(135deg, #2A5FFF 0%, #5B82FF 100%)', color: '#fff', width: 44, height: 44, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '1.15rem', flexShrink: 0 }}>
                  {p.step}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap', marginBottom: 4 }}>
                    <p style={{ fontSize: '1.05rem', fontWeight: 900, color: '#1a1a1a' }}>{p.title}</p>
                    <span style={{ fontSize: '0.75rem', color: '#2A5FFF', fontWeight: 700, background: '#F0F7FF', padding: '3px 10px', borderRadius: 100 }}>{p.duration}</span>
                  </div>
                  <p style={{ fontSize: '0.9rem', color: '#555', lineHeight: 1.7 }}>{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 결제 폼 */}
      <section id="buy" style={{ padding: '70px 24px', background: '#fff' }}>
        <div style={{ maxWidth: 560, margin: '0 auto' }}>
          <p style={{ fontSize: '0.8rem', fontWeight: 800, color: '#2A5FFF', letterSpacing: '2px', textTransform: 'uppercase', textAlign: 'center', marginBottom: 12 }}>
            Apply Now
          </p>
          <h2 style={{ fontSize: 'clamp(1.4rem, 4vw, 1.9rem)', fontWeight: 900, textAlign: 'center', lineHeight: 1.4, marginBottom: 8, wordBreak: 'keep-all' }}>
            지금 신청하세요
          </h2>
          <p style={{ fontSize: '0.95rem', color: '#666', textAlign: 'center', lineHeight: 1.8, marginBottom: 32, wordBreak: 'keep-all' }}>
            결제 완료 후 24시간 이내에 카톡으로 연락드려요.
          </p>

          <CheckoutClient />
        </div>
      </section>

      {/* 안심 안내 */}
      <section style={{ padding: '50px 24px 80px', background: '#fff' }}>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          <div style={{ background: '#FAFAFA', border: '1px solid #EBEBEB', borderRadius: 14, padding: '24px 26px' }}>
            <p style={{ fontSize: '0.9rem', fontWeight: 800, color: '#1a1a1a', marginBottom: 12 }}>
              💚 안심하고 신청하세요
            </p>
            <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
              {[
                '착수 전(기획 확정 전)까지 100% 환불 가능합니다.',
                '결제 후 24시간 이내에 카카오톡 채널로 직접 연락드립니다.',
                '착수 전 기획·수정은 원장님이 만족하실 때까지 무제한으로 진행합니다.',
                '완성 후에도 6개월간 소소한 수정(문구·이미지 교체 등) 무료 지원됩니다.',
              ].map((s, i) => (
                <li key={i} style={{ fontSize: '0.88rem', color: '#444', lineHeight: 1.9, paddingLeft: 18, position: 'relative' }}>
                  <span style={{ position: 'absolute', left: 0, color: '#2A5FFF', fontWeight: 900 }}>✓</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* 완성 후 유지·수정 정책 */}
          <div style={{ marginTop: 20, background: '#fff', border: '1px solid #EBEBEB', borderRadius: 14, padding: '24px 26px' }}>
            <p style={{ fontSize: '0.9rem', fontWeight: 800, color: '#1a1a1a', marginBottom: 6 }}>
              🛠 완성 후 수정 · 유지 안내
            </p>
            <p style={{ fontSize: '0.85rem', color: '#888', lineHeight: 1.8, marginBottom: 16, wordBreak: 'keep-all' }}>
              완성 후 <strong style={{ color: '#444' }}>6개월간은 소소한 수정을 무료로</strong> 지원해드립니다.
              이후에는 아래 기준으로 진행됩니다.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
              {[
                { t: '간단 수정', d: '문구 · 이미지 · 가격 교체', p: '30,000원' },
                { t: '구조 변경', d: '섹션 추가 · 레이아웃 수정', p: '50,000원~' },
                { t: '페이지 추가', d: '새 페이지 제작', p: '별도 견적' },
              ].map((r) => (
                <div key={r.t} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
                  gap: 12, background: '#FAFAFA', borderRadius: 10, padding: '13px 16px',
                  flexWrap: 'wrap', wordBreak: 'keep-all',
                }}>
                  <span style={{ fontSize: '0.9rem', color: '#333' }}>
                    <strong style={{ fontWeight: 700 }}>{r.t}</strong>
                    <span style={{ color: '#999', fontSize: '0.85rem' }}> · {r.d}</span>
                  </span>
                  <span style={{ fontSize: '0.92rem', fontWeight: 900, color: '#1a1a1a', whiteSpace: 'nowrap' }}>{r.p}</span>
                </div>
              ))}
            </div>

            <div style={{ background: '#FFF8F0', border: '1px solid #FFE0B8', borderRadius: 10, padding: '14px 16px' }}>
              <p style={{ fontSize: '0.85rem', color: '#8A6420', lineHeight: 1.8, wordBreak: 'keep-all' }}>
                <strong>도메인 갱신은 원장님께서 직접 관리하셔야 합니다.</strong><br />
                도메인은 원장님 명의로 유지되며(연 15,000~22,000원 수준),
                만료되면 홈페이지 접속이 중단됩니다. 만료 후 복구는 별도 비용이 발생할 수 있어요.
              </p>
            </div>
          </div>

          <div style={{ marginTop: 20, padding: '16px 20px', background: '#FFF5E6', border: '1px solid #FFE0A3', borderRadius: 12, textAlign: 'center' }}>
            <p style={{ fontSize: '0.88rem', color: '#7A5B00', lineHeight: 1.7 }}>
              💬 결제 전 궁금하신 점이 있으시면{' '}
              <a href="http://pf.kakao.com/_yCZQn" target="_blank" rel="noopener noreferrer" style={{ color: '#B91C1C', fontWeight: 800, textDecoration: 'underline' }}>
                카카오톡 채널
              </a>
              {' '}로 먼저 문의해 주세요.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: '#0f0f0f', color: 'rgba(255,255,255,0.5)', padding: '30px 24px', textAlign: 'center', fontSize: '0.8rem' }}>
        <p>EAZY · 대표 정지은 · wldms706@gmail.com</p>
      </footer>
    </div>
  );
}
