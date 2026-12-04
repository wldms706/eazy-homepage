import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import CurriculumClient from '../CurriculumClient';
import PreviewCountdown from './PreviewCountdown';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';

export const metadata: Metadata = {
  title: '릴스 강의 커리큘럼 · 5강 무료 미리보기 | EAZY',
  description: '릴스 강의 8강 목차 · 5강 무료 열람. 로그인 시점부터 3일간 자유 시청.',
  alternates: { canonical: 'https://www.jjeen-eazy.com/products/reels-class/preview' },
  robots: { index: false, follow: true },
};

export const dynamic = 'force-dynamic';

const PRODUCT_SLUG = 'reels-class-preview';
const PREVIEW_DAYS = 3;

// 5강 (무료 미리보기 오픈) Bunny Stream URL
const LESSON_5_URL = 'https://iframe.mediadelivery.net/embed/678577/9d766698-618a-4e71-8e4b-891b965ea17a?autoplay=false';

const CURRICULUM = [
  {
    part: 'Part 1',
    title: '릴스를 다시 배우자',
    sub: '지금까지 알던 릴스, 사실 잘못 알고 있었어요',
    lessons: [
      { no: 1, title: '우리가 알던 릴스는 릴스가 아니다' },
      { no: 2, title: '이제 춤 안춰도 되는 릴스를 만들자' },
    ],
  },
  {
    part: 'Part 2',
    title: '매출로 이어지는 릴스 기획',
    sub: '먼저 팔고, 그다음에 만듭니다',
    lessons: [
      { no: 3, title: '릴스 기획이 왜 필요한가' },
      { no: 4, title: '돈되는 릴스? 나도 만들 수 있다' },
      {
        no: 5,
        title: '돈이 되는 릴스에 필수로 들어가야 하는 장면',
        free: true,
        videoUrl: LESSON_5_URL,
      },
    ],
  },
  {
    part: 'Part 3',
    title: '편집',
    sub: '캡컷 어렵지 않아요, 필요한 기능만',
    lessons: [
      { no: 6, title: '30분 뚝딱 캡컷 편집' },
    ],
  },
  {
    part: 'Part 4',
    title: '메타광고 실전',
    sub: '만든 릴스를 우리 지역 고객에게 보여주기',
    lessons: [
      { no: 7, title: '메타광고 소재 셋팅하기' },
      { no: 8, title: '페이스북 계정 연결하기, 광고 페이지 만들기' },
    ],
  },
];
const TOTAL_LESSONS = CURRICULUM.reduce((s, p) => s + p.lessons.length, 0);

// ─────────────────────────────────────────────────────
// 만료 화면 (3일 지난 사용자)
// ─────────────────────────────────────────────────────
function ExpiredView({ deadline }: { deadline: Date }) {
  return (
    <div style={{ minHeight: '100vh', background: '#FAFAFA', fontFamily: "'Pretendard', -apple-system, BlinkMacSystemFont, sans-serif" }}>
      <header style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, background: 'rgba(17,17,17,0.95)', backdropFilter: 'blur(20px)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/" style={{ fontSize: '1.2rem', fontWeight: 900, color: '#fff', border: '2px solid rgba(255,255,255,0.3)', padding: '4px 12px', borderRadius: 8, textDecoration: 'none' }}>EAZY.</Link>
        </div>
      </header>

      <main style={{ maxWidth: 640, margin: '0 auto', padding: '160px 24px 80px', textAlign: 'center' }}>
        <div style={{ fontSize: '3.5rem', marginBottom: 24 }}>🔒</div>
        <p style={{ fontSize: '0.78rem', fontWeight: 800, color: '#E23434', letterSpacing: '2.5px', textTransform: 'uppercase', marginBottom: 16 }}>
          Preview Expired
        </p>
        <h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)', fontWeight: 900, marginBottom: 16, lineHeight: 1.4, color: '#1a1a1a', wordBreak: 'keep-all' }}>
          3일 무료 열람 기간이<br />종료됐어요
        </h1>
        <p style={{ fontSize: '0.95rem', color: '#666', lineHeight: 1.85, marginBottom: 8, wordBreak: 'keep-all' }}>
          지난 <strong style={{ color: '#1a1a1a' }}>
            {deadline.toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'Asia/Seoul' })}
          </strong>에 열람 기간이 종료됐습니다.
        </p>
        <p style={{ fontSize: '0.95rem', color: '#666', lineHeight: 1.85, marginBottom: 32, wordBreak: 'keep-all' }}>
          8강 전체 + 20페이지 촬영 가이드북 + 부록 자료를<br />
          평생 소장하시려면 릴스 강의로 연결됩니다.
        </p>

        <Link href="/products/reels-class" style={{
          display: 'inline-block',
          background: 'linear-gradient(135deg, #DC2743 0%, #BC1888 100%)',
          color: '#fff',
          padding: '16px 32px', borderRadius: 100,
          fontSize: '1rem', fontWeight: 900,
          textDecoration: 'none',
          boxShadow: '0 8px 20px rgba(220,39,67,0.3)',
        }}>
          🎬 릴스 강의 · 209,000원 자세히 보기 →
        </Link>

        <p style={{ marginTop: 24, fontSize: '0.85rem', color: '#888', lineHeight: 1.7 }}>
          이전에 결제하신 경우 <Link href="/my-courses" style={{ color: '#2A5FFF', fontWeight: 700 }}>내 강의실</Link>에서 시청 가능합니다.
        </p>
      </main>
    </div>
  );
}

