export const EDITORIAL_CSS = `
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
