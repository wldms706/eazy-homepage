import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: "가게 차리고 제일 먼저 해야 하는 건 '후기 쌓기'입니다 | EAZY Field Notes",
  description: '오픈 초반 할인은 내 가치를 깎는 일이 아닙니다. 미래에 더 높은 가격을 받기 위한 데이터를 사는 기간이에요. 심지어 돈까지 받으면서요.',
  alternates: { canonical: 'https://www.jjeen-eazy.com/insights/build-reviews' },
  openGraph: {
    title: "가게 차리고 제일 먼저 해야 하는 건 '후기 쌓기'입니다",
    description: 'EAZY Field Notes · Vol. 05',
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

  /* 세로 사진 — 4:3 틀에 넣으면 위아래가 잘려서 원본 비율 그대로 둔다 */
  .ez-ed .fig-frame.free { aspect-ratio: auto; }
  .ez-ed .fig-frame.free img { height: auto; object-fit: contain; }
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

export default function BuildReviewsInsight() {
  return (
    <div className="ez-ed">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      {/* Topbar */}
      <header className="topbar">
        <Link href="/" className="topbar-brand">EAZY / Field Notes</Link>
        <div className="topbar-meta">Vol. <strong>05</strong> · Issued <strong>2026.09.02</strong> · <strong>7 min</strong></div>
      </header>

      {/* Hero */}
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-kicker">Reviews</div>
          <h1>
            가게 차리고 제일 먼저<br />
            해야 하는 건 <span className="accent-blue">&lsquo;후기 쌓기&rsquo;</span>입니다
          </h1>
          <p className="hero-dek">
            샵을 오픈했습니다. 그럼 제일 먼저 뭘 해야 할까요?
            <br /><br />
            인테리어 예쁘게 하기? 인스타 피드 꾸미기? 로고 만들기?
            <br />
            아니요. <strong>후기부터 쌓아야 합니다.</strong>
          </p>
          <div className="hero-foot">
            <span>Written by <strong>정지은</strong></span>
            <span className="dot"></span>
            <span>Field Notes · No. 05</span>
          </div>
        </div>
      </section>

      {/* Chapter 01 */}
      <div className="chapter">
        <div className="chapter-num">01</div>
        <div className="chapter-body">
          <div className="chapter-lab">Trust · 신뢰</div>
          <div className="chapter-title">원장님 말은 고객 입장에서 그냥 주장입니다</div>
        </div>
      </div>

      <article className="body">
        <p>
          특히 저는 처음 가게를 차렸다면 <strong>네이버 리뷰가 정말 중요하다고 생각합니다.</strong>
        </p>
        <p>
          왜냐하면 처음 보는 고객 입장에서는 원장님이 얼마나 잘하는지 알 방법이 없잖아요.
        </p>
        <p>
          원장님이 &ldquo;저 잘해요.&rdquo; &ldquo;자연스럽게 해드려요.&rdquo; &ldquo;경력 있어요.&rdquo;
          백날 말해봤자 고객 입장에서는 그냥 원장님 주장입니다.
        </p>
        <p>
          근데 실제 고객 후기 100개가 쌓여 있고, 비포애프터 사진도 수백 장 있으면 얘기가 달라집니다.
          <strong>다른 사람들이 실제로 돈을 내고 받아본 결과가 있으니까요.</strong>
        </p>
      </article>

      {/* Chapter 02 */}
      <div className="chapter">
        <div className="chapter-num">02</div>
        <div className="chapter-body">
          <div className="chapter-lab">Strategy · 초반 전략</div>
          <div className="chapter-title">싸게 받으려고 낮추는 게 아닙니다</div>
        </div>
      </div>

      <article className="body">
        <p>
          그래서 저는 오픈 초반에는 의도적으로 가격을 낮추는 것도 필요하다고 생각합니다.
        </p>
        <p>
          여기서 중요한 건 <strong>싸게 받기 위해 가격을 낮추는 게 아닙니다.</strong>
          고객을 많이 만나기 위해 가격을 낮추는 겁니다.
        </p>
      </article>

      <div className="pullq">
        <p className="pullq-txt">
          싸게 팔려는 게 아니라<br />
          <em>많이 만나려고</em> 낮추는 겁니다.
        </p>
        <span className="pullq-attr">Editor&rsquo;s Note</span>
      </div>

      {/* Chapter 03 */}
      <div className="chapter">
        <div className="chapter-num">03</div>
        <div className="chapter-body">
          <div className="chapter-lab">Assets · 쌓이는 것</div>
          <div className="chapter-title">고객을 많이 받으면 한 번에 세 가지가 쌓입니다</div>
        </div>
      </div>

      <article className="body">
        <p>
          <strong>첫 번째. 리뷰가 쌓입니다.</strong><br />
          실제로 돈을 내고 시술받은 고객에게 솔직한 후기를 부탁할 수 있습니다.
        </p>
        <p>
          <strong>두 번째. 실력이 늘어요.</strong><br />
          아무리 연습을 많이 해도 사람 얼굴 100명을 직접 시술해보는 것과는 다릅니다.
          사람마다 피부도 다르고, 눈썹 모양도 다르고, 근육도 다르고, 원하는 디자인도 다릅니다.
          결국 많이 해봐야 잘하게 됩니다.
        </p>
        <p>
          그리고 처음에는 눈썹 하나 하는 데 3시간이 걸렸던 사람이
          계속 고객을 받다 보면 2시간, 1시간 30분으로 줄어듭니다.
          <strong>시술 시간까지 단축됩니다.</strong>
        </p>
        <p>
          <strong>세 번째. 포트폴리오가 쌓입니다.</strong><br />
          비포애프터 사진이 많아집니다. 처음 고객이 인스타나 블로그에 들어왔는데
          사진이 10장 있는 샵과 사진이 300장 있는 샵. 어디가 더 믿음이 가겠어요?
          당연히 많이 해본 곳입니다.
        </p>
      </article>

      {/* Chapter 04 */}
      <div className="chapter">
        <div className="chapter-num">04</div>
        <div className="chapter-body">
          <div className="chapter-lab">Math · 계산법</div>
          <div className="chapter-title">5만 원 손해가 아니라 10만 원을 받은 겁니다</div>
        </div>
      </div>

      <article className="body">
        <p>
          그래서 저는 오픈 초반의 할인을 단순히
          &ldquo;10만 원짜리를 7만 원에 팔아서 3만 원 손해 봤다.&rdquo;
          이렇게 계산하면 안 된다고 생각합니다. 그 3만 원으로 내가 얻는 걸 봐야 돼요.
        </p>
        <p>
          예를 들어 정상가가 15만 원인데 초반에 10만 원을 받았다고 해볼게요.
          그러면 사람들은 &ldquo;고객 한 명 받을 때마다 5만 원 손해 보는 거 아니에요?&rdquo; 라고 생각할 수 있습니다.
        </p>
        <p>
          근데 아니죠. 나는 그 고객에게 <strong>10만 원을 받았습니다.</strong>
        </p>
        <p>
          그러면서 실제 고객 한 명을 시술했고, 경험 하나를 쌓았고,
          비포애프터 사진을 얻었고, 좋은 경험을 한 고객에게 솔직한 리뷰도 요청할 수 있게 됐습니다.
        </p>
      </article>

      <div className="pullq">
        <p className="pullq-txt">
          나는 <em>돈까지 받으면서</em><br />
          사업에 필요한 자산을 쌓은 겁니다.
        </p>
        <span className="pullq-attr">Editor&rsquo;s Note</span>
      </div>

      <article className="body">
        <p>
          이걸 반대로 생각해보세요.
        </p>
        <p>
          요즘 리뷰 하나 만들려고 광고비 쓰고, 체험단 쓰고, 마케팅 비용 쓰는 곳도 많습니다.
          <strong>돈을 써가면서</strong> 고객 경험을 만들려고 합니다.
        </p>
        <p>
          그런데 우리는 어떻습니까? 가격을 조금 낮추면 실제 고객이 와요.
          그리고 그 고객에게 <strong>돈도 받습니다.</strong>
        </p>
        <p>
          그 과정에서<br />
          <strong>1. 실제 리뷰가 쌓이고</strong><br />
          <strong>2. 내 실력이 늘고</strong><br />
          <strong>3. 포트폴리오가 만들어지고</strong><br />
          <strong>4. 시술 속도까지 빨라집니다.</strong>
        </p>
        <p>
          이게 얼마나 큰 자산인데요.
        </p>
      </article>

      <div className="mgn-note">
        <div className="mgn-note-inner">
          <div className="mgn-note-tag">Editor&rsquo;s Note</div>
          <p className="mgn-note-txt">
            심지어 우리는 데이터를 사면서 돈까지 받습니다. 얼마나 좋은 일입니까 ㅋㅋ
          </p>
        </div>
      </div>

      {/* Chapter 05 */}
      <div className="chapter">
        <div className="chapter-num">05</div>
        <div className="chapter-body">
          <div className="chapter-lab">Order · 순서</div>
          <div className="chapter-title">초반에는 가격보다 쌓이는 걸 보세요</div>
        </div>
      </div>

      <article className="body">
        <p>
          그래서 초반에는 <strong>&lsquo;한 명당 얼마 남겼냐&rsquo;만 보면 안 됩니다.</strong>
          한 명의 고객을 통해 내 사업에 무엇이 남았는지를 봐야 합니다.
        </p>
        <p>
          저는 처음부터 높은 가격을 걸어놓고 &ldquo;내 가치는 이 정도니까.&rdquo;
          하면서 손님 없이 기다리는 것보다, 초반에는 고객이 들어올 수 있는 가격을 만들고
          <strong>미친 듯이 고객을 받아보는 게 훨씬 중요하다고 생각합니다.</strong>
        </p>
        <p>
          왜냐하면 단가는 나중에 올릴 수 있으니까요.
        </p>
        <p>
          근데 고객을 20명밖에 안 받아본 사람이 후기도 없고, 사진도 없고, 경험도 없는데
          가격부터 30만 원으로 올려놓으면 고객 입장에서는 그 돈을 낼 이유가 없습니다.
        </p>
        <p>
          <Link href="/insights/discount-pricing">지난 글</Link>에서 이야기했죠.
          <strong>단가를 올리려면 명분이 있어야 합니다.</strong>
        </p>
        <p>
          그 명분이 하루아침에 생기는 게 아닙니다.
          고객 한 명, 두 명, 열 명, 백 명을 만나면서
          후기가 쌓이고, 사진이 쌓이고, 실력이 쌓이고,
          그 모든 데이터가 쌓이면서 만들어지는 겁니다.
        </p>
      </article>

      <div className="pullq">
        <p className="pullq-txt">
          초반 할인은 내 가치를 깎는 게 아니라<br />
          <em>데이터를 사는 기간</em>입니다.
        </p>
        <span className="pullq-attr">Editor&rsquo;s Note</span>
      </div>

      <article className="body">
        <p>
          초반에는 가격보다 쌓이는 걸 보세요.
          <strong>리뷰를 쌓고, 실력을 쌓고, 비포애프터를 쌓고, 고객 데이터를 쌓으세요.</strong>
        </p>
        <p>
          그게 충분히 쌓이고 나면 그때 가격을 올리는 겁니다.
        </p>
        <p>
          그리고 저는 그 데이터가 어느 정도 쌓였다고 판단하는 기준을
          <strong>약 500건 정도라고 생각합니다.</strong>
        </p>
        <p>
          왜 하필 500건인지, 500건 정도를 시술하면 도대체 뭐가 달라지는지는
          다음 글에서 이야기해보겠습니다.
        </p>
      </article>

      {/* CTA */}
      <div className="fin">
        <div className="fin-kicker">1:1 Consulting</div>
        <h2 className="fin-title">
          지금 내 샵은<br />
          <span style={{ color: '#FFE082' }}>뭐부터 쌓아야 할까</span>
        </h2>
        <p className="fin-txt">
          후기·비포애프터·유입 중에 원장님 매장에 지금 제일 부족한 게 뭔지부터 봐야 합니다.
          60분 온라인 1:1로 <strong style={{ color: '#fff' }}>지금 상태와 다음 순서</strong>를 같이 정리해드려요.
        </p>
        <Link href="/products/consulting" className="fin-btn">
          1:1 실전 클래스 보기 →
        </Link>
      </div>

      <div className="end">
        <p className="end-txt">EAZY Field Notes · No. 05</p>
      </div>
    </div>
  );
}
