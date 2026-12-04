/**
 * 릴스 강의 구매자 전원한테 · "이미지→영상 AI 활용법" 신규 강의 예고 이메일 발송
 *
 * 실행: npx tsx scripts/notify-reels-image-to-video.ts
 *
 * 필요 환경변수 (.env.local):
 * - NEXT_PUBLIC_SUPABASE_URL
 * - SUPABASE_SERVICE_ROLE_KEY
 * - RESEND_API_KEY
 *
 * 안전 장치:
 * - 첫 실행은 --dry (실제 발송 X, 리스트만 출력)
 * - 실제 발송은 --send 플래그
 */

import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';
import { config } from 'dotenv';
import { resolve } from 'path';

// .env.local 로드
config({ path: resolve(process.cwd(), '.env.local') });

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const RESEND_KEY = process.env.RESEND_API_KEY!;

const FROM = 'EAZY 정지은 <hello@jjeen-eazy.com>';
const REPLY_TO = 'wldms706@gmail.com';
const SUBJECT = '[EAZY] 릴스 강의에 새 강의 추가돼요! 이미지→영상 AI 활용법 🎬';

async function main() {
  const args = process.argv.slice(2);
  const isDry = !args.includes('--send') && !args.some((a) => a.startsWith('--test='));
  const testIdx = args.findIndex((a) => a.startsWith('--test='));
  const testEmail = testIdx >= 0 ? args[testIdx].split('=')[1] : null;

  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  if (testEmail) {
    console.log(`  모드: 🧪 테스트 발송 → ${testEmail}`);
  } else {
    console.log(`  모드: ${isDry ? '🔍 DRY-RUN (실제 발송 X)' : '🚀 실제 발송'}`);
  }
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

  if (!RESEND_KEY) {
    console.error('❌ RESEND_API_KEY 없음. .env.local 확인 필요.');
    process.exit(1);
  }

  const resend = new Resend(RESEND_KEY);

  // 테스트 모드 · 지정된 이메일로만 발송
  if (testEmail) {
    const { error } = await resend.emails.send({
      from: FROM,
      to: testEmail,
      replyTo: REPLY_TO,
      subject: SUBJECT,
      html: renderEmail('정지은'),
    });
    if (error) {
      console.error(`❌ 발송 실패: ${error.message}`);
      process.exit(1);
    }
    console.log(`✅ ${testEmail} 로 테스트 발송 완료!`);
    return;
  }

  if (!SUPABASE_URL || !SERVICE_KEY) {
    console.error('❌ SUPABASE 환경변수 부족.');
    process.exit(1);
  }

  const supabase = createClient(SUPABASE_URL, SERVICE_KEY);

  // 릴스 강의 구매자 조회
  const { data: orders, error } = await supabase
    .from('orders')
    .select('buyer_email, buyer_name, created_at')
    .eq('product_id', 'reels-class')
    .eq('status', 'paid')
    .order('created_at', { ascending: true });

  if (error) {
    console.error('❌ 구매자 조회 실패:', error);
    process.exit(1);
  }

  // 이메일 중복 제거 (같은 사람이 여러 번 결제한 경우)
  const seen = new Set<string>();
  const buyers = (orders ?? []).filter((o) => {
    const email = o.buyer_email?.trim().toLowerCase();
    if (!email || seen.has(email)) return false;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return false;
    seen.add(email);
    return true;
  });

  console.log(`📋 전체 구매 기록: ${orders?.length ?? 0}건`);
  console.log(`📧 중복 제거 후 발송 대상: ${buyers.length}명\n`);

  if (buyers.length === 0) {
    console.log('발송 대상 없음. 종료.');
    return;
  }

  // 리스트 출력
  buyers.forEach((b, i) => {
    console.log(`  ${i + 1}. ${b.buyer_email} · ${b.buyer_name || '(이름없음)'}`);
  });

  if (isDry) {
    console.log('\n💡 실제 발송하려면: npx tsx scripts/notify-reels-image-to-video.ts --send');
    return;
  }

  console.log('\n🚀 발송 시작...\n');
  let success = 0;
  let fail = 0;

  for (const buyer of buyers) {
    try {
      const { error: sendErr } = await resend.emails.send({
        from: FROM,
        to: buyer.buyer_email!,
        replyTo: REPLY_TO,
        subject: SUBJECT,
        html: renderEmail(buyer.buyer_name),
      });

      if (sendErr) {
        console.error(`  ❌ ${buyer.buyer_email} - ${sendErr.message}`);
        fail++;
      } else {
        console.log(`  ✅ ${buyer.buyer_email}`);
        success++;
      }

      // Resend rate limit 방지 (초당 2건)
      await new Promise((r) => setTimeout(r, 550));
    } catch (e) {
      console.error(`  ❌ ${buyer.buyer_email} - 예외`, e);
      fail++;
    }
  }

  console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log(`  완료: 성공 ${success} · 실패 ${fail}`);
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
}

