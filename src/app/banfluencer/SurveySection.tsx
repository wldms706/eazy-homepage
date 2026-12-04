import { SECOND_SEMINAR_PRODUCT_ID, SECOND_SEMINAR_FORM_EMBED, SECOND_SEMINAR_FORM_URL } from '@/lib/seminar-survey';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import SeminarSurveyEmbed from '@/components/SeminarSurveyEmbed';

export default async function SurveySection({ second = false }: { second?: boolean }) {
  const productId = second ? SECOND_SEMINAR_PRODUCT_ID : 'banfluencer-seminar';
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  let purchased = false;
  if (user) {
    const { data } = await createAdminClient().from('orders').select('order_id')
      .eq('user_id', user.id).eq('product_id', productId).eq('status', 'paid').limit(1);
    purchased = Boolean(data?.length);
  }
  return (
    <section id={second ? "second-survey" : "survey"} style={{ marginTop: 32, padding: '28px 20px', border: '1px solid rgba(201,162,39,0.35)', borderRadius: 20 }}>
      <p style={{ fontSize: 12, color: '#C9A227', fontWeight: 800, letterSpacing: 2 }}>AFTER PAYMENT</p>
      <h2 style={{ fontSize: 22, fontWeight: 800, margin: '10px 0' }}>{second ? '12/10 2차 결제자 · 신청서 작성' : '10/26 1차 결제자 · 신청서 작성'}</h2>
      <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.65)', lineHeight: 1.8, marginBottom: 18 }}>
        약 2분 · 원장님의 고민을 강의와 현장 Q&A에 반영합니다.<br />
        지금 작성하지 못하셔도 나의 강의실에서 다시 열 수 있어요.
      </p>
      {purchased ? <SeminarSurveyEmbed src={second ? SECOND_SEMINAR_FORM_EMBED : undefined} url={second ? SECOND_SEMINAR_FORM_URL : undefined} title={second ? '2차 신청서 · 12월 10일' : undefined} /> : (
        <Link href={`/my-courses/${productId}`} style={{ display: 'inline-block', padding: '14px 22px', background: '#C9A227', color: '#181400', fontWeight: 800, borderRadius: 10, textDecoration: 'none' }}>
          {second ? '12/10 2차 신청서 작성하기 →' : '10/26 1차 신청서 작성하기 →'}
        </Link>
      )}
    </section>
  );
}
