import { getSeminarAvailability } from '@/lib/seminar-capacity';
export const dynamic = 'force-dynamic';
export async function GET(request: Request) {
  try {
    return Response.json(await getSeminarAvailability(undefined, new URL(request.url).searchParams.get('session') === '2'), { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return Response.json({ error: '좌석 확인이 지연되고 있습니다.' }, { status: 503, headers: { 'Cache-Control': 'no-store' } });
  }
}