function renderEmail(name?: string | null): string {
  const greet = name ? `${escapeHtml(name)} 원장님` : '원장님';

  return `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>릴스 강의 · 새 강의 추가 예정</title>
</head>
<body style="margin:0; padding:0; background:#f5f5f7; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Malgun Gothic', '맑은 고딕', sans-serif; color: #1a1a1a; -webkit-text-size-adjust: 100%;">
<div style="display:none; max-height:0; overflow:hidden;">${greet}, 릴스 강의에 이미지→영상 AI 활용법이 곧 추가돼요!</div>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background: #f5f5f7; padding: 40px 16px;">
  <tr>
    <td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width: 600px; width: 100%; background: #ffffff; border-radius: 20px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.06);">

        <!-- 헤더 -->
        <tr>
          <td style="background: linear-gradient(135deg, #DC2743 0%, #BC1888 100%); padding: 34px 32px; text-align: center;">
            <p style="margin: 0 0 6px; font-size: 12px; color: rgba(255,255,255,0.85); letter-spacing: 3px; font-weight: 800;">EAZY · 릴스 강의 업데이트</p>
            <h1 style="margin: 0; font-size: 22px; color: #ffffff; font-weight: 900; line-height: 1.4;">
              새 강의가 곧 추가돼요 🎬
            </h1>
          </td>
        </tr>

        <!-- 본문 -->
        <tr>
          <td style="padding: 32px;">
            <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.75; color: #1a1a1a;">
              <strong>${greet}</strong>, 안녕하세요.<br>
              EAZY 정지은입니다 :)
            </p>
            <p style="margin: 0 0 24px; font-size: 15px; line-height: 1.85; color: #444;">
              릴스 강의 결제해주신 원장님들께<br>
              먼저 반가운 소식 하나 드리려고 메일 보내요.
            </p>

            <!-- 강조 카드 -->
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background: linear-gradient(135deg, #FFF8E1 0%, #FFE082 100%); border-radius: 14px; margin-bottom: 20px;">
              <tr>
                <td style="padding: 26px 24px; text-align: center;">
                  <p style="margin: 0 0 8px; font-size: 12px; font-weight: 800; color: #7A5B00; letter-spacing: 2px;">🆕 NEW LESSON · 업데이트 예정</p>
                  <h2 style="margin: 0 0 6px; font-size: 20px; font-weight: 900; color: #5C3D00; line-height: 1.4;">
                    이미지 한 장으로<br>
                    릴스 영상 만드는 AI 활용법
                  </h2>
                  <p style="margin: 8px 0 0; font-size: 13px; color: #7A5B00; line-height: 1.7;">
                    모델 없어도, 시술 사진 한 장만 있으면<br>
                    실제 움직이는 영상으로 뚝딱 만들 수 있어요.
                  </p>
                </td>
              </tr>
            </table>

            <p style="margin: 0 0 18px; font-size: 15px; line-height: 1.9; color: #333;">
              요즘 원장님들이 진짜 많이 물어보시는 부분인데,<br>
              제가 직접 써보고 검증한 툴이랑 순서 그대로 정리했어요.
            </p>

            <p style="margin: 0 0 18px; font-size: 15px; line-height: 1.9; color: #333;">
              <strong style="color: #DC2743;">추가 비용 없이</strong> 기존 릴스 강의 안에서<br>
              바로 확인하실 수 있게 세팅될 예정이에요.
            </p>

            <p style="margin: 0 0 28px; font-size: 15px; line-height: 1.9; color: #333;">
              업로드되면 이메일로 한 번 더 알려드릴게요!<br>
              그때까지 조금만 기다려주세요 :)
            </p>

            <!-- 미리 맛보기 · 인사이트 페이지 -->
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background: #F0F7FF; border-radius: 14px; border-left: 4px solid #2A5FFF; margin-bottom: 24px;">
              <tr>
                <td style="padding: 20px 22px;">
                  <p style="margin: 0 0 8px; font-size: 13px; font-weight: 800; color: #2A5FFF;">💡 미리 맛보기</p>
                  <p style="margin: 0 0 12px; font-size: 13.5px; line-height: 1.8; color: #333;">
                    실제로 어떤 결과물이 나오는지 궁금하시면,<br>
                    인사이트 칼럼에 짧게 정리해뒀어요.
                  </p>
                  <a href="https://www.jjeen-eazy.com/insights/photo-to-video" style="display: inline-block; background: #2A5FFF; color: #ffffff; padding: 10px 20px; border-radius: 100px; text-decoration: none; font-weight: 800; font-size: 13px;">
                    사진→영상 실사례 보기 →
                  </a>
                </td>
              </tr>
            </table>

            <!-- 내 강의실 CTA -->
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background: #FAFAFA; border-radius: 14px;">
              <tr>
                <td style="padding: 20px 22px; text-align: center;">
                  <p style="margin: 0 0 12px; font-size: 13px; color: #666; line-height: 1.7;">
                    아직 릴스 강의 다 못 보셨다면<br>
                    아래에서 이어서 시청하실 수 있어요.
                  </p>
                  <a href="https://www.jjeen-eazy.com/my-courses/reels-class" style="display: inline-block; background: #1a1a1a; color: #ffffff; padding: 12px 26px; border-radius: 100px; text-decoration: none; font-weight: 800; font-size: 13px;">
                    내 강의실 바로가기 →
                  </a>
                </td>
              </tr>
            </table>

            <!-- 카톡 채널 -->
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top: 20px;">
              <tr>
                <td style="background: #FEE500; border-radius: 14px; padding: 18px 22px; text-align: center;">
                  <p style="margin: 0 0 10px; font-size: 13px; color: #333; line-height: 1.6;">
                    💬 궁금한 거 있으시면 카카오톡 채널로 편하게!
                  </p>
                  <a href="https://pf.kakao.com/_yCZQn" style="display: inline-block; background: #1a1a1a; color: #FEE500; padding: 10px 22px; border-radius: 100px; text-decoration: none; font-weight: 800; font-size: 13px;">
                    카톡 채널 문의 →
                  </a>
                </td>
              </tr>
            </table>

            <!-- 마무리 -->
            <p style="margin: 32px 0 0; font-size: 14px; line-height: 1.85; color: #555; text-align: center;">
              오늘도 원장님 매장 응원할게요 🔥<br><br>
              <strong style="color: #1a1a1a;">— 정지은 드림</strong>
            </p>
          </td>
        </tr>

        <!-- 푸터 -->
        <tr>
          <td style="background: #f8f8f8; padding: 22px 32px; text-align: center; font-size: 11px; color: #999; line-height: 1.7;">
            <p style="margin: 0 0 6px;"><strong style="color: #666;">EAZY</strong> · 대표 정지은</p>
            <p style="margin: 0 0 6px;">wldms706@gmail.com · <a href="https://www.jjeen-eazy.com" style="color: #999; text-decoration: none;">www.jjeen-eazy.com</a></p>
            <p style="margin: 0;">본 메일은 릴스 강의 구매자께 보내드리는 강의 업데이트 안내 메일입니다.</p>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>`;
}

function escapeHtml(s: string): string {
  return String(s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[c] as string));
}

main().catch((e) => {
  console.error('❌ 스크립트 실행 실패:', e);
  process.exit(1);
});
