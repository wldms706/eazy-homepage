import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { VIBE_REVIEW_PREFIX } from '@/lib/vibe-review-material';
import { sendVibeReviewMaterial } from '@/lib/send-vibe-review-material';

export const runtime = 'nodejs';
export const maxDuration = 60;

export async function POST(request: NextRequest) {
  const auth = await createClient();
  const { data: { user } } = await auth.auth.getUser();
  if (!user?.email) return NextResponse.json({ error: '이메일이 있는 계정으로 로그인해주세요.' }, { status: 401 });
  let input;
  try { input = await request.json(); }
  catch { return NextResponse.json({ error: '입력 내용을 확인해주세요.' }, { status: 400 }); }
  const { name, shop, content, rating, industry, consent } = input;
  if (typeof name !== 'string' || name.trim().length < 2 || name.length > 100 ||
      typeof content !== 'string' || content.trim().length < 10 || content.length > 10000 ||
      !Number.isInteger(rating) || rating < 1 || rating > 5 || consent !== true ||
      (shop != null && (typeof shop !== 'string' || shop.length > 200)) ||
      (industry != null && !['', 'esthetic', 'hair', 'nail', 'waxing', 'pmu', 'eyelash'].includes(industry))) {
    return NextResponse.json({ error: '성함, 후기 내용, 별점과 이메일 이용 동의를 확인해주세요.' }, { status: 400 });
  }
  const admin = createAdminClient();
  const { data: existing, error: lookupError } = await admin.from('live_reviews').select('id,status')
    .eq('user_id', user.id).like('content', `${VIBE_REVIEW_PREFIX}%`).order('id', { ascending: true }).limit(1).maybeSingle();
  if (lookupError) return NextResponse.json({ error: '후기 확인에 실패했어요. 잠시 후 다시 시도해주세요.' }, { status: 500 });
  if (existing?.status === 'rejected') return NextResponse.json({ error: '관리자에게 문의해주세요.' }, { status: 403 });
  if (!existing) {
    const { error } = await admin.from('live_reviews').insert({
      user_id: user.id, user_name: name.trim(), shop_name: shop?.trim() || null,
      rating, content: `${VIBE_REVIEW_PREFIX}\n${content.trim()}`,
      review_type: 'online', industry: industry || null, status: 'pending',
    });
    if (error) return NextResponse.json({ error: '저장에 실패했어요. 다시 시도해주세요.' }, { status: 500 });
  }
  try {
    const delivery = await sendVibeReviewMaterial(user.id, user.email);
    return NextResponse.json({ success: true, emailStatus: delivery.status });
  } catch {
    // Review is saved; retrying this endpoint reuses it and the per-account email claim.
    return NextResponse.json({ success: true, emailStatus: 'pending' });
  }
}
