# Homepage service PayPal integration

Enabled only for homepage-basic (USD 406.23) and homepage-standard (USD 812.46).
The prices are fixed selling prices based on the September 30 quote, not live FX.
PLUS and both seminars are intentionally excluded.

Server environment: TOSS_PAYPAL_CLIENT_KEY, TOSS_PAYPAL_SECRET_KEY, TOSS_PAYPAL_MID.
These keys belong to the separately approved USD MID. Domestic keys are unchanged.
Secrets are never returned to the client. The public client key is returned when
an authenticated customer creates a pending order.

The existing orders.amount column is integer. PayPal rows use integer USD cents,
with toss_data.currency=USD and toss_data.amount_unit=minor. For example 40623
means USD 406.23, not KRW 40,623. toss_data.totalAmount is the gateway's USD major
unit amount. Existing KRW rows retain their original convention. Use
formatOrderAmount for display; do not sum different currencies together. No
database schema change is needed. Native Toss reports remain settlement truth.

Pending orders are persisted before opening the gateway. Confirmation verifies
the authenticated owner, saved amount, gateway merchant, currency, provider,
order ID, payment key and DONE status before atomically marking the row paid.
Retries reuse the order ID as the gateway idempotency key. Only the pending to
paid transition sends receipts. Failed gateway/DB checks do not report success.
Timeouts retain pending rows for confirmation retry, never automatic recharging.

Checks: tests/paypal.test.ts, existing seminar tests, TypeScript and production
build. UI tests must not complete a real payment without the customer's action.

## Production verification (2026-09-30)
- Deployed and promoted: `eazy-homepage-ap7rblbzd-wldms706s-projects.vercel.app` (`dpl_GRxvixQotwCeJ6s1et5n4sLpbzR2`).
- Production domain: https://www.jjeen-eazy.com
- Both product pages return HTTP 200 with the correct USD prices; homepage-service displays PayPal prices. Second seminar page has no PayPal section.
- Anonymous create/confirm return HTTP 401 on the production domain; local cross-origin requests return HTTP 403.
- PayPal provider validation accepts documented Korean `페이팔` as well as `PayPal`/`PAYPAL`.
- Production build, TypeScript, PayPal tests, and existing seminar tests passed. No live charge was performed.
- iCloud offloaded public assets blocked local upload, so deployment used a temporary staging copy with same-size assets fetched from the existing production domain. Original assets were preserved.
- Previous production rollback reference: `eazy-homepage-lu6y7f5kq-wldms706s-projects.vercel.app`.
