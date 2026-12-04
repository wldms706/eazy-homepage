import { NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { onboardSetupOrder, SETUP_ONBOARDING_START } from '@/lib/setup-onboarding';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

// Durable daily safety net for direct/manual grants and missed response callbacks.
export async function GET(request: Request) {
  if (!process.env.CRON_SECRET || request.headers.get('authorization') !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const db = createAdminClient();
  const counts: Record<string, number> = {};
  const { data: delivered, error: ledgerError } = await db.from('orders').select('toss_data')
    .eq('product_id', '_internal_setup_welcome').eq('status', 'welcome_sent');
  if (ledgerError) return NextResponse.json({ error: 'ledger_failed' }, { status: 503 });
  const sent = new Set((delivered ?? []).map((row) => row.toss_data?.email));
  const started = Date.now();
  for (let offset = 0; ; offset += 100) {
    const { data, error } = await db.from('orders').select('order_id,buyer_email')
      .eq('product_id', 'silhang-making').eq('status', 'paid')
      .gte('created_at', SETUP_ONBOARDING_START).order('created_at', { ascending: true }).order('order_id')
      .range(offset, offset + 99);
    if (error) return NextResponse.json({ error: 'lookup_failed' }, { status: 503 });
    for (const order of data ?? []) {
      if (sent.has(order.buyer_email?.trim().toLowerCase())) continue;
      if (Date.now() - started > 45000) return NextResponse.json({ counts, remaining: true });
      try {
        const result = await onboardSetupOrder(order.order_id, db);
        counts[result] = (counts[result] || 0) + 1;
      } catch {
        counts.failed = (counts.failed || 0) + 1;
        console.error('이지셋업 자동 안내 확인 필요:', order.order_id);
      }
    }
    if (!data || data.length < 100) break;
  }
  return NextResponse.json({ counts });
}
