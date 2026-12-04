import { NextRequest, NextResponse } from 'next/server';
import { getBrandingAccess } from '@/lib/branding-class/access';
import { buildBrandingWorkbook } from '@/lib/branding-class/workbook';
export const dynamic = 'force-dynamic';
export async function GET(request: NextRequest) {
 const access = await getBrandingAccess();
 const headers = { 'Cache-Control': 'private, no-store, max-age=0', 'Vary': 'Cookie', 'X-Robots-Tag': 'noindex, nofollow' };
 if(access.kind !== 'allowed') return NextResponse.json(
  { error: access.kind === 'anonymous' ? '로그인이 필요합니다.' : access.kind === 'unavailable' ? '수강 정보를 확인할 수 없습니다. 잠시 후 다시 시도해주세요.' : '이지셋업 수강생 전용 자료입니다.' },
  { status: access.kind === 'anonymous' ? 401 : access.kind === 'unavailable' ? 503 : 403, headers });
 const slug = request.nextUrl.searchParams.get('lesson') || undefined;
 const content = buildBrandingWorkbook(slug);
 if(!content) return NextResponse.json({ error: '과제를 찾을 수 없습니다.' }, {status:404,headers});
 return new NextResponse('\uFEFF'+content, {headers:{...headers,'Content-Type':'text/markdown; charset=utf-8','Content-Disposition':'attachment; filename="eazy-branding-workbook.md"; filename*=UTF-8\'\''+encodeURIComponent('찐이지_우리샵선택이유_워크북'+(slug?'_'+slug:'')+'.md'),'X-Content-Type-Options':'nosniff'}});
}
