import { createAdminClient } from './supabase/admin';
import { isAdminEmail } from './admin';

// 커뮤니티(수강생 게시판) 접근 가능 여부
// - 관리자(원장님) → 항상 가능
// - 일반 사용자 → orders 테이블에 status='paid' 1건 이상 있어야 가능
export async function canAccessCommunity(
  userId: string,
  email: string | null | undefined,
): Promise<boolean> {
  if (isAdminEmail(email)) return true;
  const admin = createAdminClient();
  const { count } = await admin
    .from('orders')
    .select('id', { count: 'exact', head: true })
    .eq('user_id', userId)
    .eq('status', 'paid');
  return (count ?? 0) > 0;
}
