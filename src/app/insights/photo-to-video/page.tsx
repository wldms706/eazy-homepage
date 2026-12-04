import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '모델이 없어도 사진 한 장으로 릴스 만드는 AI 활용법 | EAZY Field Notes',
  description: '클로드 × 힉스필드로 뷰티샵 시술 사진을 자연스러운 영상으로. 모델 없이 원장님 매장에서 바로 쓰는 프롬프트 전문 공개.',
  alternates: { canonical: 'https://www.jjeen-eazy.com/insights/photo-to-video' },
  openGraph: {
    title: '모델이 없어도 사진 한 장으로 릴스 만드는 AI 활용법',
    description: 'EAZY Field Notes · Vol. 02',
    type: 'article',
  },
};

const CSS = `
  .ez-ed {
    --paper: #FEFEFC;
    --paper-2: #F6F5F0;
    --ink: #131211;
    --ink-2: rgba(19,18,17,0.62);
    --ink-3: rgba(19,18,17,0.32);
    --hair: rgba(19,18,17,0.10);
    --line: rgba(19,18,17,0.65);
    --accent: #2A5FFF;
    --accent-soft: #E6EEFF;
    --highlight: #FFF4B8;
    --code-bg: #F2F0EA;

    background: var(--paper);
    color: var(--ink);
    font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    line-height: 1.85;
    letter-spacing: -0.01em;
    -webkit-font-smoothing: antialiased;
    font-size: 16px;
    word-break: keep-all;
    min-height: 100vh;
  }

  /* 다크모드 대응 */
  @media (prefers-color-scheme: dark) {
    .ez-ed {
      --paper: #131211;
      --paper-2: #1D1B18;
      --ink: #F0EDE3;
      --ink-2: rgba(240,237,227,0.62);
      --ink-3: rgba(240,237,227,0.32);
      --hair: rgba(240,237,227,0.10);
      --line: rgba(240,237,227,0.65);
      --accent: #7EA3FF;
      --accent-soft: rgba(126,163,255,0.16);
      --highlight: rgba(255,244,184,0.24);
      --code-bg: #24211E;
    }
  }
  :root[data-theme="light"] .ez-ed {
    --paper: #FEFEFC; --paper-2: #F6F5F0;
    --ink: #131211; --ink-2: rgba(19,18,17,0.62); --ink-3: rgba(19,18,17,0.32);
    --hair: rgba(19,18,17,0.10); --line: rgba(19,18,17,0.65);
    --accent: #2A5FFF; --accent-soft: #E6EEFF; --highlight: #FFF4B8;
    --code-bg: #F2F0EA;
  }
  :root[data-theme="dark"] .ez-ed {
    --paper: #131211; --paper-2: #1D1B18;
    --ink: #F0EDE3; --ink-2: rgba(240,237,227,0.62); --ink-3: rgba(240,237,227,0.32);
    --hair: rgba(240,237,227,0.10); --line: rgba(240,237,227,0.65);
    --accent: #7EA3FF; --accent-soft: rgba(126,163,255,0.16); --highlight: rgba(255,244,184,0.24);
    --code-bg: #24211E;
  }
  .ez-ed *, .ez-ed *::before, .ez-ed *::after { box-sizing: border-box; margin: 0; padding: 0; }

  .ez-ed .topbar {
    max-width: 1120px; margin: 0 auto;
    padding: 32px 40px 20px;
    display: flex; justify-content: space-between; align-items: baseline;
    gap: 24px; flex-wrap: wrap;
  }
  .ez-ed .topbar-brand { font-size: 15px; font-weight: 800; letter-spacing: 0.14em; color: var(--ink); text-decoration: none; }
  .ez-ed .topbar-meta { font-size: 10px; letter-spacing: 0.2em; color: var(--ink-3); text-transform: uppercase; font-weight: 600; }
  .ez-ed .topbar-meta strong { color: var(--ink); font-weight: 700; }

  /* Hero · 다크 배경 + 흰 텍스트 (매거진 커버 스타일 · 라이트/다크 모드 무관) */
  /* !important · globals.css의 .hero / .hero-inner 전역 flex 스타일 차단 */
  .ez-ed .hero {
    display: block !important;
    width: 100% !important;
    background: #0E0E0E !important;
    color: #FFFFFF !important;
    padding: 100px 40px 80px !important;
    margin: 0 !important;
    overflow: visible !important;
  }
  .ez-ed .hero-inner {
    display: block !important;
    max-width: 720px !important;
    width: 100% !important;
    margin: 0 auto !important;
    padding: 0 !important;
    gap: 0 !important;
  }
  .ez-ed .hero h1 { display: block !important; width: 100% !important; flex: none !important; }
  .ez-ed .hero-dek { display: block !important; width: 100% !important; flex: none !important; }
  .ez-ed .hero-foot { display: flex !important; width: 100% !important; flex: none !important; }
  .ez-ed .hero-kicker { display: inline-flex !important; width: auto !important; flex: none !important; }
  .ez-ed .hero-kicker {
    display: inline-flex; align-items: center; gap: 10px;
    font-size: 11px; letter-spacing: 0.24em; text-transform: uppercase;
    font-weight: 700; color: #7EA3FF; margin-bottom: 32px;
  }
  .ez-ed .hero-kicker::before { content: ''; display: inline-block; width: 24px; height: 1px; background: #7EA3FF; }
  .ez-ed .hero h1 {
    font-size: clamp(30px, 5vw, 48px);
    font-weight: 800; line-height: 1.22;
    letter-spacing: -0.03em;
    color: #FFFFFF;
    margin-bottom: 24px;
    text-wrap: balance;
  }
  .ez-ed .hero h1 .accent-blue { color: #7EA3FF; }
  .ez-ed .hero-dek {
    font-size: 18px; line-height: 1.65;
    color: rgba(255,255,255,0.72); max-width: 580px;
  }
  .ez-ed .hero-foot {
    display: flex; gap: 14px; align-items: center;
    margin-top: 44px;
    font-size: 11px; letter-spacing: 0.14em;
    text-transform: uppercase; color: rgba(255,255,255,0.4);
    font-weight: 600; flex-wrap: wrap;
  }
  .ez-ed .hero-foot strong { color: #FFFFFF; font-weight: 700; }
  .ez-ed .hero-foot .dot { width: 3px; height: 3px; background: rgba(255,255,255,0.4); border-radius: 50%; }

  .ez-ed .body {
    max-width: 720px; margin: 0 auto;
    padding: 56px 40px 24px;
    font-size: 17px; line-height: 1.85;
  }
  .ez-ed .body p { margin-bottom: 24px; }
  .ez-ed .body strong { font-weight: 700; color: var(--ink); }
  .ez-ed .body a { color: var(--accent); }

  .ez-ed .hl {
    background: linear-gradient(180deg, transparent 60%, var(--highlight) 60%, var(--highlight) 90%, transparent 90%);
    padding: 0 3px; font-weight: 700;
  }

  /* Tool box · 사용 도구 */
  .ez-ed .tools {
    max-width: 720px; margin: 24px auto 0;
    padding: 24px 40px;
    background: var(--paper-2);
    display: grid; grid-template-columns: 1fr 1fr;
    gap: 20px;
  }
  .ez-ed .tools-item { padding: 0; }
  .ez-ed .tools-lab { font-size: 10px; font-weight: 700; letter-spacing: 0.2em; color: var(--ink-3); text-transform: uppercase; margin-bottom: 6px; }
  .ez-ed .tools-val { font-size: 15px; font-weight: 800; color: var(--ink); letter-spacing: -0.01em; }
  .ez-ed .tools-note { font-size: 12px; color: var(--ink-2); margin-top: 2px; }
  @media (max-width: 640px) { .ez-ed .tools { grid-template-columns: 1fr; padding: 20px; } }

  /* Notion Link */
  .ez-ed .notion-link {
    max-width: 720px; margin: 12px auto 0;
    padding: 0 40px;
  }
  .ez-ed .notion-link-a {
    display: flex; align-items: center; gap: 18px;
    padding: 20px 22px;
    background: var(--paper);
    border: 1px solid var(--line);
    text-decoration: none;
    color: var(--ink);
    transition: background 0.15s, transform 0.15s;
  }
  .ez-ed .notion-link-a:hover {
    background: var(--paper-2);
    transform: translateY(-1px);
  }
  .ez-ed .notion-link-icon {
    font-size: 24px; flex-shrink: 0;
    opacity: 0.9;
  }
  .ez-ed .notion-link-body { flex: 1; min-width: 0; }
  .ez-ed .notion-link-lab {
    font-size: 10px; font-weight: 700; letter-spacing: 0.2em;
    text-transform: uppercase; color: var(--accent);
    margin-bottom: 4px;
  }
  .ez-ed .notion-link-tit {
    font-size: 15px; font-weight: 800; color: var(--ink);
    letter-spacing: -0.01em; margin-bottom: 2px;
  }
  .ez-ed .notion-link-desc {
    font-size: 13px; color: var(--ink-2); line-height: 1.55;
  }
  .ez-ed .notion-link-arrow {
    font-size: 18px; color: var(--accent);
    flex-shrink: 0; font-weight: 700;
    transition: transform 0.15s;
  }
  .ez-ed .notion-link-a:hover .notion-link-arrow { transform: translateX(4px); }
  @media (max-width: 640px) {
    .ez-ed .notion-link { padding: 0 24px; }
    .ez-ed .notion-link-a { padding: 18px; gap: 14px; }
    .ez-ed .notion-link-tit { font-size: 14px; }
  }

  /* Chapter */
  .ez-ed .chapter {
    max-width: 720px; margin: 88px auto 32px;
    padding: 40px 40px 0;
    display: flex; align-items: baseline; gap: 20px;
    border-top: 1px solid var(--line);
  }
  .ez-ed .chapter-num {
    font-size: 64px; font-weight: 800; line-height: 1;
    color: var(--accent); letter-spacing: -0.05em;
    font-variant-numeric: tabular-nums;
  }
  .ez-ed .chapter-body { flex: 1; padding-top: 8px; }
  .ez-ed .chapter-lab { font-size: 10px; letter-spacing: 0.24em; text-transform: uppercase; color: var(--ink-3); font-weight: 700; margin-bottom: 6px; }
  .ez-ed .chapter-title { font-size: clamp(22px, 3.5vw, 30px); font-weight: 800; line-height: 1.28; letter-spacing: -0.02em; color: var(--ink); text-wrap: balance; }

  /* Image · 이미지 placeholder */
  .ez-ed .fig {
    max-width: 720px; margin: 32px auto;
    padding: 0 40px;
  }
  .ez-ed .fig-frame {
    background: var(--paper-2);
    border: 1px solid var(--hair);
    aspect-ratio: 4/3;
    display: flex; align-items: center; justify-content: center;
    color: var(--ink-3); font-size: 12px; letter-spacing: 0.2em;
    text-transform: uppercase; font-weight: 700;
    overflow: hidden;
  }
  .ez-ed .fig-frame img, .ez-ed .fig-frame video {
    width: 100%; height: 100%; object-fit: cover; display: block;
  }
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

  /* Prompt block · 프롬프트 코드 */
  .ez-ed .prompt {
    max-width: 720px; margin: 32px auto;
    padding: 0 40px;
  }
  .ez-ed .prompt-lab {
    font-size: 10px; letter-spacing: 0.24em;
    text-transform: uppercase; color: var(--accent);
    font-weight: 700; margin-bottom: 8px;
    display: flex; align-items: center; gap: 10px;
  }
  .ez-ed .prompt-lab::after { content: ''; flex: 1; height: 1px; background: var(--hair); }
  .ez-ed .prompt-block {
    background: var(--code-bg);
    padding: 20px 22px;
    font-family: 'JetBrains Mono', 'SF Mono', 'Nanum Gothic Coding', monospace;
    font-size: 13.5px; line-height: 1.75;
    color: var(--ink);
    white-space: pre-wrap;
    word-break: break-word;
    border-left: 3px solid var(--accent);
  }
  .ez-ed .prompt-block.en {
    color: var(--ink-2);
    margin-top: 10px;
    border-left-color: var(--ink-3);
  }

  /* Note · 원장님 코멘트 */
  .ez-ed .mgn-note {
    max-width: 720px; margin: 32px auto;
    padding: 0 40px;
  }
  .ez-ed .mgn-note-inner {
    padding-left: 20px;
    border-left: 2px solid var(--accent);
  }
  .ez-ed .mgn-note-tag {
    font-size: 10px; letter-spacing: 0.2em;
    text-transform: uppercase; color: var(--accent);
    font-weight: 800; margin-bottom: 8px;
  }
  .ez-ed .mgn-note-txt {
    font-size: 15.5px; line-height: 1.7;
    color: var(--ink); font-style: italic;
  }

  /* Pull quote */
  .ez-ed .pullq {
    max-width: 720px; margin: 56px auto;
    padding: 32px 40px; text-align: center;
  }
  .ez-ed .pullq-txt {
    font-size: clamp(20px, 3vw, 26px);
    font-weight: 800; line-height: 1.4;
    letter-spacing: -0.02em; color: var(--ink);
    text-wrap: balance;
  }
  .ez-ed .pullq-txt em { font-style: normal; color: var(--accent); }
  .ez-ed .pullq-attr {
    margin-top: 20px;
    display: inline-flex; align-items: center; gap: 10px;
    font-size: 10px; letter-spacing: 0.2em;
    text-transform: uppercase; color: var(--ink-3); font-weight: 700;
  }
  .ez-ed .pullq-attr::before { content: ''; width: 20px; height: 1px; background: var(--ink-3); }

  /* End */
  .ez-ed .end {
    max-width: 720px; margin: 80px auto 0;
    padding: 0 40px; text-align: center;
  }
  .ez-ed .end::before { content: '§'; display: block; font-size: 24px; color: var(--ink-3); margin-bottom: 20px; font-family: Georgia, serif; }
  .ez-ed .end-txt { font-size: 13px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--ink-3); font-weight: 700; }

  /* Fin CTA */
  .ez-ed .fin {
    max-width: 720px; margin: 80px auto 100px;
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
  .ez-ed .fin-title { font-size: clamp(24px, 4vw, 34px); font-weight: 800; line-height: 1.25; letter-spacing: -0.02em; margin-bottom: 16px; text-wrap: balance; }
  .ez-ed .fin-txt { font-size: 15px; line-height: 1.75; color: rgba(255,255,255,0.75); margin-bottom: 32px; max-width: 480px; }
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
    .ez-ed .hero { padding: 60px 24px 60px; }
    .ez-ed .body { padding: 40px 24px 20px; font-size: 16px; }
    .ez-ed .chapter { padding: 32px 24px 0; margin-top: 60px; gap: 14px; }
    .ez-ed .chapter-num { font-size: 48px; }
    .ez-ed .fig, .ez-ed .prompt, .ez-ed .mgn-note, .ez-ed .pullq, .ez-ed .tools { padding-left: 24px; padding-right: 24px; }
    .ez-ed .fin { padding: 32px 24px; margin-left: 24px; margin-right: 24px; }
  }
`;

