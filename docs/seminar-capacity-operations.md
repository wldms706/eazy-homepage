# Seminar capacity / December waitlist

- First seminar product: `banfluencer-seminar`, 72 paid orders; one order = one seat.
- `/banfluencer` checks paid orders without caching; at capacity redirects to `/banfluencer/waitlist`.
- Already-open pages check every 15 seconds and on focus; checkout checks before opening Toss.
- Card confirmation and manual-order API serialize with a reserved orders primary key `-2026102672` (product `_internal_seminar_capacity`, amount 0, no user/contact information).
- This is never a paid order. The primary key was verified to reject concurrent inserts atomically.
- The final successful seat changes the control row to `seminar_closed`. Cancellation does not silently reopen the first seminar.
- When capacity lookup fails, approval fails closed. Existing paid-order confirmation can be retried without a second charge.
- Second seminar: product `banfluencer-seminar-2`, `/banfluencer/second`, Tally `5BW9jZ`. Old `/banfluencer/waitlist` redirects to the paid second page. The earlier free waitlist `obXe81` is retired without deleting submissions. Never attach the second form to the October 26 SMS scenario (Make 9882861 / Tally pbagOP).
- Second seminar accepts 149,000 KRW card payments for December 10, 2026 (Seoul, venue/time TBD). Full-refund requests received through the Kakao channel by November 10, 23:59 KST are accepted. Process approved refunds through Toss merchant administration and keep the site order status in sync; no automatic customer refund API was added. Consent version is saved in `toss_data`. Sales close at December 10, 00:00 KST. Second-seminar earlybird is limited to 100 paid orders as of 2026-09-30; it does not share the first 72-seat counter.
- Second form submissions do not trigger the first seminar SMS. Separate second-session SMS automation was enabled on 2026-10-01 (Make scenario 9895865, Tally 5BW9jZ).

## Interrupted payment recovery

An ambiguous Toss timeout or paid-order persistence failure intentionally leaves `seminar_processing` in place to prevent overselling. Check its `toss_data.orderId` in the Toss merchant dashboard. Verify the actual payment state before releasing the lock. If approved, restore the correct paid order first; if definitely not approved, release only that internal control row. When there are 72 paid orders, preserve closure using `seminar_closed`. Never remove a lock merely because it is old, and never delete customer orders as part of recovery. Production logs contain the persistence/lock error.

## Validation

`npm run test:seminar` runs mock tests for 71/72 boundaries, simultaneous requests, lock release, latched closure after cancellation, and unavailable DB. Build runs the same checks before publishing. Real test payments are not sent.

## Second-seminar earlybird counter (2026-09-30)
- Confirmed 26 paid orders, 74 remaining at implementation time. All paid second-session orders, including recorded manual payments, count as one seat each; pending/cancelled orders are excluded.
- The top of `/banfluencer` and its second-checkout section show an SSR count, then refresh every 15 seconds and on focus using `/api/seminar/availability?session=2`. Failed refreshes hide the number rather than showing invented availability.
- Card confirmation and manual registration share an independent lock ID `-2026121010`, product `_internal_seminar2_earlybird`, order ID `_INTERNAL_SEMINAR2_EARLYBIRD`. This ID was checked unused before deployment.
- At 100 paid orders, 149,000 KRW earlybird closes. No automatic full-price charge is introduced. Closure remains latched after a later cancellation, as with the first session; reopening requires an explicit operational decision.
- The existing ambiguous-payment recovery procedure also applies to this separate second-session lock.
- Added tests for 26/100, 99/100, concurrent confirmation, closure and session isolation; no live payment or customer record was created for testing.

## Second-session automatic SMS (2026-10-01)
- Active Make scenario: https://eu2.make.com/2711194/scenarios/9895865/edit
- Trigger: new submissions to Tally 5BW9jZ only; integration confirmed enabled in Tally. No historical submissions were replayed.
- Recipient: fieldsById.question_XB9gKV; remove non-digits and replace leading 82 with 0; require ^010[0-9]{8}$. Sender: 01037573918.
- Message confirms form receipt, December 10 in Seoul, venue/time to follow, attendance subject to payment, and Kakao support link. It does not claim payment was verified.
- Saved settings and Active status verified. Live end-to-end delivery has not yet been tested.
- Original first-session scenario 9882861 preserved. Form submission trigger does not send a reminder to buyers who have not submitted the form.
