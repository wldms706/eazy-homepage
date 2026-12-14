import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { VIBE_REPLAY_SLUG, getVibeReplayEnd, isVibeReplayAvailable } from '@/lib/vibe-replay';
export const dynamic = 'force-dynamic';
const headers = { 'Cache-Control': 'private, no-store' };
const videoUrl = 'https://player.mediadelivery.net/embed/678577/f62a61ee-2251-46f5-8e3f-581de3316881?autoplay=false&loop=false&muted=false&preload=true&responsive=true';

async function access(start: boolean) {
  const auth = await createClient();
  const { data: { user } } = await auth.auth.getUser();
  if (!user) return NextResponse.json({ error: '로그인 후 이용해주세요.' }, { status: 401, headers });
  const admin = createAdminClient();
  if (start) {
    // The unique (user_id, product_slug) key and DO NOTHING preserve the first start,
    // including concurrent requests, refreshes and requests from a second device.
    const { error } = await admin.from('preview_access').upsert({ user_id: user.id, product_slug: VIBE_REPLAY_SLUG },
      { onConflict: 'user_id,product_slug', ignoreDuplicates: true });
    if (error) return NextResponse.json({ error: '시청 시작을 저장하지 못했어요. 다시 시도해주세요.' }, { status: 500, headers });
  }
  const { data, error } = await admin.from('preview_access').select('first_viewed_at')
    .eq('user_id', user.id).eq('product_slug', VIBE_REPLAY_SLUG).maybeSingle();
  if (error) return NextResponse.json({ error: '시청 기간을 확인하지 못했어요.' }, { status: 500, headers });
  if (!data) return NextResponse.json({ status: 'not_started' }, { headers });
  const available = isVibeReplayAvailable(data.first_viewed_at);
  return NextResponse.json({ status: available ? 'active' : 'expired', expiresAt: getVibeReplayEnd(data.first_viewed_at),
    serverNow: Date.now(), ...(available ? { videoUrl } : {}) }, { headers });
}
export async function GET() { return access(false); }
export async function POST(request: NextRequest) {
  const origin = request.headers.get('origin');
  if (origin && origin !== request.nextUrl.origin) return NextResponse.json({ error: '잘못된 요청입니다.' }, { status: 403, headers });
  return access(true);
}
