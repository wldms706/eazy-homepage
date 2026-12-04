-- ═══════════════════════════════════════════════════════════
-- 3일 무료 미리보기 · 로그인 기반 개인별 카운트다운
-- ═══════════════════════════════════════════════════════════
-- 실행 방법: Supabase 대시보드 → SQL Editor → 붙여넣고 [Run]
-- ═══════════════════════════════════════════════════════════

-- 1. 미리보기 접근 기록 테이블
CREATE TABLE IF NOT EXISTS preview_access (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  product_slug VARCHAR(80) NOT NULL,
  first_viewed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, product_slug)
);

-- 2. 조회 인덱스
CREATE INDEX IF NOT EXISTS idx_preview_access_user
  ON preview_access(user_id);

CREATE INDEX IF NOT EXISTS idx_preview_access_slug
  ON preview_access(product_slug);

-- 3. RLS (Row Level Security) 활성화
ALTER TABLE preview_access ENABLE ROW LEVEL SECURITY;

-- 4. RLS 정책: 자신의 것만 조회 가능
DROP POLICY IF EXISTS "Users can view own preview_access" ON preview_access;
CREATE POLICY "Users can view own preview_access"
  ON preview_access FOR SELECT
  USING (auth.uid() = user_id);

-- INSERT/UPDATE/DELETE는 service_role만 가능 (서버 API에서 처리)
-- 정책 미설정 = 기본적으로 차단

-- ═══════════════════════════════════════════════════════════
-- 확인용 쿼리 (원장님이 나중에 대시보드에서 조회)
-- ═══════════════════════════════════════════════════════════
-- 지금 미리보기 접근 중인 사용자 목록
-- SELECT
--   pa.user_id,
--   au.email,
--   pa.first_viewed_at,
--   pa.first_viewed_at + INTERVAL '3 days' AS expires_at,
--   pa.first_viewed_at + INTERVAL '3 days' > NOW() AS is_active,
--   ROUND(EXTRACT(EPOCH FROM (pa.first_viewed_at + INTERVAL '3 days' - NOW())) / 3600, 1) AS hours_left
-- FROM preview_access pa
-- LEFT JOIN auth.users au ON au.id = pa.user_id
-- WHERE pa.product_slug = 'reels-class-preview'
-- ORDER BY pa.first_viewed_at DESC;
