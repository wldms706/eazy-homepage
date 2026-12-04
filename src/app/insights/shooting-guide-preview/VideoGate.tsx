'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

const LESSON_5_URL =
  'https://iframe.mediadelivery.net/embed/678577/9d766698-618a-4e71-8e4b-891b965ea17a?autoplay=false';

type Props = {
  userId: string | null;
  displayName: string | null;
  deadline: string | null; // ISO
  expired: boolean;
};

function calc(deadlineMs: number) {
  const ms = deadlineMs - Date.now();
  if (ms <= 0) return null;
  const totalSec = Math.floor(ms / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return { days, hours, minutes, seconds };
}

export default function VideoGate({ userId, displayName, deadline, expired }: Props) {
  return (
    <section id="watch" style={{ background: 'var(--paper)', padding: '32px 24px 24px', scrollMarginTop: 20 }}>
      <div style={{ maxWidth: 780, margin: '0 auto' }}>
        {!userId && <LoggedOutView />}
        {userId && expired && <ExpiredView />}
        {userId && !expired && deadline && (
          <ActiveView deadline={deadline} displayName={displayName} />
        )}
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────
// (1) 로그인 안 함
// ─────────────────────────────────────────────────────
function LoggedOutView() {
  return (
    <div style={{
      background: 'linear-gradient(135deg, #0f1830 0%, #1e2f5c 100%)',
      color: '#fff',
      borderRadius: 18,
      padding: '48px 32px',
      textAlign: 'center',
      boxShadow: '0 20px 50px rgba(15,24,48,0.28)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `radial-gradient(circle at 20% 20%, rgba(126,163,255,0.25), transparent 40%), radial-gradient(circle at 80% 80%, rgba(255,224,130,0.15), transparent 45%)`,
        pointerEvents: 'none',
      }} />

      <div style={{ position: 'relative' }}>
        <div style={{ fontSize: '3.2rem', marginBottom: 16 }}>🔒</div>
        <p style={{
          fontSize: 11, letterSpacing: 3, fontWeight: 800,
          color: '#FFE082', textTransform: 'uppercase',
          marginBottom: 14,
        }}>
          Reels Class · 5강 무료 미리보기
        </p>
        <h3 style={{
          fontSize: 'clamp(1.4rem, 3.4vw, 1.9rem)',
          fontWeight: 800, lineHeight: 1.4,
          marginBottom: 14, letterSpacing: '-0.02em',
          wordBreak: 'keep-all',
        }}>
          로그인하시면<br />
          <span style={{ color: '#FFE082' }}>5강 · 필수 장면 편</span>이 열립니다
        </h3>
        <p style={{
          fontSize: '0.95rem', color: 'rgba(255,255,255,0.78)',
          lineHeight: 1.85, marginBottom: 28,
          wordBreak: 'keep-all',
          maxWidth: 460, marginLeft: 'auto', marginRight: 'auto',
        }}>
          이메일만 있으면 3초 만에 시작해요.<br />
          로그인 시점부터 <strong style={{ color: '#fff' }}>3일 동안 무제한 시청</strong>.
        </p>

        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link
            href="/login?next=/insights/shooting-guide-preview%23watch"
            style={{
              display: 'inline-block',
              background: '#fff', color: '#0f1830',
              padding: '15px 30px', borderRadius: 100,
              fontSize: '0.95rem', fontWeight: 900,
              textDecoration: 'none', letterSpacing: '-0.01em',
              boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
            }}
          >
            로그인하고 5강 무료 보기 →
          </Link>
          <Link
            href="/signup?next=/insights/shooting-guide-preview%23watch"
            style={{
              display: 'inline-block',
              background: 'transparent', color: '#fff',
              padding: '15px 30px', borderRadius: 100,
              fontSize: '0.95rem', fontWeight: 700,
              textDecoration: 'none', letterSpacing: '-0.01em',
              border: '1.5px solid rgba(255,255,255,0.4)',
            }}
          >
            처음이면 · 회원가입
          </Link>
        </div>

        <p style={{
          fontSize: 12, color: 'rgba(255,255,255,0.5)',
          marginTop: 20, letterSpacing: 0.3,
        }}>
          💡 회원가입 · 로그인은 무료예요
        </p>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────
// (2) 로그인 + 3일 이내 · 영상 재생 + 카운트다운 + 아래 문구 + 유료강의 CTA
// ─────────────────────────────────────────────────────
function ActiveView({ deadline, displayName }: { deadline: string; displayName: string | null }) {
  const deadlineMs = new Date(deadline).getTime();
  const [remain, setRemain] = useState<ReturnType<typeof calc>>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setRemain(calc(deadlineMs));
    const t = setInterval(() => {
      const r = calc(deadlineMs);
      setRemain(r);
      if (!r) window.location.reload();
    }, 1000);
    return () => clearInterval(t);
  }, [deadlineMs]);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <>
      {/* 카운트다운 배지 */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        gap: 14, flexWrap: 'wrap',
        background: 'linear-gradient(135deg, #E23434 0%, #C41E1E 100%)',
        color: '#fff',
        padding: '14px 22px',
        borderRadius: '14px 14px 0 0',
        boxShadow: '0 10px 25px rgba(226,52,52,0.22)',
      }}>
        <p style={{
          fontSize: 11, letterSpacing: 2, fontWeight: 800,
          textTransform: 'uppercase',
        }}>
          ▶ Now Playing · Reels Class 5강
        </p>
        {mounted && remain ? (
          <p style={{ fontSize: 12, letterSpacing: 0.4, fontWeight: 700 }}>
            {displayName ? `${displayName} 원장님 · ` : ''}남은 시간{' '}
            <strong style={{
              fontVariantNumeric: 'tabular-nums',
              background: 'rgba(0,0,0,0.28)',
              padding: '3px 10px', borderRadius: 4,
              margin: '0 2px', fontWeight: 900,
            }}>
              D-{remain.days} · {pad(remain.hours)}:{pad(remain.minutes)}:{pad(remain.seconds)}
            </strong>
          </p>
        ) : (
          <p style={{ fontSize: 12, fontWeight: 700 }}>3일 무료 열람 중</p>
        )}
      </div>

      {/* 영상 임베드 · 16:9 */}
      <div style={{
        position: 'relative', width: '100%',
        paddingBottom: '56.25%',
        background: '#000',
        borderRadius: '0 0 14px 14px',
        overflow: 'hidden',
        boxShadow: '0 20px 50px rgba(0,0,0,0.18)',
      }}>
        <iframe
          src={LESSON_5_URL}
          loading="lazy"
          allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          style={{
            position: 'absolute', top: 0, left: 0,
            width: '100%', height: '100%', border: 0,
          }}
        />
      </div>

      {/* 영상 바로 밑 · 안내 문구 */}
      <div style={{
        marginTop: 28,
        padding: '24px 26px',
        background: 'var(--paper-2)',
        borderLeft: '3px solid var(--accent)',
        borderRadius: 8,
      }}>
        <p style={{
          fontSize: 15.5, lineHeight: 1.9,
          color: 'var(--ink)', wordBreak: 'keep-all',
        }}>
          이 영상은 <strong>&lsquo;무엇을 어떻게 찍을지&rsquo;</strong>에 대한 내용입니다.<br />
          하지만 <strong>장면만 잘 찍는다고 예약이 생기지는 않습니다.</strong><br />
          고객을 멈추게 하는 <strong>첫 문장 · 대사 · 콘텐츠 흐름 · 예약 연결 구조</strong>가 필요합니다.
        </p>
      </div>

      {/* 유료강의 CTA */}
      <div style={{ textAlign: 'center', marginTop: 24, marginBottom: 12 }}>
        <Link
          href="/products/reels-class"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 12,
            background: 'linear-gradient(135deg, #DC2743 0%, #BC1888 100%)',
            color: '#fff',
            padding: '18px 32px', borderRadius: 100,
            fontSize: '1rem', fontWeight: 900,
            textDecoration: 'none', letterSpacing: '-0.01em',
            boxShadow: '0 12px 30px rgba(220,39,67,0.28)',
            wordBreak: 'keep-all',
            textAlign: 'center',
          }}
        >
          🎬 시술 영상을 예약 콘텐츠로 바꾸는 전체 구조 보기 →
        </Link>
      </div>
      <p style={{
        fontSize: '0.8rem', color: 'var(--ink-3)',
        textAlign: 'center', marginTop: 6, letterSpacing: 0.3,
      }}>
        릴스 강의 · 8강 전체 + 20페이지 촬영 가이드북 + 부록 자료
      </p>
    </>
  );
}

