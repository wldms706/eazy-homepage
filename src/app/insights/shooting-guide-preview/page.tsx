import type { Metadata } from 'next';
import Link from 'next/link';
import VideoGate from './VideoGate';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';

export const metadata: Metadata = {
  title: '릴스 촬영 실전 가이드북 · 3일 한정 미리보기 | EAZY Field Notes',
  description: '뷰티샵 릴스 촬영, 20페이지 실전 가이드북. 핵심 5페이지만 로그인 기반 3일 한정 공개.',
  alternates: { canonical: 'https://www.jjeen-eazy.com/insights/shooting-guide-preview' },
  openGraph: {
    title: '릴스 촬영 가이드북 · 3일 한정 미리보기',
    description: 'EAZY Field Notes · Vol. 03',
    type: 'article',
  },
  robots: { index: true, follow: true },
};

export const dynamic = 'force-dynamic';

const PRODUCT_SLUG = 'reels-class-preview';
const PREVIEW_DAYS = 3;

const CSS = `
  .ez-ed {
    --paper: #FEFEFC; --paper-2: #F6F5F0;
    --ink: #131211; --ink-2: rgba(19,18,17,0.62); --ink-3: rgba(19,18,17,0.32);
    --hair: rgba(19,18,17,0.10); --line: rgba(19,18,17,0.65);
    --accent: #2A5FFF; --accent-soft: #E6EEFF;
    --highlight: #FFF4B8;
    --urgent: #E23434;

    background: var(--paper); color: var(--ink);
    font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    line-height: 1.85; letter-spacing: -0.01em;
    -webkit-font-smoothing: antialiased;
    font-size: 16px; word-break: keep-all;
    min-height: 100vh;
  }
  .ez-ed *, .ez-ed *::before, .ez-ed *::after { box-sizing: border-box; margin: 0; padding: 0; }

  @media (prefers-color-scheme: dark) {
    .ez-ed {
      --paper: #131211; --paper-2: #1D1B18;
      --ink: #F0EDE3; --ink-2: rgba(240,237,227,0.62); --ink-3: rgba(240,237,227,0.32);
      --hair: rgba(240,237,227,0.10); --line: rgba(240,237,227,0.65);
      --accent: #7EA3FF; --accent-soft: rgba(126,163,255,0.16);
      --highlight: rgba(255,244,184,0.24);
      --urgent: #FF6B6B;
    }
  }

  /* Urgent Banner · 상단 카운트다운 */
  .ez-countdown {
    background: var(--urgent);
    color: #fff;
    padding: 12px 20px;
    text-align: center;
    font-size: 12px; letter-spacing: 0.5px;
    font-weight: 600;
    position: sticky; top: 0; z-index: 20;
    display: flex; align-items: center; justify-content: center;
    gap: 14px; flex-wrap: wrap;
  }
  .ez-countdown.expired { background: #666; }
  .ez-cd-lab {
    background: rgba(0,0,0,0.22);
    padding: 4px 10px; border-radius: 100px;
    font-weight: 800; letter-spacing: 0.14em;
  }
  .ez-cd-txt strong {
    font-variant-numeric: tabular-nums;
    background: rgba(0,0,0,0.22);
    padding: 2px 8px; border-radius: 4px;
    margin: 0 2px; font-weight: 800;
  }

  /* Topbar */
  .ez-ed .topbar {
    max-width: 1120px; margin: 0 auto;
    padding: 32px 40px 20px;
    display: flex; justify-content: space-between; align-items: baseline;
    gap: 24px; flex-wrap: wrap;
  }
  .ez-ed .topbar-brand { font-size: 15px; font-weight: 800; letter-spacing: 0.14em; color: var(--ink); text-decoration: none; }
  .ez-ed .topbar-meta { font-size: 10px; letter-spacing: 0.2em; color: var(--ink-3); text-transform: uppercase; font-weight: 600; }
  .ez-ed .topbar-meta strong { color: var(--ink); font-weight: 700; }

  /* Hero · 다크 커버 */
  .ez-ed .hero {
    display: block !important; width: 100% !important;
    background: #0E0E0E !important; color: #FFFFFF !important;
    padding: 80px 40px 72px !important; margin: 0 !important;
    overflow: visible !important;
  }
  .ez-ed .hero-inner { display: block !important; max-width: 720px !important; width: 100% !important; margin: 0 auto !important; padding: 0 !important; gap: 0 !important; }
  .ez-ed .hero-tag {
    display: inline-flex; align-items: center; gap: 8px;
    background: var(--urgent);
    color: #fff;
    padding: 6px 14px; border-radius: 4px;
    font-size: 11px; font-weight: 800; letter-spacing: 0.14em;
    text-transform: uppercase;
    margin-bottom: 28px;
  }
  .ez-ed .hero-kicker {
    display: inline-flex; align-items: center; gap: 10px;
    font-size: 11px; letter-spacing: 0.24em; text-transform: uppercase;
    font-weight: 700; color: #7EA3FF; margin-bottom: 20px;
  }
  .ez-ed .hero-kicker::before { content: ''; display: inline-block; width: 24px; height: 1px; background: #7EA3FF; }
  .ez-ed .hero h1 {
    font-size: clamp(30px, 5vw, 46px);
    font-weight: 800; line-height: 1.22;
    letter-spacing: -0.03em;
    color: #fff; margin-bottom: 22px;
    text-wrap: balance;
    display: block !important; width: 100% !important; flex: none !important;
  }
  .ez-ed .hero-dek {
    font-size: 17px; line-height: 1.65;
    color: rgba(255,255,255,0.72); max-width: 580px;
    display: block !important; width: 100% !important; flex: none !important;
  }
  .ez-ed .hero-meta {
    display: flex; gap: 14px; align-items: center;
    margin-top: 36px;
    font-size: 11px; letter-spacing: 0.14em;
    text-transform: uppercase; color: rgba(255,255,255,0.4);
    font-weight: 600; flex-wrap: wrap;
  }
  .ez-ed .hero-meta strong { color: #fff; font-weight: 700; }
  .ez-ed .hero-meta .dot { width: 3px; height: 3px; background: rgba(255,255,255,0.4); border-radius: 50%; }

  /* Body */
  .ez-ed .body {
    max-width: 720px; margin: 0 auto;
    padding: 56px 40px 24px;
    font-size: 17px; line-height: 1.85;
  }
  .ez-ed .body p { margin-bottom: 24px; }
  .ez-ed .body strong { font-weight: 700; color: var(--ink); }
  .ez-ed .hl {
    background: linear-gradient(180deg, transparent 60%, var(--highlight) 60%, var(--highlight) 90%, transparent 90%);
    padding: 0 3px; font-weight: 700;
  }

  /* Preview Notice */
  .ez-ed .notice {
    max-width: 720px; margin: 24px auto;
    padding: 20px 24px;
    background: rgba(226,52,52,0.06);
    border-left: 3px solid var(--urgent);
    font-size: 14px; line-height: 1.7;
    color: var(--ink);
  }
  .ez-ed .notice strong { color: var(--urgent); }

  /* Chapter */
  .ez-ed .chapter {
    max-width: 720px; margin: 72px auto 24px;
    padding: 32px 40px 0;
    display: flex; align-items: baseline; gap: 20px;
    border-top: 1px solid var(--line);
  }
  .ez-ed .chapter-num {
    font-size: 56px; font-weight: 800; line-height: 1;
    color: var(--accent); letter-spacing: -0.05em;
    font-variant-numeric: tabular-nums;
  }
  .ez-ed .chapter-body { flex: 1; padding-top: 8px; }
  .ez-ed .chapter-lab { font-size: 10px; letter-spacing: 0.24em; text-transform: uppercase; color: var(--ink-3); font-weight: 700; margin-bottom: 6px; }
  .ez-ed .chapter-title { font-size: clamp(20px, 3vw, 26px); font-weight: 800; line-height: 1.3; letter-spacing: -0.02em; color: var(--ink); text-wrap: balance; }

  /* Preview Figure · 스크린샷 프레임 */
  .ez-ed .fig {
    max-width: 720px; margin: 24px auto;
    padding: 0 40px;
  }
  .ez-ed .fig-frame {
    background: var(--paper-2);
    border: 1px solid var(--hair);
    min-height: 260px;
    display: flex; align-items: center; justify-content: center;
    flex-direction: column; gap: 8px;
    color: var(--ink-3); font-size: 12px; letter-spacing: 0.15em;
    text-transform: uppercase; font-weight: 700;
    overflow: hidden;
    position: relative;
  }
  .ez-ed .fig-frame img { width: 100%; height: auto; display: block; }
  .ez-ed .fig-frame::after {
    content: 'CAPTURED FROM PAGE PDF';
    position: absolute; bottom: 8px; right: 12px;
    font-size: 9px; letter-spacing: 0.24em;
    color: var(--ink-3); opacity: 0;
    pointer-events: none;
  }
  .ez-ed .fig-frame.empty::after { opacity: 1; }
  .ez-ed .fig-cap {
    display: flex; justify-content: space-between; align-items: baseline;
    margin-top: 12px;
    font-size: 12px; color: var(--ink-2);
    font-style: italic;
  }
  .ez-ed .fig-cap-tag {
    font-family: 'JetBrains Mono', 'SF Mono', monospace;
    font-size: 10px; letter-spacing: 0.15em;
    color: var(--accent); font-style: normal;
    font-weight: 700; text-transform: uppercase;
  }

  /* Editor's Note */
  .ez-ed .mgn-note { max-width: 720px; margin: 24px auto 8px; padding: 0 40px; }
  .ez-ed .mgn-note-inner { padding-left: 20px; border-left: 2px solid var(--accent); }
  .ez-ed .mgn-note-tag { font-size: 10px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--accent); font-weight: 800; margin-bottom: 8px; }
  .ez-ed .mgn-note-txt { font-size: 15px; line-height: 1.75; color: var(--ink); font-style: italic; }

  /* End */
  .ez-ed .end {
    max-width: 720px; margin: 60px auto 0;
    padding: 0 40px; text-align: center;
  }
  .ez-ed .end::before { content: '§'; display: block; font-size: 22px; color: var(--ink-3); margin-bottom: 20px; font-family: Georgia, serif; }
  .ez-ed .end-txt { font-size: 12px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--ink-3); font-weight: 700; }

  /* Fin CTA · 릴스 강의로 */
  .ez-ed .fin {
    max-width: 720px; margin: 60px auto 100px;
    padding: 48px 40px;
    background: var(--ink); color: var(--paper);
  }
  .ez-ed .fin-kicker {
    font-size: 10px; letter-spacing: 0.28em;
    text-transform: uppercase; color: var(--accent-soft);
    font-weight: 700; margin-bottom: 20px;
    display: flex; align-items: center; gap: 10px;
  }
  .ez-ed .fin-kicker::before { content: ''; width: 24px; height: 1px; background: var(--accent-soft); }
  .ez-ed .fin-title { font-size: clamp(22px, 4vw, 32px); font-weight: 800; line-height: 1.25; letter-spacing: -0.02em; margin-bottom: 16px; text-wrap: balance; }
  .ez-ed .fin-txt { font-size: 15px; line-height: 1.75; color: rgba(255,255,255,0.75); margin-bottom: 24px; max-width: 480px; }
  .ez-ed .fin-alert {
    display: inline-flex; align-items: center; gap: 8px;
    background: rgba(226,52,52,0.18);
    border: 1px solid rgba(226,52,52,0.4);
    padding: 10px 16px; border-radius: 100px;
    margin-bottom: 28px;
    font-size: 12px; font-weight: 700;
    color: #FFB8B8; letter-spacing: 0.5px;
  }
  .ez-ed .fin-btn {
    display: inline-flex; align-items: center; gap: 12px;
    font-size: 13px; letter-spacing: 0.14em;
    text-transform: uppercase; font-weight: 800;
    color: var(--ink); background: var(--paper);
    padding: 16px 28px; text-decoration: none;
    transition: transform 0.15s;
  }
  .ez-ed .fin-btn:hover { transform: translateX(4px); }
  .ez-ed .fin-btn::after { content: '→'; }

  @media (max-width: 640px) {
    .ez-ed .hero { padding: 48px 24px 48px !important; }
    .ez-ed .body { padding: 40px 24px 20px; font-size: 16px; }
    .ez-ed .notice { margin-left: 24px; margin-right: 24px; padding: 16px 18px; }
    .ez-ed .chapter { padding: 24px 24px 0; margin-top: 48px; gap: 14px; }
    .ez-ed .chapter-num { font-size: 40px; }
    .ez-ed .fig, .ez-ed .mgn-note { padding-left: 24px; padding-right: 24px; }
    .ez-ed .fin { padding: 32px 24px; margin-left: 24px; margin-right: 24px; }
  }
`;

