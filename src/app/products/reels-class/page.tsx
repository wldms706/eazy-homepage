import type { Metadata } from 'next';
import Link from 'next/link';
import CheckoutClient from './CheckoutClient';
import FAQ from './FAQ';
import PixelTracker from './PixelTracker';
import CurriculumClient from './CurriculumClient';
import { getProduct } from '@/lib/products';

export const metadata: Metadata = {
  title: '릴스는 조회수 장사가 아닙니다. 예약을 만드는 구조입니다. | EAZY',
  description: '뷰티샵 원장님을 위한 릴스 실전 강의 — 총 8강 커리큘럼. 120만원 방문 대행에서 뽑아낸 예약 만드는 구조를 온라인으로.',
  openGraph: {
    title: '릴스는 예약을 만드는 구조입니다 | EAZY 릴스 강의',
    description: '뷰티샵 릴스 실전 강의 — 기획·촬영·편집·메타광고·네이버 검색 대응 총 8강',
    images: ['https://vz-330f6a14-c17.b-cdn.net/2e4b2bbf-a7ce-4291-82ba-8831135cd2bd/thumbnail_5faccef5.jpg'],
    type: 'website',
  },
};

// 파트별 커리큘럼 · 상세페이지는 모두 결제 후 열람 (미리보기는 /preview 페이지에서만)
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
      { no: 5, title: '돈이 되는 릴스에 필수로 들어가야 하는 장면' },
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

const PAIN_EXAMPLES = [
  { emoji: '🎬', text: '예쁜 비포 & 애프터 영상', highlight: '광고 돌려보고' },
  { emoji: '📸', text: '시술 사진', highlight: '광고 돌려보고' },
  { emoji: '🎭', text: '유행하는 밈', highlight: '따라해보고' },
];

const COACHING_RESULTS = [
  { icon: '✔', text: '단 1편 릴스로 매출 최소 3배' },
  { icon: '✔', text: '광고 전환 안정화' },
  { icon: '✔', text: '검색 유입까지 연결' },
];

const REVENUE_CASES = [
  { label: 'A 원장님', region: '서울', before: '월 200~300만 원', after: '월 500~600만 원' },
  { label: 'B 원장님', region: '충남', before: '월 350만 원', after: '월 700~800만 원' },
  { label: 'C 원장님', region: '경기', before: '월 140만 원', after: '월 700만 원' },
  { label: 'D 원장님', region: '인천', before: '월 300만 원', after: '월 1,800만 원' },
  { label: 'E 원장님', region: '경기', before: '월 100만 원 이하', after: '월 300만 원' },
  { label: 'F 원장님', region: '충남', before: '오픈 직후', after: '월 400만 원', tag: '오픈하자마자!' },
];

const AUTHORITY = [
  { label: '정감브로우 운영', value: '7년' },
  { label: '뉴질랜드 반영구 시술', value: '6개월' },
  { label: '2024년 블로그 전자강의', value: '+5,000만원' },
  { label: '누적 매출', value: '10억+' },
];

const SPECIAL_GIFTS = [
  {
    emoji: '🤖',
    title: '릴스 대사 뽑는 GPTs',
    desc: '현재 330만원 코칭 원장님만 쓰는 대본 GPT 무료 제공 (v2 · 강한 후킹 자동 생성)',
    value: '',
  },
  {
    emoji: '📘',
    title: '메타광고 셋팅 교재',
    desc: '광고 계정·픽셀·캠페인 셋팅부터 소재 세팅까지 그대로 따라 하는 실전 교재',
    value: '',
  },
  {
    emoji: '📝',
    title: '블로그라이터 PRO 한 달 무료',
    desc: '쓰기만 하면 되는 상위노출 블로그 라이터 · 원장님 계정 전용 쿠폰 자동 발급',
    value: '월 12,900원 · 30일 무료',
  },
  {
    emoji: '💬',
    title: '원장님 1:1 피드백 1회',
    desc: '더 이상 혼자 버벅거리지 않도록, 원장님이 직접 피드백 · 완성본보다 대본을 먼저 보내주시면 훨씬 정확합니다',
    value: '',
    highlight: true,
  },
];

