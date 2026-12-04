import assert from 'node:assert/strict';
import { createClient } from '@supabase/supabase-js';
import { acquireSeminarLock, getSeminarAvailability, SeminarCapacityError } from '../src/lib/seminar-capacity';

async function main() {
  let count = 71;
  let row: { status: string } | null = null;
  let fail = false;
  const db = createClient('https://capacity-test.invalid', 'test-key', { global: {
    fetch: async (_input, init) => {
      const method = init?.method || 'GET';
      if (fail) return new Response(JSON.stringify({ message: 'unavailable' }), { status: 503 });
      if (method === 'HEAD') return new Response(null, { headers: { 'content-range': `0-0/${count}` } });
      if (method === 'POST') {
        if (row) return new Response(JSON.stringify({ code: '23505' }), { status: 409 });
        row = JSON.parse(String(init?.body));
        return new Response(null, { status: 201 });
      }
      if (method === 'DELETE') { row = null; return new Response(null, { status: 204 }); }
      if (method === 'PATCH') { row = JSON.parse(String(init?.body)); return new Response(null, { status: 204 }); }
      return Response.json(row ? [row] : []);
    },
  } });
  assert.equal((await getSeminarAvailability(db)).soldOut, false);
  const attempts = await Promise.allSettled([acquireSeminarLock('A', db), acquireSeminarLock('B', db)]);
  assert.equal(attempts.filter(x => x.status === 'fulfilled').length, 1, 'only one concurrent confirmation wins');
  const winner = attempts.find(x => x.status === 'fulfilled');
  assert(winner?.status === 'fulfilled');
  await winner.value();
  assert.equal(row, null, 'failed/uncompleted payment releases lock');
  const release = await acquireSeminarLock('C', db);
  count = 72;
  assert.equal((await getSeminarAvailability(db)).soldOut, true);
  await release();
  count = 71;
  assert.equal((await getSeminarAvailability(db)).soldOut, true, 'sold out remains closed after cancellation');
  await assert.rejects(acquireSeminarLock('D', db), (e: unknown) => e instanceof SeminarCapacityError && e.code === 'SEMINAR_SOLD_OUT');
  fail = true;
  await assert.rejects(getSeminarAvailability(db));
  console.log('PASS: 71 open, 72 closed, concurrent lock, release, sticky closure, fail closed');
}
void main();

async function secondEarlyBird() {
  let secondCount = 26;
  const rows = new Map<number, Record<string, unknown>>([
    [-2026102672, { status: 'seminar_closed' }],
  ]);
  const db = createClient('https://second-capacity-test.invalid', 'test-key', { global: {
    fetch: async (input, init) => {
      const url = new URL(String(input));
      const method = init?.method || 'GET';
      const id = Number(url.searchParams.get('id')?.replace('eq.', ''));
      if (method === 'HEAD') {
        assert.equal(url.searchParams.get('product_id'), 'eq.banfluencer-seminar-2');
        assert.equal(url.searchParams.get('status'), 'eq.paid', 'only completed payments reduce remaining seats');
        return new Response(null, { headers: { 'content-range': `0-0/${secondCount}` } });
      }
      if (method === 'POST') {
        const row = JSON.parse(String(init?.body));
        assert.equal(row.product_id, '_internal_seminar2_earlybird');
        assert.notEqual(row.id, -2026102672, 'second has an independent lock');
        if (rows.has(row.id)) return Response.json({ code: '23505' }, { status: 409 });
        rows.set(row.id, row);
        return new Response(null, { status: 201 });
      }
      if (method === 'PATCH') { rows.set(id, JSON.parse(String(init?.body))); return new Response(null, { status: 204 }); }
      if (method === 'DELETE') { rows.delete(id); return new Response(null, { status: 204 }); }
      return Response.json(rows.has(id) ? [rows.get(id)] : []);
    },
  } });
  assert.deepEqual(await getSeminarAvailability(db, true), { soldOut: false, paidCount: 26, capacity: 200, remaining: 174 });
  secondCount = 100;
  assert.equal((await getSeminarAvailability(db, true)).remaining, 100, 'existing first 100 leave 100 additional seats');
  secondCount = 199;
  assert.equal((await getSeminarAvailability(db, true)).remaining, 1);
  const attempts = await Promise.allSettled([acquireSeminarLock('second-A', db, true), acquireSeminarLock('second-B', db, true)]);
  assert.equal(attempts.filter(x => x.status === 'fulfilled').length, 1);
  const winner = attempts.find(x => x.status === 'fulfilled');
  assert(winner?.status === 'fulfilled');
  secondCount = 200;
  await winner.value();
  assert.equal((await getSeminarAvailability(db, true)).remaining, 0);
  await assert.rejects(acquireSeminarLock('second-C', db, true), /2차 세미나 추가 모집/);
  secondCount = 199;
  assert.equal((await getSeminarAvailability(db, true)).soldOut, true, 'full additional intake does not silently reopen');
  assert.equal(rows.get(-2026102672)?.status, 'seminar_closed', 'first seminar is untouched');
  console.log('PASS: second total capacity 200, 100 existing leaves 100 seats, 199/200 boundary, concurrent lock and first-session isolation');
}
void secondEarlyBird();