// ─────────────────────────────────────────────────────
// (3) 로그인 + 3일 만료 · 잠금 + 릴스 강의 CTA
// ─────────────────────────────────────────────────────
function ExpiredView() {
  return (
    <div style={{
      background: '#1a1a1a',
      color: '#fff',
      borderRadius: 18,
      padding: '48px 32px',
      textAlign: 'center',
      boxShadow: '0 20px 50px rgba(0,0,0,0.25)',
    }}>
      <div style={{ fontSize: '3.2rem', marginBottom: 16 }}>🔒</div>
      <p style={{
        fontSize: 11, letterSpacing: 3, fontWeight: 800,
        color: '#E23434', textTransform: 'uppercase',
        marginBottom: 14,
      }}>
        Preview Expired
      </p>
      <h3 style={{
        fontSize: 'clamp(1.4rem, 3.4vw, 1.9rem)',
        fontWeight: 800, lineHeight: 1.4,
        marginBottom: 14, letterSpacing: '-0.02em',
        wordBreak: 'keep-all',
      }}>
        3일 무료 열람 기간이<br />종료됐어요
      </h3>
      <p style={{
        fontSize: '0.95rem', color: 'rgba(255,255,255,0.7)',
        lineHeight: 1.85, marginBottom: 28,
        wordBreak: 'keep-all',
        maxWidth: 460, marginLeft: 'auto', marginRight: 'auto',
      }}>
        본문은 계속 읽으실 수 있어요.<br />
        8강 전체 + 20페이지 가이드북 + 부록을 평생 소장하시려면 릴스 강의로 연결됩니다.
      </p>

      <Link
        href="/products/reels-class"
        style={{
          display: 'inline-block',
          background: 'linear-gradient(135deg, #DC2743 0%, #BC1888 100%)',
          color: '#fff',
          padding: '18px 32px', borderRadius: 100,
          fontSize: '1rem', fontWeight: 900,
          textDecoration: 'none', letterSpacing: '-0.01em',
          boxShadow: '0 12px 30px rgba(220,39,67,0.28)',
        }}
      >
        🎬 시술 영상을 예약 콘텐츠로 바꾸는 전체 구조 보기 →
      </Link>
    </div>
  );
}
