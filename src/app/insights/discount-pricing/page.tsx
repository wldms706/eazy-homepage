import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '할인 한 번 하면 제 가격 받기 어렵다는데.. | EAZY Field Notes',
  description: '가격은 내가 정하는 게 아니라 손님이 사줘야 내 가격입니다. 6만원에서 50만원까지 올린 실제 과정과, 단가를 올리는 진짜 이유.',
  alternates: { canonical: 'https://www.jjeen-eazy.com/insights/discount-pricing' },
  openGraph: {
    title: '할인 한 번 하면 제 가격 받기 어렵다는데..',
    description: 'EAZY Field Notes · Vol. 04',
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

export default function DiscountPricingInsight() {
  return (
    <div className="ez-ed">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      {/* Topbar */}
      <header className="topbar">
        <Link href="/" className="topbar-brand">EAZY / Field Notes</Link>
        <div className="topbar-meta">Vol. <strong>04</strong> · Issued <strong>2026.09.02</strong> · <strong>7 min</strong></div>
      </header>

      {/* Hero */}
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-kicker">Pricing</div>
          <h1>
            할인 한 번 하면<br />
            제 가격 받기 <span className="accent-blue">어렵다는데..</span>
          </h1>
          <p className="hero-dek">
            아니.. 원장님 <strong>지금 단가 올릴 손님이 있기나 해요?</strong>
            <br /><br />
            지금 그 가격에 손님들이 예약하시나요? 안 하죠?
            <br />
            그럼 일단 그 가격부터 잘못 측정한 겁니다.
          </p>
          <div className="hero-foot">
            <span>Written by <strong>정지은</strong></span>
            <span className="dot"></span>
            <span>Field Notes · No. 04</span>
          </div>
        </div>
      </section>

      {/* Chapter 01 */}
      <div className="chapter">
        <div className="chapter-num">01</div>
        <div className="chapter-body">
          <div className="chapter-lab">Misunderstanding · 착각</div>
          <div className="chapter-title">가격은 내가 정하는 게 아닙니다</div>
        </div>
      </div>

      <article className="body">
        <p>
          원장님들이 흔히 착각하는 것 중 하나가
          <strong>&ldquo;가격은 내가 정하는 거다.&rdquo;</strong>
          라고 생각하는 거예요.
        </p>
        <p>
          근데 전혀 아닙니다.
        </p>
        <p>
          내가 30만 원 받고 싶다고 해서 내 시술 가격이 30만 원이 되는 게 아니에요.
        </p>
        <p>
          아무도 안 사는데 &ldquo;제 시술은 30만 원이에요.&rdquo; 라고 말하고 있는 건
          가격을 정한 게 아니라 그냥 <strong>내가 원하는 금액을 적어놓은 것</strong>뿐이에요.
        </p>
      </article>

      <div className="pullq">
        <p className="pullq-txt">
          손님이 30만 원을 내고 <em>사줘야</em><br />
          그게 내 가격인 겁니다.
        </p>
        <span className="pullq-attr">Editor&rsquo;s Note</span>
      </div>

      {/* Chapter 02 */}
      <div className="chapter">
        <div className="chapter-num">02</div>
        <div className="chapter-body">
          <div className="chapter-lab">Evidence · 명분</div>
          <div className="chapter-title">그럼 단가는 도대체 어떻게 올려요?</div>
        </div>
      </div>

      <article className="body">
        <p>
          단가를 올리려면 그 가격을 받을 수 있는 <strong>명분</strong>이 있어야 합니다.
        </p>
        <p>
          지금 후기가 충분히 있나요?<br />
          비포애프터 사진이 넉넉하게 쌓여 있나요?<br />
          고객이 나를 믿을 만한 이유가 있나요?<br />
          브랜딩은 되어 있나요?
        </p>
      </article>

      <figure className="fig">
        <div className="fig-frame free">
          <img src="/images/branding-note.jpg" alt="나를 어떻게 보일까 포장하는 일이 바로 브랜딩이다" />
        </div>
        <figcaption className="fig-cap">
          <span className="fig-cap-tag">Branding</span>
          나를 어떻게 보일까 고민하는 것부터가 브랜딩이에요.
          다만 포장만으로는 오래 못 갑니다.
        </figcaption>
      </figure>

      <article className="body">
        <p>
          참고로 제가 말하는 브랜딩은 그냥 인스타 피드 예쁘게 꾸며놓는 게 아닙니다.
          브랜딩도 결국 <strong>후기, 비포애프터, 실제 결과</strong>가 같이 받쳐줘야 합니다.
        </p>
      </article>

      {/* Chapter 03 */}
      <div className="chapter">
        <div className="chapter-num">03</div>
        <div className="chapter-body">
          <div className="chapter-lab">Record · 실제 기록</div>
          <div className="chapter-title">저는 6만 원에서 50만 원까지 올렸습니다</div>
        </div>
      </div>

      <figure className="fig">
        <div className="fig-frame free">
          <img src="/images/price-3years.jpg" alt="시술비 올렸던 기간 3년 · 28 → 35 → 50" />
        </div>
        <figcaption className="fig-cap">
          <span className="fig-cap-tag">3 Years</span>
          28 → 35 → 50. 3년에 걸쳐 올린 기록이에요.
          방구석 6만 원에서 시작해서 여기까지 왔습니다.
        </figcaption>
      </figure>

      <article className="body">
        <p>
          저는 처음 눈썹 시술을 시작했을 때 <strong>방구석에서 6만 원</strong>을 받았습니다.
          리터치는 2만 원 별도였으니까 다 합쳐도 8만 원이었어요.
        </p>
        <p>
          그리고 가게를 차리면서 <strong>15만 원</strong>으로 올렸습니다.
          그 가격으로 3년 동안 월 매출 1,000만 원씩 했습니다.
        </p>
      </article>

      <figure className="fig">
        <div className="fig-frame">
          <img src="/images/shop-first-open.jpg" alt="처음 오픈했을 때의 매장 내부" />
        </div>
        <figcaption className="fig-cap">
          <span className="fig-cap-tag">First Shop</span>
          처음 가게를 차렸을 때예요. 소파 하나, 거울 하나.
          여기서 15만 원 받으면서 3년 동안 월 1,000만 원씩 했습니다.
        </figcaption>
      </figure>

      <article className="body">
        <p>
          그러다 2020년 코로나가 터졌을 때 오히려 샵을 확장 이전했고,
          그때 엠보 눈썹 가격을 <strong>20만 원</strong>으로 올렸습니다.
          머신페더링이라는 새로운 기법은 <strong>28만 원</strong>에 시작했고요.
        </p>
        <p>
          그리고 이후에는 거의 1년에 한 번씩 가격을 올렸습니다.
          28만 원에서 35만 원. 35만 원에서 50만 원.
          마지막에는 엠보 눈썹 가격도 30만 원까지 올렸습니다.
        </p>
      </article>


      <article className="body">
        <p>
          그래서 저는 <strong>&ldquo;처음에 싸게 받으면 나중에 가격 못 올려요.&rdquo;</strong>
          라는 말에 동의하지 않습니다.
        </p>
        <p>
          아니 가격이 무슨 평생계약도 아니고 ㅠㅠ
          한 번 10만 원 받았다고 평생 10만 원 받아야 하는 거 아니잖아요.
        </p>
        <p>
          <strong>내가 성장하면 가격도 같이 올라가는 겁니다.</strong>
        </p>
      </article>

      {/* Chapter 04 */}
      <div className="chapter">
        <div className="chapter-num">04</div>
        <div className="chapter-body">
          <div className="chapter-lab">Reason · 진짜 이유</div>
          <div className="chapter-title">단가를 올리는 건 시간을 사오는 겁니다</div>
        </div>
      </div>

      <article className="body">
        <p>
          물론 가격을 올리면 일부 고객은 떨어져 나갑니다. 당연하죠.
          15만 원일 때 오는 고객 수와 50만 원일 때 오는 고객 수가 어떻게 똑같겠어요.
        </p>
        <p>
          근데 여기서 되게 중요한 게 있어요.
          <strong>사업을 계속하다 보면 어느 순간부터는 손님을 많이 받는 게 좋은 게 아닙니다.</strong>
        </p>
        <p>
          예를 들어볼게요.
        </p>
        <p>
          15만 원짜리 고객을 <strong>70명</strong> 받으면 매출이 1,050만 원입니다.<br />
          30만 원짜리 고객을 <strong>40명</strong> 받으면 매출이 1,200만 원이에요.
        </p>
        <p>
          돈은 오히려 더 벌었는데 시술은 <strong>30건이나 덜 했습니다.</strong>
          그럼 내가 뭘 얻은 걸까요?
        </p>
      </article>

      <div className="mgn-note">
        <div className="mgn-note-inner">
          <div className="mgn-note-tag">Editor&rsquo;s Note</div>
          <p className="mgn-note-txt">
            시간을 얻은 겁니다. 저는 단가를 올리는 가장 큰 이유가 여기에 있다고 생각해요.
            단가 올리는 게 그냥 고객한테 돈을 더 받으려고 하는 게 아닙니다.
            <strong>내 시간을 다시 사오는 거예요.</strong>
          </p>
        </div>
      </div>

      <article className="body">
        <p>
          내가 한 달에 70명을 시술하는 거랑 40명을 시술하는 건 완전히 다릅니다.
          30명 시술할 시간이 사라졌잖아요?
        </p>
        <p>
          그 시간에 저는 다른 걸 할 수 있어요.
          수강을 할 수도 있고, 콘텐츠를 만들 수도 있고,
          다른 상품을 만들 수도 있고, 또 다른 사업을 시작할 수도 있습니다.
        </p>
        <p>
          그래서 단가를 올린 다음에 시술 매출이 조금 떨어졌다고 해서
          &ldquo;가격 괜히 올렸나 봐요.&rdquo; 이렇게 생각하면 안 됩니다.
        </p>
        <p>
          예전에는 시술로만 월 1,000만 원을 벌었다고 해볼게요.
          근데 가격을 올리고 시술 매출이 800만 원으로 떨어졌어요.
          그런데 시술이 줄어든 시간에 수강으로 500만 원을 벌었습니다.
        </p>
        <p>
          그럼 총매출은 얼마예요? <strong>1,300만 원</strong>입니다.
          시술은 덜 했는데 돈은 더 벌었어요.
        </p>
        <p>
          저는 이게 사업이라고 생각합니다.
        </p>
      </article>

      {/* Chapter 05 */}
      <div className="chapter">
        <div className="chapter-num">05</div>
        <div className="chapter-body">
          <div className="chapter-lab">Question · 질문 바꾸기</div>
          <div className="chapter-title">어느 순간부터는 질문을 바꿔야 합니다</div>
        </div>
      </div>

      <article className="body">
        <p>
          처음에는 당연히 고객을 많이 받아야 합니다.
          많이 해봐야 하고 많이 경험해봐야 하니까요.
        </p>
        <p>
          근데 어느 정도 성장한 다음에도 계속
          &ldquo;어떻게 하면 손님 한 명 더 받지?&rdquo; 이것만 고민하면 결국 사업에 한계가 옵니다.
          왜냐하면 <strong>내 몸은 하나고 하루는 24시간밖에 없으니까요.</strong>
        </p>
      </article>

      <div className="pullq">
        <p className="pullq-txt">
          &ldquo;어떻게 손님을 더 많이 받을까?&rdquo;가 아니라<br />
          &ldquo;어떻게 <em>같은 돈을 벌면서 시간을 덜 쓸까?</em>&rdquo;
        </p>
        <span className="pullq-attr">질문을 바꿔야 할 시점</span>
      </div>

      <article className="body">
        <p>
          그리고 그 방법 중 하나가 단가를 올리는 거예요.
        </p>
        <p>
          단가를 올린다는 건 가격표에 숫자 하나 더 붙이는 일이 아닙니다.
          <strong>더 적게 일하면서 같은 매출을 만들고, 그렇게 번 시간을 더 큰 돈을 만드는 일에 쓰는 겁니다.</strong>
        </p>
        <p>
          그러니까 &ldquo;지금 가격 낮추면 나중에 못 올리는 거 아니에요?&rdquo;
          이 걱정부터 하지 마세요. 가격은 올릴 수 있습니다. 저도 올렸고요.
        </p>
        <p>
          대신 아무 준비도 없이 가격표만 갑자기 바꾼다고 되는 건 아닙니다.
          <strong>그 가격을 받을 수 있는 근거가 있어야 합니다.</strong>
        </p>
        <p>
          그리고 저는 그 근거를 만들기 위해 제일 먼저 필요한 게
          <strong>데이터라고 생각합니다.</strong>
        </p>
        <p>
          그럼 도대체 데이터가 얼마나 쌓여야 가격을 올릴 수 있을까요?
          저는 그 기준을 <strong>500건</strong>이라고 생각합니다.
        </p>
        <p>
          그 이야기는 다음 칼럼에서 해볼게요.
        </p>
        <p>
          → <Link href="/insights/build-reviews"><strong>다음 글 · 가게 차리고 제일 먼저 해야 하는 건 &lsquo;후기 쌓기&rsquo;입니다</strong></Link>
        </p>
      </article>

      {/* CTA */}
      <div className="fin">
        <div className="fin-kicker">1:1 Consulting</div>
        <h2 className="fin-title">
          내 샵은 지금<br />
          <span style={{ color: '#FFE082' }}>얼마를 부를 수 있을까</span>
        </h2>
        <p className="fin-txt">
          가격은 매출 구조의 결과예요. 후기·비포애프터·유입이 어디까지 쌓였는지 보고 정해야 합니다.
          60분 온라인 1:1로 원장님 매장의 <strong style={{ color: '#fff' }}>지금 상태와 다음 가격</strong>을 같이 정리해드려요.
        </p>
        <Link href="/products/consulting" className="fin-btn">
          1:1 실전 클래스 보기 →
        </Link>
      </div>

      <div className="end">
        <p className="end-txt">EAZY Field Notes · No. 04</p>
      </div>
    </div>
  );
}
