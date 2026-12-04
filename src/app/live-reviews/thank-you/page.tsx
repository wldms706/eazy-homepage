import Link from "next/link";
import { isPromoOpen, getRemainingDays, PROMO_CLOSE_LABEL } from "@/lib/livePromo";

export const metadata = {
  title: "후기 작성 완료 | EAZY",
};

export const dynamic = 'force-dynamic';

const VIDEO_ID = "1QajWU_HD2kcn1VoafrQSIr7xUyWRYHWe";
const VIDEO_URL = `https://drive.google.com/file/d/${VIDEO_ID}/preview`;
// 후기 작성 보너스 자료 (노션 페이지들)
const NOTION_BONUSES = [
  {
    url: "https://app.notion.com/p/Claude-X-Instagram-390f001395c38077b4e9cee90ca0b945?source=copy_link",
    tag: "📱 CLAUDE × INSTAGRAM",
    title: "클로드로 인스타 마케팅 자동화",
    desc: "AI로 매장 인스타 콘텐츠 만드는 실전 가이드",
    gradient: "linear-gradient(135deg, #F09433 0%, #E6683C 25%, #DC2743 50%, #CC2366 75%, #BC1888 100%)",
    tagColor: "#fff",
    titleColor: "#fff",
    descColor: "rgba(255,255,255,0.9)",
    btnBg: "#fff",
    btnColor: "#BC1888",
  },
  {
    url: "https://app.notion.com/p/Claude-387f001395c38083ae32fec931b75cd1?source=copy_link",
    tag: "📘 BONUS · 노션 가이드",
    title: "클로드 실전 활용 가이드",
    desc: "매장 운영에 바로 쓰는 프롬프트 모음",
    gradient: "linear-gradient(135deg, #FFF8E1 0%, #FFE0A3 100%)",
    tagColor: "#C0571A",
    titleColor: "#1a1a1a",
    descColor: "#666",
    btnBg: "#1a1a1a",
    btnColor: "#FFD700",
  },
  {
    url: "https://app.notion.com/p/GPT-AI-39bf001395c380d0b13bfadd27e811ef?source=copy_link",
    tag: "🎨 GPT × IMAGE",
    title: "핀터레스트 감성 + 내 얼굴 = 간지 프로필",
    desc: "GPT로 매장 홍보 이미지 뚝딱 만드는 법",
    gradient: "linear-gradient(135deg, #0F1830 0%, #2A5FFF 100%)",
    tagColor: "#FFE082",
    titleColor: "#fff",
    descColor: "rgba(255,255,255,0.85)",
    btnBg: "#FFE082",
    btnColor: "#0F1830",
  },
];

