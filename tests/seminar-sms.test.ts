import assert from 'node:assert/strict';
import { seminarSmsPayload, sendSeminarPaymentSms } from '../src/lib/seminar-sms';
const order = { productId: 'banfluencer-seminar-2', baseAmount: 199000, amount: 199000, orderId: 'ORDER_banfluencer-seminar-2_test', buyerName: '테스트', buyerPhone: '010-0000-0000' };
assert.equal(seminarSmsPayload({ ...order, baseAmount: 149000, amount: 149000 }), null);
assert.equal(seminarSmsPayload({ ...order, productId: 'banfluencer-seminar' }), null);
assert.equal(seminarSmsPayload({ ...order, productId: 'silhang-making', baseAmount: 3300000, amount: 3300000 }), null);
assert.equal(seminarSmsPayload({ ...order, buyerPhone: '' }), null);
assert.equal(seminarSmsPayload({ ...order, amount: 250000 }), null);
assert.match(seminarSmsPayload(order)!.text, /199,000원/);
assert.match(seminarSmsPayload(order)!.text, /tally.so\/r\/5BW9jZ/);
assert.match(seminarSmsPayload(order)!.text, /12월 10일/);
async function main() {
  let claimed = false; let sent = 0; const statuses: string[] = [];
  const db = { from: () => ({
    insert: async () => { if (claimed) return { error: { code: '23505' } }; claimed = true; return { error: null }; },
    update: (data: { status: string }) => ({ eq: async () => { statuses.push(data.status); return { error: null }; } }),
  }) } as unknown as Parameters<typeof sendSeminarPaymentSms>[1];
  const send = (async () => { sent++; return Response.json({ accepted: true }); }) as typeof fetch;
  const results = await Promise.all([sendSeminarPaymentSms(order, db, send, 'https://test.invalid'), sendSeminarPaymentSms(order, db, send, 'https://test.invalid')]);
  assert.equal(sent, 1); assert(results.includes('duplicate')); assert.deepEqual(statuses, ['sms_accepted']);
  claimed = false;
  await assert.rejects(sendSeminarPaymentSms(order, db, (async () => { throw new Error('timeout'); }) as typeof fetch, 'https://test.invalid'));
  assert.equal(statuses.at(-1), 'sms_needs_review');
  assert.equal(await sendSeminarPaymentSms(order, db, send, 'https://test.invalid'), 'duplicate', 'ambiguous failures do not resend');
  console.log('PASS: normal-price eligibility, launch/add-on isolation, message links, concurrent deduplication, ambiguous failure protection');
}
void main();
