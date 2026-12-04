// 쿠폰 발급 · 조회 유틸 (릴스 강의 → 블로그라이터 PRO)
import { createAdminClient } from './supabase/admin';

// 릴스 강의 결제 시 발급될 쿠폰 설정
const COUPON_RULES: Record<string, { targetPlan: string; durationDays: number; prefix: string }> = {
  'reels-class': {
    targetPlan: 'pro_reels',
    durationDays: 30,
    prefix: 'RL',
  },
  // EAZY SETUP 구매자 특전 — 블로그라이터 PRO(반영구) 6개월
  'silhang-making': {
    targetPlan: 'pro_permanent',
    durationDays: 180,
    prefix: 'ES',
  },
};

// 헷갈리는 문자 제외한 랜덤 문자셋 (0/O, I/1/L 제외)
const CHARS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

function randomBlock(len: number): string {
  let s = '';
  for (let i = 0; i < len; i++) {
    s += CHARS[Math.floor(Math.random() * CHARS.length)];
  }
  return s;
}

// 예: RL-XK4H-M2P9
function generateCode(prefix: string): string {
  return `${prefix}-${randomBlock(4)}-${randomBlock(4)}`;
}

/**
 * 상품 결제 시 자동으로 쿠폰 발급
 * @returns 발급된 쿠폰 코드 (실패 시 null)
 */
export async function issueCouponForProduct(
  productId: string,
  userId: string | null | undefined
): Promise<string | null> {
  if (!userId) return null;
  const rule = COUPON_RULES[productId];
  if (!rule) return null;

  const supabase = createAdminClient();

  // 이미 발급된 쿠폰 있으면 그대로 반환 (중복 방지)
  const { data: existing } = await supabase
    .from('coupons')
    .select('code')
    .eq('user_id', userId)
    .eq('source_product', productId)
    .limit(1)
    .maybeSingle();

  if (existing?.code) return existing.code;

  // 새 코드 생성 (충돌 시 재시도)
  for (let attempt = 0; attempt < 5; attempt++) {
    const code = generateCode(rule.prefix);
    const { error } = await supabase.from('coupons').insert({
      code,
      user_id: userId,
      source_product: productId,
      target_plan: rule.targetPlan,
      duration_days: rule.durationDays,
      status: 'issued',
    });

    if (!error) return code;
    // unique 위반이면 재시도
    if (!error.message?.includes('duplicate') && !error.message?.includes('unique')) {
      console.error('쿠폰 발급 실패:', error);
      return null;
    }
  }

  console.error('쿠폰 코드 생성 재시도 5회 실패');
  return null;
}

/**
 * 사용자의 특정 상품 쿠폰 조회
 */
export async function getCouponForUser(
  productId: string,
  userId: string
): Promise<{ code: string; status: string; expires_at: string | null } | null> {
  const supabase = createAdminClient();
  const { data } = await supabase
    .from('coupons')
    .select('code, status, expires_at')
    .eq('user_id', userId)
    .eq('source_product', productId)
    .limit(1)
    .maybeSingle();
  return data ?? null;
}
