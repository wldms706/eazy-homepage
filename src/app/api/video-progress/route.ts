import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';

// 로그인한 사용자의 영상 시청 진도 저장 (upsert)
export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: '로그인이 필요합니다.' }, { status: 401 });
    }

    const body = await request.json();
    const videoUrl: string = body.videoUrl;
    const seconds = Number(body.seconds) || 0;
    const duration = Number(body.duration) || 0;
    const courseId: string | null = body.courseId ?? null;
    const label: string | null = body.label ?? null;

    if (!videoUrl) {
      return NextResponse.json({ error: 'videoUrl 누락' }, { status: 400 });
    }

    const percent = duration > 0 ? Math.min(100, Math.round((seconds / duration) * 100)) : 0;

    const admin = createAdminClient();
    // 진도는 되감기해도 최고 기록 유지 (max)
    const { data: existing } = await admin
      .from('video_progress')
      .select('percent, seconds')
      .eq('user_id', user.id)
      .eq('video_url', videoUrl)
      .maybeSingle();

    const bestSeconds = Math.max(seconds, Number(existing?.seconds) || 0);
    const bestPercent = Math.max(percent, Number(existing?.percent) || 0);

    const { error } = await admin.from('video_progress').upsert({
      user_id: user.id,
      video_url: videoUrl,
      course_id: courseId,
      label,
      seconds: bestSeconds,
      duration,
      percent: bestPercent,
      updated_at: new Date().toISOString(),
    }, { onConflict: 'user_id,video_url' });

    if (error) {
      console.error('[video-progress] 저장 실패:', error.message);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ ok: true, percent: bestPercent });
  } catch (e) {
    console.error('[video-progress] 예외:', e);
    return NextResponse.json({ error: e instanceof Error ? e.message : 'unknown' }, { status: 500 });
  }
}
