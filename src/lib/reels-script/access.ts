import 'server-only';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { isAdminUserId } from '@/lib/admin';
export async function reelsAccess() {
  const client = await createClient();
  const { data: { user } } = await client.auth.getUser();
  if (!user) return { user: null, allowed: false };
  if (isAdminUserId(user.id)) return { user, allowed: true };
  const { data, error } = await createAdminClient().from('orders').select('id').eq('user_id', user.id).eq('product_id', 'reels-class').eq('status', 'paid').limit(1);
  return { user, allowed: !error && !!data?.length };
}
