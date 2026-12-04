/**
 * 힉스필드 강의 정식 오픈 알림 이메일
 * 대상: 릴스 강의 · 힉스필드 강의 · 힉스필드+릴스 세트 구매자 전원 (중복 제거)
 *
 * 실행:
 *   npx tsx scripts/notify-higgsfield-launched.ts                    (DRY-RUN)
 *   npx tsx scripts/notify-higgsfield-launched.ts --test=이메일        (원장님 본인 테스트)
 *   npx tsx scripts/notify-higgsfield-launched.ts --send              (실제 발송)
 */

import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';
import { config } from 'dotenv';
import { resolve } from 'path';

config({ path: resolve(process.cwd(), '.env.local') });

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const RESEND_KEY = process.env.RESEND_API_KEY!;

const FROM = 'EAZY 정지은 <hello@jjeen-eazy.com>';
const REPLY_TO = 'wldms706@gmail.com';
const SUBJECT = '[EAZY] 힉스필드 강의 정식 오픈! 이미지→영상 AI 활용법 🎬';

// 이 상품 중 하나라도 결제한 사람이 대상
const TARGET_PRODUCTS = ['reels-class', 'higgsfield-class', 'higgsfield-plus-reels'];

async function main() {
  const args = process.argv.slice(2);
  const testIdx = args.findIndex((a) => a.startsWith('--test='));
  const testEmail = testIdx >= 0 ? args[testIdx].split('=')[1] : null;
  const isDry = !args.includes('--send') && !testEmail;

  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  if (testEmail) console.log(`  모드: 🧪 테스트 발송 → ${testEmail}`);
  else console.log(`  모드: ${isDry ? '🔍 DRY-RUN (실제 발송 X)' : '🚀 실제 발송'}`);
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

  if (!RESEND_KEY) {
    console.error('❌ RESEND_API_KEY 없음.');
    process.exit(1);
  }
  const resend = new Resend(RESEND_KEY);

  // 테스트 발송 · 지정된 이메일로만
  if (testEmail) {
    const { error } = await resend.emails.send({
      from: FROM, to: testEmail, replyTo: REPLY_TO,
      subject: SUBJECT, html: renderEmail('정지은'),
    });
    if (error) {
      console.error(`❌ ${error.message}`);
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

  // 구매자 조회 (3개 상품)
  const { data: orders, error } = await supabase
    .from('orders')
    .select('buyer_email, buyer_name, product_id, created_at')
    .in('product_id', TARGET_PRODUCTS)
    .eq('status', 'paid')
    .order('created_at', { ascending: true });

  if (error) {
    console.error('❌ 구매자 조회 실패:', error);
    process.exit(1);
  }

  // 이메일 기준 중복 제거
  const seen = new Set<string>();
  const buyers = (orders ?? []).filter((o) => {
    const email = o.buyer_email?.trim().toLowerCase();
    if (!email || seen.has(email)) return false;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return false;
    seen.add(email);
    return true;
  });

  console.log(`📋 전체 구매 기록: ${orders?.length ?? 0}건 (릴스+힉스필드+세트)`);
  console.log(`📧 중복 제거 후 발송 대상: ${buyers.length}명\n`);

  if (buyers.length === 0) {
    console.log('발송 대상 없음. 종료.');
    return;
  }

  buyers.forEach((b, i) => {
    console.log(`  ${i + 1}. ${b.buyer_email} · ${b.buyer_name || '(이름없음)'} · [${b.product_id}]`);
  });

  if (isDry) {
    console.log('\n💡 실제 발송: npx tsx scripts/notify-higgsfield-launched.ts --send');
    console.log('💡 원장님 테스트: npx tsx scripts/notify-higgsfield-launched.ts --test=wldms706@gmail.com');
    return;
  }

  console.log('\n🚀 발송 시작...\n');
  let success = 0, fail = 0;

  for (const buyer of buyers) {
    try {
      const { error: sendErr } = await resend.emails.send({
        from: FROM, to: buyer.buyer_email!, replyTo: REPLY_TO,
        subject: SUBJECT, html: renderEmail(buyer.buyer_name),
      });
      if (sendErr) {
        console.error(`  ❌ ${buyer.buyer_email} - ${sendErr.message}`);
        fail++;
      } else {
        console.log(`  ✅ ${buyer.buyer_email}`);
        success++;
      }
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
<title>힉스필드 강의 오픈!</title>
</head>
<body style="margin:0; padding:0; background:#f5f5f7; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Malgun Gothic', '맑은 고딕', sans-serif; color: #1a1a1a; -webkit-text-size-adjust: 100%;">
<div style="display:none; max-height:0; overflow:hidden;">${greet}, 예고드렸던 힉스필드 강의 정식 오픈됐어요!</div>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background: #f5f5f7; padding: 40px 16px;">
  <tr>
    <td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width: 600px; width: 100%; background: #ffffff; border-radius: 20px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.06);">

        <!-- 헤더 -->
        <tr>
          <td style="background: linear-gradient(135deg, #0F1830 0%, #2A5FFF 100%); padding: 34px 32px; text-align: center;">
            <p style="margin: 0 0 6px; font-size: 12px; color: #FFE082; letter-spacing: 3px; font-weight: 800;">EAZY · 힉스필드 강의 오픈</p>
            <h1 style="margin: 0; font-size: 22px; color: #ffffff; font-weight: 900; line-height: 1.4;">
              드디어 오픈됐어요 🎬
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
              얼마 전에 예고 드렸던 <strong>힉스필드 AI 활용법 강의</strong>,<br>
              드디어 정식으로 오픈됐어요!
            </p>

            <!-- 강조 카드 -->
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background: linear-gradient(135deg, #FFF8E1 0%, #FFE082 100%); border-radius: 14px; margin-bottom: 20px;">
              <tr>
                <td style="padding: 26px 24px; text-align: center;">
                  <p style="margin: 0 0 8px; font-size: 12px; font-weight: 800; color: #7A5B00; letter-spacing: 2px;">🎁 NEW LESSON · 4강</p>
                  <h2 style="margin: 0 0 12px; font-size: 20px; font-weight: 900; color: #5C3D00; line-height: 1.4;">
                    사진 한 장으로<br>
                    릴스 영상 만드는 힉스필드 활용법
                  </h2>
                  <div style="text-align: left; display: inline-block; margin-top: 6px;">
                    <p style="margin: 0 0 6px; font-size: 13px; color: #5C3D00; line-height: 1.8;">✓ 1강 · 힉스필드 활용 예시</p>
                    <p style="margin: 0 0 6px; font-size: 13px; color: #5C3D00; line-height: 1.8;">✓ 2강 · 힉스필드 가입 & 이미지→영상 변환</p>
                    <p style="margin: 0 0 6px; font-size: 13px; color: #5C3D00; line-height: 1.8;">✓ 3강 · 내 모습도 이미지에서 영상으로</p>
                    <p style="margin: 0; font-size: 13px; color: #5C3D00; line-height: 1.8;">✓ 4강 · 눈썹은 그대로, 얼굴만 바꾸기</p>
                  </div>
                </td>
              </tr>
            </table>

            <p style="margin: 0 0 18px; font-size: 15px; line-height: 1.9; color: #333;">
              모델도 촬영도 없이,<br>
              <strong>시술 사진 한 장만 있으면</strong> 릴스 영상 뚝딱이에요.
            </p>

            <p style="margin: 0 0 28px; font-size: 15px; line-height: 1.9; color: #333;">
              📎 <strong>힉스필드 이미지·영상 모델 가이드 PDF 2종</strong>도 부록으로 함께 넣어드렸어요.
            </p>

            <!-- 시청 CTA · 릴스 강의실 -->
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background: #1a1a1a; border-radius: 14px; margin-bottom: 16px;">
              <tr>
                <td style="padding: 24px; text-align: center;">
                  <p style="margin: 0 0 6px; font-size: 12px; font-weight: 800; color: #FFE082; letter-spacing: 2px;">🎬 지금 바로 시청</p>
                  <p style="margin: 0 0 16px; font-size: 14px; color: rgba(255,255,255,0.85); line-height: 1.7;">
                    릴스 강의실 → 스크롤하면 힉스필드 4강이 열려있어요.
                  </p>
                  <a href="https://www.jjeen-eazy.com/my-courses/reels-class" style="display: inline-block; background: #FFE082; color: #0F1830; padding: 14px 28px; border-radius: 100px; text-decoration: none; font-weight: 900; font-size: 14px;">
                    릴스 강의실 바로가기 →
                  </a>
                </td>
              </tr>
            </table>

            <!-- 힉스필드 단독으로 산 사람용 · 힉스필드 강의실 -->
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background: #FAFAFA; border-radius: 14px; margin-bottom: 24px;">
              <tr>
                <td style="padding: 18px 20px; text-align: center;">
                  <p style="margin: 0 0 8px; font-size: 12px; color: #888; line-height: 1.6;">
                    힉스필드 강의만 따로 열람하시려면 ↓
                  </p>
                  <a href="https://www.jjeen-eazy.com/my-courses/higgsfield-class" style="display: inline-block; color: #2A5FFF; text-decoration: none; font-weight: 800; font-size: 13px;">
                    힉스필드 강의실 바로가기 →
                  </a>
                </td>
              </tr>
            </table>

            <!-- 카톡 채널 -->
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
              <tr>
                <td style="background: #FEE500; border-radius: 14px; padding: 18px 22px; text-align: center;">
                  <p style="margin: 0 0 10px; font-size: 13px; color: #333; line-height: 1.6;">
                    💬 시청 중 궁금한 거 있으시면 카톡 채널로 편하게!
                  </p>
                  <a href="https://pf.kakao.com/_yCZQn" style="display: inline-block; background: #1a1a1a; color: #FEE500; padding: 10px 22px; border-radius: 100px; text-decoration: none; font-weight: 800; font-size: 13px;">
                    카톡 채널 문의 →
                  </a>
                </td>
              </tr>
            </table>

            <!-- 마무리 -->
            <p style="margin: 32px 0 0; font-size: 14px; line-height: 1.85; color: #555; text-align: center;">
              원장님 매장에 진짜 도움 되는 자료로<br>
              계속 채워드릴게요 🔥<br><br>
              <strong style="color: #1a1a1a;">— 정지은 드림</strong>
            </p>
          </td>
        </tr>

        <!-- 푸터 -->
        <tr>
          <td style="background: #f8f8f8; padding: 22px 32px; text-align: center; font-size: 11px; color: #999; line-height: 1.7;">
            <p style="margin: 0 0 6px;"><strong style="color: #666;">EAZY</strong> · 대표 정지은</p>
            <p style="margin: 0 0 6px;">wldms706@gmail.com · <a href="https://www.jjeen-eazy.com" style="color: #999; text-decoration: none;">www.jjeen-eazy.com</a></p>
            <p style="margin: 0;">본 메일은 EAZY 강의를 구매하신 원장님께 보내드리는 업데이트 안내입니다.</p>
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
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c] as string));
}

main().catch((e) => {
  console.error('❌ 스크립트 실행 실패:', e);
  process.exit(1);
});
