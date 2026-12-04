import assert from 'node:assert/strict';
import { paypalCents, usdCents, validPayPalPayment, formatOrderAmount } from '../src/lib/paypal';

assert.equal(paypalCents('homepage-basic'), 40623);
assert.equal(paypalCents('homepage-standard'), 81246);
for (const id of ['homepage-plus', 'banfluencer-seminar', 'banfluencer-seminar-2', '__proto__', 'constructor']) {
  assert.equal(paypalCents(id), null, `${id} must never be sold through PayPal`);
}
assert.equal(usdCents(406.23), 40623);
assert.equal(usdCents(812.46), 81246);
for (const amount of [0, -1, NaN, Infinity, '406.23', 406.231, undefined]) assert.equal(usdCents(amount), null);
assert.equal(formatOrderAmount(40623, { currency: 'USD', amount_unit: 'minor' }), '$406.23 USD');
assert.equal(formatOrderAmount(550000, { currency: 'KRW' }), '550,000원');
assert.equal(formatOrderAmount(550000), '550,000원');
const expected = { orderId: 'PP_example', paymentKey: 'key', cents: 40623, mid: 'paypal-mid' };
const approved = { status: 'DONE', orderId: expected.orderId, paymentKey: expected.paymentKey,
  mId: expected.mid, currency: 'USD', totalAmount: 406.23, easyPay: { provider: 'PayPal' } };
assert.equal(validPayPalPayment(approved, expected), true);
assert.equal(validPayPalPayment({ ...approved, easyPay: { provider: '페이팔' } }, expected), true);
assert.equal(validPayPalPayment({ ...approved, easyPay: { provider: 123 } }, expected), false);
for (const patch of [{ status: 'CANCELED' }, { status: 'IN_PROGRESS' }, { currency: 'KRW' },
  { mId: 'domestic-mid' }, { totalAmount: 40623 }, { totalAmount: 1 },
  { orderId: 'other-order' }, { paymentKey: 'other-key' }, { easyPay: { provider: 'KAKAOPAY' } }]) {
  assert.equal(validPayPalPayment({ ...approved, ...patch }, expected), false);
}
console.log('PayPal amount, currency, merchant, provider and product restrictions: passed');