export default function PhotoToVideoInsight() {
  return (
    <div className="ez-ed">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      {/* Topbar */}
      <header className="topbar">
        <Link href="/" className="topbar-brand">EAZY / Field Notes</Link>
        <div className="topbar-meta">Vol. <strong>02</strong> · Issued <strong>2026.07.15</strong> · <strong>5 min</strong></div>
      </header>

      {/* Hero · 다크 커버 */}
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-kicker">AI × Reels</div>
          <h1>
            모델이 없어도<br />
            사진 한 장으로<br />
            릴스 만드는 <span className="accent-blue">AI 활용법</span>
          </h1>
          <p className="hero-dek">
            시술 후 찍은 사진이 &lsquo;그림&rsquo;에서 끝난다면 절반만 활용한 셈이에요.
            <br /><br />
            클로드 × 힉스필드로 사진을 자연스러운 영상으로 만들고, 그대로 릴스에 넣는 세 가지 방법.
          </p>
          <div className="hero-foot">
            <span>Written by <strong>정지은</strong></span>
            <span className="dot"></span>
            <span>Field Notes · No. 02</span>
          </div>
        </div>
      </section>

      {/* Tools */}
      <div className="tools">
        <div className="tools-item">
          <div className="tools-lab">Model</div>
          <div className="tools-val">Kling 3.0 Turbo</div>
          <div className="tools-note">Higgsfield 내부 모델 · 4초</div>
        </div>
        <div className="tools-item">
          <div className="tools-lab">Stack</div>
          <div className="tools-val">Claude × Higgsfield</div>
          <div className="tools-note">힉스필드만 써도 돼요</div>
        </div>
      </div>

      {/* Notion 링크 · 연결 방법 안내 */}
      <div className="notion-link">
        <a
          href="https://app.notion.com/p/5-391f001395c380cfbc35ca5e5d91224d"
          target="_blank"
          rel="noopener noreferrer"
          className="notion-link-a"
        >
          <div className="notion-link-icon" aria-hidden="true">🔗</div>
          <div className="notion-link-body">
            <div className="notion-link-lab">Setup Guide</div>
            <div className="notion-link-tit">클로드 × 힉스필드 연결 방법</div>
            <div className="notion-link-desc">5분이면 세팅 끝나는 노션 가이드예요. 아래 링크에서 이어서 보세요.</div>
          </div>
          <div className="notion-link-arrow" aria-hidden="true">→</div>
        </a>
      </div>

      {/* Intro */}
      <article className="body">
        <p>
          원장님, 시술 후 찍은 사진 예뻐서 릴스에 넣으려는데
          <strong> 사진 한 장으로는 밋밋하죠</strong>. 그렇다고 매번 영상까지 찍기엔 시간이 없고요.
        </p>
        <p>
          이럴 때 <span className="hl">사진 한 장으로 4초짜리 영상을 만들어서 릴스에 넣는 방법</span>이 있어요.
          AI가 사진 속 사람은 그대로 두고, 눈을 깜빡이거나 미소 짓게 만들어줘요.
          제가 실제로 쓰는 프롬프트를 그대로 옮겨 적어드립니다.
        </p>
      </article>

      {/* Chapter 01 */}
      <div className="chapter">
        <div className="chapter-num">01</div>
        <div className="chapter-body">
          <div className="chapter-lab">Case One · Lash Perm</div>
          <div className="chapter-title">속눈썹펌 사진 → 눈 깜빡이는 영상</div>
        </div>
      </div>

      <article className="body">
        <p>
          속눈썹펌 결과 사진, 눈 크게 뜨고 정면 응시하는 컷이 있으시죠.
          이 사진을 그대로 넣고 &lsquo;눈만 깜빡이는&rsquo; 영상으로 변환하면
          속눈썹의 컬이 살아있는 게 훨씬 잘 보여요.
        </p>
      </article>

      {/* Image Before */}
      <div className="fig">
        <div className="fig-frame">
          <img
            src="/insights/photo-to-video/lash-before.jpeg"
            alt="속눈썹펌 결과 사진 · 눈 크게 뜨고 정면 응시"
            loading="lazy"
          />
        </div>
        <div className="fig-cap">
          <span>원본 사진 · 속눈썹펌 결과</span>
          <span className="fig-cap-tag">Fig. 01 · Before</span>
        </div>
      </div>

      {/* Prompt */}
      <div className="prompt">
        <p className="prompt-lab">Prompt · 클로드에 붙여넣는 문장</p>
        <pre className="prompt-block">사진 인물 그대로 원본 보존해서 눈만 깜빡깜빡이는 영상으로 만들어줘</pre>
        <pre className="prompt-block en">Preserve the person exactly as in the original photo — same face, features, makeup, eyebrows, and framing, completely unchanged. The only motion is natural eye blinking.</pre>
      </div>

      {/* Result · 영상 */}
      <div className="fig">
        <div className="fig-frame">
          <video
            src="/insights/photo-to-video/lash-after.mp4"
            controls
            playsInline
            preload="metadata"
            style={{ background: '#000' }}
          />
        </div>
        <div className="fig-cap">
          <span>Kling 3.0 Turbo · 4s · Audio 포함</span>
          <span className="fig-cap-tag">Fig. 02 · After</span>
        </div>
      </div>

      {/* Note */}
      <div className="mgn-note">
        <div className="mgn-note-inner">
          <div className="mgn-note-tag">Editor's Note</div>
          <p className="mgn-note-txt">
            소리도 뷰티샵에서 날법한 소리가 나요 ㅋㅋㅋㅋ 이거 저도 처음 만들어 봤을 때 진짜 놀랐어요.
          </p>
        </div>
      </div>

      {/* Chapter 02 */}
      <div className="chapter">
        <div className="chapter-num">02</div>
        <div className="chapter-body">
          <div className="chapter-lab">Case Two · Brow</div>
          <div className="chapter-title">눈 감은 사진 → 눈뜨고 미소 짓는 영상</div>
        </div>
      </div>

      <article className="body">
        <p>
          반영구 시술 후 눈 감고 찍은 사진이 많죠. 이걸 &lsquo;눈뜨고 카메라 응시 → 눈웃음&rsquo;
          영상으로 바꾸면, 시술 결과와 함께 <strong>표정까지 살아있는 릴스</strong>가 돼요.
        </p>
        <p>
          중요한 건 프롬프트에 <span className="hl">&ldquo;눈썹은 완전 건들지 마&rdquo;</span>를 꼭 넣는 것.
          그래야 시술 결과물이 원본 그대로 유지돼요.
        </p>
      </article>

      {/* Image Before */}
      <div className="fig">
        <div className="fig-frame">
          <img
            src="/insights/photo-to-video/brow-before.jpeg"
            alt="반영구 시술 후 눈 감은 원본 사진"
            loading="lazy"
          />
        </div>
        <div className="fig-cap">
          <span>원본 사진 · 눈 감은 상태</span>
          <span className="fig-cap-tag">Fig. 03 · Before</span>
        </div>
      </div>

      {/* Prompt */}
      <div className="prompt">
        <p className="prompt-lab">Prompt · 클로드에 붙여넣는 문장</p>
        <pre className="prompt-block">{`이 사진 원본 그대로 유지, 특히 눈썹 있는 부분!!
눈을 뜨고 → 정면을 응시한 채 눈웃음 짓는 영상으로 만들어줘
4초`}</pre>
        <pre className="prompt-block en">The person keeps the exact same face, makeup, and especially the eyebrows perfectly unchanged from the original photo. She opens her eyes, gazes straight ahead at the camera, and forms a warm smile.</pre>
      </div>

      {/* Result · 영상 */}
      <div className="fig">
        <div className="fig-frame">
          <video
            src="/insights/photo-to-video/brow-after.mp4"
            controls
            playsInline
            preload="metadata"
            style={{ background: '#000' }}
          />
        </div>
        <div className="fig-cap">
          <span>Kling 3.0 Turbo · 4s · 눈뜨고 미소 짓기</span>
          <span className="fig-cap-tag">Fig. 04 · After</span>
        </div>
      </div>

      {/* Note */}
      <div className="mgn-note">
        <div className="mgn-note-inner">
          <div className="mgn-note-tag">Editor's Note</div>
          <p className="mgn-note-txt">
            눈썹 결과물에는 지장이 전혀 없는데, 눈을 뜨고 미소를 짓기까지 하는 거 진짜 신기해요 ;;;;
          </p>
        </div>
      </div>

      {/* Pull Quote */}
      <div className="pullq">
        <p className="pullq-txt">
          시술 결과는 <em>그대로</em>,<br />
          표정만 <em>살아나는</em> 영상.
        </p>
        <span className="pullq-attr">Editor's Note</span>
      </div>

      {/* Chapter 03 */}
      <div className="chapter">
        <div className="chapter-num">03</div>
        <div className="chapter-body">
          <div className="chapter-lab">Case Three · Privacy</div>
          <div className="chapter-title">이목구비 수정 후 → 영상으로 만들기</div>
        </div>
      </div>

      <article className="body">
        <p>
          손님 얼굴이 너무 적나라하게 나와서 릴스에 못 쓰는 경우, 많죠.
          이때는 <strong>얼굴만 다른 사람으로 바꾸고 시술 결과(눈썹)는 그대로</strong> 두는 방법이 있어요.
          그 다음에 영상으로 만들어서 릴스에 활용해요.
        </p>
      </article>

      {/* Image Original */}
      <div className="fig">
        <div className="fig-frame">
          <img
            src="/insights/photo-to-video/face-original.jpeg"
            alt="원본 이미지 · 얼굴 노출 있는 시술 후 컷"
            loading="lazy"
          />
        </div>
        <div className="fig-cap">
          <span>원본 이미지에 얼굴이 너무 적나라하게 나옴</span>
          <span className="fig-cap-tag">Fig. 05 · Original</span>
        </div>
      </div>

      {/* Prompt */}
      <div className="prompt">
        <p className="prompt-lab">Prompt · GPT 2.0으로 이목구비 수정</p>
        <pre className="prompt-block">{`눈썹은 완전 건들지 말고
눈썹 아래 눈, 코를 다른 여자로 바꿔줘
그리고 시선은 정면
모델: GPT 2.0`}</pre>
      </div>

      {/* Image After Face Change */}
      <div className="fig">
        <div className="fig-frame">
          <img
            src="/insights/photo-to-video/face-edited.png"
            alt="얼굴만 다른 사람으로 · 눈썹 시술 결과는 그대로"
            loading="lazy"
          />
        </div>
        <div className="fig-cap">
          <span>얼굴만 다른 사람 · 눈썹은 그대로</span>
          <span className="fig-cap-tag">Fig. 06 · Face Edited</span>
        </div>
      </div>

      {/* Note */}
      <div className="mgn-note">
        <div className="mgn-note-inner">
          <div className="mgn-note-tag">Editor's Note</div>
          <p className="mgn-note-txt">
            비슷한데 닮은 듯한, 다른 사람으로 바뀜. 눈썹 결과물은 최대한 그대로인 거 같죠? 이렇게 얼굴 바꾼 이미지를 다시 힉스필드에 넣어서 &lsquo;눈뜨고 미소 짓기&rsquo; 프롬프트로 영상으로 만들면 끝이에요.
          </p>
        </div>
      </div>

      {/* Final Video */}
      <div className="fig">
        <div className="fig-frame">
          <video
            src="/insights/photo-to-video/face-after.mp4"
            controls
            playsInline
            preload="metadata"
            style={{ background: '#000' }}
          />
        </div>
        <div className="fig-cap">
          <span>얼굴 수정 → 힉스필드 → 눈뜨고 미소 짓기 4초 영상</span>
          <span className="fig-cap-tag">Fig. 07 · Final Video</span>
        </div>
      </div>

      {/* Recap */}
      <article className="body">
        <p style={{ marginTop: 40 }}>
          정리하면 세 단계예요.
        </p>
        <p>
          <strong>① 시술 결과 사진을 준비한다.</strong> 손님이 정면 응시한 컷이 가장 좋아요.<br />
          <strong>② (선택) 얼굴이 노출되면 이목구비만 바꾼다.</strong> 눈썹·시술 부위는 절대 건들지 마.<br />
          <strong>③ 힉스필드에 프롬프트를 넣어 4초 영상을 만든다.</strong> Kling 3.0 Turbo면 충분해요.
        </p>
        <p>
          이 세 단계면 <span className="hl">시술 사진 한 장이 릴스 영상 한 편</span>이 돼요.
          매장에서 매번 영상 찍을 시간이 없어도, 사진만 잘 찍어두면 릴스는 계속 만들 수 있어요.
        </p>
      </article>

      {/* End */}
      <div className="end">
        <div className="end-txt">End of Field Note No. 02</div>
      </div>

      {/* Fin · 힉스필드 강의로 이어보기 */}
      <div className="fin">
        <div className="fin-kicker">Class · Higgsfield</div>
        <h2 className="fin-title">
          이 노하우, 순서대로<br />
          배우고 싶다면 <span style={{ color: '#FFE082' }}>힉스필드 강의</span>
        </h2>
        <p className="fin-txt">
          지금 보신 &lsquo;사진 한 장으로 영상 만드는 법&rsquo;을
          가입부터 얼굴 바꾸기까지 <strong style={{ color: '#fff' }}>4강</strong>으로 정리했어요.
          따라만 하면 원장님도 오늘부터 시술 사진으로 릴스 영상 만들 수 있어요.
        </p>

        <div>
          <Link href="/products/higgsfield-class?plan=solo" className="fin-btn">힉스필드 강의 · 64,900원</Link>
        </div>
      </div>
    </div>
  );
}
