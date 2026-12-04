import { Resend } from 'resend';
import { createAdminClient } from './supabase/admin';
import { VIBE_REVIEW_BUCKET, VIBE_REVIEW_PDF } from './vibe-review-material';

export type Delivery = {
  status: 'sending' | 'sent' | 'failed';
  to: string;
  startedAt: string;
  emailId?: string;
  sentAt?: string;
};

// A durable per-account claim prevents duplicates across browser retries and backfills.
// The exact same payload/key is reused for ambiguous requests within Resend's 24h window.
export async function sendVibeReviewMaterial(userId: string, to: string) {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) throw new Error('invalid_email');
  if (!process.env.RESEND_API_KEY) throw new Error('email_not_configured');
  const storage = createAdminClient().storage.from(VIBE_REVIEW_BUCKET);
  const path = `deliveries/vibe-coding-20261126/${userId}.json`;
  const claim: Delivery = { status: 'sending', to, startedAt: new Date().toISOString() };
  const { error: claimError } = await storage.upload(path, JSON.stringify(claim), {
    contentType: 'application/json', upsert: false,
  });
  let delivery = claim;
  if (claimError) {
    const { data, error } = await storage.download(path);
    if (error || !data) throw new Error('delivery_ledger_unavailable');
    delivery = JSON.parse(await data.text()) as Delivery;
    if (delivery.status === 'sent') return { status: 'sent' as const, emailId: delivery.emailId, alreadySent: true };
    if (Date.now() - Date.parse(delivery.startedAt) > 23 * 60 * 60 * 1000) {
      // Never risk resending a possibly accepted email after the provider's dedupe expires.
      return { status: 'pending' as const };
    }
  }
  const { data: pdf, error: pdfError } = await storage.download(VIBE_REVIEW_PDF);
  if (pdfError || !pdf) throw new Error('pdf_unavailable');
  const resend = new Resend(process.env.RESEND_API_KEY);
  const { data, error } = await resend.emails.send({
    from: 'EAZY 정지은 <hello@jjeen-eazy.com>',
    to: delivery.to,
    replyTo: 'wldms706@gmail.com',
    subject: '[EAZY] 바이브코딩 홈페이지 만들기 수업 PDF 자료입니다',
    text: '안녕하세요, EAZY 정지은입니다 :)\n\n11월 26일 바이브코딩으로 홈페이지 만들기 수업에 함께해주시고 솔직한 후기를 남겨주셔서 감사합니다.\n\n약속드린 AI 홈페이지 제작 실습 가이드 PDF(18페이지)를 첨부해드립니다. 자료를 보면서 차근차근 실습해보세요.\n첨부파일이 보이지 않으면 이 메일에 답장해주세요.\n\n감사합니다.\nEAZY 정지은 드림',
    attachments: [{ filename: 'EAZY_AI_홈페이지제작_실습가이드_18페이지.pdf', content: Buffer.from(await pdf.arrayBuffer()) }],
  }, { idempotencyKey: `vibe-review-20261126-${userId}` });
  if (error || !data?.id) {
    await storage.upload(path, JSON.stringify({ ...delivery, status: 'failed' }), { contentType: 'application/json', upsert: true });
    throw new Error('email_send_failed');
  }
  const { error: saveError } = await storage.upload(path, JSON.stringify({
    ...delivery, status: 'sent', emailId: data.id, sentAt: new Date().toISOString(),
  }), { contentType: 'application/json', upsert: true });
  if (saveError) console.error('[review-material] sent ledger update failed', data.id);
  return { status: 'sent' as const, emailId: data.id, alreadySent: false };
}
