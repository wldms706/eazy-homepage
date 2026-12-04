import { NextResponse, type NextRequest } from 'next/server';
import { EAZY_SETUP_PUBLIC, PREVIEW_KEY, PREVIEW_COOKIE } from '@/lib/launch';

// 공개 전까지 /coaching 을 잠근다.
// - ?preview=<키> 로 들어오면 쿠키를 심고 통과 (원장님 미리보기용)
// - 쿠키가 있으면 통과
// - 그 외 방문자는 홈으로 돌려보냄
export function middleware(req: NextRequest) {
  if (EAZY_SETUP_PUBLIC) return NextResponse.next();

  const { searchParams } = req.nextUrl;

  if (searchParams.get('preview') === PREVIEW_KEY) {
    const url = req.nextUrl.clone();
    url.searchParams.delete('preview');
    const res = NextResponse.redirect(url);
    res.cookies.set(PREVIEW_COOKIE, '1', {
      path: '/',
      maxAge: 60 * 60 * 24 * 14, // 2주
      sameSite: 'lax',
    });
    return res;
  }

  if (req.cookies.get(PREVIEW_COOKIE)?.value === '1') return NextResponse.next();

  return NextResponse.redirect(new URL('/', req.url));
}

export const config = {
  matcher: ['/coaching', '/products/silhang-making'],
};