// ─────────────────────────────────────────────────────
// 메인 페이지
// ─────────────────────────────────────────────────────
export default async function ReelsClassPreviewPage() {
  // 1. 로그인 체크
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login?next=/products/reels-class/preview');
  }

  // 2. 첫 접근 시점 조회 or 저장
  const admin = createAdminClient();
  const { data: existing } = await admin
    .from('preview_access')
    .select('first_viewed_at')
    .eq('user_id', user.id)
    .eq('product_slug', PRODUCT_SLUG)
    .maybeSingle();

  let firstViewedAt: Date;
  if (existing?.first_viewed_at) {
    firstViewedAt = new Date(existing.first_viewed_at);
  } else {
    // 첫 접근 · DB에 저장
    const now = new Date();
    await admin.from('preview_access').insert({
      user_id: user.id,
      product_slug: PRODUCT_SLUG,
      first_viewed_at: now.toISOString(),
    });
    firstViewedAt = now;
  }

  // 3. 3일 지났는지 계산
  const deadline = new Date(firstViewedAt.getTime() + PREVIEW_DAYS * 24 * 60 * 60 * 1000);
  const expired = Date.now() > deadline.getTime();

  if (expired) {
    return <ExpiredView deadline={deadline} />;
  }

  // 4. 미리보기 페이지 렌더
  return (
    <div style={{ minHeight: '100vh', background: '#FAFAFA', fontFamily: "'Pretendard', -apple-system, BlinkMacSystemFont, sans-serif" }}>
      {/* Sticky Countdown */}
      <PreviewCountdown deadline={deadline.toISOString()} />

      {/* Header */}
      <header style={{ position: 'sticky', top: 36, left: 0, right: 0, zIndex: 90, background: 'rgba(17,17,17,0.95)', backdropFilter: 'blur(20px)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/" style={{ fontSize: '1.2rem', fontWeight: 900, color: '#fff', border: '2px solid rgba(255,255,255,0.3)', padding: '4px 12px', borderRadius: 8, textDecoration: 'none' }}>EAZY.</Link>
          <Link href="/insights/shooting-guide-preview" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', textDecoration: 'none' }}>← 미리보기로 돌아가기</Link>
        </div>
      </header>

      {/* Sub Hero */}
      <section style={{ background: 'linear-gradient(135deg, #1a1a1a 0%, #2a1a2a 100%)', color: '#fff', padding: '80px 24px 56px', textAlign: 'center' }}>
        <div style={{ maxWidth: 720, margin: '0 auto' }}>
          <p style={{ fontSize: '0.78rem', fontWeight: 800, color: '#FFE082', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: 16 }}>
            Reels Class · Curriculum Preview
          </p>
          <h1 style={{ fontSize: 'clamp(1.6rem, 4.5vw, 2.4rem)', fontWeight: 900, lineHeight: 1.35, letterSpacing: '-0.02em', marginBottom: 16, wordBreak: 'keep-all' }}>
            {user.email?.split('@')[0]} 원장님,<br />
            <span style={{ color: '#FFE082' }}>5강만 3일간 무료로 열려있어요</span>
          </h1>
          <p style={{ fontSize: '0.98rem', color: 'rgba(255,255,255,0.8)', lineHeight: 1.85, wordBreak: 'keep-all' }}>
            8강 전체 목차 · 5강 &lsquo;돈이 되는 릴스에 필수로 들어가야 하는 장면&rsquo; 하나는<br />
            지금 원장님 계정에서 3일 동안 자유롭게 보실 수 있어요.
          </p>
        </div>
      </section>

      {/* Curriculum */}
      <section style={{ padding: '56px 24px 40px', background: '#FAFAFA' }}>
        <div style={{ maxWidth: 780, margin: '0 auto' }}>
          {/* 안내 배너 */}
          <div style={{
            background: 'linear-gradient(135deg, #E6EEFF 0%, #F0F5FF 100%)',
            border: '1px solid #C7DCFF',
            borderRadius: 14, padding: '18px 22px', marginBottom: 28,
            display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap',
          }}>
            <span style={{ fontSize: '1.4rem' }}>🔓</span>
            <p style={{ fontSize: '0.9rem', color: '#1E4FE0', fontWeight: 700, lineHeight: 1.6, wordBreak: 'keep-all', flex: 1, minWidth: 200 }}>
              <strong style={{ color: '#2A5FFF' }}>Part 2 · 5강</strong>에서 [무료 미리보기] 버튼을 클릭하면 팝업으로 영상이 재생됩니다.
            </p>
          </div>

          <p style={{ fontSize: '0.85rem', color: '#666', textAlign: 'center', marginBottom: 24, letterSpacing: '0.5px' }}>
            총 <strong style={{ color: '#DC2743' }}>{CURRICULUM.length}개 파트 · {TOTAL_LESSONS}개 강의</strong>
          </p>

          <CurriculumClient curriculum={CURRICULUM} />
        </div>
      </section>

      {/* Bottom CTA */}
      <section style={{ padding: '40px 24px 80px', background: '#FAFAFA' }}>
        <div style={{ maxWidth: 720, margin: '0 auto' }}>
          <div style={{
            background: 'linear-gradient(135deg, #DC2743 0%, #BC1888 100%)',
            borderRadius: 20, padding: '36px 32px', color: '#fff',
            textAlign: 'center', boxShadow: '0 20px 60px rgba(220,39,67,0.25)',
          }}>
            <p style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '3px', color: 'rgba(255,255,255,0.9)', marginBottom: 12, textTransform: 'uppercase' }}>
              Full Curriculum · 8강 전체
            </p>
            <h2 style={{ fontSize: 'clamp(1.4rem, 4vw, 1.9rem)', fontWeight: 900, lineHeight: 1.4, marginBottom: 14, wordBreak: 'keep-all' }}>
              5강 보시고 마음에 드셨다면<br />
              <span style={{ color: '#FFE082' }}>나머지 7강 + 부록</span>도 함께 보세요
            </h2>
            <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)', lineHeight: 1.75, marginBottom: 24, wordBreak: 'keep-all' }}>
              8강 전체 + 20페이지 촬영 가이드북 + 릴스 대사 GPTs + 메타광고 셋팅 교재 + 블로그라이터 PRO 30일. 모두 포함.
            </p>
            <Link href="/products/reels-class" style={{
              display: 'inline-block',
              background: '#fff', color: '#DC2743',
              padding: '16px 32px', borderRadius: 100,
              fontSize: '1rem', fontWeight: 900,
              textDecoration: 'none', letterSpacing: '-0.01em',
              boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
            }}>
              🎬 릴스 강의 · 209,000원 자세히 보기 →
            </Link>
          </div>
        </div>
      </section>

      <footer style={{ background: '#0f0f0f', color: 'rgba(255,255,255,0.5)', padding: '30px 24px', textAlign: 'center', fontSize: '0.8rem' }}>
        <p>EAZY · 대표 정지은 · wldms706@gmail.com</p>
      </footer>
    </div>
  );
}
