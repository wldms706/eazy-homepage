import { EDITORIAL_CSS as CSS } from '../editorial-styles';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '25명 중 5명만 뽑았던 이지셋업, 지금 2주차입니다 | EAZY Field Notes',
  description: '뽑힌 분들은 열심히 안 하는 분들이 아니었습니다. 문제는 실행량이 아니라, 그 실행이 하나의 예약 구조로 연결되지 않은 것이었어요. EAZY SETUP 1기 2주차 기록.',
  alternates: { canonical: 'https://www.jjeen-eazy.com/insights/eazy-setup-week2' },
  openGraph: {
    title: '25명 중 5명만 뽑았던 이지셋업, 지금 2주차입니다',
    description: 'EAZY Field Notes · Vol. 06',
    type: 'article',
  },
};



export default function EazySetupWeek2() {
  return (
    <div className="ez-ed">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      {/* Topbar */}
      <header className="topbar">
        <Link href="/" className="topbar-brand">EAZY / Field Notes</Link>
        <div className="topbar-meta">Vol. <strong>06</strong> · Issued <strong>2026.09.10</strong> · <strong>5 min</strong></div>
      </header>

      {/* Hero */}
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-kicker">EAZY SETUP · Week 2</div>
          <h1>
            25명 중 5명만 뽑았던<br />
            이지셋업,<br />
            지금 <span className="accent-blue">2주차</span>입니다
          </h1>
          <p className="hero-dek">
            이번 EAZY SETUP에는 25명의 원장님이 신청해주셨고
            그중 5분과 먼저 시작했습니다.
            <br /><br />
            그런데 신청서를 읽으면서
            제가 꽤 충격받은 게 하나 있었어요.
          </p>
          <div className="hero-foot">
            <span>Written by <strong>정지은</strong></span>
            <span className="dot"></span>
            <span>Field Notes · No. 06</span>
          </div>
        </div>
      </section>

      {/* Chapter 01 */}
      <div className="chapter">
        <div className="chapter-num">01</div>
        <div className="chapter-body">
          <div className="chapter-lab">Finding · 신청서를 읽고</div>
          <div className="chapter-title">뽑힌 분들이 열심히 안 하는 분들이 아니었습니다</div>
        </div>
      </div>

      <article className="body">
        <p>
          무료모델을 <strong>100명 넘게</strong> 해본 분도 있었고,
          <strong>2년 동안 매달</strong> 블로그 체험단을 돌린 분도 있었고,
          과제 기준이 될 정도로 연습을 많이 한 분도 있었습니다.
        </p>
        <p>
          그런데 당시 월매출은 대부분 <strong>100~200만원대</strong>였습니다.
        </p>
        <p>
          그래서 더 명확해졌어요.
        </p>
      </article>

      <figure className="fig">
        <div className="fig-frame free">
          {/* GIF처럼 소리 없이 자동 반복 — 실제 GIF는 같은 길이에 30MB가 넘어 mp4로 대체 */}
          <video
            src="/videos/eazy-setup-zoom.mp4"
            poster="/videos/eazy-setup-zoom-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        </div>
        <figcaption className="fig-cap">
          <span className="fig-cap-tag">Zoom</span>
          신청서를 한 줄씩 읽고 진단 문서로 정리합니다.
          개인정보는 가렸어요.
        </figcaption>
      </figure>

      <div className="pullq">
        <p className="pullq-txt">
          문제는 실행량이 아니었습니다.<br />
          열심히 한 것들이 <em>하나의 예약 구조로</em><br />
          연결되지 않은 게 문제였습니다.
        </p>
        <span className="pullq-attr">Editor&rsquo;s Note</span>
      </div>

      {/* Chapter 02 */}
      <div className="chapter">
        <div className="chapter-num">02</div>
        <div className="chapter-body">
          <div className="chapter-lab">Week 1 · 네이버</div>
          <div className="chapter-title">1주차에는 광고부터 하지 않았습니다</div>
        </div>
      </div>

      <article className="body">
        <p>
          먼저 네이버부터 손봤습니다.
        </p>
        <p>
          플레이스 이름과 정보,<br />
          검색했을 때 고객이 보게 될 내용,<br />
          리뷰 상태를 하나씩 점검하고 있습니다.
        </p>
        <p>
          광고로 사람을 데려오기 전에
          그 사람이 내 샵을 검색했을 때
        </p>
        <p>
          <strong>&ldquo;여기 괜찮겠다.&rdquo;</strong>
        </p>
        <p>
          라고 생각할 근거부터 만들어야 하니까요.
        </p>
      </article>

      {/* Chapter 03 */}
      <div className="chapter">
        <div className="chapter-num">03</div>
        <div className="chapter-body">
          <div className="chapter-lab">Week 2 · 릴스</div>
          <div className="chapter-title">지금 2주차에는 릴스를 준비하고 있습니다</div>
        </div>
      </div>

      <article className="body">
        <p>
          원장님들께 받은 시술 전후 사진과 영상 소재를 보고
        </p>
        <p>
          누구에게 어떤 시술을 보여줄지,<br />
          어떤 말로 시작할지,<br />
          어떤 오퍼를 앞세울지
        </p>
        <p>
          <strong>샵마다 릴스 대본을 따로 만들고 있습니다.</strong>
        </p>
        <p>
          같은 눈썹샵이라고 똑같은 광고를 쓰지 않습니다.
          가격도 다르고, 지역도 다르고, 주력 시술도 다르고,
          고객이 선택해야 할 이유도 다르니까요.
        </p>
        <p>
          그리고 릴스를 본 고객이 들어갈 <strong>랜딩페이지</strong>도 함께 만들고 있습니다.
        </p>
      </article>

      {/* Chapter 04 */}
      <div className="chapter">
        <div className="chapter-num">04</div>
        <div className="chapter-body">
          <div className="chapter-lab">Why · 하고 싶은 것</div>
          <div className="chapter-title">제가 이지셋업에서 하고 싶은 건 하나입니다</div>
        </div>
      </div>

      <article className="body">
        <p>
          블로그 하나 해주고, 릴스 몇 개 만들어주고,
          플레이스 하나 손보는 게 아닙니다.
        </p>
      </article>

      <div className="pullq">
        <p className="pullq-txt">
          고객이 나를 <em>발견하고</em> → <em>검색하고</em><br />
          → <em>믿고</em> → <em>문의하고</em> → <em>예약하는</em><br />
          흐름을 한 줄로 연결하는 것.
        </p>
        <span className="pullq-attr">EAZY SETUP</span>
      </div>

      <article className="body">
        <p>
          지금 <strong>5개 샵</strong>에서 그 구조를 실제로 만들고 있습니다.
        </p>
      </article>

      {/* 마무리 */}
      <div className="mgn-note">
        <div className="mgn-note-inner">
          <div className="mgn-note-tag">Editor&rsquo;s Note</div>
          <p className="mgn-note-txt">
            아직 2주차라 매출 결과를 말할 단계는 아닙니다.
            그래서 8주 동안 <strong>잘 되는 것도, 막히는 것도 그대로</strong> 기록해보려고 합니다.
          </p>
        </div>
      </div>

      <article className="body">
        <p>
          어디서 예약이 생겼는지,<br />
          어디서 막혔는지,<br />
          무엇을 바꿨을 때 숫자가 움직였는지.
        </p>
        <p>
          그 과정이 오히려 다음 원장님들께 가장 도움이 될 것 같아요.
        </p>
      </article>

      {/* CTA */}
      <div className="fin">
        <div className="fin-kicker">EAZY SETUP</div>
        <h2 className="fin-title">
          다음 기수<br />
          <span style={{ color: '#FFE082' }}>소식을 먼저 받고 싶다면</span>
        </h2>
        <p className="fin-txt">
          현재 10월까지 모집이 마감되었습니다.
          5명만 선발해 밀착으로 진행하다 보니 자리가 많지 않아요.
          <strong style={{ color: '#fff' }}>신청서를 남겨두시면 자리가 나는 대로 먼저 연락드립니다.</strong>
        </p>
        <Link href="/coaching" className="fin-btn">
          EAZY SETUP 보기 →
        </Link>
      </div>

      <div className="end">
        <p className="end-txt">EAZY Field Notes · No. 06</p>
      </div>
    </div>
  );
}
