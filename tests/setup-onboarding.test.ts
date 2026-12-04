import assert from 'node:assert/strict';
import { setupWelcomeText, sendSetupWelcome, onboardSetupOrder } from '../src/lib/setup-onboarding';
const p = { name: '테스트', email: 'test@example.com', coupon: 'ES-TEST-TEST', formUrl: 'https://tally.so/r/J11jDo' };
const body = setupWelcomeText(p);
for (const value of ['6개월', '릴스 강의', '사전상담 강의', 'PDF', p.email, p.coupon, p.formUrl, '/my-courses', '/redeem', '/60min']) assert(body.includes(value));
assert(!body.includes('30일'));
async function main() {
  let record: { status: string; toss_data: unknown } | undefined;
  const db = { from: () => ({
    insert: async (row: typeof record) => { if (record) return {error:{code:'23505'}}; record = row; return { error: null }; },
    select: () => ({ eq: () => ({ single: async () => ({ data: record, error: null }) }) }),
    update: (row: Partial<NonNullable<typeof record>>) => ({ eq: async () => { record = {...record!, ...row}; return {error:null}; } }),
  }) } as unknown as Parameters<typeof sendSetupWelcome>[2];
  const keys = new Set<string>(); let deliveries = 0;
  const provider = async (_text: string, _to: string, key: string) => { if (!keys.has(key)) deliveries++; keys.add(key); return 'email-test'; };
  await Promise.all([sendSetupWelcome(p, 'ORDER_test', db, provider),sendSetupWelcome(p, 'ORDER_test', db, provider)]);
  assert.equal(deliveries, 1, 'concurrent calls share one provider idempotency key');
  assert.equal(record!.status, 'welcome_sent');
  assert.equal(await sendSetupWelcome(p, 'ORDER_other', db, provider), 'already_sent');
  record = undefined;
  await assert.rejects(sendSetupWelcome(p, 'ORDER_test', db, async () => { throw Error('timeout'); }));
  assert.equal(record!.status, 'welcome_needs_review');
  record!.toss_data = { ...p, text: body, started_at: '2020-01-01T00:00:00Z' };
  assert.equal(await sendSetupWelcome(p, 'ORDER_test', db, provider), 'needs_review', 'ambiguous requests are not retried outside dedupe window');
  for (const order of [{product_id:'silhang-making',status:'canceled'}, {product_id:'reels-class',status:'paid'}, {product_id:'silhang-making',status:'paid',created_at:'2026-11-30T00:00:00Z'}]) {
    const fake = { from: () => ({ select: () => ({ eq: () => ({ maybeSingle: async () => ({data:order,error:null}) }) }) }) } as unknown as Parameters<typeof onboardSetupOrder>[1];
    assert(['skipped','legacy_skipped'].includes(await onboardSetupOrder('ORDER_test',fake)));
  }
  console.log('PASS: full welcome content, concurrent/provider dedupe, timeout safety, cancellation/product/legacy isolation');
}
void main();
