import type { Metadata } from "next";
import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import ReviewSlider from "./ReviewSlider";
import WriteButton from "./WriteButton";
import SiteHeader from "@/components/SiteHeader";
import { UPCOMING_LIVE, isUpcomingLiveActive } from "@/lib/livePromo";

export const metadata: Metadata = {
  title: "라이브 후기 | EAZY",
  description: "EAZY 무료 라이브 강의를 들은 원장님들의 진짜 후기",
};

export const dynamic = 'force-dynamic';

type Review = {
  id: number;
  user_name: string | null;
  shop_name: string | null;
  rating: number;
  content: string;
  photo_url: string | null;
  review_type: 'online' | 'offline';
  industry: string | null;
  created_at: string;
};

export default async function LiveReviewsPage() {
  const supabase = createAdminClient();

  const { data: reviews } = await supabase
    .from("live_reviews")
    .select("id, user_name, shop_name, rating, content, photo_url, review_type, industry, created_at")
    .eq("status", "approved")
    // 실전 클래스 후기(consulting)는 여기 말고 상품 페이지에만 노출한다
    .in("review_type", ["online", "offline"])
    .order("created_at", { ascending: false });

  const list = (reviews ?? []) as Review[];

  // 로그인 사용자가 이미 후기 작성했는지 체크
  const authSupabase = await createClient();
  const { data: { user } } = await authSupabase.auth.getUser();
  let hasWrittenReview = false;
  if (user) {
    const { data: myReview } = await supabase
      .from("live_reviews")
      .select("id")
      .eq("user_id", user.id)
      .in("review_type", ["online", "offline"])
      .limit(1)
      .maybeSingle();
    hasWrittenReview = !!myReview;
  }

  return (
    <div style={{ background: '#fff', minHeight: '100vh' }}>
      <SiteHeader />

      {/* Hero */}
      <section style={{ background: 'linear-gradient(135deg, #2A5FFF 0%, #5B82FF 100%)', color: '#fff', padding: '180px 24px 80px', textAlign: 'center' }}>
        <div style={{ maxWidth: 720, margin: '0 auto' }}>
          <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', letterSpacing: '2px', textTransform: 'uppercase', fontWeight: 700, marginBottom: 16 }}>Live Reviews</p>
          <h1 style={{ fontSize: 'clamp(1.8rem, 5vw, 2.8rem)', fontWeight: 900, lineHeight: 1.3, marginBottom: 16, wordBreak: 'keep-all' }}>
            EAZY 무료 라이브 강의<br />
            <span style={{ background: 'rgba(0,0,0,0.2)', padding: '4px 14px', borderRadius: '10px', display: 'inline-block', marginTop: '12px' }}>실제 후기</span>
          </h1>
          <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.85)', lineHeight: 1.8, marginBottom: 32, wordBreak: 'keep-all' }}>
            라이브 강의 참여하신 원장님들의 진짜 이야기입니다.
          </p>
          <WriteButton />
          <Link href="/live-reviews/vibe-coding-20261126" style={{ display: 'block', margin: '20px auto 0', maxWidth: 420, padding: '16px 20px', background: '#fff', color: '#1744c9', borderRadius: 12, fontWeight: 800, textDecoration: 'none', lineHeight: 1.6 }}>
            11월 26일 홈페이지 만들기 다시보기<br /><span style={{ fontSize: '0.85rem', fontWeight: 500 }}>첫 시청 시작부터 7일 · 후기 작성 시 PDF 2종 이메일 발송</span>
          </Link>
        </div>
      </section>

      {/* 다가오는 라이브 홍보 카드 */}
      {isUpcomingLiveActive() && (
        <section style={{ padding: '32px 24px 0', background: '#fff' }}>
          <div style={{ maxWidth: 720, margin: '0 auto', marginTop: '-40px', position: 'relative', zIndex: 15 }}>
            <div style={{
              background: 'linear-gradient(135deg, #0F1830 0%, #2A5FFF 100%)',
              borderRadius: 20, padding: '26px 26px',
              color: '#fff', boxShadow: '0 20px 50px rgba(15,24,48,0.35)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12, flexWrap: 'wrap' }}>
                <span style={{
                  background: '#FFE082', color: '#0F1830',
                  padding: '5px 12px', borderRadius: 100,
                  fontSize: '0.7rem', fontWeight: 900, letterSpacing: '1.5px',
                }}>
                  🎬 FREE LIVE
                </span>
                <span style={{
                  fontSize: '0.78rem', fontWeight: 800,
                  color: '#FFE082', letterSpacing: '0.5px',
                }}>
                  {UPCOMING_LIVE.dateLabel}
                </span>
              </div>
              <h2 style={{
                fontSize: 'clamp(1.15rem, 3.5vw, 1.45rem)', fontWeight: 900,
                lineHeight: 1.4, marginBottom: 8, wordBreak: 'keep-all',
              }}>
                {UPCOMING_LIVE.title}
              </h2>
              <p style={{
                fontSize: '0.9rem', color: 'rgba(255,255,255,0.85)',
                lineHeight: 1.75, marginBottom: 18, wordBreak: 'keep-all',
              }}>
                {UPCOMING_LIVE.subtitle}
              </p>
              <div style={{
                background: 'rgba(255,224,130,0.14)',
                border: '1px solid rgba(255,224,130,0.3)',
                borderRadius: 12, padding: '14px 16px',
                fontSize: '0.85rem', color: '#FFE082', lineHeight: 1.7,
                fontWeight: 600, wordBreak: 'keep-all',
              }}>
                💡 <strong>지금 후기를 남겨주시면</strong> 이번 라이브 자료 포함 <strong>노션 자료 3종</strong>을 바로 열람하실 수 있어요.
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 후기 작성자 전용 자료실 배지 */}
      {hasWrittenReview && (
        <section style={{ padding: '20px 24px 0', background: '#fff' }}>
          <div style={{ maxWidth: 720, margin: '0 auto', marginTop: '-30px', position: 'relative', zIndex: 10 }}>
            <Link href="/live-reviews/thank-you" style={{
              display: 'block',
              background: 'linear-gradient(135deg, #FFF8E1 0%, #FFE0A3 100%)',
              border: '2px solid #FFD27A',
              borderRadius: 20,
              padding: '22px 24px',
              textDecoration: 'none',
              color: '#1a1a1a',
              boxShadow: '0 12px 30px rgba(255,180,0,0.25)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
                <div style={{ fontSize: '2.2rem', lineHeight: 1, flexShrink: 0 }}>🎁</div>
                <div style={{ flex: 1, minWidth: 220 }}>
                  <p style={{ fontSize: '0.72rem', fontWeight: 900, color: '#C0571A', letterSpacing: '1.5px', marginBottom: 4 }}>
                    ✓ 후기 작성 확인됨
                  </p>
                  <p style={{ fontSize: '1.05rem', fontWeight: 900, color: '#1a1a1a', lineHeight: 1.4, marginBottom: 4 }}>
                    원장님만의 감사 자료실
                  </p>
                  <p style={{ fontSize: '0.85rem', color: '#7A5B00', lineHeight: 1.6, wordBreak: 'keep-all' }}>
                    클로드 가이드 · 인스타 마케팅 자료 · 사전상담지 특가까지
                  </p>
                </div>
                <span style={{
                  background: '#1a1a1a', color: '#FFD700',
                  padding: '12px 20px', borderRadius: 100,
                  fontSize: '0.9rem', fontWeight: 900, whiteSpace: 'nowrap',
                }}>
                  들어가기 →
                </span>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* 라이브 후기 전체 슬라이더 */}
      <section style={{ padding: '80px 0', background: '#FAFAFA' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px', textAlign: 'center', marginBottom: 32 }}>
          <p style={{ fontSize: '0.8rem', fontWeight: 700, color: '#2A5FFF', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: 12 }}>💬 Real Reviews</p>
          <h2 style={{ fontSize: 'clamp(1.5rem, 4vw, 1.9rem)', fontWeight: 900, marginBottom: 10, lineHeight: 1.4 }}>
            원장님들이 남겨주신 후기
          </h2>
          <p style={{ fontSize: '0.9rem', color: '#666', lineHeight: 1.7 }}>
            총 <strong style={{ color: '#2A5FFF' }}>{list.length}개</strong>의 후기
          </p>
        </div>

        {list.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '32px 24px', color: '#888' }}>
            <p style={{ fontSize: '0.95rem' }}>아직 등록된 후기가 없어요.</p>
            <p style={{ fontSize: '0.85rem', marginTop: 8 }}>첫 후기의 주인공이 되어보세요!</p>
          </div>
        ) : (
          <ReviewSlider reviews={list} />
        )}
      </section>

      {/* 작성 안내 */}
      <section style={{ padding: '80px 24px', background: '#FAFAFA', textAlign: 'center', borderTop: '1px solid #EBEBEB' }}>
        <div style={{ maxWidth: 480, margin: '0 auto' }}>
          <div style={{ fontSize: '3rem', marginBottom: 12, lineHeight: 1 }}>🎁</div>
          <h2 style={{ fontSize: 'clamp(1.4rem, 4vw, 1.8rem)', fontWeight: 900, lineHeight: 1.4, marginBottom: 12 }}>
            후기 작성하면<br /><span style={{ color: '#2A5FFF' }}>무료 자료</span>를 드려요
          </h2>
          <p style={{ fontSize: '0.95rem', color: '#666', lineHeight: 1.8, marginBottom: 28 }}>
            라이브 강의 후기를 솔직하게 남겨주시면,<br />
            추가로 무료 자료을 보내드립니다.
          </p>
          <WriteButton variant="large" />
          <p style={{ marginTop: 20, fontSize: '0.85rem', color: '#888' }}>
            이미 작성하셨나요? <Link href="/live-reviews/thank-you" style={{ color: '#2A5FFF', fontWeight: 700, textDecoration: 'underline' }}>무료 자료 다시 보기 →</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
