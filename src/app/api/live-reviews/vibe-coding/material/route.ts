import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { VIBE_REVIEW_BUCKET, VIBE_REVIEW_PDF, VIBE_INTAKE_PDF, VIBE_REVIEW_PREFIX } from '@/lib/vibe-review-material';
export const dynamic = 'force-dynamic';
export async function GET(request: NextRequest) {
  const auth = await createClient();
  const { data: { user } } = await auth.auth.getUser();
  const headers = { 'Cache-Control': 'private, no-store' };
  if (!user) return NextResponse.json({ error: '로그인 후 이용해주세요.' }, { status: 401, headers });
  const kind = request.nextUrl.searchParams.get('kind');
  if (kind !== 'intake' && kind !== 'guide') return NextResponse.json({ error: '자료를 선택해주세요.' }, { status: 400, headers });
  const admin = createAdminClient();
  const { data, error } = await admin.from('live_reviews').select('id').eq('user_id', user.id)
    .like('content', `${VIBE_REVIEW_PREFIX}%`).in('status', ['pending', 'approved']).limit(1).maybeSingle();
  if (error) return NextResponse.json({ error: '후기 확인에 실패했어요.' }, { status: 500, headers });
  if (!data) return NextResponse.json({ error: '먼저 수업 후기를 작성해주세요.' }, { status: 403, headers });
  const filename = kind === 'intake' ? 'EAZY_홈페이지_PRD_사전인터뷰_작성지.pdf' : 'EAZY_AI_홈페이지제작_실습가이드_18페이지.pdf';
  const { data: signed, error: signError } = await admin.storage.from(VIBE_REVIEW_BUCKET)
    .createSignedUrl(kind === 'intake' ? VIBE_INTAKE_PDF : VIBE_REVIEW_PDF, 60, { download: filename });
  if (signError || !signed) return NextResponse.json({ error: '다운로드를 준비하지 못했어요.' }, { status: 500, headers });
  return NextResponse.redirect(signed.signedUrl, { status: 303, headers });
}
