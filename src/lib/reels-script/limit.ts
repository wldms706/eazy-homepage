import 'server-only';
import { createAdminClient } from '@/lib/supabase/admin';
const BUCKET = 'reels-script-usage';
// Storage's unique object paths reserve slots atomically across server instances.
async function reserve(prefix: string, max: number) {
  const storage = createAdminClient().storage.from(BUCKET);
  for (let i = 0; i < max; i++) {
    const path = `${prefix}/${i}.txt`;
    const { error } = await storage.upload(path, '', { upsert: false, contentType: 'text/plain' });
    if (!error) return path;
    if (!['409', '400'].includes(String(error.statusCode)) || !/already exists|duplicate/i.test(error.message)) throw new Error('USAGE_UNAVAILABLE');
  }
  return null;
}
export async function reserveUsage(userId: string) {
  const day = new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10);
  const userPath = await reserve(`users/${userId}/${day}`, 10);
  if (!userPath) throw new Error('USER_LIMIT');
  let globalPath: string | null = null;
  try {
    globalPath = await reserve(`global/${day}`, 200);
    if (!globalPath) throw new Error('GLOBAL_LIMIT');
  } catch (e) {
    await createAdminClient().storage.from(BUCKET).remove([userPath]);
    throw e;
  }
  return async () => { await createAdminClient().storage.from(BUCKET).remove([userPath, globalPath!]); };
}
