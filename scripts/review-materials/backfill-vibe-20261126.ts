import { config } from 'dotenv';
config({ path: '/tmp/eazy-review-production.env', quiet: true });
config({ path: '.env.local', quiet: true });

async function main() {
  const { createAdminClient } = await import('../../src/lib/supabase/admin');
  const { sendVibeReviewMaterial } = await import('../../src/lib/send-vibe-review-material');
  const { readFileSync, writeFileSync, chmodSync } = await import('node:fs');
  const admin = createAdminClient();
  const candidates = JSON.parse(readFileSync('/tmp/eazy-vibe-review-candidates.json', 'utf8')) as Array<{id:number;user_id:string;status:string;content:string}>;
  // Five older-form submissions were checked against the Nov 26 live topic/time.
  const legacyIds = new Set([195, 209, 214, 215, 220]);
  const eligible = candidates.filter(x => x.status !== 'rejected' && (x.content.startsWith('[2026.11.26 바이브코딩으로 홈페이지 만들기]') || legacyIds.has(x.id)));
  const unique = [...new Map(eligible.map(x => [x.user_id, x])).values()];
  const plan = [];
  for (const review of unique) {
    const { data, error } = await admin.auth.admin.getUserById(review.user_id);
    if (error || !data.user.email) throw new Error(`Cannot resolve review ${review.id}`);
    plan.push({ reviewId: review.id, userId: review.user_id, email: data.user.email });
  }
  writeFileSync('/tmp/eazy-vibe-review-recipients.json', JSON.stringify(plan, null, 2));
  chmodSync('/tmp/eazy-vibe-review-recipients.json', 0o600);
  console.log(JSON.stringify({ reviews: eligible.length, recipients: plan.length, missingEmail: 0 }));
  if (!process.argv.includes('--send')) return;
  const results: Array<Record<string, unknown>> = [];
  const limitArg = process.argv.find(x => x.startsWith("--limit="));
  for (const recipient of plan.slice(0, limitArg ? Number(limitArg.split("=")[1]) : undefined)) {
    try {
      const delivery = await sendVibeReviewMaterial(recipient.userId, recipient.email);
      results.push({ ...recipient, ...delivery });
      console.log(JSON.stringify({ reviewId: recipient.reviewId, status: delivery.status, alreadySent: delivery.alreadySent || false }));
    } catch (e) {
      results.push({ ...recipient, status: 'failed', error: e instanceof Error ? e.message : 'unknown' });
      console.log(JSON.stringify({ reviewId: recipient.reviewId, status: 'failed' }));
    }
    writeFileSync('/tmp/eazy-vibe-review-send-results.json', JSON.stringify(results, null, 2));
    chmodSync('/tmp/eazy-vibe-review-send-results.json', 0o600);
    await new Promise(resolve => setTimeout(resolve, 650));
  }
  console.log(JSON.stringify({ sent: results.filter(x => x.status === 'sent').length, pending: results.filter(x => x.status !== 'sent').length }));
}
main().catch(e => { console.error(e.message); process.exitCode = 1; });
