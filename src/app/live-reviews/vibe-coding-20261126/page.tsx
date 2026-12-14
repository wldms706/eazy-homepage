import Link from 'next/link';
import WriteForm from '../write/WriteForm';
import ReplayVideo from './ReplayVideo';
import MaterialLinks from './MaterialLinks';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { VIBE_REPLAY_PATH } from '@/lib/vibe-replay';
import { VIBE_REVIEW_PREFIX } from '@/lib/vibe-review-material';
export const dynamic = 'force-dynamic';
export const metadata = { title: '홈페이지 만들기 무료 라이브 · 계정별 7일 다시보기 | EAZY' };
export default async function Page() {
  const auth = await createClient();
  const { data: { user } } = await auth.auth.getUser();
  let hasReview = false;
  if (user) {
    const { data } = await createAdminClient().from('live_reviews').select('id').eq('user_id', user.id)
      .like('content', `${VIBE_REVIEW_PREFIX}%`).in('status', ['pending', 'approved']).limit(1).maybeSingle();
    hasReview = !!data;
  }
  return <div style={{ background: '#fff', minHeight: '100vh', color: '#171717' }}>
    <header style={{ padding: '20px 24px', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', gap: 12 }}><Link href="/" style={{ fontSize: 24, fontWeight: 900, color: 'inherit', textDecoration: 'none' }}>EAZY.</Link><Link href="/my-courses" style={{ alignSelf: 'center', color: '#555' }}>나의 강의실</Link></header>
    <main style={{ maxWidth: 800, margin: '0 auto', padding: '36px 20px 80px', overflowWrap: 'anywhere' }}>
      <p style={{ color: '#1744c9', fontWeight: 700, marginBottom: 12 }}>무료 라이브 다시보기 · 계정별 7일</p>
      <h1 style={{ fontSize: 'clamp(1.65rem, 6vw, 2.1rem)', fontWeight: 900, lineHeight: 1.4, marginBottom: 16, wordBreak: 'keep-all' }}>바이브코딩으로<br />우리 샵 홈페이지 만들기</h1>
      <p style={{ color: '#555', lineHeight: 1.8, marginBottom: 24 }}>2026년 11월 26일 진행한 무료 라이브 수업이에요.<br />샵 정보 정리부터 PRD.md 기획서, AI로 홈페이지 제작하는 과정을 따라해보세요.</p>
      {user ? <ReplayVideo /> : <section style={{ padding: 24, background: '#F0F4FF', borderRadius: 12, lineHeight: 1.8, marginBottom: 28 }}>
        <strong>가입·로그인 후 무료로 시청할 수 있어요.</strong><p>로그인한 뒤 ‘7일 무료 시청 시작하기’를 누르면 이 계정의 7일 시청 기간이 시작됩니다. 이 페이지를 둘러보는 것만으로는 시작되지 않아요.</p>
        <Link href={`/login?next=${encodeURIComponent(VIBE_REPLAY_PATH)}`} style={{ display: 'inline-block', padding: '14px 20px', background: '#1744c9', color: '#fff', borderRadius: 9, fontWeight: 800, textDecoration: 'none' }}>로그인하고 무료로 보기</Link>
      </section>}
      <section id="write-review" style={{ maxWidth: 560, margin: '0 auto', scrollMarginTop: 24 }}>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: 14 }}>수업 후기 남기기</h2>
        <p style={{ lineHeight: 1.8, color: '#555', marginBottom: 20 }}>후기 제출 후 가입 이메일로 PDF 2종이 발송됩니다. 이메일 주소를 확인하고 작성해주세요.</p>
        <WriteForm session={{ title: '2026.11.26 바이브코딩으로 홈페이지 만들기', path: VIBE_REPLAY_PATH }} />
      </section>
      <section style={{ padding: 22, background: '#F7F9FF', border: '1px solid #D6E0FF', borderRadius: 12, marginTop: 32, marginBottom: 32, lineHeight: 1.8 }}>
        <h2 style={{ fontSize: 19, fontWeight: 800, marginBottom: 10 }}>후기 남기고 실습 자료 2종 받기</h2>
        <p>수업을 보신 뒤 솔직한 후기를 작성해주세요. 후기 공개 승인과 별개로, 제출하면 가입 이메일로 아래 PDF 2종을 자동 발송해드려요. 좋았던 점과 아쉬웠던 점 모두 괜찮아요.</p>
        <ul style={{ paddingLeft: 20 }}><li><strong>사전 인터뷰 작성지 · 6페이지</strong><br />우리 샵 정보를 직접 채우고 PRD.md 기획서로 바꾸는 질문지</li><li><strong>홈페이지 제작 실습 가이드 · 18페이지</strong><br />기획서 저장부터 홈페이지 제작·배포까지 따라가는 가이드</li></ul>
        {hasReview ? <><p>이 계정으로 남긴 후기가 확인됐어요. 자료를 다시 받을 수 있어요.</p><MaterialLinks /></> : <a href="#write-review" style={{ fontWeight: 800, color: '#1744c9' }}>아래에서 후기 작성하고 자료 받기 ↓</a>}
      </section>
    </main>
  </div>;
}