export default async function ShootingGuidePreview() {
  // 로그인 상태 조회 (본문은 로그인 없어도 노출)
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  let deadlineIso: string | null = null;
  let expired = false;
  let displayName: string | null = null;

  if (user) {
    displayName = user.email?.split('@')[0] ?? null;

    // 첫 접근 시점 조회 or 저장 (같은 slug 로 /preview 페이지랑 카운트 공유)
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
      const now = new Date();
      await admin.from('preview_access').insert({
        user_id: user.id,
        product_slug: PRODUCT_SLUG,
        first_viewed_at: now.toISOString(),
      });
      firstViewedAt = now;
    }

    const deadline = new Date(firstViewedAt.getTime() + PREVIEW_DAYS * 24 * 60 * 60 * 1000);
    expired = Date.now() > deadline.getTime();
    deadlineIso = deadline.toISOString();
  }

  return (
    <div className="ez-ed">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      {/* Countdown 제거 · 개인별 3일은 VideoGate 안에서 처리 */}
      <>
        {/* Topbar */}
        <header className="topbar">
          <Link href="/" className="topbar-brand">EAZY / Field Notes</Link>
          <div className="topbar-meta">Vol. <strong>03</strong> · Issued <strong>2026.07.15</strong> · <strong>3-Day Preview</strong></div>
        </header>

        {/* Hero */}
        <section className="hero">
          <div className="hero-inner">
            <div className="hero-tag">
              <span aria-hidden="true">⏰</span>
              3-DAY LIMITED PREVIEW
            </div>
            <div className="hero-kicker">Reels Shooting · No Skill Needed</div>
            <h1>
              릴스 촬영,<br />
              뭘 찍어야 할지<br />
              모르겠다면
            </h1>
            <p className="hero-dek">
              이 <span style={{ color: '#FFE082', fontWeight: 800 }}>7장면</span>부터 확보하세요.
              20페이지 촬영 가이드북 중 핵심 발췌 · <strong style={{ color: '#FFE082' }}>단 3일만 공개합니다.</strong>
            </p>
            <div className="hero-meta">
              <span>Written by <strong>정지은</strong></span>
              <span className="dot"></span>
              <span>Field Notes · No. 03</span>
            </div>
          </div>
        </section>

        {/* Video Gate · 5강 영상 임베드 (로그인 필수 · 3일 카운트) */}
        <VideoGate
          userId={user?.id ?? null}
          displayName={displayName}
          deadline={deadlineIso}
          expired={expired}
        />

        {/* Intro · Section 1 */}
        <article className="body">
          <p>
            원장님, 저 진짜 이 얘기 자주 들어요.
          </p>
          <p>
            &ldquo;릴스를 만들려고 하면 뭐부터 찍어야 할지 모르겠어요&rdquo; 라고요.
          </p>
          <p>
            근데 편집이 어려운 게 아니에요. <strong>사실은 촬영 버튼 누르기 전이 제일 막막해요.</strong>
          </p>
          <blockquote style={{
            margin: '32px 0', padding: '20px 24px',
            borderLeft: '2px solid var(--accent)',
            fontSize: '15.5px', lineHeight: 1.85,
            color: 'var(--ink-2)', fontStyle: 'italic',
          }}>
            &ldquo;도대체 뭘 찍어야 하지?&rdquo;<br />
            &ldquo;찍긴 찍었는데 왜 아마추어 같지?&rdquo;<br />
            &ldquo;시술 장면은 많은데 정작 릴스로 쓸 게 없네?&rdquo;
          </blockquote>
          <p>
            저도 처음엔 그랬어요. 원장님도 이런 적 있으시죠?
          </p>
          <p>
            영상 촬영을 따로 배운 것도 아니고, 손님 응대하면서 촬영까지 챙기려니 매번 비슷한 시술 장면만 찍게 되잖아요.
          </p>
          <p>
            그래서 릴스에는 늘 <strong>손 움직이는 장면, 시술 중인 장면, 비포·애프터 사진</strong> 이 세 가지만 계속 올라가요.
          </p>
          <p>
            근데 릴스는 <span className="hl">우리 매장을 처음 보는 사람한테 장면 하나로 매장 정보를 전달하는 것</span>이거든요.
          </p>
          <p>
            손님이 그냥 시술 기술만 보고 예약하는 게 아니에요.
          </p>
          <p>
            매장 분위기, 상담하는 모습, 원장님의 태도, 시술 진행 과정, 완성된 결과까지 다 보면서 마음속으로
          </p>
          <p>
            <span className="hl">&ldquo;여기면 나도 한번 가볼까?&rdquo;</span>
          </p>
          <p>
            이 판단을 하는 거예요.
          </p>
          <p>
            그러니까 릴스 잘 만들려면 편집보다 먼저 <strong>&lsquo;뭘 찍을지&rsquo;부터 정해야 해요.</strong>
          </p>
        </article>

        {/* Section 2 · 같은 매장인데도 영상이 달라 보이는 이유 */}
        <div className="chapter">
          <div className="chapter-num">§</div>
          <div className="chapter-body">
            <div className="chapter-lab">Field Insight</div>
            <div className="chapter-title">같은 매장인데도 영상이 달라 보이는 이유</div>
          </div>
        </div>

        <article className="body">
          <p>
            제가 방문 코칭 다니면서 원장님 매장 가면 <strong>제일 먼저 잡아드리는 게 촬영</strong>이에요.
          </p>
          <p>
            근데 절대 카메라 새로 사라, 조명 사라 이런 말 안 해요.
          </p>
          <p>
            지금 원장님이 갖고 계신 폰 하나로도 <strong>카메라 높이, 각도, 조명 방향, 촬영 순서, 화면에 뭘 넣고 뭘 뺄지</strong> 이 기본만 잡아드리면 영상이 진짜 확 달라져요.
          </p>
          <p>
            <span className="hl">같은 원장님, 같은 시술, 같은 매장인데도요.</span>
          </p>
          <p>
            아무 구도 없이 찍으면 그냥 기록용 영상처럼 보이고, 의도 갖고 찍으면 매장의 분위기랑 전문성이 그대로 전달돼요.
          </p>
          <p>
            그러니까 릴스가 촌스럽게 나오는 건 원장님이 영상에 소질이 없어서가 아니에요.
          </p>
          <p>
            그냥 <strong>&lsquo;뭘, 어떤 각도로, 어떤 순서로&rsquo; 찍어야 하는지 배운 적이 없어서</strong> 그런 거예요. 진짜예요.
          </p>
        </article>

        {/* Notice · 부록 소개 */}
        <div className="notice">
          <p>
            <strong>📕 이건 릴스 강의 부록으로 드리는 &lsquo;20페이지 촬영 가이드북&rsquo;의 일부예요.</strong><br />
            전체에는 촬영 준비 · 기본 구도 · 반드시 찍어야 할 장면 · 앵글 · 손님 동선 · 시술 중 세부 컷 · 혼자 촬영 방법 · 최종 체크리스트까지 다 담겨 있어요. 오늘은 원장님들이 진짜 급하게 쓰실 수 있는 <strong>핵심 5개</strong>만 보여드릴게요!
          </p>
        </div>

        {/* CHAPTER 01 · Composition */}
        <div className="chapter">
          <div className="chapter-num">01</div>
          <div className="chapter-body">
            <div className="chapter-lab">Composition · 왜 구도인가</div>
            <div className="chapter-title">구도 하나로<br />프로 vs 기록용이 갈립니다</div>
          </div>
        </div>

        <div className="fig">
          <div className="fig-frame">
            <img src="/insights/shooting-guide-preview/page-01-why-composition.png" alt="왜 구도가 중요한가 · 가이드북 페이지" loading="lazy" />
          </div>
          <div className="fig-cap">
            <span>Composition · 가이드북 발췌</span>
            <span className="fig-cap-tag">Page 01 / 20</span>
          </div>
        </div>

        <article className="body">
          <p>
            손님은 원장님이 뭐로 찍었는지 카메라 신경 안 써요. 진짜예요.
          </p>
          <p>
            근데 <strong>영상이 안정적인지, 매장이 깔끔한지, 시술 장면이 믿음직한지</strong> 이건 진짜 3초만에 느껴요.
          </p>
          <p>
            화면 기울어져 있거나, 손님 얼굴이 이상하게 잘려있거나, 배경에 도구랑 잡동사니가 다 보이면요. <strong>실력이랑 상관없이</strong> 영상 자체가 급조한 것처럼 보여요.
          </p>
          <p>
            반대로 화면에 뭘 넣고 뭘 뺄지 정하고 손님이랑 원장님이 자연스럽게 나오게만 잡아도, 같은 장면인데 훨씬 전문적으로 보여요.
          </p>
          <p>
            구도는 예쁘게 찍는 기술이 아니에요. <span className="hl">&lsquo;손님한테 뭘 보여줄 건지 정하는 과정&rsquo;</span> 이거예요.
          </p>
        </article>

        <div className="mgn-note">
          <div className="mgn-note-inner">
            <div className="mgn-note-tag">촬영 전에 이것만 체크!</div>
            <p className="mgn-note-txt" style={{ fontStyle: 'normal', color: 'var(--ink)' }}>
              □ 화면 수평 맞았어요?<br />
              □ 손님 얼굴이나 몸이 이상하게 잘리진 않았어요?<br />
              □ 화면에 잡동사니 안 보여요?<br />
              □ 진짜 보여주고 싶은 게 화면 가운데 있어요?<br />
              □ 원장님 손이랑 시술 부위 안 가려요?
            </p>
          </div>
        </div>

        {/* CHAPTER 02 · Three Shots */}
        <div className="chapter">
          <div className="chapter-num">02</div>
          <div className="chapter-body">
            <div className="chapter-lab">Three Shots · 기본 구도 3가지</div>
            <div className="chapter-title">버스트 · 클로즈업 · 와이드<br />이 세 가지만 기억하세요</div>
          </div>
        </div>

        <div className="fig">
          <div className="fig-frame">
            <img src="/insights/shooting-guide-preview/page-02-three-shots.png" alt="릴스 기본 구도 3가지 · 가이드북 페이지" loading="lazy" />
          </div>
          <div className="fig-cap">
            <span>Three Shots · 가이드북 발췌</span>
            <span className="fig-cap-tag">Page 02 / 20</span>
          </div>
        </div>

        <article className="body">
          <p>
            촬영 구도 수십 가지 외울 필요 하나도 없어요. 뷰티샵은 딱 <strong>세 가지</strong>면 다 돼요.
          </p>
          <p>
            <strong>1. 버스트 숏</strong> — 가슴부터 머리까지 나오게 찍는 구도예요. 원장님이 카메라 보고 설명하거나, 손님이랑 상담하는 장면, 시술 전 주의사항 알려주는 장면에 딱이에요. 표정이랑 손동작이 다 보여서 뭔가 설명하는 릴스에 진짜 좋아요.
          </p>
          <p>
            <strong>2. 클로즈업</strong> — 눈썹, 피부, 속눈썹, 손, 도구 이런 걸 확 당겨서 보여주는 구도. 시술 전 디자인 잡을 때, 손이 정교하게 움직일 때, 시술 후 결과 보여줄 때 딱이에요. 근데 클로즈업만 계속 이어지면 답답해요. <span className="hl">꼭 버스트나 와이드랑 섞어야 해요.</span>
          </p>
          <p>
            <strong>3. 와이드 숏</strong> — 사람만이 아니라 매장 공간이랑 동선까지 다 보여주는 구도. 손님이 문 열고 들어오는 모습, 베드로 이동하는 모습, 매장 분위기, 시술 후 배웅까지. 와이드 넣으면 <strong>브이로그 감성</strong> 확 살아나요.
          </p>
        </article>

        <div className="mgn-note">
          <div className="mgn-note-inner">
            <div className="mgn-note-tag">이렇게 조합하면 완벽!</div>
            <p className="mgn-note-txt" style={{ fontStyle: 'normal', color: 'var(--ink)' }}>
              · 원장님 설명 장면 → <strong>버스트</strong><br />
              · 시술 디테일 → <strong>클로즈업</strong><br />
              · 매장 분위기랑 손님 동선 → <strong>와이드</strong>
            </p>
          </div>
        </div>

        {/* CHAPTER 03 · Seven Scenes */}
        <div className="chapter">
          <div className="chapter-num">03</div>
          <div className="chapter-body">
            <div className="chapter-lab">Seven Scenes · 촬영해야 할 장면</div>
            <div className="chapter-title">고객 한 명이 방문했을 때<br />반드시 확보해야 하는 7가지 장면</div>
          </div>
        </div>

        <div className="fig">
          <div className="fig-frame">
            <img src="/insights/shooting-guide-preview/page-03-seven-scenes.png" alt="촬영해야 할 7가지 장면 · 가이드북 페이지" loading="lazy" />
          </div>
          <div className="fig-cap">
            <span>Seven Scenes · 가이드북 발췌</span>
            <span className="fig-cap-tag">Page 03 / 20</span>
          </div>
        </div>

        <article className="body">
          <p>
            원장님들이 진짜 많이 하는 실수. <strong>시술 장면만 계속 길게 찍는 거예요.</strong>
          </p>
          <p>
            근데 손님이 궁금한 건 시술하는 손 하나가 아니에요. <strong>&lsquo;내가 이 매장에 가면 어떤 경험을 하게 될까?&rsquo;</strong> 이걸 궁금해해요.
          </p>
          <p>
            그래서 손님 한 명이 왔을 때 이 7가지 장면을 <span className="hl">순서대로 다 찍어두세요.</span> 이거 하나만 잘해도 릴스 걱정 진짜 없어져요.
          </p>
        </article>

        <div className="mgn-note">
          <div className="mgn-note-inner">
            <div className="mgn-note-tag">이 7장면 · 순서대로 찍기</div>
            <p className="mgn-note-txt" style={{ fontStyle: 'normal', color: 'var(--ink)', lineHeight: 2 }}>
              <strong>1. 고객 맞이</strong> · 문 열림 · 인사 · 안내<br />
              <strong>2. 상담</strong> · 고민 듣기 · 상담지 · 거울 설명<br />
              <strong>3. 디자인</strong> · 시술 부위 · 도구 · 디자인 보여주기<br />
              <strong>4. 시술</strong> · 도구 준비 · 손 움직임 · 집중 표정 · 클로즈업<br />
              <strong>5. 거울 확인</strong> · 거울 건네기 · 결과 확인 · 자연 반응<br />
              <strong>6. 비포·애프터</strong> · 전후 좌우 비교 · 얼굴 전체 변화<br />
              <strong>7. 배웅</strong> · 관리 안내 · 나가는 모습 · 인사
            </p>
          </div>
        </div>

        <article className="body">
          <p>
            그리고 이 7장면 <strong>정면 딱 한 번만 찍지 마세요.</strong> 가능하면 정면·측면·가까이·멀리 다 다르게 찍어두세요.
          </p>
          <p>
            그래야 손님 한 명 왔을 때 찍은 걸로 릴스 <span className="hl">한 편이 아니라 여러 편</span> 만들 수 있어요. 같은 촬영본으로도 이런 것들 다 나와요.
          </p>
          <ul style={{ marginLeft: 18, marginBottom: 24, color: 'var(--ink)', lineHeight: 2 }}>
            <li>우리 매장 방문 과정 릴스</li>
            <li>상담 꼼꼼하게 하는 이유 릴스</li>
            <li>시술 전 디자인 과정 릴스</li>
            <li>손님이 결과 확인하는 순간 릴스</li>
            <li>비포·애프터 릴스</li>
            <li>원장님 하루 브이로그</li>
          </ul>
          <p>
            중요한 건 많이 찍는 게 아니에요. <strong>&lsquo;나중에 여러 콘텐츠로 쓸 수 있게&rsquo; 의도 갖고 찍는 것</strong>이 진짜 핵심이에요.
          </p>
        </article>

        {/* CHAPTER 04 · Final Check */}
        <div className="chapter">
          <div className="chapter-num">04</div>
          <div className="chapter-body">
            <div className="chapter-lab">Final Check · 촬영 전 체크리스트</div>
            <div className="chapter-title">촬영 버튼을 누르기 전<br />이 6가지만 확인하세요</div>
          </div>
        </div>

        <div className="fig">
          <div className="fig-frame">
            <img src="/insights/shooting-guide-preview/page-04-final-check.png" alt="촬영 전 최종 세팅 체크 · 가이드북 페이지" loading="lazy" />
          </div>
          <div className="fig-cap">
            <span>Final Check · 가이드북 발췌</span>
            <span className="fig-cap-tag">Page 04 / 20</span>
          </div>
        </div>

        <article className="body">
          <p>
            촬영 다 끝나고 영상 보다가 이런 적 있으시죠?
          </p>
          <blockquote style={{
            margin: '20px 0 28px', padding: '18px 22px',
            borderLeft: '2px solid var(--accent)',
            fontSize: '15px', lineHeight: 1.85,
            color: 'var(--ink-2)', fontStyle: 'italic',
          }}>
            &ldquo;배경에 저게 왜 나왔지?&rdquo;<br />
            &ldquo;조명이 왜 이렇게 어둡지?&rdquo;<br />
            &ldquo;내 목소리가 안 들리네?&rdquo;<br />
            &ldquo;시술 부위가 손에 다 가렸어...&rdquo;
          </blockquote>
          <p>
            근데 손님 이미 갔잖아요. 같은 장면 다시 못 찍어요. 진짜 아까워요.
          </p>
          <p>
            그래서 저는 촬영 시작 전에 <strong>딱 1분</strong>이라도 이 6가지 확인하는 습관 만드시라고 해요.
          </p>
        </article>

        <div className="mgn-note">
          <div className="mgn-note-inner">
            <div className="mgn-note-tag">촬영 전 1분 · 6가지 체크</div>
            <p className="mgn-note-txt" style={{ fontStyle: 'normal', color: 'var(--ink)', lineHeight: 2 }}>
              <strong>1. 카메라</strong> · 렌즈 한 번 닦기 · 세로화면 · 수평 · 잘림 없음<br />
              <strong>2. 조명</strong> · 얼굴에 그림자 없나 · 창문 등지진 않았나 · 색이 노란지 파란지<br />
              <strong>3. 배경</strong> · 쓰레기통·전선·개인 물건 다 치웠나 · 베드·수건 정돈<br />
              <strong>4. 음성</strong> · 음악 볼륨 · 기계 소음 · 목소리 잘 들리나<br />
              <strong>5. 동선</strong> · 손님 어디로 들어와서 나가나 · 카메라 안 가려지나<br />
              <strong>6. 본인</strong> · 앞머리·옷·명찰 정돈 · 표정 · 자연스러운 움직임
            </p>
          </div>
        </div>

        <article className="body">
          <p>
            이 6가지만 미리 잡아도 <span className="hl">&ldquo;아... 다시 찍을 걸&rdquo;</span> 이런 후회 진짜 확 줄어요.
          </p>
        </article>

        {/* CHAPTER 05 · Setup */}
        <div className="chapter">
          <div className="chapter-num">05</div>
          <div className="chapter-body">
            <div className="chapter-lab">Setup · 촬영 세팅 꿀팁</div>
            <div className="chapter-title">최소 장비 5개<br />아이폰 하나로도 충분해요</div>
          </div>
        </div>

        <div className="fig">
          <div className="fig-frame">
            <img src="/insights/shooting-guide-preview/page-05-setup-tips.png" alt="촬영 세팅 꿀팁 · 가이드북 페이지" loading="lazy" />
          </div>
          <div className="fig-cap">
            <span>Setup · 가이드북 발췌</span>
            <span className="fig-cap-tag">Page 05 / 20</span>
          </div>
        </div>

        <article className="body">
          <p>
            새 카메라 사지 마세요. 비싼 조명도 필요 없어요. <strong>지금 원장님 매장에 있는 걸로 그냥 시작하시면 돼요.</strong>
          </p>
          <p>
            그리고 앵글별로 어떤 느낌 나는지도 정리해 뒀어요. <strong>눈높이는 친근함</strong>, 살짝 위 <strong>하이앵글은 셀카 감성</strong>, 살짝 아래 <strong>로우앵글은 전문가 이미지</strong>, 위에서 아래 <strong>탑뷰는 시술 장면 촬영용</strong>이에요.
          </p>
          <p>
            원장님이 어떤 릴스 찍고 싶은지에 따라 앵글 하나만 바꿔도 <span className="hl">진짜 다르게 나와요.</span>
          </p>
        </article>

        {/* Closing · 원장님 마지막 문단 */}
        <div className="chapter">
          <div className="chapter-num">§</div>
          <div className="chapter-body">
            <div className="chapter-lab">Closing</div>
            <div className="chapter-title">촬영 장면이 많아도<br />예약되는 릴스가 자동으로 만들어지진 않아요</div>
          </div>
        </div>

        <article className="body">
          <p>
            근데 원장님, <strong>좋은 장면 확보하는 건 릴스의 첫 단계</strong>일 뿐이에요.
          </p>
          <p>
            찍어놓은 장면 그냥 예쁘게 이어 붙인다고 해서 예약으로 연결되는 게 아니거든요.
          </p>
          <p>
            손님이 영상 멈춰보게 만드는 <strong>첫 문장</strong>, 손님이 &lsquo;내 얘기네&rsquo; 하고 공감하게 만드는 <strong>문제 제시</strong>, 왜 이 매장이어야 하는지 <strong>선택 이유</strong>, 그리고 예약·문의로 이어지는 <strong>마지막 문장</strong>까지. 이 흐름이 <span className="hl">하나로 연결돼야 진짜 매출</span>이 나요.
          </p>
          <p>
            그래서 이 촬영 가이드북에서는 <strong>&lsquo;뭘 찍을지&rsquo;</strong>까지만 알려드려요.
          </p>
          <p>
            그리고 릴스 전자강의에서는요.
          </p>
          <ul style={{ marginLeft: 18, marginBottom: 24, color: 'var(--ink)', lineHeight: 2 }}>
            <li>어떤 장면을 먼저 보여줄지</li>
            <li>영상 첫 문장을 어떻게 시작할지</li>
            <li>손님 고민을 어떤 말로 꺼낼지</li>
            <li>시술 장면을 어떻게 &lsquo;팔리는&rsquo; 콘텐츠로 바꿀지</li>
            <li>조회수만 나오는 게 아니라 문의까지 이어지는 방법</li>
            <li>CTA를 어디에, 어떻게 넣을지</li>
          </ul>
          <p>
            이런 걸 하나씩 다 알려드려요.
          </p>
          <p>
            촬영을 잘하는 게 목표가 아니에요. <strong>찍어놓은 걸로 손님이 원장님 매장을 발견하고, 믿고, 예약하게 만드는 것</strong>이 진짜 목표예요.
          </p>
        </article>

        {/* Final Closing */}
        <div className="pullq" style={{ maxWidth: 720, margin: '48px auto', padding: '32px 40px', textAlign: 'center' }}>
          <p style={{
            fontSize: 'clamp(20px, 3vw, 26px)',
            fontWeight: 800, lineHeight: 1.4,
            letterSpacing: '-0.02em', color: 'var(--ink)',
            textWrap: 'balance',
          }}>
            릴스는 <span style={{ color: 'var(--accent)' }}>많이 찍는 사람</span>이 아니라<br />
            <span style={{ color: 'var(--accent)' }}>필요한 장면을 알고 찍는 사람</span>이<br />
            꾸준히 만들 수 있습니다.
          </p>
        </div>

        <article className="body">
          <p>
            원장님, 매번 릴스 만들 때마다 새 아이디어 짜내지 마세요. 진짜 지쳐요.
          </p>
          <p>
            손님 한 명 왔을 때 필요한 장면을 순서대로 다 찍어두면요. 그건 하루 쓰고 끝나는 영상이 아니라 <span className="hl">여러 개 콘텐츠로 계속 우려낼 수 있는 자산</span>이 돼요.
          </p>
          <p>
            오늘부터는 시술 장면 하나만 길게 찍지 마시고, <strong>고객 맞이부터 상담·디자인·시술·결과 확인·배웅까지 전체 경험</strong>을 다 찍어보세요.
          </p>
          <p>
            그러면 <span className="hl">&lsquo;오늘 뭐 찍지?&rsquo;</span> 고민하는 시간 확 줄어요. 대신 원장님 매장이랑 실력 보여줄 수 있는 콘텐츠는 계속 쌓여요. 진짜예요!
          </p>
        </article>

        {/* End */}
        <div className="end">
          <div className="end-txt">End of 3-Day Preview</div>
        </div>

        {/* Fin CTA · 유료강의로 */}
        <div className="fin">
          <div className="fin-kicker">Continued · Reels Class</div>
          <h2 className="fin-title">
            좋은 장면만 확보한다고<br />
            <span style={{ color: '#FFE082' }}>예약이 자동으로 생기진 않아요</span>
          </h2>
          <p className="fin-txt">
            첫 문장, 대사, 콘텐츠 흐름, 예약 연결 구조까지.
            <strong style={{ color: '#fff' }}> 시술 영상을 예약 콘텐츠로 바꾸는 전체 구조</strong>는
            릴스 강의 8강에 다 담겨 있어요.
          </p>

          <div className="fin-alert">
            <span aria-hidden="true">⏰</span>
            <span>위 5강 영상은 로그인 후 <strong style={{ color: '#fff' }}>단 3일</strong>만 열려 있어요</span>
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <Link href="/products/reels-class" className="fin-btn">시술 영상을 예약 콘텐츠로 바꾸는 전체 구조 보기</Link>
          </div>
        </div>
      </>
    </div>
  );
}