export default function ReelsClassPage() {
  const product = getProduct('reels-class');
  const previewUrl = product?.previewVideoUrl;

  return (
    <div style={{ background: '#fff', minHeight: '100vh' }}>
      <PixelTracker />
      {/* Header */}
      <header style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, background: 'rgba(17,17,17,0.95)', backdropFilter: 'blur(20px)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/" style={{ fontSize: '1.2rem', fontWeight: 900, color: '#fff', border: '2px solid rgba(255,255,255,0.3)', padding: '4px 12px', borderRadius: 8, textDecoration: 'none' }}>EAZY.</Link>
          <Link href="/courses" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', textDecoration: 'none' }}>← 유료강의</Link>
        </div>
      </header>

      {/* 힉스필드 강의 무료 포함 안내 배너 */}
      <div
        style={{
          marginTop: 60,
          background: 'linear-gradient(135deg, #0F1830 0%, #2A5FFF 100%)',
          color: '#fff',
          padding: '11px 16px',
          textAlign: 'center',
          fontSize: '0.88rem',
          fontWeight: 700,
          letterSpacing: '0.2px',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
        }}
      >
        <span style={{
          background: '#FFE082', color: '#0F1830',
          padding: '3px 10px', borderRadius: 100,
          fontSize: '0.72rem', fontWeight: 900,
          marginRight: 10, letterSpacing: '0.5px',
        }}>
          🎁 무료 포함
        </span>
        <span style={{ opacity: 0.97 }}>
          이 강의 하나로 <strong style={{ color: '#FFE082' }}>힉스필드 강의(4강)까지 함께</strong> 드려요
        </span>
      </div>

      {/* Hero */}
      <section style={{
        background: 'linear-gradient(135deg, #1a1a1a 0%, #2a1a2a 50%, #1a1a1a 100%)',
        color: '#fff', padding: '80px 24px 100px', textAlign: 'center',
      }}>
        <div style={{ maxWidth: 820, margin: '0 auto' }}>
          <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.65)', letterSpacing: '3px', textTransform: 'uppercase', fontWeight: 800, marginBottom: 24 }}>
            REELS CLASS · 2기 오픈
          </p>

          {/* 메인 헤드라인 · 실사례 숫자로 결과 강조 */}
          <h1 style={{ fontSize: 'clamp(1.7rem, 5vw, 2.9rem)', fontWeight: 900, lineHeight: 1.3, marginBottom: 22, wordBreak: 'keep-all', color: '#fff' }}>
            두 달 만에 평균 매출<br />
            <span style={{
              background: 'linear-gradient(135deg, #FF7A9A 0%, #FFE082 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontWeight: 900,
            }}>140만원 → 700만원</span>
          </h1>
          <p style={{ fontSize: 'clamp(1.05rem, 2.8vw, 1.3rem)', color: 'rgba(255,255,255,0.95)', lineHeight: 1.75, marginBottom: 34, wordBreak: 'keep-all', fontWeight: 800 }}>
            우연이 아닙니다.
            <br />
            <span style={{ fontSize: '0.85em', color: 'rgba(255,255,255,0.75)', fontWeight: 600 }}>
              209,000원으로 <strong style={{ color: '#FFE082' }}>&lsquo;예약이 들어오는 릴스 구조&rsquo;</strong> 그대로 가져가세요.
            </span>
          </p>

          <div style={{ marginBottom: 42 }}>
            <a href="#buy" style={{
              display: 'inline-block',
              background: 'linear-gradient(135deg, #DC2743 0%, #BC1888 100%)',
              color: '#fff',
              padding: '18px 40px', borderRadius: 100,
              fontWeight: 900, fontSize: '1.05rem',
              textDecoration: 'none',
              boxShadow: '0 12px 30px rgba(220,39,67,0.4)',
            }}>
              지금 시작하기 →
            </a>
          </div>

          {/* 신뢰 지표 · 8,000만원 누적 매출 */}
          <div style={{
            borderTop: '1px solid rgba(255,255,255,0.12)',
            paddingTop: 34,
            marginTop: 8,
          }}>
            <p style={{ fontSize: 'clamp(0.9rem, 2.3vw, 1.05rem)', color: 'rgba(255,255,255,0.7)', fontWeight: 700, marginBottom: 10, letterSpacing: '0.5px' }}>
              릴스로 만든 원장님들 매출 합계
            </p>
            <p style={{ fontSize: 'clamp(1.8rem, 5.5vw, 2.8rem)', fontWeight: 900, lineHeight: 1.15, marginBottom: 16, wordBreak: 'keep-all' }}>
              <span style={{
                background: 'linear-gradient(135deg, #FF7A9A 0%, #FFE082 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>
                누적 매출 8,000만원.
              </span>
            </p>
            <p style={{ fontSize: 'clamp(0.92rem, 2.3vw, 1.05rem)', color: 'rgba(255,255,255,0.85)', lineHeight: 1.7, wordBreak: 'keep-all', fontWeight: 600 }}>
              <strong style={{ color: '#FFE082' }}>매출 오르는 릴스 구조</strong>입니다.
              이제 원장님도 <strong style={{ color: '#FFE082' }}>혼자 만드실 수 있게</strong> 담았어요.
            </p>

            {/* 매출 오른 실사례 · 히어로 하단 작은 리스트 */}
            <div style={{
              marginTop: 24,
              paddingTop: 20,
              borderTop: '1px dashed rgba(255,255,255,0.12)',
            }}>
              <p style={{
                fontSize: '0.7rem', fontWeight: 700,
                color: 'rgba(255,255,255,0.5)',
                letterSpacing: '2px', textTransform: 'uppercase',
                marginBottom: 12,
              }}>
                Real Cases · 매출 변화 사례
              </p>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                gap: 10,
              }}>
                {REVENUE_CASES.slice(0, 4).map((c, i) => (
                  <div key={i} style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: 10,
                    padding: '12px 14px',
                    textAlign: 'left',
                  }}>
                    <p style={{
                      fontSize: '0.68rem', fontWeight: 700,
                      color: 'rgba(255,255,255,0.55)',
                      marginBottom: 8, letterSpacing: '0.5px',
                    }}>
                      {c.label} · {c.region}
                    </p>
                    <div style={{
                      display: 'flex', flexDirection: 'column', gap: 2,
                      fontSize: '0.85rem', fontWeight: 800,
                      color: '#fff', lineHeight: 1.35,
                    }}>
                      <span style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.78rem', fontWeight: 700 }}>
                        {c.before.replace(' 원', '원')}
                      </span>
                      <span style={{ color: '#FFE082', fontSize: '0.7rem', fontWeight: 800 }}>↓</span>
                      <span style={{ color: '#FF7A9A', letterSpacing: '-0.01em' }}>
                        {c.after.replace(' 원', '원')}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <p style={{
                fontSize: '0.72rem', color: 'rgba(255,255,255,0.4)',
                marginTop: 10, fontStyle: 'italic',
              }}>
                · 릴스 코칭 진행 후 원장님 매장 실사례 · 자세한 케이스는 아래 &ldquo;매출 변화 케이스&rdquo; 섹션 참고
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 오프닝 영상 (무료 공개) + 제가 직접 찍어드린 릴스 9개 */}
      <section style={{ padding: '80px 24px', background: '#0f0f0f' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
          <p style={{ fontSize: '0.78rem', fontWeight: 800, color: '#FFE082', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: 14 }}>
            🎥 Reels Made By Jieun · 원장님 매장에서 제가 직접 찍은 릴스
          </p>

          {/* 가격 앵커링 카피 - 3x3 갤러리 위 */}
          <div style={{
            background: 'linear-gradient(135deg, rgba(220,39,67,0.15) 0%, rgba(188,24,136,0.15) 100%)',
            border: '1px solid rgba(255,224,130,0.3)',
            borderRadius: 16,
            padding: '26px 24px',
            marginBottom: 32,
          }}>
            <p style={{
              fontSize: 'clamp(1.1rem, 3.2vw, 1.45rem)', fontWeight: 900,
              color: '#fff', lineHeight: 1.65, wordBreak: 'keep-all',
            }}>
              원장님 매장에 <span style={{ color: '#FFE082' }}>직접 방문해서</span> 만든 릴스들이에요.<br />
              그때 <span style={{ color: '#FFE082' }}>440만원 방문 코칭</span>으로 알려드리던 촬영 · 편집 노하우를,<br />
              이제 <span style={{
                background: 'linear-gradient(135deg, #FF7A9A 0%, #FFE082 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontSize: '1.15em',
              }}>온라인 209,000원</span> 8강 강의로 담았습니다.
            </p>
            <p style={{
              fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)',
              lineHeight: 1.7, marginTop: 14, wordBreak: 'keep-all',
              fontWeight: 500,
            }}>
              원장님이 매장에서 혼자 촬영·편집·광고까지 하실 수 있게, 오프라인에서 손잡고 알려드리던 순서 그대로 정리했어요.
            </p>
          </div>

          {/* 9개 릴스 3x3 그리드 */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 10,
          }}>
            {[
              { src: '/coaching-videos/daehang.mp4', name: 'A 원장님' },
              { src: '/coaching-videos/coach-new.mp4', name: 'B 원장님' },
              { src: '/coaching-videos/coach-2.mp4', name: 'C 원장님' },
              { src: '/coaching-videos/coach-3.mp4', name: 'D 원장님' },
              { src: '/coaching-videos/coach-4.mp4', name: 'E 원장님' },
              { src: '/coaching-videos/coach-5.mp4', name: 'F 원장님' },
              { src: '/coaching-videos/coach-6.mp4', name: 'G 원장님' },
              { src: '/coaching-videos/coach-7.mp4', name: 'H 원장님' },
              { src: '/coaching-videos/coach-8.mp4', name: 'I 원장님' },
            ].map((v) => (
              <div key={v.src} style={{
                borderRadius: 10, overflow: 'hidden',
                background: '#000',
                border: '1px solid rgba(255,255,255,0.08)',
                position: 'relative',
              }}>
                <video
                  src={v.src}
                  autoPlay
                  loop
                  muted
                  playsInline
                  style={{
                    width: '100%',
                    aspectRatio: '9/16',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
                <span style={{
                  position: 'absolute',
                  bottom: 6, left: 6,
                  background: 'rgba(0,0,0,0.7)',
                  color: '#FFE082',
                  fontSize: '0.68rem',
                  fontWeight: 800,
                  padding: '3px 8px',
                  borderRadius: 100,
                }}>
                  {v.name}
                </span>
              </div>
            ))}
          </div>

          <p style={{
            fontSize: '0.9rem', color: 'rgba(255,255,255,0.65)',
            lineHeight: 1.8, marginTop: 24, wordBreak: 'keep-all',
          }}>
            💡 제가 직접 매장 가서 <strong style={{ color: '#FFE082' }}>기획·촬영·홍보</strong>한 실제 릴스들입니다.
          </p>
        </div>
      </section>

      {/* 문제 진단 (말풍선 스타일) */}
      <section style={{ padding: '100px 24px', background: '#0f0f0f', color: '#fff' }}>
        <div style={{ maxWidth: 640, margin: '0 auto' }}>
          {/* 상단 제목 */}
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <p style={{
              fontSize: 'clamp(1.05rem, 3vw, 1.3rem)',
              color: 'rgba(255,255,255,0.5)',
              fontWeight: 600, marginBottom: 10,
              wordBreak: 'keep-all',
            }}>
              대부분의 원장님들은
            </p>
            <h2 style={{
              fontSize: 'clamp(1.6rem, 5vw, 2.2rem)',
              fontWeight: 900, lineHeight: 1.4, wordBreak: 'keep-all',
            }}>
              이 <span style={{
                position: 'relative', display: 'inline-block',
                borderBottom: '3px solid #FFE082',
                paddingBottom: 2,
              }}>순서</span>로 실패합니다
            </h2>
          </div>

          {/* 말풍선 3개 (가운데 정렬) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginBottom: 56, alignItems: 'center' }}>
            {PAIN_EXAMPLES.map((p, i) => (
              <div key={i} style={{
                background: 'rgba(255,255,255,0.12)',
                padding: '18px 32px',
                borderRadius: 28,
                position: 'relative',
                boxShadow: '0 4px 14px rgba(0,0,0,0.3)',
                textAlign: 'center',
                maxWidth: '85%',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: 'clamp(0.95rem, 2.5vw, 1.05rem)', color: 'rgba(255,255,255,0.7)', fontWeight: 600 }}>
                    {p.text}
                  </span>
                  <strong style={{ fontSize: 'clamp(1rem, 2.7vw, 1.1rem)', color: '#fff', fontWeight: 900 }}>
                    {p.highlight}
                  </strong>
                </div>
                {/* 말풍선 꼬리 (가운데) */}
                <div style={{
                  position: 'absolute',
                  bottom: -8,
                  left: '50%',
                  transform: 'translateX(-50%) rotate(45deg)',
                  width: 20, height: 20,
                  background: 'rgba(255,255,255,0.12)',
                  borderRadius: 4,
                }} />
              </div>
            ))}
          </div>

          {/* 강한 결과: "왜 매출이 안 오르죠?" */}
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <p style={{
              fontSize: 'clamp(1.5rem, 5vw, 2rem)',
              fontWeight: 900,
              lineHeight: 1.4, wordBreak: 'keep-all',
              background: 'linear-gradient(135deg, #FF7A9A 0%, #FFE082 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: 6,
            }}>
              &ldquo;왜 매출이<br />안 오르죠?&rdquo;
            </p>
          </div>

          {/* 큰 느낌표 */}
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <div style={{
              display: 'inline-block',
              fontSize: 'clamp(3rem, 8vw, 4rem)',
              fontWeight: 900,
              background: 'linear-gradient(180deg, #fff 0%, #666 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              lineHeight: 1,
            }}>
              !
            </div>
          </div>

          {/* 하단 결론 */}
          <div style={{ textAlign: 'center' }}>
            <h3 style={{
              fontSize: 'clamp(1.3rem, 4vw, 1.7rem)',
              fontWeight: 900, lineHeight: 1.5, marginBottom: 10, wordBreak: 'keep-all',
            }}>
              문제는 <span style={{
                background: 'linear-gradient(135deg, #DC2743 0%, #FF7A9A 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>구조 없이 감</span>으로만
            </h3>
            <p style={{
              fontSize: 'clamp(1.1rem, 3.5vw, 1.4rem)',
              fontWeight: 900,
              color: '#fff',
              lineHeight: 1.5,
              wordBreak: 'keep-all',
            }}>
              하는 것입니다.
            </p>
            <p style={{
              fontSize: '0.85rem',
              color: 'rgba(255,255,255,0.4)',
              fontWeight: 700, letterSpacing: '3px',
              marginTop: 20,
              textTransform: 'uppercase',
            }}>
              STRUCTURE &gt; FEELING
            </p>
          </div>
        </div>
      </section>

      {/* 밈 릴스 증거 - 조회수는 있지만 예약 X */}
      <section style={{ padding: '90px 24px', background: '#1a1a1a', color: '#fff' }}>
        <div style={{ maxWidth: 780, margin: '0 auto' }}>
          <p style={{ fontSize: '0.78rem', fontWeight: 800, color: '#FF7A9A', letterSpacing: '3px', textTransform: 'uppercase', textAlign: 'center', marginBottom: 14 }}>
            🎬 Real Case · 저도 그랬어요
          </p>
          <h2 style={{
            fontSize: 'clamp(1.4rem, 4vw, 1.9rem)',
            fontWeight: 900, textAlign: 'center',
            lineHeight: 1.5, marginBottom: 16, wordBreak: 'keep-all',
          }}>
            트렌드 따라 <span style={{ color: '#FF7A9A' }}>의미 없는 밈 영상</span> 찍기
          </h2>
          <p style={{
            fontSize: '1rem', color: 'rgba(255,255,255,0.85)',
            textAlign: 'center', lineHeight: 1.9, marginBottom: 40,
            wordBreak: 'keep-all',
          }}>
            저도 한창 릴스 붐 일어났을 때<br />
            찍었던 밈 영상들입니다.
          </p>

          {/* 스크린샷 2개 나란히 */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 20, marginBottom: 32,
          }}>
            <div style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 16, padding: 14,
            }}>
              <div style={{
                background: '#000', borderRadius: 10, overflow: 'hidden',
                marginBottom: 12, aspectRatio: '9/16',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <img
                  src="/images/reels-class/meme-viral-1.png"
                  alt="바이럴 릴스 스크린샷 1"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>
              <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '0.72rem', fontWeight: 800, color: '#FFE082', letterSpacing: '1px', marginBottom: 4 }}>
                  조회수
                </p>
                <p style={{ fontSize: '1.5rem', fontWeight: 900, color: '#fff' }}>
                  94<span style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', marginLeft: 2 }}>만회</span>
                </p>
              </div>
            </div>

            <div style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 16, padding: 14,
            }}>
              <div style={{
                background: '#000', borderRadius: 10, overflow: 'hidden',
                marginBottom: 12, aspectRatio: '9/16',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <img
                  src="/images/reels-class/meme-viral-2.png"
                  alt="바이럴 릴스 스크린샷 2"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>
              <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '0.72rem', fontWeight: 800, color: '#FFE082', letterSpacing: '1px', marginBottom: 4 }}>
                  좋아요
                </p>
                <p style={{ fontSize: '1.5rem', fontWeight: 900, color: '#fff' }}>
                  1.1<span style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', marginLeft: 2 }}>만개</span>
                </p>
              </div>
            </div>
          </div>

          {/* 결정타 질문 */}
          <div style={{
            background: 'linear-gradient(135deg, #DC2743 0%, #BC1888 100%)',
            borderRadius: 20, padding: '28px 24px',
            textAlign: 'center',
            boxShadow: '0 20px 40px rgba(220,39,67,0.3)',
          }}>
            <p style={{
              fontSize: 'clamp(1.05rem, 3vw, 1.25rem)',
              fontWeight: 900, lineHeight: 1.6,
              marginBottom: 14, wordBreak: 'keep-all',
            }}>
              하지만 이런 영상이<br />
              <span style={{ color: '#FFE082' }}>예약과 이어질까요?</span>
            </p>
            <div style={{
              display: 'inline-block',
              background: 'rgba(0,0,0,0.35)',
              padding: '12px 32px', borderRadius: 100,
              fontSize: '1.4rem', fontWeight: 900,
              color: '#fff',
              letterSpacing: '4px',
            }}>
              ❌ NO
            </div>
          </div>

          <p style={{
            fontSize: '0.9rem', color: 'rgba(255,255,255,0.6)',
            textAlign: 'center', lineHeight: 1.9, marginTop: 32,
            wordBreak: 'keep-all',
          }}>
            조회수가 아무리 잘 나와도<br />
            <strong style={{ color: '#fff' }}>&ldquo;누구를 위한 콘텐츠인가?&rdquo;</strong>가 명확하지 않으면<br />
            예약으로 이어지지 않아요.
          </p>
        </div>
      </section>

      {/* 대비 - 구조 있는 릴스는? */}
      <section style={{ padding: '90px 24px', background: '#FAFAFA' }}>
        <div style={{ maxWidth: 780, margin: '0 auto' }}>
          <p style={{ fontSize: '0.78rem', fontWeight: 800, color: '#DC2743', letterSpacing: '3px', textTransform: 'uppercase', textAlign: 'center', marginBottom: 14 }}>
            🎯 반면에 · 구조 릴스는
          </p>
          <h2 style={{
            fontSize: 'clamp(1.4rem, 4vw, 1.9rem)',
            fontWeight: 900, textAlign: 'center',
            lineHeight: 1.5, marginBottom: 16, wordBreak: 'keep-all',
          }}>
            그럼 <span style={{ color: '#DC2743' }}>구조 있는 릴스</span>는 어떨까요?
          </h2>
          <p style={{
            fontSize: '1rem', color: '#666',
            textAlign: 'center', lineHeight: 1.9, marginBottom: 40,
            wordBreak: 'keep-all',
          }}>
            수강생 모집을 타겟으로 만든 릴스에<br />
            메타광고를 돌린 결과입니다.
          </p>

          {/* 릴스 스크린샷 + 결과 */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 24, marginBottom: 32,
            alignItems: 'center',
          }}>
            <div style={{
              background: '#fff',
              border: '1px solid #EBEBEB',
              borderRadius: 16, padding: 14,
              boxShadow: '0 8px 24px rgba(0,0,0,0.06)',
            }}>
              <div style={{
                background: '#000', borderRadius: 10, overflow: 'hidden',
                marginBottom: 12, aspectRatio: '9/16',
              }}>
                <img
                  src="/images/reels-class/reels-structured.png"
                  alt="구조 있는 릴스 (수강생 모집 광고)"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>
              <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '0.72rem', fontWeight: 800, color: '#DC2743', letterSpacing: '1px', marginBottom: 4 }}>
                  조회수
                </p>
                <p style={{ fontSize: '1.5rem', fontWeight: 900, color: '#1a1a1a' }}>
                  3.4<span style={{ fontSize: '0.9rem', color: '#666', marginLeft: 2 }}>만회</span>
                </p>
              </div>
            </div>

            <div>
              <div style={{
                background: 'linear-gradient(135deg, #1a1a1a 0%, #2A5FFF 100%)',
                color: '#fff',
                borderRadius: 16, padding: '28px 24px',
                textAlign: 'center',
                boxShadow: '0 12px 30px rgba(42,95,255,0.25)',
              }}>
                <p style={{ fontSize: '0.72rem', fontWeight: 800, color: '#FFE082', letterSpacing: '2px', marginBottom: 10 }}>
                  ✅ ACTUAL RESULT
                </p>
                <p style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: 14, wordBreak: 'keep-all', color: 'rgba(255,255,255,0.85)' }}>
                  광고 돌린 후
                </p>
                <p style={{
                  fontSize: 'clamp(2rem, 6vw, 2.6rem)',
                  fontWeight: 900,
                  color: '#FFE082',
                  lineHeight: 1.1, marginBottom: 8,
                }}>
                  16명
                </p>
                <p style={{ fontSize: '1.05rem', fontWeight: 900, marginBottom: 8, lineHeight: 1.5 }}>
                  수강생 모집 완료
                </p>
                <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.7 }}>
                  헤어스트로크 4주 완성 강의
                </p>
              </div>
            </div>
          </div>

          {/* 비교 정리 */}
          <div style={{
            background: '#fff',
            border: '2px solid #DC2743',
            borderRadius: 20, padding: '28px 24px',
            marginBottom: 24,
          }}>
            <p style={{ fontSize: '0.78rem', fontWeight: 800, color: '#DC2743', textAlign: 'center', letterSpacing: '2px', marginBottom: 20 }}>
              📊 결정적 차이
            </p>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: 16, textAlign: 'center',
            }}>
              <div style={{ padding: '14px 12px', background: '#FAFAFA', borderRadius: 12 }}>
                <p style={{ fontSize: '0.75rem', color: '#888', fontWeight: 700, marginBottom: 6 }}>밈 릴스</p>
                <p style={{ fontSize: '1.1rem', fontWeight: 900, color: '#1a1a1a', marginBottom: 4 }}>조회수 94만</p>
                <p style={{ fontSize: '0.9rem', fontWeight: 700, color: '#FF7A9A' }}>예약 · 매출 ❌</p>
              </div>
              <div style={{
                padding: '14px 12px',
                background: 'linear-gradient(135deg, #DC2743 0%, #BC1888 100%)',
                color: '#fff', borderRadius: 12,
              }}>
                <p style={{ fontSize: '0.75rem', opacity: 0.85, fontWeight: 700, marginBottom: 6 }}>구조 릴스</p>
                <p style={{ fontSize: '1.1rem', fontWeight: 900, marginBottom: 4 }}>조회수 3.4만</p>
                <p style={{ fontSize: '0.9rem', fontWeight: 900, color: '#FFE082' }}>수강생 16명 ✅</p>
              </div>
            </div>
          </div>

          <p style={{
            fontSize: 'clamp(1rem, 3vw, 1.15rem)',
            color: '#1a1a1a',
            textAlign: 'center', lineHeight: 1.7,
            fontWeight: 800, wordBreak: 'keep-all',
          }}>
            조회수 <strong style={{ color: '#DC2743' }}>27배 적어도</strong><br />
            <span style={{
              background: 'linear-gradient(135deg, #DC2743 0%, #BC1888 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>실제 매출로 연결되는</span> 릴스가 있습니다.
          </p>

          {/* 중간 CTA 1 */}
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <a href="#buy" style={{
              display: 'inline-block',
              background: 'linear-gradient(135deg, #DC2743 0%, #BC1888 100%)',
              color: '#fff',
              padding: '16px 36px', borderRadius: 100,
              fontWeight: 900, fontSize: '1rem',
              textDecoration: 'none',
              boxShadow: '0 12px 30px rgba(220,39,67,0.35)',
            }}>
              🎯 지금 수강하기 →
            </a>
            <p style={{ fontSize: '0.82rem', color: '#999', marginTop: 10 }}>
              1기 마감 · 2기 오픈 · 209,000원 (부가세 포함)
            </p>
          </div>
        </div>
      </section>

      {/* 매출 변화 케이스 (5명) */}
      <section style={{ padding: '90px 24px', background: '#fff' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <h2 style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)', fontWeight: 900, textAlign: 'center', lineHeight: 1.4, marginBottom: 8, wordBreak: 'keep-all' }}>
            순서를 바꾸자
          </h2>
          <h2 style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)', fontWeight: 900, textAlign: 'center', lineHeight: 1.4, marginBottom: 40, color: '#DC2743', wordBreak: 'keep-all' }}>
            매출도 달라졌습니다
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: 14,
          }}>
            {REVENUE_CASES.map((c, i) => {
              const hasTag = 'tag' in c && c.tag;
              return (
                <div key={i} style={{
                  background: hasTag ? 'linear-gradient(135deg, #FFF8E1 0%, #FFE082 100%)' : '#fff',
                  border: `1px solid ${hasTag ? '#FFD54F' : '#EBEBEB'}`,
                  borderRadius: 16,
                  padding: '20px 18px',
                  textAlign: 'center',
                  boxShadow: hasTag ? '0 8px 24px rgba(255,193,7,0.2)' : '0 4px 14px rgba(0,0,0,0.04)',
                  position: 'relative',
                }}>
                  {hasTag && (
                    <span style={{
                      position: 'absolute',
                      top: -10, left: '50%', transform: 'translateX(-50%)',
                      background: '#DC2743', color: '#fff',
                      fontSize: '0.68rem', fontWeight: 900,
                      padding: '4px 10px', borderRadius: 100,
                      whiteSpace: 'nowrap',
                      boxShadow: '0 4px 10px rgba(220,39,67,0.3)',
                    }}>
                      🔥 {c.tag}
                    </span>
                  )}
                  <p style={{ fontSize: '0.9rem', fontWeight: 900, color: '#DC2743', marginBottom: 4 }}>
                    {c.label}
                  </p>
                  <p style={{
                    fontSize: '0.72rem', fontWeight: 700,
                    color: hasTag ? '#7A5B00' : '#888',
                    marginBottom: 12,
                  }}>
                    📍 {c.region}
                  </p>
                  <p style={{ fontSize: '0.85rem', color: '#999', textDecoration: 'line-through', marginBottom: 8 }}>
                    {c.before}
                  </p>
                  <div style={{ fontSize: '1rem', color: '#ccc', marginBottom: 8 }}>↓</div>
                  <p style={{ fontSize: '1.05rem', fontWeight: 900, color: '#1a1a1a', lineHeight: 1.4, wordBreak: 'keep-all' }}>
                    {c.after}
                  </p>
                </div>
              );
            })}
          </div>

          <p style={{ fontSize: '0.78rem', color: '#999', textAlign: 'center', marginTop: 24, lineHeight: 1.7 }}>
            ※ 업종, 지역, 상품, 실행량에 따라 결과는 달라질 수 있습니다.
          </p>
        </div>
      </section>

      {/* REAL VOICES - 실제 원장님 카톡 후기 갤러리 */}
      <section style={{ padding: '90px 24px', background: '#fff' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <p style={{ fontSize: '0.85rem', fontWeight: 800, color: '#DC2743', letterSpacing: '3px', textTransform: 'uppercase', textAlign: 'center', marginBottom: 12 }}>
            💬 Real Voices · 진짜 목소리
          </p>
          <h2 style={{
            fontSize: 'clamp(1.5rem, 4vw, 2rem)', fontWeight: 900,
            textAlign: 'center', lineHeight: 1.4, marginBottom: 12, wordBreak: 'keep-all',
          }}>
            원장님들이 직접 보내주신<br />
            <span style={{ color: '#DC2743' }}>실제 카톡 후기</span>
          </h2>
          <p style={{
            fontSize: '0.95rem', color: '#666', textAlign: 'center',
            lineHeight: 1.8, marginBottom: 40, wordBreak: 'keep-all',
          }}>
            수치가 아닌 <strong style={{ color: '#1a1a1a' }}>현장의 목소리</strong>로 확인하세요.
          </p>

          {/* 후기 갤러리 (Masonry 그리드) */}
          <div style={{
            columnCount: 3,
            columnGap: 18,
          }} className="testimonials-columns">
            {[
              {
                src: '/images/reels-class/testimonials/6-1500man.jpg',
                tag: '월 1,500만원 달성',
                accent: '#DC2743',
              },
              {
                src: '/images/reels-class/testimonials/4-goal-achieved.jpg',
                tag: '2월 목표 매출 달성',
                accent: '#DC2743',
              },
              {
                src: '/images/reels-class/testimonials/5-follower-boost.jpg',
                tag: '릴스 1개 → 팔로워 20명',
                accent: '#2A5FFF',
              },
              {
                src: '/images/reels-class/testimonials/3-new-customers.jpeg',
                tag: '신규 손님 유입',
                accent: '#10B981',
              },
              {
                src: '/images/reels-class/testimonials/2-foreign-inquiry.jpeg',
                tag: '외국인 문의까지',
                accent: '#F09433',
              },
              {
                src: '/images/reels-class/testimonials/1-clinical-data.jpeg',
                tag: '광고 · 임상 데이터 축적',
                accent: '#BC1888',
              },
            ].map((t, i) => (
              <div key={i} style={{
                breakInside: 'avoid',
                marginBottom: 18,
                background: '#fff',
                border: '1px solid #EBEBEB',
                borderRadius: 14,
                overflow: 'hidden',
                boxShadow: '0 4px 14px rgba(0,0,0,0.05)',
                display: 'inline-block',
                width: '100%',
              }}>
                <img
                  src={t.src}
                  alt={t.tag}
                  style={{ width: '100%', display: 'block' }}
                />
                <div style={{
                  padding: '10px 14px',
                  borderTop: `2px solid ${t.accent}`,
                  background: '#FAFAFA',
                }}>
                  <p style={{
                    fontSize: '0.82rem',
                    fontWeight: 800,
                    color: t.accent,
                    lineHeight: 1.4,
                    wordBreak: 'keep-all',
                  }}>
                    ✓ {t.tag}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p style={{
            fontSize: '0.8rem', color: '#999', textAlign: 'center',
            marginTop: 24, lineHeight: 1.7,
          }}>
            ※ 원장님 개인정보 보호를 위해 일부 내용은 편집되었습니다.
          </p>

          {/* 중간 CTA 2 */}
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <a href="#buy" style={{
              display: 'inline-block',
              background: 'linear-gradient(135deg, #DC2743 0%, #BC1888 100%)',
              color: '#fff',
              padding: '16px 36px', borderRadius: 100,
              fontWeight: 900, fontSize: '1rem',
              textDecoration: 'none',
              boxShadow: '0 12px 30px rgba(220,39,67,0.35)',
            }}>
              💬 나도 이 후기 만들러 가기 →
            </a>
            <p style={{ fontSize: '0.82rem', color: '#999', marginTop: 10 }}>
              오프라인 방문 대행 120만원 → 온라인 209,000원 (부가세 포함)
            </p>
          </div>

          <style>{`
            @media (max-width: 900px) {
              .testimonials-columns {
                column-count: 2 !important;
              }
            }
            @media (max-width: 560px) {
              .testimonials-columns {
                column-count: 1 !important;
              }
            }
          `}</style>
        </div>
      </section>

      {/* 원장님 스토리 */}
      <section style={{ padding: '90px 24px', background: '#fff' }}>
        <div style={{ maxWidth: 780, margin: '0 auto' }}>
          <p style={{ fontSize: '0.85rem', fontWeight: 800, color: '#DC2743', letterSpacing: '2px', textTransform: 'uppercase', textAlign: 'center', marginBottom: 12 }}>
            Founder&apos;s Story
          </p>
          <h2 style={{ fontSize: 'clamp(1.4rem, 4vw, 1.9rem)', fontWeight: 900, textAlign: 'center', lineHeight: 1.5, marginBottom: 12, wordBreak: 'keep-all' }}>
            쌓여진 <span style={{ color: '#DC2743' }}>데이터</span>가 없다면<br />
            릴스광고도 <span style={{ color: '#DC2743' }}>무용지물</span>이 될 수 있습니다.
          </h2>
          <p style={{ fontSize: '1rem', color: '#666', textAlign: 'center', lineHeight: 1.9, marginBottom: 40, wordBreak: 'keep-all' }}>
            저는 <strong style={{ color: '#1a1a1a' }}>블로그 기반</strong>으로<br />
            <strong style={{ color: '#DC2743' }}>10억 매출</strong>을 만들었습니다.
          </p>

          <div style={{
            display: 'grid', gap: 12,
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            marginBottom: 40,
          }}>
            {AUTHORITY.map((a, i) => (
              <div key={i} style={{
                background: '#FAFAFA', border: '1px solid #EBEBEB',
                borderRadius: 14, padding: '20px 18px',
                textAlign: 'center',
              }}>
                <p style={{ fontSize: '0.78rem', color: '#888', fontWeight: 700, marginBottom: 6 }}>
                  {a.label}
                </p>
                <p style={{ fontSize: 'clamp(1rem, 3vw, 1.2rem)', fontWeight: 900, color: '#DC2743', lineHeight: 1.3 }}>
                  {a.value}
                </p>
              </div>
            ))}
          </div>

          <div style={{
            background: 'linear-gradient(135deg, #FFF8E1 0%, #FFE0A3 100%)',
            border: '1px solid #FFD27A',
            borderRadius: 16,
            padding: '28px 24px', textAlign: 'center',
          }}>
            <p style={{ fontSize: '1.05rem', fontWeight: 800, color: '#5C3D00', lineHeight: 1.8, wordBreak: 'keep-all' }}>
              폐업한 지 <strong>2년이 지났는데도</strong><br />
              아직 <strong style={{ color: '#B91C1C' }}>블로그 보고 예약 문의</strong>가 옵니다.
            </p>
            <p style={{ fontSize: '0.9rem', color: '#7A5B00', lineHeight: 1.7, marginTop: 14, wordBreak: 'keep-all' }}>
              이게 &ldquo;콘텐츠&rdquo;가 아니라<br />
              <strong>&ldquo;구조&rdquo;라는 증거</strong>입니다.
            </p>
          </div>

          {/* 실제 증거 - 카톡 문의 스크린샷 */}
          <div style={{
            marginTop: 32,
            background: '#fff',
            border: '1px solid #EBEBEB',
            borderRadius: 16,
            padding: '24px 20px',
            boxShadow: '0 8px 24px rgba(0,0,0,0.06)',
          }}>
            <div style={{ textAlign: 'center', marginBottom: 16 }}>
              <span style={{
                display: 'inline-block',
                background: '#DC2743', color: '#fff',
                padding: '5px 12px', borderRadius: 100,
                fontSize: '0.72rem', fontWeight: 900,
                letterSpacing: '1px',
                marginBottom: 10,
              }}>
                📸 REAL SCREENSHOT
              </span>
              <p style={{ fontSize: '0.95rem', fontWeight: 800, color: '#1a1a1a', lineHeight: 1.6, wordBreak: 'keep-all' }}>
                지금도 이런 문의가 옵니다
              </p>
            </div>
            <img
              src="/images/reels-class/still-inquiry-proof.png"
              alt="폐업 후에도 예약 문의가 오는 카톡 증거"
              style={{
                width: '100%',
                display: 'block',
                borderRadius: 12,
                border: '1px solid #F0F0F0',
              }}
            />
            <p style={{
              fontSize: '0.85rem',
              color: '#666',
              lineHeight: 1.7,
              marginTop: 14,
              textAlign: 'center',
              wordBreak: 'keep-all',
            }}>
              &ldquo;가게문 닫은 상태라서…&rdquo; 답장하는 게<br />
              <strong style={{ color: '#1a1a1a' }}>이젠 일상</strong>이 되어 버렸어요.
            </p>
          </div>
        </div>
      </section>

      {/* 릴스 + 네이버 검색 (통합 구조) */}
      <section style={{ padding: '90px 24px', background: '#FAFAFA' }}>
        <div style={{ maxWidth: 720, margin: '0 auto' }}>
          <h2 style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)', fontWeight: 900, textAlign: 'center', lineHeight: 1.4, marginBottom: 20, wordBreak: 'keep-all' }}>
            솔직히 말할게요.
          </h2>
          <p style={{ fontSize: '1.05rem', color: '#1a1a1a', textAlign: 'center', lineHeight: 1.9, marginBottom: 40, wordBreak: 'keep-all', fontWeight: 700 }}>
            릴스만 잘하면 매출 오른다고 믿는 순간,<br />
            <span style={{ color: '#DC2743' }}>광고비만 날릴 확률 높습니다.</span>
          </p>

          <div style={{
            background: '#fff', border: '1px solid #EBEBEB',
            borderRadius: 20, padding: '32px 28px',
            boxShadow: '0 4px 14px rgba(0,0,0,0.04)',
          }}>
            <p style={{ fontSize: '0.95rem', color: '#666', lineHeight: 1.9, marginBottom: 24, textAlign: 'center', wordBreak: 'keep-all' }}>
              왜냐하면 고객은 반드시<br />
              <strong style={{ color: '#1a1a1a' }}>네이버에서 한 번 더 검색</strong>하기 때문입니다.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                '그때 블로그 글이 없거나?',
                '상위노출이 안 되어 있거나?',
                '신뢰 구조가 없으면? (플레이스)',
              ].map((t, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  padding: '14px 18px',
                  background: '#FFF5F7', border: '1px solid #FFCCD5',
                  borderRadius: 12,
                }}>
                  <span style={{ fontSize: '1.3rem', flexShrink: 0 }}>❌</span>
                  <span style={{ fontSize: '0.95rem', fontWeight: 700, color: '#B91C5C' }}>{t}</span>
                </div>
              ))}
            </div>
            <p style={{
              fontSize: '1rem', textAlign: 'center', marginTop: 24,
              padding: '18px', background: '#1a1a1a', color: '#fff',
              borderRadius: 12, fontWeight: 800, lineHeight: 1.6, wordBreak: 'keep-all',
            }}>
              예약할 확률은 <span style={{ color: '#FF7A9A' }}>줄어들 겁니다.</span>
            </p>
          </div>
        </div>
      </section>

      {/* 추가 혜택 - 블로그라이터 한달 이용권 */}
      <section style={{ padding: '90px 24px', background: '#fff' }}>
        <div style={{ maxWidth: 720, margin: '0 auto', textAlign: 'center' }}>
          <p style={{ fontSize: '0.85rem', fontWeight: 800, color: '#2A5FFF', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: 12 }}>
            One More Thing 🎁
          </p>
          <h2 style={{ fontSize: 'clamp(1.4rem, 4vw, 1.9rem)', fontWeight: 900, lineHeight: 1.5, marginBottom: 12, wordBreak: 'keep-all' }}>
            블로그라이터 <span style={{ color: '#2A5FFF' }}>한 달 이용권</span>도<br />
            함께 드립니다.
          </h2>
          <p style={{ fontSize: '0.95rem', color: '#666', lineHeight: 1.9, marginBottom: 32, wordBreak: 'keep-all' }}>
            릴스만 잘한다고 매출이 안정되진 않아요.<br />
            네이버 검색 대응까지 <strong style={{ color: '#1a1a1a' }}>진짜 매출 구조</strong>를 만들어드립니다.
          </p>

          <div style={{
            background: 'linear-gradient(135deg, #F0F4FF 0%, #E0EAFF 100%)',
            border: '1px solid #C8D6FF',
            borderRadius: 20, padding: '32px 24px',
            marginBottom: 24,
          }}>
            <div style={{
              display: 'inline-block',
              background: '#2A5FFF', color: '#fff',
              padding: '6px 14px', borderRadius: 100,
              fontSize: '0.72rem', fontWeight: 900, letterSpacing: '1px',
              marginBottom: 16,
            }}>
              📝 BLOG WRITER PRO · 30 DAYS FREE
            </div>
            <h3 style={{ fontSize: 'clamp(1.15rem, 3.5vw, 1.4rem)', fontWeight: 900, color: '#1a1a1a', lineHeight: 1.5, marginBottom: 14, wordBreak: 'keep-all' }}>
              블로그라이터 <span style={{ color: '#2A5FFF' }}>PRO</span> 한 달 이용권
            </h3>
            <p style={{ fontSize: '0.92rem', color: '#444', lineHeight: 1.8, marginBottom: 20, wordBreak: 'keep-all' }}>
              AI가 매장 · 시술 정보만 넣으면<br />
              <strong style={{ color: '#2A5FFF' }}>상위노출 잘 되는 블로그 글</strong>을 자동으로 뽑아줍니다.
            </p>

            <div style={{
              display: 'inline-flex', alignItems: 'baseline', gap: 8,
              padding: '12px 20px',
              background: '#fff', border: '1px solid #EBEBEB',
              borderRadius: 100, flexWrap: 'wrap', justifyContent: 'center',
            }}>
              <span style={{ fontSize: '0.85rem', color: '#888', textDecoration: 'line-through' }}>
                정가 월 12,900원
              </span>
              <span style={{ fontSize: '1.1rem', fontWeight: 900, color: '#2A5FFF' }}>→ 무료</span>
            </div>
          </div>

          <p style={{ fontSize: '0.95rem', color: '#666', lineHeight: 1.9, wordBreak: 'keep-all' }}>
            릴스로 <strong style={{ color: '#DC2743' }}>노출</strong>,
            블로그로 <strong style={{ color: '#2A5FFF' }}>신뢰</strong>.<br />
            두 채널 다 <strong style={{ color: '#1a1a1a' }}>이 강의 하나로</strong> 세팅됩니다.
          </p>
        </div>
      </section>

      {/* 커리큘럼 */}
      <section id="curriculum" style={{ padding: '90px 24px', background: '#FAFAFA', scrollMarginTop: '80px' }}>
        <div style={{ maxWidth: 780, margin: '0 auto' }}>
          <p style={{ fontSize: '0.85rem', fontWeight: 800, color: '#DC2743', letterSpacing: '2px', textTransform: 'uppercase', textAlign: 'center', marginBottom: 8 }}>
            Curriculum · Total {TOTAL_LESSONS} Lessons
          </p>
          <h2 style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)', fontWeight: 900, textAlign: 'center', marginBottom: 8 }}>
            강의에서 배우는 내용
          </h2>
          <p style={{ fontSize: '0.95rem', color: '#666', textAlign: 'center', marginBottom: 20, lineHeight: 1.7, wordBreak: 'keep-all' }}>
            총 <strong style={{ color: '#DC2743' }}>{CURRICULUM.length}개 파트 · {TOTAL_LESSONS}개 강의</strong>로 구성되어 있어요.
          </p>

          {/* Interactive Curriculum · 모든 강의 결제 후 열람 */}
          <CurriculumClient curriculum={CURRICULUM} />

          <div style={{
            marginTop: 32, padding: '18px 22px',
            background: '#FFF5F7', border: '1px solid #FFD6E0',
            borderRadius: 14, textAlign: 'center',
            fontSize: '0.9rem', color: '#B91C5C', lineHeight: 1.7,
            fontWeight: 700, wordBreak: 'keep-all',
          }}>
            💡 결제 즉시 모든 강의가 열려요 · 횟수 제한 없이 반복 시청 가능
          </div>

          {/* 실제 부록 자료 미리보기 */}
          <div style={{ marginTop: 60 }}>
            <p style={{ fontSize: '0.78rem', fontWeight: 800, color: '#2A5FFF', letterSpacing: '3px', textTransform: 'uppercase', textAlign: 'center', marginBottom: 12 }}>
              📎 Bonus · 부록 자료
            </p>
            <h3 style={{
              fontSize: 'clamp(1.2rem, 3.5vw, 1.5rem)',
              fontWeight: 900, textAlign: 'center',
              lineHeight: 1.5, marginBottom: 32, wordBreak: 'keep-all',
            }}>
              강의만 있는 게 아니에요<br />
              <span style={{ color: '#2A5FFF' }}>부록 자료 · 실전 도구</span>까지
            </h3>

            <div style={{
              background: '#fff',
              border: '1px solid #EBEBEB',
              borderRadius: 16,
              overflow: 'hidden',
              boxShadow: '0 12px 30px rgba(0,0,0,0.08)',
              maxWidth: 640,
              margin: '0 auto',
            }}>
              <div style={{
                padding: '14px 18px',
                background: 'linear-gradient(135deg, #2A5FFF 0%, #5B82FF 100%)',
                color: '#fff',
              }}>
                <p style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '2px', opacity: 0.9, marginBottom: 4 }}>
                  📎 강의 교재 · 부록
                </p>
                <p style={{ fontSize: '1rem', fontWeight: 900 }}>
                  PDF 4권 + GPTs 2개 = 총 6개
                </p>
              </div>
              <div style={{ background: '#fff', padding: 10 }}>
                <img
                  src="/images/reels-class/preview-materials.png"
                  alt="릴스 강의 교재 · 부록 자료"
                  style={{ width: '100%', display: 'block', borderRadius: 8 }}
                />
              </div>
            </div>

            <p style={{
              fontSize: '0.9rem', color: '#666', textAlign: 'center',
              marginTop: 24, lineHeight: 1.8, wordBreak: 'keep-all',
            }}>
              💡 <strong style={{ color: '#2A5FFF' }}>PDF 교재 4권 · 실전 GPTs 2개</strong>까지<br />
              결제 즉시 <strong style={{ color: '#1a1a1a' }}>내 강의실에서 바로</strong> 다운받으실 수 있어요.
            </p>
          </div>

          {/* CTA · 커리큘럼 뒤 */}
          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <a href="#buy" style={{
              display: 'inline-block',
              background: 'linear-gradient(135deg, #DC2743 0%, #BC1888 100%)',
              color: '#fff',
              padding: '18px 40px', borderRadius: 100,
              fontWeight: 900, fontSize: '1.05rem',
              textDecoration: 'none',
              boxShadow: '0 12px 30px rgba(220,39,67,0.4)',
            }}>
              지금 시작하기 →
            </a>
          </div>
        </div>
      </section>

      {/* 트랜지션 브릿지: 릴스만 잘하면 될 줄 알았지만... */}
      <section style={{ padding: '90px 24px', background: '#0f0f0f', color: '#fff' }}>
        <div style={{ maxWidth: 680, margin: '0 auto', textAlign: 'center' }}>
          <p style={{ fontSize: '0.78rem', fontWeight: 800, color: '#FFE082', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: 16 }}>
            But Wait
          </p>
          <h2 style={{
            fontSize: 'clamp(1.4rem, 4.5vw, 2rem)',
            fontWeight: 900, lineHeight: 1.5, wordBreak: 'keep-all',
            marginBottom: 32,
          }}>
            <span style={{ color: 'rgba(255,255,255,0.6)' }}>&ldquo;릴스만 잘하면 되는 줄 알았는데…&rdquo;</span>
          </h2>

          <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.85)', lineHeight: 2, marginBottom: 32, wordBreak: 'keep-all' }}>
            솔직히 저도 그런 줄 알았어요.<br />
            영상 하나 잘 뽑으면 문의가 쏟아질 줄 알았죠.<br />
            근데 <strong style={{ color: '#FF7A9A' }}>아니더라고요.</strong>
          </p>

          {/* 릴스 vs 블로그 대비 카드 */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 14, marginBottom: 32,
          }}>
            <div style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 14, padding: '22px 20px',
            }}>
              <p style={{ fontSize: '0.72rem', fontWeight: 800, color: '#FF7A9A', letterSpacing: '2px', marginBottom: 8 }}>
                REELS
              </p>
              <p style={{ fontSize: '1.05rem', fontWeight: 900, lineHeight: 1.5, marginBottom: 6 }}>
                고객을 <span style={{ color: '#FFE082' }}>낚아채는 훅</span>
              </p>
              <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.7 }}>
                시선을 뺏고 관심을 만드는 노출
              </p>
            </div>
            <div style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 14, padding: '22px 20px',
            }}>
              <p style={{ fontSize: '0.72rem', fontWeight: 800, color: '#82E0FF', letterSpacing: '2px', marginBottom: 8 }}>
                BLOG · 검색
              </p>
              <p style={{ fontSize: '1.05rem', fontWeight: 900, lineHeight: 1.5, marginBottom: 6 }}>
                <span style={{ color: '#82E0FF' }}>데이터·신뢰</span>가 쌓이는 곳
              </p>
              <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.7 }}>
                다시 찾아와 예약으로 이어지는 창구
              </p>
            </div>
          </div>

          <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.9)', lineHeight: 2, marginBottom: 32, wordBreak: 'keep-all' }}>
            이 두 개가 <strong style={{ color: '#FFE082' }}>같이 굴러가야</strong><br />
            매출이 <strong style={{ color: '#fff' }}>안 흔들리게</strong> 됩니다.
          </p>

          {/* 고객 여정 퍼널 이미지 */}
          <div style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 20, padding: '24px 20px',
            marginBottom: 32,
          }}>
            <p style={{
              fontSize: '0.72rem', fontWeight: 800, color: '#FF7A9A',
              letterSpacing: '2px', marginBottom: 6,
            }}>
              📊 REAL FUNNEL DATA
            </p>
            <p style={{ fontSize: '1rem', fontWeight: 800, color: '#fff', lineHeight: 1.6, marginBottom: 20, wordBreak: 'keep-all' }}>
              고객이 우리 매장에 오기까지<br />
              <span style={{ color: '#FF7A9A' }}>각 단계에서 이탈</span>합니다
            </p>
            <img
              src="/images/reels-class/customer-journey-funnel.png"
              alt="고객 여정 퍼널 - 100명 검색 시 1명만 예약"
              style={{
                width: '100%', maxWidth: 480,
                display: 'block', margin: '0 auto',
                borderRadius: 12,
              }}
            />
            <p style={{
              fontSize: '0.9rem', color: 'rgba(255,255,255,0.75)',
              lineHeight: 1.8, marginTop: 20, wordBreak: 'keep-all',
            }}>
              <strong style={{ color: '#FFE082' }}>&ldquo;검증&rdquo; 단계</strong>에서<br />
              고객은 반드시 <strong style={{ color: '#fff' }}>네이버 검색</strong>을 합니다.<br />
              그때 <strong style={{ color: '#82E0FF' }}>블로그 · 플레이스 · 상위노출</strong>이 없으면<br />
              <strong style={{ color: '#FF7A9A' }}>거기서 그냥 사라져 버려요.</strong>
            </p>
          </div>

          <div style={{
            display: 'inline-block',
            padding: '14px 26px',
            background: 'rgba(255,224,130,0.12)',
            border: '1px solid rgba(255,224,130,0.3)',
            borderRadius: 100,
            fontSize: '0.95rem', fontWeight: 800, color: '#FFE082',
            wordBreak: 'keep-all',
          }}>
            그리고 저는 이 사실을,<br />
            <span style={{ color: '#fff' }}>10억 매출을 만들며 배웠습니다.</span>
          </div>
        </div>
      </section>

      {/* 오프닝 + 캡컷 편집 맛보기 (무료 공개 2편) */}
      <section style={{ padding: '90px 24px', background: '#0f0f0f' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
          <p style={{ fontSize: '0.78rem', fontWeight: 800, color: '#FFE082', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: 12 }}>
            🎬 Free Preview · 무료 공개
          </p>
          <h2 style={{
            fontSize: 'clamp(1.4rem, 4vw, 2rem)',
            fontWeight: 900, color: '#fff',
            lineHeight: 1.4, marginBottom: 32, wordBreak: 'keep-all',
          }}>
            &ldquo;편집이 어렵진 않을까?&rdquo; 걱정되시죠?<br />
            <span style={{
              background: 'linear-gradient(135deg, #FF7A9A 0%, #FFE082 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              직접 보고 결정하세요.
            </span>
          </h2>

          {/* 1️⃣ 오프닝 영상 */}
          {previewUrl && (
            <div style={{ marginBottom: 48 }}>
              <p style={{
                fontSize: '0.85rem', fontWeight: 800, color: '#FFE082',
                letterSpacing: '2px', marginBottom: 12,
              }}>
                ▶ 1. 오프닝 영상 · 강의 톤 확인
              </p>
              <div style={{
                background: '#000', borderRadius: 16, overflow: 'hidden',
                aspectRatio: '16/9',
                boxShadow: '0 20px 50px rgba(220,39,67,0.25)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}>
                <iframe
                  src={`${previewUrl}?autoplay=false&muted=false&preload=true`}
                  style={{ width: '100%', height: '100%', border: 'none', display: 'block' }}
                  allow="accelerometer; gyroscope; encrypted-media; picture-in-picture;"
                  allowFullScreen
                  title="릴스 강의 오프닝 영상"
                />
              </div>
            </div>
          )}

          {/* 2️⃣ 캡컷 편집 맛보기 */}
          <p style={{
            fontSize: '0.85rem', fontWeight: 800, color: '#FFE082',
            letterSpacing: '2px', marginBottom: 12,
          }}>
            ▶ 2. 캡컷 편집 맛보기 · 실전 편집
          </p>
          <p style={{
            fontSize: '0.95rem', color: 'rgba(255,255,255,0.75)',
            lineHeight: 1.8, marginBottom: 20, wordBreak: 'keep-all',
          }}>
            <strong style={{ color: '#FFE082' }}>6강 · 30분 뚝딱 캡컷 편집</strong> 중 일부를 무료 공개
          </p>

          <div style={{
            background: '#000', borderRadius: 16, overflow: 'hidden',
            aspectRatio: '16/9',
            boxShadow: '0 20px 50px rgba(255,224,130,0.15)',
            border: '1px solid rgba(255,255,255,0.08)',
            marginBottom: 24,
          }}>
            <iframe
              src="https://iframe.mediadelivery.net/embed/678577/fb3b985c-a5da-44f6-87ad-ac2ab53b9f3e?autoplay=false&muted=false&preload=true"
              style={{ width: '100%', height: '100%', border: 'none', display: 'block' }}
              allow="accelerometer; gyroscope; encrypted-media; picture-in-picture;"
              allowFullScreen
              title="캡컷 편집 맛보기"
            />
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: 12, marginBottom: 24,
          }}>
            {[
              { emoji: '📱', text: '노트북 필요 없음' },
              { emoji: '⏱️', text: '30분 안에 완성' },
              { emoji: '✨', text: '필요한 기능만' },
            ].map((f, i) => (
              <div key={i} style={{
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 12,
                padding: '14px 16px',
                color: '#fff',
              }}>
                <div style={{ fontSize: '1.4rem', marginBottom: 4 }}>{f.emoji}</div>
                <p style={{ fontSize: '0.88rem', fontWeight: 800 }}>{f.text}</p>
              </div>
            ))}
          </div>

          <p style={{
            fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)',
            lineHeight: 1.8, wordBreak: 'keep-all',
          }}>
            💡 이 정도로 쉽게 편집됩니다.<br />
            <strong style={{ color: '#FFE082' }}>&ldquo;나도 할 수 있겠다&rdquo;</strong> 감이 오셨다면, 이제 결정하실 차례예요.
          </p>
        </div>
      </section>

      {/* 특별 혜택 */}
      <section style={{ padding: '90px 24px', background: '#1a1a1a', color: '#fff' }}>
        <div style={{ maxWidth: 780, margin: '0 auto' }}>
          <p style={{ fontSize: '0.85rem', fontWeight: 800, color: '#FFE082', letterSpacing: '3px', textTransform: 'uppercase', textAlign: 'center', marginBottom: 12 }}>
            Special Gifts
          </p>
          <h2 style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)', fontWeight: 900, textAlign: 'center', lineHeight: 1.4, marginBottom: 40, wordBreak: 'keep-all' }}>
            강의만 있는 게 아닙니다<br />
            <span style={{ color: '#FFE082' }}>혼자 안 하도록, 이것도 다 드려요</span>
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {SPECIAL_GIFTS.map((g, i) => (
              <div key={i} style={{
                background: g.highlight
                  ? 'linear-gradient(135deg, #FFE082 0%, #FFC947 100%)'
                  : 'rgba(255,255,255,0.06)',
                border: `1px solid ${g.highlight ? '#FFD54F' : 'rgba(255,255,255,0.1)'}`,
                borderRadius: 16, padding: '22px 24px',
                display: 'flex', gap: 16, alignItems: 'flex-start',
                flexWrap: 'wrap',
                color: g.highlight ? '#5C3D00' : '#fff',
              }}>
                <div style={{ fontSize: '2rem', lineHeight: 1, flexShrink: 0 }}>{g.emoji}</div>
                <div style={{ flex: 1, minWidth: 200 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 900, lineHeight: 1.4 }}>
                      {g.title}
                    </h3>
                    {g.value && (
                      <span style={{
                        background: g.highlight ? '#5C3D00' : 'rgba(255,224,130,0.25)',
                        color: g.highlight ? '#FFE082' : '#FFE082',
                        padding: '3px 10px', borderRadius: 100,
                        fontSize: '0.72rem', fontWeight: 900, whiteSpace: 'nowrap',
                      }}>
                        {g.value}
                      </span>
                    )}
                    {g.highlight && (
                      <span style={{
                        background: '#DC2743', color: '#fff',
                        padding: '3px 10px', borderRadius: 100,
                        fontSize: '0.72rem', fontWeight: 900, whiteSpace: 'nowrap',
                      }}>
                        SPECIAL
                      </span>
                    )}
                  </div>
                  <p style={{
                    fontSize: '0.9rem',
                    color: g.highlight ? 'rgba(92,61,0,0.85)' : 'rgba(255,255,255,0.7)',
                    lineHeight: 1.7, wordBreak: 'keep-all',
                  }}>
                    {g.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* 피드백 잘 받는 법 */}
          <div style={{
            marginTop: 28,
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,213,79,0.35)',
            borderRadius: 18,
            padding: 'clamp(22px,4vw,30px)',
          }}>
            <p style={{
              fontSize: '0.75rem', fontWeight: 900, color: '#FFD54F',
              letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: 12,
            }}>
              💬 피드백 잘 받는 법
            </p>
            <p style={{
              fontSize: '1.02rem', fontWeight: 800, color: '#fff',
              lineHeight: 1.65, marginBottom: 14, wordBreak: 'keep-all',
            }}>
              완성된 릴스보다 <span style={{ color: '#FFD54F' }}>대본을 먼저</span> 보내주세요.
            </p>
            <p style={{
              fontSize: '0.93rem', color: 'rgba(255,255,255,0.72)',
              lineHeight: 1.9, wordBreak: 'keep-all',
            }}>
              편집까지 다 끝낸 영상은 방향이 틀어져 있어도 고치기가 어렵습니다.
              촬영도 편집도 처음부터 다시 해야 하니까요.
              <br /><br />
              그런데 <strong style={{ color: '#fff' }}>대본은 몇 분이면 고칩니다.</strong>
              첫 문장만 바꿔도 결과가 달라지는 경우가 많아요.
              <br /><br />
              그래서 피드백은 <strong style={{ color: '#fff' }}>대본 단계에서 받는 게 가장 남는 게 많습니다.</strong>
              강의에서 배운 대로 대본을 뽑아 보내주시면,
              어디를 어떻게 바꿔야 하는지 짚어드릴게요.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: '90px 24px', background: '#FAFAFA' }}>
        <div style={{ maxWidth: 780, margin: '0 auto' }}>
          <p style={{ fontSize: '0.85rem', fontWeight: 800, color: '#DC2743', letterSpacing: '2px', textTransform: 'uppercase', textAlign: 'center', marginBottom: 12 }}>
            FAQ · 자주 묻는 질문
          </p>
          <h2 style={{
            fontSize: 'clamp(1.5rem, 4vw, 2rem)',
            fontWeight: 900, textAlign: 'center', lineHeight: 1.4,
            marginBottom: 12, wordBreak: 'keep-all',
          }}>
            결제 전, <span style={{ color: '#DC2743' }}>궁금하신 점</span> 있으신가요?
          </h2>
          <p style={{
            fontSize: '0.95rem', color: '#666', textAlign: 'center',
            lineHeight: 1.8, marginBottom: 40, wordBreak: 'keep-all',
          }}>
            원장님들이 가장 많이 물어보신 질문들을 정리했어요.
          </p>

          <FAQ />

          <div style={{
            marginTop: 32, padding: '18px 22px',
            background: '#fff', border: '1px solid #EBEBEB',
            borderRadius: 14, textAlign: 'center',
            fontSize: '0.9rem', color: '#444', lineHeight: 1.7,
            wordBreak: 'keep-all',
          }}>
            💬 더 궁금한 점 있으시면{' '}
            <a href="http://pf.kakao.com/_yCZQn" target="_blank" rel="noopener noreferrer" style={{
              color: '#DC2743', fontWeight: 800, textDecoration: 'underline',
            }}>
              카카오톡 채널
            </a>
            {' '}로 편하게 물어보세요!
          </div>

          {/* CTA · FAQ 뒤 */}
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <a href="#buy" style={{
              display: 'inline-block',
              background: 'linear-gradient(135deg, #DC2743 0%, #BC1888 100%)',
              color: '#fff',
              padding: '18px 40px', borderRadius: 100,
              fontWeight: 900, fontSize: '1.05rem',
              textDecoration: 'none',
              boxShadow: '0 12px 30px rgba(220,39,67,0.4)',
            }}>
              지금 시작하기 →
            </a>
          </div>
        </div>
      </section>

      {/* 결심 유도 */}
      <section style={{ padding: '90px 24px', background: '#fff' }}>
        <div style={{ maxWidth: 640, margin: '0 auto', textAlign: 'center' }}>
          <p style={{ fontSize: '0.85rem', fontWeight: 800, color: '#DC2743', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: 12 }}>
            Cold Truth
          </p>
          <h2 style={{ fontSize: 'clamp(1.4rem, 4vw, 1.8rem)', fontWeight: 900, lineHeight: 1.5, marginBottom: 32, wordBreak: 'keep-all' }}>
            냉정하게 말씀드릴게요.
          </h2>

          <p style={{ fontSize: '1rem', color: '#1a1a1a', lineHeight: 2, marginBottom: 24, wordBreak: 'keep-all' }}>
            지금 안 한다고 <strong>망하진 않습니다.</strong>
          </p>

          <div style={{
            background: '#FAFAFA', border: '1px solid #EBEBEB',
            borderRadius: 16, padding: '28px 24px',
            fontSize: '1rem', color: '#666', lineHeight: 2, wordBreak: 'keep-all',
          }}>
            대신, 3개월 뒤에도<br />
            릴스 조회수 보면서<br /><br />
            <strong style={{ color: '#DC2743' }}>&ldquo;왜 매출은 그대로지?&rdquo;</strong>라고<br />
            똑같이 고민하고 있을 확률은 높습니다.
          </div>
        </div>
      </section>

      {/* 결제 CTA */}
      <section id="buy" style={{
        padding: '100px 24px',
        background: 'linear-gradient(135deg, #F09433 0%, #E6683C 25%, #DC2743 50%, #CC2366 75%, #BC1888 100%)',
        color: '#fff',
      }}>
        <div style={{ maxWidth: 640, margin: '0 auto', textAlign: 'center' }}>
          <div style={{
            background: '#fff', color: '#0F1830',
            borderRadius: 16, padding: '18px 20px', marginBottom: 28,
            boxShadow: '0 10px 30px rgba(0,0,0,0.25)',
          }}>
            <p style={{ fontSize: '0.78rem', fontWeight: 900, letterSpacing: '1px', marginBottom: 6, color: '#2A5FFF' }}>
              🎁 무료 포함
            </p>
            <p style={{ fontSize: '1.05rem', fontWeight: 900, color: '#1a1a1a', lineHeight: 1.5, wordBreak: 'keep-all' }}>
              이 강의 하나로 <span style={{ color: '#2A5FFF' }}>힉스필드 강의(4강)까지</span> 함께 받으세요!<br />
              <span style={{ fontSize: '0.9rem', color: '#666', fontWeight: 700 }}>사진 한 장으로 릴스 영상 만드는 힉스필드 강의 · 무료 포함</span>
            </p>
          </div>
          <p style={{ fontSize: '0.82rem', letterSpacing: '3px', textTransform: 'uppercase', fontWeight: 800, marginBottom: 12, opacity: 0.95 }}>
            🔥 2기 오픈 · 지금 바로 수강 시작
          </p>
          <h2 style={{ fontSize: 'clamp(1.5rem, 4.5vw, 2rem)', fontWeight: 900, marginBottom: 20, lineHeight: 1.4 }}>
            더 이상 감으로 하지 마세요<br />
            <span style={{ color: '#FFE082' }}>구조로 만드세요</span>
          </h2>

          <div style={{
            background: 'rgba(0,0,0,0.25)', borderRadius: 20,
            padding: '32px 24px', marginTop: 32, marginBottom: 32,
          }}>
            <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.75)', marginBottom: 8 }}>
              수강료
            </p>
            <p style={{ fontSize: 'clamp(2.2rem, 7vw, 3rem)', fontWeight: 900, marginBottom: 4 }}>
              209,000<span style={{ fontSize: '1.1rem' }}>원</span>
            </p>
            <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.65)', marginBottom: 8, letterSpacing: '0.3px' }}>
              부가세 포함
            </p>
            <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.85)', lineHeight: 1.7, marginBottom: 16 }}>
              오프라인 방문 대행 <s>120만원</s> 대신<br />
              원장님이 혼자 할 수 있는 구조로.
            </p>

            <div style={{
              background: 'linear-gradient(135deg, #FFE082 0%, #FFC947 100%)',
              color: '#5C3D00', borderRadius: 14,
              padding: '14px 18px',
              display: 'flex', alignItems: 'center', gap: 12,
              justifyContent: 'center', flexWrap: 'wrap',
              boxShadow: '0 4px 14px rgba(0,0,0,0.15)',
            }}>
              <span style={{ fontSize: '1.4rem', lineHeight: 1 }}>💬</span>
              <div style={{ textAlign: 'left' }}>
                <p style={{ fontSize: '0.72rem', fontWeight: 900, letterSpacing: '1px', marginBottom: 2 }}>
                  SPECIAL GIFT
                </p>
                <p style={{ fontSize: '0.95rem', fontWeight: 900, lineHeight: 1.35 }}>
                  원장님 1:1 피드백 <span style={{ color: '#B91C1C' }}>1회</span> 포함
                </p>
              </div>
            </div>
          </div>

          <CheckoutClient />

          <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.75)', marginTop: 20 }}>
            💳 결제 후 강의가 자동으로 열립니다.
          </p>
        </div>
      </section>

      {/* 마무리 */}
      <section style={{
        padding: '80px 24px',
        background: '#0f0f0f',
        color: '#fff', textAlign: 'center',
      }}>
        <div style={{ maxWidth: 560, margin: '0 auto' }}>
          <p style={{ fontSize: '1rem', lineHeight: 2, opacity: 0.85, wordBreak: 'keep-all' }}>
            지금이 <strong style={{ color: '#FFE082' }}>가장 저렴</strong>합니다.
          </p>
          <p style={{ marginTop: 20, fontSize: '0.9rem', color: 'rgba(255,255,255,0.55)', lineHeight: 2, letterSpacing: '4px' }}>
            .<br />.<br />.<br />.<br />.
          </p>
          <p style={{ fontSize: '1.15rem', fontWeight: 900, marginTop: 24, lineHeight: 1.6, wordBreak: 'keep-all' }}>
            그리고 <span style={{ color: '#FFE082' }}>가장 유리한 타이밍</span>입니다.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '40px 24px', background: '#1a1a1a', color: 'rgba(255,255,255,0.4)', textAlign: 'center', fontSize: '0.78rem', lineHeight: 1.8 }}>
        <p>상호명: 찐이지 뷰티샵 비지니스 컨설팅 | 대표자명: 정지은</p>
        <p>사업자등록번호: 542-02-03878</p>
        <p style={{ marginTop: 16 }}>
          <Link href="/refund-policy" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'underline', marginRight: 12 }}>환불 정책</Link>
          <Link href="/" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'underline' }}>EAZY 홈</Link>
        </p>
      </footer>
    </div>
  );
}
