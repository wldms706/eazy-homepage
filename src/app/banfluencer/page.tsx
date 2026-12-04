import SecondRegistration from './SecondRegistration';
import { getSeminarAvailability } from '@/lib/seminar-capacity';
import type { Metadata } from 'next';
import Image from 'next/image';
import Reveal from './Reveal';
import SeminarOutcome from './SeminarOutcome';

export const metadata: Metadata = {
  title: '반플루언서 2차 세미나 | 12.10 · 할인가 199,000원',
  description:
    '월 매출 300만 원이 안 되는 반영구 원장님을 위한 4시간. 합법화·AI 이후에도 살아남는 법을 반영구 원장 3인이 직접 알려드립니다. 12월 10일(목) 서울 · 2차 세미나 모집 중 · 할인가 199,000원.',
  alternates: { canonical: 'https://www.jjeen-eazy.com/banfluencer' },
  openGraph: {
    title: '잘하는데, 왜 예약은 안 될까요? · 반영구 대전환 세미나',
    description: '월 매출 300만 원이 안 되신다면. 12.10 서울 · 2차 세미나 모집 중 · 정가 250,000원 → 할인가 199,000원',
    url: 'https://www.jjeen-eazy.com/banfluencer',
    images: [{
      url: 'https://www.jjeen-eazy.com/images/seminar/second-seminar.svg',
      width: 1066,
      height: 1280,
      alt: '반플루언서 — 2027 반영구 대전환 · 12월 10일 2차 세미나',
    }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: '반영구 대전환 · 반플루언서 세미나',
    description: '12.10 서울 · 2차 세미나 모집 중 · 정가 250,000원 → 할인가 199,000원',
    images: ['https://www.jjeen-eazy.com/images/seminar/second-seminar.svg'],
  },
};

export const dynamic = 'force-dynamic';

const GOLD = '#C9A227';

// 오시는 분들이 스스로를 알아볼 수 있게, 매출이 아니라 '증상'으로 적는다
const SYMPTOMS = [
  '기술은 자신 있는데, 예약창이 비어 있습니다',
  '손님이 가격부터 물어보고 사라집니다',
  '인스타에 뭘 올려야 할지 몰라 몇 주째 멈춰 있습니다',
  '주변 샵이 단가를 내려서 따라 내렸습니다',
  '재방문이 없어서 매달 새 손님을 찾아야 합니다',
  '합법화되면 나는 어떻게 되는 건지 모르겠습니다',
];

// 처음 창이 열리면 한 명씩 등장하는 3인 + 권위부여용 경력
const CREDS = [
  {
    img: '/images/seminar/cut-seunghee.webp',
    brand: '한땀',
    since: 'SINCE 2017',
    name: '한승희',
    lines: [
      '현 원광디지털대학교 교수',
      '현 청주 한땀아카데미 대표원장',
      '현 한땀 뷰티샵 대표원장',
      '반영구 누적 수강생 1,000명 이상 배출',
    ],
  },
  {
    img: '/images/seminar/cut-jieun.webp',
    credImg: '/images/seminar/cut-jieun-narrow.webp',
    brand: '찐이지',
    since: 'SINCE 2018',
    name: '정지은',
    lines: [
      '전 삼육보건대학교 평생교육원 반영구 강사',
      '전 정감브로우 최고 연매출 2억 4천만원',
      '뉴질랜드 반영구 6개월',
      '현 찐이지 대표 · 반린이 마케팅 대행사',
    ],
  },
  {
    img: '/images/seminar/cut-hani.webp',
    brand: '하니',
    since: 'SINCE 2019',
    name: '김하은',
    lines: [
      '(현) 뷰티처 대표',
      '(현) 유어브로우 대표 원장',
      '(전) 백석예대 뷰티학과 겸임교수',
      '『월천만원 반영구책』 저자',
      '누적 수강생 8,000명 이상',
      '동영상 강의 런칭 첫 달 매출 1억 원 이상',
    ],
  },
];

// 문제제기 — 나열이 아니라 원장님들이 실제로 하는 말로.
// hi = 골드로 강조할 줄
const PAINS = [
  { lines: ['예약 없는 날엔', '혼자 폰만 봐요'], hi: 1 },
  { lines: ['인스타에 뭘 올려야 할지', '몇 주째 모르겠어요'], hi: 1 },
  { lines: ['물어볼 데가 없어서', '검색만 하다 하루가 가요'], hi: 1 },
  { lines: ['옆 샵이 단가를 내렸대요', '저도 내려야 할까요?'], hi: 1 },
  { lines: ['이 일, 계속해도', '되는 걸까요?'], hi: 1 },
];

const SPEAKERS = [
  {
    img: '/images/seminar/hani.jpg',
    name: '김하은',
    role: '하니 원장 · 뷰티처 대표',
    tag: '전략',
    title: '왜 지금 안 바뀌면 안 되는가',
    points: [
      '합법화 이후 시장이 어떻게 갈라지는지',
      '가격으로 싸우는 순간 지는 이유',
      '내 샵을 남의 눈으로 보는 법',
    ],
  },
  {
    img: '/images/seminar/jieun.jpg',
    name: '정지은',
    role: 'EAZY · 찐이지 대표',
    tag: '판 깔기',
    title: '손님이 나를 찾아오게 만드는 구조',
    points: [
      '네이버 플레이스 · 예약 · 블로그를 한 줄로 엮기',
      '릴스와 랜딩페이지로 문의를 받는 동선',
      '월 매출 300 → 1,000까지 실제로 쓴 순서',
    ],
  },
  {
    img: '/images/seminar/seunghee.jpg',
    name: '한승희',
    role: '한땀 대표',
    tag: '실행',
    title: '배운 걸 월요일에 바로 쓰는 법',
    points: [
      '기술 기준을 세워 단가를 올린 과정',
      '실제로 굴러간 것과 망한 것',
      '현장 액팅 세션 · 내 말로 설명해보기',
    ],
  },
];

const TAKEAWAYS = [
  {
    emoji: '📄',
    title: '30일 콘텐츠 워크시트',
    desc: '원장님 인스타를 보고 앞으로 30일 동안 뭘 올릴지 현장에서 같이 채웁니다. 빈손으로 안 돌아가세요.',
  },
  {
    emoji: '✓',
    title: '내 샵의 실행 우선순위',
    desc: '고객이 발견하고 예약하기까지의 흐름을 살펴보고, 내 샵에서 먼저 바꿀 일을 정리합니다.',
  },
];

const SCHEDULE = [
  { time: '12:00', title: '입장 · 네트워킹', desc: '같은 고민 하는 원장님들과 인사' },
  { time: '12:30', title: '진단 — 김하은 대표', desc: '앞으로 2년, 반영구 시장에 무슨 일이 생기는가' },
  { time: '13:30', title: '구조 — 정지은 대표', desc: '손님이 찾아오는 판을 까는 방법' },
  { time: '14:30', title: '실행 — 한승희 대표', desc: '실제 사례 · 액팅 세션' },
  { time: '15:20', title: '워크시트 실습 · OX 서바이벌', desc: '30일 콘텐츠 계획을 현장에서 완성' },
  { time: '16:00', title: '마무리', desc: '' },
];

const FAQS = [
  {
    q: '반영구를 시작한 지 얼마 안 됐는데 가도 될까요?',
    a: '오셔도 됩니다. 오히려 초반에 방향을 잡으시는 게 훨씬 쉬워요. 다만 "기술을 가르쳐주는 수업"은 아닙니다. 이 자리는 마케팅과 운영, 그러니까 손님이 나를 찾아오게 만드는 쪽을 다룹니다.',
  },
  {
    q: '기술 강의인가요?',
    a: '아닙니다. 시술을 가르치지 않습니다. 잘하시는데도 예약이 안 차는 이유와, 그걸 어떻게 바꾸는지를 다룹니다.',
  },
  {
    q: '지방에서 올라가는데 그만한 가치가 있을까요?',
    a: '4시간 동안 강의만 듣고 오시는 게 아니라, 앞으로 30일 동안 올릴 콘텐츠 계획을 현장에서 완성해서 가지고 나가십니다.',
  },
  {
    q: '주차 지원되나요?',
    a: '2차 세미나는 슈피겐홀(봉은사로 446 슈피겐HQ A동 지하2층)에서 진행합니다. 주차 지원 여부는 별도로 안내드립니다.',
  },
  {
    q: '노트북을 가져가야 하나요?',
    a: '휴대폰만 있으면 됩니다. 인스타 계정을 보면서 실습하니 로그인만 되어 있으면 돼요. 필기하실 분은 필기구를 챙겨오셔도 좋습니다.',
  },
  {
    q: '혼자 가도 괜찮을까요?',
    a: '대부분 혼자 오십니다. 강의식 좌석이고, 네트워킹은 편하신 만큼만 하시면 됩니다.',
  },
];

export default async function BanfluencerPage() {
  const secondAvailability = await getSeminarAvailability(undefined, true).catch(() => null);
  return (
    <div style={{ background: '#0B0B0D', color: '#fff', minHeight: '100vh', overflowX: 'hidden' }}>
      <Reveal />
      <style
        dangerouslySetInnerHTML={{
          __html: `
@keyframes bfRise {
  from { opacity: 0; transform: translateY(34px) scale(0.965); }
  to   { opacity: 1; transform: translateY(0)    scale(1); }
}
@keyframes bfFade {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* 세 명이 나란히, 어깨가 살짝 겹치게 */
.bf-cast {
  display: flex;
  align-items: flex-end;
  justify-content: center;
  margin: 0 auto 30px;
  max-width: 560px;
}
.bf-person {
  opacity: 0;
  animation: bfRise 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  /* 하단을 부드럽게 흐려서 잘린 티를 없앤다 */
  -webkit-mask-image: linear-gradient(180deg, #000 76%, rgba(0,0,0,0) 100%);
          mask-image: linear-gradient(180deg, #000 76%, rgba(0,0,0,0) 100%);
}
.bf-person img {
  display: block;
  width: 100%;
  height: auto;
}
.bf-person.bf-p0 { width: 31%; margin-right: -5%; animation-delay: 0.15s; }
.bf-person.bf-p1 { width: 42%; z-index: 2; animation-delay: 0.45s; }
.bf-person.bf-p2 { width: 31%; margin-left: -5%;  animation-delay: 0.75s; }

/* 문구는 사람 뒤에 따라 나온다 */
.bf-in { opacity: 0; animation: bfFade 0.75s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
.bf-d0 { animation-delay: 0.05s; }
.bf-d3 { animation-delay: 1.05s; }
.bf-d4 { animation-delay: 1.25s; }
.bf-d5 { animation-delay: 1.45s; }

/* 스크롤 리빌 — JS가 돌 때만 숨긴다 (안 돌면 그냥 보임) */
.js-reveal [data-reveal] {
  opacity: 0;
  transform: translateY(34px);
  transition: opacity 0.85s cubic-bezier(0.16, 1, 0.3, 1),
              transform 0.85s cubic-bezier(0.16, 1, 0.3, 1);
  will-change: opacity, transform;
}
.js-reveal [data-reveal='left']  { transform: translateX(-46px); }
.js-reveal [data-reveal='right'] { transform: translateX(46px); }
.js-reveal [data-reveal].is-shown { opacity: 1; transform: none; }

/* 문제제기 — 원장님들이 던지는 말 (좌우 지그재그) */
.bf-talk {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 30px;
}
.bf-say { display: flex; }
.bf-say.r { justify-content: flex-end; }
.bf-say-b {
  position: relative;
  max-width: 84%;
  padding: 19px 23px;
  border-radius: 24px;
  background: #1A1A20;
  font-size: clamp(1.01rem, 4.1vw, 1.2rem);
  font-weight: 800;
  line-height: 1.5;
  letter-spacing: -0.03em;
  word-break: keep-all;
  box-shadow: 0 8px 26px rgba(0,0,0,0.4);
}
/* 꼬리 — 아래로 삐죽 */
.bf-say-b::after {
  content: '';
  position: absolute;
  bottom: -13px;
  width: 0;
  height: 0;
  border-style: solid;
}
.bf-say.l .bf-say-b::after {
  left: 27px;
  border-width: 15px 0 0 19px;
  border-color: #1A1A20 transparent transparent transparent;
}
.bf-say.r .bf-say-b::after {
  right: 27px;
  border-width: 15px 19px 0 0;
  border-color: #1A1A20 transparent transparent transparent;
}
@media (max-width: 430px) {
  .bf-say-b { max-width: 90%; padding: 17px 20px; }
}

/* 경력 — 인물을 크게 깔고, 그 위에 말풍선 */
.bf-cred {
  position: relative;
  display: flex;
  align-items: center;
  min-height: clamp(210px, 52vw, 250px);
  padding: 0;
  /* 틀 없이 배경 위에 바로 놓는다 */
  background: none;
  border: none;
  overflow: hidden;   /* 사진이 화면 밖으로 새지 않게만 */
}
.bf-cred-photo {
  position: absolute;
  left: 0;
  bottom: 0;
  height: 100%;
  opacity: 1;
  pointer-events: none;
  /* 오른쪽과 아래를 서서히 지워서 잘린 선이 안 보이게 */
  -webkit-mask-image:
    linear-gradient(99deg, #000 46%, rgba(0,0,0,0) 92%),
    linear-gradient(180deg, #000 72%, rgba(0,0,0,0) 99%);
  -webkit-mask-composite: source-in;
  mask-image:
    linear-gradient(99deg, #000 46%, rgba(0,0,0,0) 92%),
    linear-gradient(180deg, #000 72%, rgba(0,0,0,0) 99%);
  mask-composite: intersect;
}
.bf-cred-photo img {
  display: block;
  height: 100%;
  width: auto;
  object-fit: contain;
  object-position: bottom left;
}
.bf-bubble {
  position: relative;
  margin-left: 37%;
  flex: 1;
  min-width: 0;
  padding: 16px 18px;
  /* 꼬리가 왼쪽 위에 붙으므로 그 모서리만 각지게 */
  border-radius: 6px 20px 20px 20px;
  background: rgba(15,15,19,0.76);
  -webkit-backdrop-filter: blur(18px) saturate(150%);
          backdrop-filter: blur(18px) saturate(150%);
  border: 1px solid rgba(255,255,255,0.16);
  box-shadow: 0 12px 38px rgba(0,0,0,0.42);
}
/* 말풍선 꼬리 — 얼굴 옆에서 말하듯 위쪽에 */
.bf-tail {
  position: absolute;
  left: -7px;
  top: 24px;
  width: 14px;
  height: 14px;
  transform: rotate(45deg);
  background: rgba(15,15,19,0.76);
  -webkit-backdrop-filter: blur(18px) saturate(150%);
          backdrop-filter: blur(18px) saturate(150%);
  border-left: 1px solid rgba(255,255,255,0.16);
  border-top: 1px solid rgba(255,255,255,0.16);
  border-radius: 3px 0 0 0;
}
/* 짝수 번째는 좌우를 뒤집어 리듬을 준다 */
.bf-cred.rev .bf-cred-photo {
  left: auto;
  right: 0;
  -webkit-mask-image:
    linear-gradient(261deg, #000 46%, rgba(0,0,0,0) 92%),
    linear-gradient(180deg, #000 72%, rgba(0,0,0,0) 99%);
  mask-image:
    linear-gradient(261deg, #000 46%, rgba(0,0,0,0) 92%),
    linear-gradient(180deg, #000 72%, rgba(0,0,0,0) 99%);
}
.bf-cred.rev .bf-bubble {
  margin-left: 0;
  margin-right: 37%;
  border-radius: 20px 6px 20px 20px;
}
.bf-cred.rev .bf-tail {
  left: auto;
  right: -7px;
  border-left: none;
  border-top: 1px solid rgba(255,255,255,0.16);
  border-right: 1px solid rgba(255,255,255,0.16);
  border-radius: 0 3px 0 0;
}

@media (max-width: 430px) {
  .bf-bubble { margin-left: 33%; padding: 15px 15px; }
  .bf-cred.rev .bf-bubble { margin-left: 0; margin-right: 33%; }
}

@media (prefers-reduced-motion: reduce) {
  .bf-person, .bf-in { animation: none; opacity: 1; }
}
`,
        }}
      />

      <nav aria-label="홈페이지 이동" style={{ padding: '14px 20px', borderBottom: '1px solid rgba(255,255,255,0.12)', background: '#0B0B0D' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <a href="/" style={{ color: '#fff', textDecoration: 'none', fontSize: 22, fontWeight: 900 }}>EAZY.</a>
          <a href="/" style={{ color: '#eee', textDecoration: 'none', fontSize: 14, fontWeight: 700, padding: '9px 14px', border: '1px solid #555', borderRadius: 8 }}>← 찐이지 홈으로</a>
        </div>
      </nav>
      {/* ===== HERO ===== */}
      <header
        style={{
          position: 'relative',
          overflow: 'hidden',
          padding: '24px 16px clamp(50px,9vw,80px)',
          background:
            'radial-gradient(120% 90% at 50% 0%, rgba(201,162,39,0.20) 0%, rgba(201,162,39,0.05) 38%, #0B0B0D 72%)',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        <div style={{ maxWidth: 680, margin: '0 auto', textAlign: 'center' }}>
          <div style={{ marginBottom: 24, padding: '18px 20px', border: '1px solid #6b592c', borderRadius: 14, background: '#211d13', lineHeight: 1.8 }}>
            <div style={{ margin: '8px 0 24px', fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 1.5, wordBreak: 'keep-all' }}>
              <p style={{ fontSize: 'clamp(24px,6vw,36px)', color: '#e8c455', margin: '18px 0 0' }}>12월 10일<br />2차 세미나 {secondAvailability?.soldOut ? '모집 마감' : '모집 중'}</p>
            </div>
            <p style={{ fontSize: 14, color: '#ddd', marginTop: 6 }}>참가비 <strong style={{ color: '#e8c455' }}>199,000원</strong></p>
            <a href="#second-checkout" style={{ color: '#e8c455', fontWeight: 800, display: 'inline-block', marginTop: 10 }}>12월 10일 세미나 신청하기 ↓</a>
            <p style={{ margin: '20px 0 0', paddingTop: 16, borderTop: '1px solid #6b592c', color: '#eee', fontSize: 15, lineHeight: 1.8, wordBreak: 'keep-all' }}>신청·결제·변경·취소 등 모든 문의는<br /><a href="https://pf.kakao.com/_yCZQn/chat" target="_blank" rel="noopener noreferrer" style={{ color: '#fee500', fontWeight: 800, textDecoration: 'underline' }}>찐이지 카카오톡 채널</a>로 보내주세요.</p>
          </div>
          <p style={{ fontSize: 12, color: '#aaa', marginBottom: 10 }}>12/10 2차 세미나 · 낮 12시~오후 4시 (변동 가능) · 슈피겐홀 · 봉은사로 446 슈피겐HQ A동 지하2층</p>
          <div style={{ aspectRatio: '1066 / 1050', overflow: 'hidden', marginBottom: 40 }}>
          <Image
            src="/images/seminar/banfluencer-second-hero.jpg"
            alt="반플루언서 — 2027 반영구 대전환. 하니 대표, 한땀 대표, 찐이지 대표. 12월 10일 2차 세미나, 추가 100명 모집, 슈피겐홀 · 봉은사로 446 슈피겐HQ A동 지하2층."
            width={1066}
            height={1280}
            priority
            sizes="(max-width: 728px) calc(100vw - 32px), 680px"
            style={{ display: 'block', width: '100%', height: 'auto' }}
          />
          </div>

          <h1 className="bf-in bf-d3"
            style={{
              fontSize: 'clamp(1.85rem,7vw,2.9rem)',
              fontWeight: 900,
              lineHeight: 1.32,
              letterSpacing: '-0.045em',
              wordBreak: 'keep-all',
              marginBottom: 20,
            }}
          >
            갈 곳 없는 반린이들의
            <br />
            <span style={{ color: GOLD }}>울타리</span>가 되어드릴게요
          </h1>

          <p className="bf-in bf-d4"
            style={{
              fontSize: 'clamp(1rem,3.3vw,1.12rem)',
              color: 'rgba(255,255,255,0.72)',
              lineHeight: 1.95,
              wordBreak: 'keep-all',
              marginBottom: 12,
            }}
          >
            혼자 버티지 않으셔도 됩니다.
            <br />
            <strong style={{ color: '#fff', fontWeight: 800 }}>
              먼저 건너간 원장 세 명이 기다리고 있습니다.
            </strong>
          </p>

          <p className="bf-in bf-d4"
            style={{
              fontSize: '0.95rem',
              color: 'rgba(255,255,255,0.5)',
              lineHeight: 1.95,
              wordBreak: 'keep-all',
              marginBottom: 34,
            }}
          >
            12월 10일 하루, 4시간.
            <br />
            합법화 이후에도 살아남는 법을 전부 꺼내놓습니다.
          </p>

          {/* 행사 요약 */}
          <div className="bf-in bf-d5"
            style={{
              display: 'inline-flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: 0,
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: 16,
              padding: '18px 10px',
              marginBottom: 30,
              width: '100%',
              maxWidth: 480,
            }}
          >
            {[
              { k: '일시', v: '12.10 (목)', s: '12:00 – 16:00 (변동 가능)' },
              { k: '장소', v: '슈피겐홀', s: '슈피겐HQ A동 지하2층' },
              { k: '정원', v: '200명', s: '선착순 마감' },
            ].map((x, i) => (
              <div
                key={x.k}
                style={{
                  flex: '1 1 33%',
                  minWidth: 110,
                  padding: '4px 8px',
                  borderLeft: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.1)',
                }}
              >
                <p style={{ fontSize: '0.66rem', color: GOLD, fontWeight: 800, letterSpacing: '1.5px', marginBottom: 6 }}>
                  {x.k}
                </p>
                <p style={{ fontSize: '0.98rem', fontWeight: 900, letterSpacing: '-0.02em' }}>{x.v}</p>
                <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.45)', marginTop: 3 }}>{x.s}</p>
              </div>
            ))}
          </div>

          <div className="bf-in bf-d5">
            <a
              href="#second-checkout"
              style={{
                display: 'inline-block',
                padding: '18px 40px',
                background: `linear-gradient(135deg, ${GOLD} 0%, #E8C455 100%)`,
                color: '#1a1400',
                borderRadius: 100,
                fontSize: '1.02rem',
                fontWeight: 900,
                textDecoration: 'none',
                letterSpacing: '-0.01em',
              }}
            >
              12/10 2차 세미나 신청하기
            </a>
            <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.4)', marginTop: 14, lineHeight: 1.7 }}>
              12월 10일 · 슈피겐홀 · 참가비 199,000원
            </p>
          </div>
        </div>
      </header>

      <SeminarOutcome />

      <main style={{ maxWidth: 680, margin: '0 auto', padding: '0 24px 80px' }}>
        {/* ===== 문제 제기 ===== */}
        <section style={{ padding: 'clamp(56px,10vw,84px) 0 0' }}>
          <p style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '2.5px', color: GOLD, marginBottom: 14 }}>
            혼자시죠
          </p>
          <h2
            style={{
              fontSize: 'clamp(1.45rem,5vw,2rem)',
              fontWeight: 900,
              lineHeight: 1.45,
              letterSpacing: '-0.04em',
              wordBreak: 'keep-all',
              marginBottom: 22,
            }}
          >
            샵 운영, 혼자 하시느라
            <br />
            많이 벅차시죠
          </h2>
          <p
            style={{
              fontSize: '1rem',
              color: 'rgba(255,255,255,0.68)',
              lineHeight: 2.05,
              wordBreak: 'keep-all',
              marginBottom: 26,
            }}
          >
            시술은 배웠는데 그 다음을 알려주는 사람이 없습니다.
            홍보도, 가격도, 예약도 전부 혼자 정해야 합니다.
            물어볼 데가 없어서 검색만 하다 하루가 가고,
            그러는 사이에 옆 샵은 단가를 내립니다.
          </p>

          <div className="bf-talk">
            {PAINS.map((p, i) => (
              <div
                key={p.lines[0]}
                className={`bf-say ${i % 2 === 0 ? 'l' : 'r'}`}
                data-reveal={i % 2 === 0 ? 'left' : 'right'}
              >
                <div className="bf-say-b">
                  {p.lines.map((ln, j) => (
                    <span key={ln} style={{ display: 'block', color: j === p.hi ? GOLD : '#fff' }}>
                      {ln}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <p
            style={{
              padding: '22px 24px',
              background: 'rgba(201,162,39,0.08)',
              borderLeft: `3px solid ${GOLD}`,
              borderRadius: '0 12px 12px 0',
              color: '#fff',
              fontWeight: 700,
              lineHeight: 1.95,
              fontSize: '1rem',
              wordBreak: 'keep-all',
            }}
          >
            기술이 부족해서가 아닙니다.
            <br />
            혼자여서 그렇습니다.
          </p>
        </section>

        {/* ===== 권위 부여 ===== */}
        <section style={{ padding: 'clamp(56px,10vw,84px) 0 0' }}>
          <p style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '2.5px', color: GOLD, marginBottom: 14 }}>
            WHO WE ARE
          </p>
          <h2
            style={{
              fontSize: 'clamp(1.45rem,5vw,2rem)',
              fontWeight: 900,
              lineHeight: 1.45,
              letterSpacing: '-0.04em',
              wordBreak: 'keep-all',
              marginBottom: 18,
            }}
          >
            저희도 쉬웠던 건
            <br />
            아니었습니다
          </h2>
          <p
            style={{
              fontSize: '1rem',
              color: 'rgba(255,255,255,0.65)',
              lineHeight: 2.05,
              wordBreak: 'keep-all',
              marginBottom: 28,
            }}
          >
            세 사람 다 원장님과 똑같은 자리에서 시작했어요.
            예약 없는 날도 겪었고, 단가를 내려도 봤고, 물어볼 데가 없어서 한참 헤맸습니다.
            <br />
            <br />
            그 시간을 지나왔기 때문에, 지금 이 이야기를 할 수 있습니다.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
            {CREDS.map((c, i) => (
              <div
                key={c.brand}
                className={`bf-cred${i % 2 === 1 ? ' rev' : ''}`}
                data-reveal={i % 2 === 1 ? 'right' : 'left'}
              >
                {/* 인물을 크게 깔고 은은하게 비치게 */}
                <div className="bf-cred-photo">
                  <Image
                    src={'credImg' in c && c.credImg ? c.credImg : c.img}
                    alt={`${c.brand} ${c.name}`}
                    width={910}
                    height={1000}
                    sizes="(max-width: 680px) 60vw, 300px"
                  />
                </div>

                {/* 본인이 말하듯 말풍선으로 */}
                <div className="bf-bubble">
                  <span className="bf-tail" />
                  <p style={{ fontSize: '0.62rem', fontWeight: 900, letterSpacing: '2px', color: GOLD, marginBottom: 7 }}>
                    {c.since}
                  </p>
                  <p style={{ fontSize: '1.12rem', fontWeight: 900, letterSpacing: '-0.025em', marginBottom: 11 }}>
                    {c.brand}
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'rgba(255,255,255,0.5)', marginLeft: 8, letterSpacing: 0 }}>
                      {c.name}
                    </span>
                  </p>
                  {c.lines.map((l) => (
                    <p
                      key={l}
                      style={{
                        fontSize: '0.83rem',
                        color: 'rgba(255,255,255,0.78)',
                        lineHeight: 1.75,
                        wordBreak: 'keep-all',
                        paddingLeft: 12,
                        position: 'relative',
                      }}
                    >
                      <span style={{ position: 'absolute', left: 0, color: GOLD }}>·</span>
                      {l}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ===== 위기 진단 ===== */}
        <section style={{ padding: 'clamp(56px,10vw,84px) 0 0' }}>
          <p style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '2.5px', color: GOLD, marginBottom: 14 }}>
            WHY NOW
          </p>
          <h2
            style={{
              fontSize: 'clamp(1.45rem,5vw,2rem)',
              fontWeight: 900,
              lineHeight: 1.45,
              letterSpacing: '-0.04em',
              wordBreak: 'keep-all',
              marginBottom: 24,
            }}
          >
            곧 &lsquo;9만 원 시대&rsquo;가 옵니다
          </h2>
          <div style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.68)', lineHeight: 2.05, wordBreak: 'keep-all' }}>
            <p style={{ marginBottom: 18 }}>
              반영구 합법화 논의가 진행 중입니다. 합법화되면 문턱이 낮아지고, 지금보다 훨씬 많은 사람이
              이 시장에 들어옵니다. 거기에 AI로 누구나 그럴듯한 홍보물을 찍어냅니다.
            </p>
            <p style={{ marginBottom: 18 }}>
              새로 들어온 사람들이 제일 먼저 쓰는 무기는 가격입니다. 15만 원이 12만 원이 되고,
              12만 원이 9만 원이 됩니다. 이미 시작된 동네도 있습니다.
            </p>
            <p
              style={{
                padding: '22px 24px',
                background: 'rgba(201,162,39,0.08)',
                borderLeft: `3px solid ${GOLD}`,
                borderRadius: '0 12px 12px 0',
                color: '#fff',
                fontWeight: 700,
                lineHeight: 1.95,
              }}
            >
              그때 시장은 둘로 갈라집니다.
              <br />
              가격으로 버티다 지치는 쪽과,
              <br />
              가격을 안 물어보고 찾아오는 쪽.
            </p>
            <p style={{ marginTop: 18 }}>
              그 갈림길이 지금입니다. 손님이 원장님을 찾아오게 만드는 판은,
              가격 경쟁이 시작되기 <strong style={{ color: '#fff' }}>전에</strong> 깔아둬야 합니다.
            </p>
          </div>
        </section>

        {/* ===== 이런 분 ===== */}
        <section style={{ padding: 'clamp(56px,10vw,84px) 0 0' }}>
          <p style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '2.5px', color: GOLD, marginBottom: 14 }}>
            FOR YOU
          </p>
          <h2
            style={{
              fontSize: 'clamp(1.45rem,5vw,2rem)',
              fontWeight: 900,
              lineHeight: 1.45,
              letterSpacing: '-0.04em',
              wordBreak: 'keep-all',
              marginBottom: 10,
            }}
          >
            하나라도 해당되면
            <br />
            오셔야 합니다
          </h2>
          <p style={{ fontSize: '0.92rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.8, marginBottom: 24 }}>
            월 매출 300만 원 이하 반영구 원장님을 기준으로 준비했습니다.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
            {SYMPTOMS.map((s) => (
              <div
                key={s}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 13,
                  background: 'rgba(255,255,255,0.035)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 13,
                  padding: '17px 19px',
                }}
              >
                <span style={{ color: GOLD, fontWeight: 900, fontSize: '0.95rem', lineHeight: 1.7, flexShrink: 0 }}>✓</span>
                <span
                  style={{
                    fontSize: '0.95rem',
                    color: 'rgba(255,255,255,0.85)',
                    lineHeight: 1.7,
                    wordBreak: 'keep-all',
                  }}
                >
                  {s}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ===== 강사 ===== */}
        <section style={{ padding: 'clamp(56px,10vw,84px) 0 0' }}>
          <p style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '2.5px', color: GOLD, marginBottom: 14 }}>
            SPEAKERS
          </p>
          <h2
            style={{
              fontSize: 'clamp(1.45rem,5vw,2rem)',
              fontWeight: 900,
              lineHeight: 1.45,
              letterSpacing: '-0.04em',
              wordBreak: 'keep-all',
              marginBottom: 10,
            }}
          >
            반영구 원장 세 명이
            <br />
            직접 말씀드립니다
          </h2>
          <p
            style={{
              fontSize: '0.92rem',
              color: 'rgba(255,255,255,0.45)',
              lineHeight: 1.85,
              marginBottom: 26,
              wordBreak: 'keep-all',
            }}
          >
            강사를 섭외한 게 아니라, 같은 시장에서 먼저 넘어간 원장들이 모였습니다.
            세 사람이 겪은 순서 그대로 진단 · 구조 · 실행으로 이어집니다.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {SPEAKERS.map((sp) => (
              <div
                key={sp.name}
                style={{
                  background: 'rgba(255,255,255,0.035)',
                  border: '1px solid rgba(255,255,255,0.09)',
                  borderRadius: 18,
                  overflow: 'hidden',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'stretch' }}>
                  <div style={{ position: 'relative', width: 116, flexShrink: 0, background: '#141416' }}>
                    <Image
                      src={sp.img}
                      alt={sp.name}
                      fill
                      sizes="116px"
                      style={{ objectFit: 'cover', objectPosition: 'top center' }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(180deg, rgba(11,11,13,0) 45%, rgba(11,11,13,0.55) 100%)',
                      }}
                    />
                  </div>
                  <div style={{ padding: '20px 20px 20px 18px', flex: 1, minWidth: 0 }}>
                    <span
                      style={{
                        display: 'inline-block',
                        fontSize: '0.64rem',
                        fontWeight: 900,
                        letterSpacing: '1.5px',
                        color: GOLD,
                        background: 'rgba(201,162,39,0.12)',
                        border: '1px solid rgba(201,162,39,0.3)',
                        borderRadius: 6,
                        padding: '3px 8px',
                        marginBottom: 10,
                      }}
                    >
                      {sp.tag}
                    </span>
                    <p style={{ fontSize: '1.08rem', fontWeight: 900, letterSpacing: '-0.02em' }}>
                      {sp.name}
                      <span
                        style={{
                          fontSize: '0.78rem',
                          fontWeight: 700,
                          color: 'rgba(255,255,255,0.45)',
                          marginLeft: 8,
                          letterSpacing: 0,
                        }}
                      >
                        {sp.role}
                      </span>
                    </p>
                    <p
                      style={{
                        fontSize: '0.92rem',
                        color: 'rgba(255,255,255,0.8)',
                        fontWeight: 700,
                        lineHeight: 1.6,
                        marginTop: 8,
                        wordBreak: 'keep-all',
                      }}
                    >
                      {sp.title}
                    </p>
                  </div>
                </div>
                <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', padding: '15px 20px' }}>
                  {sp.points.map((pt) => (
                    <p
                      key={pt}
                      style={{
                        fontSize: '0.86rem',
                        color: 'rgba(255,255,255,0.55)',
                        lineHeight: 1.85,
                        wordBreak: 'keep-all',
                        paddingLeft: 14,
                        position: 'relative',
                      }}
                    >
                      <span style={{ position: 'absolute', left: 0, color: 'rgba(255,255,255,0.3)' }}>·</span>
                      {pt}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ===== 가져가는 것 ===== */}
        <section style={{ padding: 'clamp(56px,10vw,84px) 0 0' }}>
          <p style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '2.5px', color: GOLD, marginBottom: 14 }}>
            TAKE HOME
          </p>
          <h2
            style={{
              fontSize: 'clamp(1.45rem,5vw,2rem)',
              fontWeight: 900,
              lineHeight: 1.45,
              letterSpacing: '-0.04em',
              wordBreak: 'keep-all',
              marginBottom: 24,
            }}
          >
            듣고 끝나는 자리가
            <br />
            아닙니다
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {TAKEAWAYS.map((t) => (
              <div
                key={t.title}
                style={{
                  display: 'flex',
                  gap: 16,
                  background: 'rgba(255,255,255,0.035)',
                  border: '1px solid rgba(255,255,255,0.09)',
                  borderRadius: 16,
                  padding: '20px 22px',
                }}
              >
                <span style={{ fontSize: '1.45rem', lineHeight: 1.2, flexShrink: 0 }}>{t.emoji}</span>
                <div>
                  <p style={{ fontSize: '1rem', fontWeight: 900, letterSpacing: '-0.02em', marginBottom: 7 }}>
                    {t.title}
                  </p>
                  <p
                    style={{
                      fontSize: '0.89rem',
                      color: 'rgba(255,255,255,0.58)',
                      lineHeight: 1.85,
                      wordBreak: 'keep-all',
                    }}
                  >
                    {t.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ===== 타임테이블 ===== */}
        <section style={{ padding: 'clamp(56px,10vw,84px) 0 0' }}>
          <p style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '2.5px', color: GOLD, marginBottom: 14 }}>
            SCHEDULE
          </p>
          <h2
            style={{
              fontSize: 'clamp(1.45rem,5vw,2rem)',
              fontWeight: 900,
              lineHeight: 1.45,
              letterSpacing: '-0.04em',
              marginBottom: 24,
            }}
          >
            4시간, 이렇게 씁니다
          </h2>

          <div
            style={{
              background: 'rgba(255,255,255,0.035)',
              border: '1px solid rgba(255,255,255,0.09)',
              borderRadius: 18,
              overflow: 'hidden',
            }}
          >
            {SCHEDULE.map((s, i) => (
              <div
                key={s.time}
                style={{
                  display: 'flex',
                  gap: 16,
                  padding: '17px 20px',
                  borderTop: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.07)',
                }}
              >
                <span
                  style={{
                    fontSize: '0.85rem',
                    fontWeight: 900,
                    color: GOLD,
                    minWidth: 46,
                    flexShrink: 0,
                    letterSpacing: '-0.02em',
                    lineHeight: 1.75,
                  }}
                >
                  {s.time}
                </span>
                <div style={{ minWidth: 0 }}>
                  <p style={{ fontSize: '0.94rem', fontWeight: 800, lineHeight: 1.6, wordBreak: 'keep-all' }}>
                    {s.title}
                  </p>
                  {s.desc && (
                    <p
                      style={{
                        fontSize: '0.83rem',
                        color: 'rgba(255,255,255,0.45)',
                        lineHeight: 1.75,
                        marginTop: 4,
                        wordBreak: 'keep-all',
                      }}
                    >
                      {s.desc}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
          <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.35)', marginTop: 12, lineHeight: 1.75 }}>
            진행 상황에 따라 순서와 시간은 조금 달라질 수 있습니다.
          </p>
        </section>

        <SecondRegistration availability={secondAvailability} />

        {/* ===== 오시는 길 ===== */}
        <section style={{ padding: 'clamp(48px,8vw,68px) 0 0' }}>
          <div
            style={{
              background: 'rgba(255,255,255,0.035)',
              border: '1px solid rgba(255,255,255,0.09)',
              borderRadius: 18,
              padding: '24px 24px',
            }}
          >
            <p style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '2.5px', color: GOLD, marginBottom: 16 }}>
              2차 참석자 안내 · 12월 10일
            </p>
            {[
              { k: '일시', v: '2026년 12월 10일 (목) 12:00 – 16:00 (변동 가능)' },
              { k: '장소', v: '슈피겐홀' },
              { k: '주소', v: '봉은사로 446 슈피겐HQ A동 지하2층' },
              { k: '지도', v: <a href="https://naver.me/5NF3KxKW" target="_blank" rel="noopener noreferrer" style={{ color: GOLD, textDecoration: 'underline' }}>네이버 지도에서 슈피겐홀 보기 ↗</a> },
              { k: '정원', v: '200명 · 선착순 마감' },
            ].map((x, i) => (
              <div
                key={x.k}
                style={{
                  display: 'flex',
                  gap: 14,
                  padding: '11px 0',
                  borderTop: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.07)',
                }}
              >
                <span
                  style={{
                    fontSize: '0.82rem',
                    fontWeight: 800,
                    color: 'rgba(255,255,255,0.4)',
                    minWidth: 40,
                    flexShrink: 0,
                    lineHeight: 1.8,
                  }}
                >
                  {x.k}
                </span>
                <span
                  style={{
                    fontSize: '0.89rem',
                    color: 'rgba(255,255,255,0.82)',
                    lineHeight: 1.8,
                    wordBreak: 'keep-all',
                  }}
                >
                  {x.v}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ===== FAQ ===== */}
        <section style={{ padding: 'clamp(56px,10vw,84px) 0 0' }}>
          <p style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '2.5px', color: GOLD, marginBottom: 14 }}>
            FAQ
          </p>
          <h2
            style={{
              fontSize: 'clamp(1.45rem,5vw,2rem)',
              fontWeight: 900,
              lineHeight: 1.45,
              letterSpacing: '-0.04em',
              marginBottom: 24,
            }}
          >
            자주 묻는 질문
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {FAQS.map((f) => (
              <div
                key={f.q}
                style={{
                  background: 'rgba(255,255,255,0.035)',
                  border: '1px solid rgba(255,255,255,0.09)',
                  borderRadius: 14,
                  padding: '19px 21px',
                }}
              >
                <p
                  style={{
                    fontSize: '0.93rem',
                    fontWeight: 800,
                    marginBottom: 9,
                    lineHeight: 1.6,
                    wordBreak: 'keep-all',
                  }}
                >
                  Q. {f.q}
                </p>
                <p
                  style={{
                    fontSize: '0.88rem',
                    color: 'rgba(255,255,255,0.58)',
                    lineHeight: 1.95,
                    wordBreak: 'keep-all',
                  }}
                >
                  {f.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ===== 마지막 ===== */}
        <section style={{ padding: 'clamp(56px,10vw,84px) 0 0', textAlign: 'center' }}>
          <p
            style={{
              fontSize: 'clamp(1.15rem,4.2vw,1.5rem)',
              fontWeight: 900,
              lineHeight: 1.7,
              letterSpacing: '-0.035em',
              wordBreak: 'keep-all',
              marginBottom: 20,
            }}
          >
            2년 뒤에도 혼자
            <br />
            헤매고 싶지 않다면
          </p>
          <p
            style={{
              fontSize: '0.95rem',
              color: 'rgba(255,255,255,0.5)',
              lineHeight: 1.95,
              wordBreak: 'keep-all',
              marginBottom: 30,
            }}
          >
            12월 10일 하루, 4시간만 내주세요.
          </p>
          <a
            href="#second-checkout"
            style={{
              display: 'inline-block',
              padding: '18px 40px',
              background: `linear-gradient(135deg, ${GOLD} 0%, #E8C455 100%)`,
              color: '#1a1400',
              borderRadius: 100,
              fontSize: '1.02rem',
              fontWeight: 900,
              textDecoration: 'none',
            }}
          >
            12/10 2차 세미나 신청하기
          </a>
        </section>

        <p
          style={{
            fontSize: '0.78rem',
            color: 'rgba(255,255,255,0.3)',
            textAlign: 'center',
            lineHeight: 2,
            marginTop: 56,
          }}
        >
          주최 · 반플루언서 (뷰티처 · EAZY · 한땀)
          <br />
          신청·결제·변경·취소 등 모든 문의는{' '}
          <a
            href="https://pf.kakao.com/_yCZQn/chat"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'rgba(255,255,255,0.5)', textDecoration: 'underline' }}
          >
            찐이지 카카오톡 채널
          </a>
          로 주세요.
        </p>
      </main>
    </div>
  );
}