export default function ThankYouPage() {
  const open = isPromoOpen();
  const daysLeft = getRemainingDays();
  return (
    <div style={{ background: '#fff', minHeight: '100vh' }}>
      <header style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, background: 'rgba(17,17,17,0.95)', backdropFilter: 'blur(20px)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/" style={{ fontSize: '1.2rem', fontWeight: 900, color: '#fff', border: '2px solid rgba(255,255,255,0.3)', padding: '4px 12px', borderRadius: 8, textDecoration: 'none' }}>EAZY.</Link>
        </div>
      </header>

      <main style={{ maxWidth: 720, margin: '0 auto', padding: '120px 24px 80px' }}>
        {/* 감사 */}
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div style={{ width: 80, height: 80, background: '#2A5FFF', borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '2.5rem', marginBottom: 20 }}>✓</div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 900, marginBottom: 12 }}>후기 감사합니다!</h1>
          <p style={{ fontSize: '1rem', color: '#666', lineHeight: 1.8 }}>
            관리자 확인 후 공개됩니다.
          </p>
        </div>

        {open && (
          <>
            {/* 마감 임박 배너 (진행 중일 때만) */}
            <div style={{
              background: 'linear-gradient(135deg, #FF4444 0%, #FF7A7A 100%)',
              color: '#fff', padding: '16px 20px', borderRadius: 12,
              textAlign: 'center', marginBottom: 24, fontSize: '0.95rem', fontWeight: 700,
              lineHeight: 1.7,
            }}>
              🔥 무료 영상은 <strong>{PROMO_CLOSE_LABEL}까지</strong>만 시청 가능합니다 · <strong>D-{daysLeft}</strong>
            </div>

            {/* 영상 */}
            <div style={{ background: '#1a1a1a', borderRadius: 20, overflow: 'hidden', boxShadow: '0 20px 50px rgba(0,0,0,0.15)', marginBottom: 24 }}>
              <div style={{ padding: '20px 24px', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
                <div>
                  <p style={{ fontSize: '0.75rem', fontWeight: 700, color: '#FFD700', letterSpacing: '1px', marginBottom: 4 }}>🎁 GIFT FOR YOU</p>
                  <h2 style={{ fontSize: '1.1rem', fontWeight: 900 }}>무료 자료</h2>
                </div>
                <span style={{ background: '#FFD700', color: '#1a1a1a', padding: '6px 14px', borderRadius: '100px', fontSize: '0.8rem', fontWeight: 900 }}>
                  ⏰ 20분부터 보세요
                </span>
              </div>
              <div style={{ aspectRatio: '16/9', background: '#000', position: 'relative' }}>
                <iframe
                  src={VIDEO_URL}
                  style={{ width: '100%', height: '100%', border: 'none' }}
                  allow="autoplay"
                  allowFullScreen
                />
                {/* 드라이브 '새 탭/다운로드' 버튼 가림막 */}
                <div style={{ position: 'absolute', top: 0, right: 0, width: 90, height: 56 }} />
              </div>
            </div>

            <div style={{ background: '#F0F4FF', borderRadius: 12, padding: '16px 20px', fontSize: '0.85rem', color: '#444', lineHeight: 1.8, marginBottom: 32 }}>
              🎯 <strong>20분 지점부터</strong> 핵심 내용입니다.<br />
              💡 화면이 흐리거나 글씨가 안 보이면, 영상 우측 하단 <strong>설정(⚙️)</strong>에서 화질을 <strong>1080p(우수)</strong>로 바꿔주세요.<br />
              📩 그래도 안 보이면 카카오톡 채널로 문의해주세요.
            </div>
          </>
        )}

        {/* 보너스 자료 — 노션 가이드 (이벤트 기간과 무관하게 항상 표시) */}
        <p style={{ fontSize: '0.72rem', fontWeight: 800, color: '#888', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: 10, textAlign: 'center' }}>
          🎁 감사 자료 · 후기 남기신 원장님께 드려요
        </p>
        <div style={{ display: 'grid', gap: 14, marginBottom: 32 }}>
          {NOTION_BONUSES.map((b) => (
            <a
              key={b.url}
              href={b.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'block',
                background: b.gradient,
                border: '1px solid rgba(0,0,0,0.05)',
                borderRadius: 16,
                padding: '20px 22px',
                textDecoration: 'none',
                boxShadow: '0 4px 14px rgba(0, 0, 0, 0.08)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: '0.72rem', fontWeight: 800, color: b.tagColor, letterSpacing: '1.5px', marginBottom: 6 }}>
                    {b.tag}
                  </p>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 900, marginBottom: 4, lineHeight: 1.4, color: b.titleColor }}>
                    {b.title}
                  </h3>
                  <p style={{ fontSize: '0.85rem', color: b.descColor, lineHeight: 1.6 }}>
                    {b.desc}
                  </p>
                </div>
                <span style={{
                  background: b.btnBg, color: b.btnColor,
                  padding: '10px 16px', borderRadius: 100,
                  fontSize: '0.82rem', fontWeight: 800, whiteSpace: 'nowrap',
                }}>
                  열어보기 →
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* 세일즈 — 반영구 사전상담지 */}
        <Link
          href="/products/pre-consult-guide"
          style={{
            display: 'block',
            background: 'linear-gradient(135deg, #1a1a2e 0%, #2A5FFF 100%)',
            color: '#fff',
            borderRadius: 20,
            padding: '28px 24px',
            marginBottom: 32,
            textDecoration: 'none',
            boxShadow: '0 12px 30px rgba(42,95,255,0.25)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <p style={{ fontSize: '0.72rem', fontWeight: 800, color: '#FFD700', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: 10 }}>
            💡 For Semi-Permanent Makeup
          </p>
          <h3 style={{ fontSize: 'clamp(1.15rem, 3.5vw, 1.35rem)', fontWeight: 900, lineHeight: 1.5, marginBottom: 10, wordBreak: 'keep-all' }}>
            혹시 <span style={{ color: '#FFD700' }}>반영구 원장님</span>이신가요?<br />
            <span style={{ fontSize: '0.9em', color: 'rgba(255,255,255,0.9)' }}>
              매출을 만들 수 있는 상담지는 필요 없으세요?
            </span>
          </h3>

          <div style={{
            display: 'flex', gap: 14, alignItems: 'center',
            background: 'rgba(0,0,0,0.25)', borderRadius: 14,
            padding: '14px 16px', marginTop: 16, marginBottom: 18,
          }}>
            <img
              src="/images/pre-consult-guide-cover.jpg"
              alt="사전상담지 표지"
              style={{ width: 60, height: 80, objectFit: 'cover', borderRadius: 8, flexShrink: 0 }}
            />
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ fontSize: '0.82rem', fontWeight: 700, color: 'rgba(255,255,255,0.7)', marginBottom: 4 }}>
                컴플레인 줄이고 소개율 올리는
              </p>
              <p style={{ fontSize: '0.98rem', fontWeight: 900, lineHeight: 1.4, marginBottom: 4 }}>
                마법 사전상담지
              </p>
              <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.65)' }}>
                📄 6페이지 PDF + 📺 상담 영상 · 평생 소장
              </p>
            </div>
          </div>

          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            gap: 12, flexWrap: 'wrap',
          }}>
            <div>
              <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.65)', textDecoration: 'line-through' }}>
                시술가 500,000원
              </p>
              <p style={{ fontSize: '1.4rem', fontWeight: 900, color: '#FFD700' }}>
                50,000<span style={{ fontSize: '0.85rem' }}>원</span>
              </p>
            </div>
            <span style={{
              background: '#FFD700', color: '#1a1a1a',
              padding: '12px 20px', borderRadius: 100,
              fontSize: '0.9rem', fontWeight: 900, whiteSpace: 'nowrap',
            }}>
              상담지 보러 가기 →
            </span>
          </div>
        </Link>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <Link href="/live-reviews" style={{
            display: 'block',
            padding: '16px',
            background: '#1a1a1a',
            color: '#fff',
            borderRadius: 12,
            textAlign: 'center',
            textDecoration: 'none',
            fontWeight: 700,
            fontSize: '0.95rem',
          }}>다른 원장님들 후기 보기 →</Link>
          <Link href="/" style={{
            display: 'block',
            padding: '14px',
            background: '#fff',
            color: '#1a1a1a',
            border: '1px solid #EBEBEB',
            borderRadius: 12,
            textAlign: 'center',
            textDecoration: 'none',
            fontWeight: 700,
            fontSize: '0.95rem',
          }}>홈으로 돌아가기</Link>
        </div>
      </main>
    </div>
  );
}
