import { SECOND_SEMINAR_PRODUCT_ID, SECOND_SEMINAR_CAPACITY } from './seminar-survey';
import { createAdminClient } from '@/lib/supabase/admin';

export const SEMINAR_PRODUCT_ID = 'banfluencer-seminar';
export const SEMINAR_CAPACITY = 72;
export const SEMINAR_WAITLIST_PATH = '/banfluencer/waitlist';
// A reserved negative primary key makes this lock atomic across server instances.
// This internal, zero-value row is never a paid order or a course entitlement.
const LOCK_ID = -2026102672;
const LOCK_PRODUCT = '_internal_seminar_capacity';

function settings(second: boolean) {
  return second
    ? { product: SECOND_SEMINAR_PRODUCT_ID, capacity: SECOND_SEMINAR_CAPACITY, lockId: -2026121010, lockProduct: '_internal_seminar2_earlybird', lockOrder: '_INTERNAL_SEMINAR2_EARLYBIRD' }
    : { product: SEMINAR_PRODUCT_ID, capacity: SEMINAR_CAPACITY, lockId: LOCK_ID, lockProduct: LOCK_PRODUCT, lockOrder: '_INTERNAL_SEMINAR_CAPACITY' };
}

export async function getSeminarAvailability(db = createAdminClient(), second = false) {
  const config = settings(second);
  const [orders, control] = await Promise.all([
    db.from('orders').select('id', { count: 'exact', head: true })
      .eq('product_id', config.product).eq('status', 'paid'),
    db.from('orders').select('status').eq('id', config.lockId).maybeSingle(),
  ]);
  if (orders.error || control.error || orders.count === null) {
    throw new Error('좌석 현황을 확인할 수 없습니다. 잠시 후 다시 시도해주세요.');
  }
  const soldOut = orders.count >= config.capacity || control.data?.status === 'seminar_closed';
  return { soldOut, paidCount: orders.count, capacity: config.capacity, remaining: soldOut ? 0 : Math.max(0, config.capacity - orders.count) };
}

export class SeminarCapacityError extends Error {
  constructor(public code: 'SEMINAR_SOLD_OUT' | 'SEMINAR_BUSY', second = false) {
    super(code === 'SEMINAR_SOLD_OUT'
      ? second ? '2차 세미나 추가 모집이 마감되었습니다.' : '1차 세미나가 마감되었습니다. 12/10 2차 세미나 대기 신청을 이용해주세요.'
      : '다른 결제를 확인하고 있습니다. 잠시 후 다시 시도해주세요.');
  }
}

export async function acquireSeminarLock(orderId: string, db = createAdminClient(), second = false) {
  const config = settings(second);
  const { error } = await db.from('orders').insert({
    id: config.lockId, order_id: config.lockOrder,
    product_id: config.lockProduct, product_name: '세미나 정원 확인 (내부용)',
    amount: 0, status: 'seminar_processing', toss_data: { orderId },
  });
  if (error) {
    if (error.code !== '23505') throw new Error('좌석 확인에 실패했습니다. 잠시 후 다시 시도해주세요.');
    const { soldOut } = await getSeminarAvailability(db, second);
    throw new SeminarCapacityError(soldOut ? 'SEMINAR_SOLD_OUT' : 'SEMINAR_BUSY', second);
  }
  // Never expire an ambiguous payment lock: reconcile the payment before release.
  // That prevents a network timeout from selling the same last seat twice.
  return async () => {
    const { count, error: countError } = await db.from('orders')
      .select('id', { count: 'exact', head: true })
      .eq('product_id', config.product).eq('status', 'paid');
    if (countError || count === null) throw new Error('세미나 정원 확인 잠금 해제 실패');
    const query = count >= config.capacity
      ? db.from('orders').update({ status: 'seminar_closed', toss_data: { closedAt: new Date().toISOString() } })
      : db.from('orders').delete();
    const { error: releaseError } = await query.eq('id', config.lockId).eq('product_id', config.lockProduct);
    if (releaseError) throw releaseError;
  };
}
