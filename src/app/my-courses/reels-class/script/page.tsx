import { redirect } from 'next/navigation';
import { reelsAccess } from '@/lib/reels-script/access';
import ScriptBuilder from './ScriptBuilder';
export const dynamic = 'force-dynamic';
export const metadata = { title: '릴스 대본 만들기 | EAZY', robots: { index: false, follow: false } };
export default async function Page() {
  const { user, allowed } = await reelsAccess();
  if (!user) redirect('/login?next=/my-courses/reels-class/script');
  if (!allowed) redirect('/my-courses');
  return <ScriptBuilder ready={!!process.env.OPENAI_API_KEY && !!process.env.REELS_SCRIPT_INSTRUCTIONS} />;
}
