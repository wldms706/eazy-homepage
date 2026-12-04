import type { Metadata } from 'next';
import Link from 'next/link';

import { SETUP_CAL_LINK } from '@/lib/cal-booking';

const CAL_URL = `https://cal.com/${SETUP_CAL_LINK}`;

export const metadata: Metadata = {
  title: '1:1 상담 예약 | EAZY',
  description: '뷰티샵 매장 운영·매출·브랜딩 고민, 50분 1:1 줌 클래스. 원하시는 시간을 선택하시면 자동으로 예약됩니다.',
  // 아직 미공개 — 검색엔진 인덱스 제외 (오픈 시 이 줄만 지우면 됨)
  robots: { index: false, follow: false },
};

export default function ConsultPage() {
  return (
    <div style={{ background: '#fff', minHeight: '100vh' }}>
      <header style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: 'rgba(17,17,17,0.95)', backdropFilter: 'blur(20px)',
      }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/" style={{ fontSize: '1.2rem', fontWeight: 900, color: '#fff', border: '2px solid rgba(255,255,255,0.3)', padding: '4px 12px', borderRadius: 8, textDecoration: 'none' }}>EAZY.</Link>
          <Link href="/" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', textDecoration: 'none' }}>← 돌아가기</Link>
        </div>
      </header>

      {/* Hero */}
      <section style={{
        background: 'linear-gradient(135deg, #2A5FFF 0%, #5B82FF 100%)',
        color: '#fff', padding: '140px 24px 60px', textAlign: 'center',
      }}>
        <div style={{ maxWidth: 720, margin: '0 auto' }}>
          <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.75)', letterSpacing: '2px', textTransform: 'uppercase', fontWeight: 700, marginBottom: 16 }}>
            🎥 1:1 Zoom Class
          </p>
          <h1 style={{ fontSize: 'clamp(1.8rem, 5vw, 2.6rem)', fontWeight: 900, lineHeight: 1.3, marginBottom: 16, wordBreak: 'keep-all' }}>
            50분 1:1 실전 클래스<br />
            <span style={{ background: 'rgba(0,0,0,0.2)', padding: '4px 14px', borderRadius: 10, display: 'inline-block', marginTop: 12 }}>
              원장님만을 위한 시간
            </span>
          </h1>
          <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.9)', lineHeight: 1.8, marginTop: 24, wordBreak: 'keep-all' }}>
            매장 운영·매출·브랜딩·마케팅 고민<br />
            무엇이든 편하게 이야기해요.
          </p>
        </div>
      </section>

      {/* 안내 카드 */}
      <section style={{ padding: '60px 24px 40px', background: '#FAFAFA' }}>
        <div style={{ maxWidth: 720, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
          {[
            { emoji: '⏰', title: '50분 · 줌 화상', desc: '충분한 시간, 편한 자리에서' },
            { emoji: '📅', title: '자동 예약', desc: '원하시는 시간 골라만 주세요' },
            { emoji: '🔗', title: '줌 링크 자동', desc: '이메일로 초대장 자동 발송' },
          ].map((c) => (
            <div key={c.title} style={{ background: '#fff', border: '1px solid #EBEBEB', borderRadius: 14, padding: 20, textAlign: 'center' }}>
              <div style={{ fontSize: '1.8rem', marginBottom: 8, lineHeight: 1 }}>{c.emoji}</div>
              <p style={{ fontSize: '0.95rem', fontWeight: 800, marginBottom: 4 }}>{c.title}</p>
              <p style={{ fontSize: '0.82rem', color: '#666' }}>{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Cal.com 임베드 */}
      <section style={{ padding: '20px 16px 60px', background: '#FAFAFA' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{
            background: '#fff', border: '1px solid #EBEBEB', borderRadius: 20, overflow: 'hidden',
            boxShadow: '0 12px 40px rgba(0,0,0,0.08)',
          }}>
            <iframe
              src={CAL_URL}
              style={{ width: '100%', height: '760px', border: 'none', display: 'block' }}
              title="1:1 상담 예약"
              loading="lazy"
              allow="camera; microphone; fullscreen; payment"
            />
          </div>

          {/* 임베드 실패 대비 폴백 링크 */}
          <p style={{ textAlign: 'center', marginTop: 16, fontSize: '0.85rem', color: '#666', lineHeight: 1.7 }}>
            예약 화면이 안 보이시나요?{' '}
            <a href={CAL_URL} target="_blank" rel="noopener noreferrer" style={{ color: '#2A5FFF', fontWeight: 700, textDecoration: 'underline' }}>
              새 창에서 예약 페이지 열기 →
            </a>
          </p>
        </div>
      </section>

      {/* 준비하실 것 */}
      <section style={{ padding: '60px 24px', background: '#fff', borderTop: '1px solid #EBEBEB' }}>
        <div style={{ maxWidth: 640, margin: '0 auto' }}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 900, marginBottom: 20, textAlign: 'center' }}>
            📝 상담 전 준비하시면 좋은 것들
          </h2>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              '지금 매장에서 가장 답답한 문제 1가지',
              '요즘 시도하고 계신 마케팅 채널 (인스타·블로그·네이버 등)',
              '월 목표 매출 vs 실제 매출 (대략적으로 OK)',
              '있으시면 매장 인스타·홈페이지·플레이스 URL',
            ].map((item, i) => (
              <li key={i} style={{
                background: '#FAFAFA', border: '1px solid #EBEBEB', borderRadius: 12,
                padding: '14px 18px', fontSize: '0.95rem',
                display: 'flex', alignItems: 'center', gap: 12,
              }}>
                <span style={{
                  minWidth: 24, height: 24, background: '#2A5FFF', color: '#fff',
                  borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 900, fontSize: '0.75rem',
                }}>
                  {i + 1}
                </span>
                {item}
              </li>
            ))}
          </ul>
          <p style={{ fontSize: '0.85rem', color: '#888', textAlign: 'center', marginTop: 20, lineHeight: 1.7 }}>
            완벽히 준비 안 하셔도 괜찮아요. 이야기하다 보면 정리돼요 😊
          </p>
        </div>
      </section>

      {/* 카톡 문의 폴백 */}
      <section style={{ padding: '60px 24px 80px', background: '#FAFAFA', textAlign: 'center' }}>
        <p style={{ fontSize: '0.95rem', color: '#666', marginBottom: 16 }}>
          예약이 어려우시거나 궁금하신 게 있으시면
        </p>
        <a
          href="http://pf.kakao.com/_yCZQn"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-block', background: '#FEE500', color: '#191919',
            padding: '14px 28px', borderRadius: 100,
            fontWeight: 900, fontSize: '0.95rem',
            textDecoration: 'none',
          }}
        >
          💬 카톡 채널로 문의하기
        </a>
      </section>
    </div>
  );
}
