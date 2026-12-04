import Image from "next/image";
import styles from "./FirstSetupReviews.module.css";

const reviews = [
  { id: "01", before: "50만원 미만", after: "543만 5천원", period: "시작 전 → 10월 전체 매출", title: "설득하지 않아도 예약으로 이어지는 기반", quote: "내가 굳이 손님을 설득시켜서 예약을 하게 할 필요가 없다는 것.", salesHeight: 210, goodHeight: 77 },
  { id: "02", before: "228만원", after: "467만원", period: "8월 → 10월 전체 매출", title: "혼자서는 미뤘던 홍보를 꾸준히", quote: "네이버 플레이스 관리해주시는 것도 좋았고 기자단도 해주셔서 도움이 많이 되었습니다", salesHeight: 246, goodHeight: 128 },
  { id: "03", before: "100만원 초반", after: "497만원", period: "시작 전 → 진행 후 전체 매출", title: "매출이 늘어나니 달라진 하루", quote: "무엇보다 매출이 확연하게 늘어나니 마음이 편안하고 하루하루가 행복하다ㅋㅋ", salesHeight: 192, goodHeight: 165 },
  { id: "04", before: "110만원", after: "580만원", period: "9월 → 10월 전체 매출", title: "고객이 한눈에 확인할 수 있도록", quote: "가장 도움이 됐던 부분은 기존에 부족했던 온라인 홍보 채널을 정리하고, 샵을 알릴 수 있는 기반을 마련했다는 점인 것 같아요!", salesHeight: 192, goodHeight: 184 },
];

// Largest reported revenue increase first; keep stable case IDs for proof images.
const caseOrder = ["05", "01", "04", "06", "03", "02", "07"];

export default function FirstSetupReviews() {
  return (
    <section id="setup-results" className={styles.section} aria-labelledby="first-reviews-title">
      <div className={styles.inner}>
        <p className={styles.eyebrow}>EAZY SETUP · 실제 매출과 후기</p>
        <h2 id="first-reviews-title" className={styles.heading}>샵의 변화,<br /><span>매출과 후기를 한곳에서 확인하세요.</span></h2>
        <p className={styles.intro}>참여 원장님들의 매장 전체 매출과 실제 후기입니다. 각 사례의 집계 기간을 함께 확인해 주세요.</p>
        <div className={styles.grid}>
          {[...reviews.map((review) => (
            <article key={review.id} className={styles.card}>
              <p className={styles.tag}>뷰티샵 사례 {review.id} · 익명</p>
              <h3 className={styles.cardTitle}>{review.title}</h3>
              <div className={styles.sales}><span>{review.before}</span><span aria-label="에서" className={styles.arrow}>→</span><strong>{review.after}</strong></div>
              <p className={styles.period}>{review.period}</p>
              {review.id === "01" && <p className={styles.period}>10월 금액은 11/16 원장님 정정 보고 반영. 아래 원문 캡처의 623만5천원은 정정 전 응답입니다.</p>}
              <blockquote className={styles.quote}>“{review.quote}”</blockquote>
              <div className={styles.proofs}>
                <p className={styles.proofLabel}>원장님이 직접 작성한 설문 원문</p>
                {[{ kind: "sales", label: "매출 전후", height: review.salesHeight }, { kind: "good", label: "도움됐던 점", height: review.goodHeight }, ...(review.id === "01" ? [{ kind: "good-more", label: "문의와 예약 변화", height: 85 }] : [])].map((proof) => (
                  <a key={proof.kind} className={styles.proofLink} href={`/images/setup-first-reviews/${review.id}-${proof.kind}.jpg`} target="_blank" rel="noopener noreferrer" aria-label={`익명 참여자 ${review.id} ${proof.label} 원문 크게 보기`}>
                    <Image src={`/images/setup-first-reviews/${review.id}-${proof.kind}.jpg`} alt={`익명 참여자 ${review.id}의 ${proof.label} 설문 원문 캡처`} width={1060} height={proof.height} sizes="(max-width: 700px) 90vw, 480px" unoptimized />
                  </a>
                ))}
                <p className={styles.enlarge}>캡처를 누르면 크게 볼 수 있습니다 ↗</p>
              </div>
            </article>
          )),
          ...[
            { id: '05', before: '9월 55만원', after: '11월 949만원', desc: '매장 전체 월매출 · 11월 확정 금액은 운영자 확인 기준.' },
            { id: '06', before: '9월 320만원', after: '11월 786만원', desc: '별도 10/15~11/13 집계에서는 문의 45명·예약 21명 보고. 월매출과 문의·예약의 집계 기간은 다릅니다.' },
            { id: '07', before: '9월 571만5천원', after: '11월 609만원', desc: '9월 571만5천원 → 10월 497만5천원 → 11월 609만원. 월별 매장 전체 매출이며 11월 확정 금액은 운영자 확인 기준.' },
          ].map((review) => <article key={review.id} className={styles.card}>
            <p className={styles.tag}>뷰티샵 사례 {review.id} · 익명</p>
            <h3 className={styles.cardTitle}>9월에서 11월까지의 매출 변화</h3>
            <div className={styles.sales}><span>{review.before}</span><span className={styles.arrow}>→</span><strong>{review.after}</strong></div>
            <p className={styles.period}>{review.desc}</p>
          </article>)].sort((a, b) => caseOrder.indexOf(String(a.key)) - caseOrder.indexOf(String(b.key)))}
        </div>
        <div className={styles.otherIndustry}>
          <p className={styles.eyebrow}>다른 업종의 변화 · 헤드스파</p>
          <article className={styles.card}>
            <p className={styles.tag}>헤드스파 · 신규 오픈 매장 · 익명</p>
            <h3 className={styles.cardTitle}>샵 오픈과 동시에 이지셋업 시작</h3>
            <div className={styles.sales}><span>시작 매출 0원</span><span className={styles.arrow}>→</span><strong>11월 매출 350만원</strong></div>
            <p className={styles.period}>매출이 없던 오픈 시점부터 함께 준비해, 홈페이지와 광고를 세팅하고 회원권 결제로 이어졌습니다. 시작 상황과 금액은 운영자 확인 기준이며, 신규 오픈 사례이므로 증가 배수는 계산하지 않았습니다.</p>
            <figure className={styles.headspaProof}>
              <div className={styles.messageCrop}>
                <Image src="/images/setup-headspa-kakao.png" alt="헤드스파 원장님 카카오톡 후기: 이지셋업 이후 신규 유입이 약 13명 늘고 모두 티켓팅으로 이어졌으며, 하나씩 알려준 설명이 도움이 됐다는 내용" width={726} height={621} sizes="(max-width: 700px) 130vw, 1000px" unoptimized />
              </div>
            </figure>
          </article>
        </div>
        <p className={styles.note}>이름과 상호명은 제외하고, 매출 변화와 도움됐던 부분을 발췌했습니다.<br />매출은 참여자가 설문에 작성한 월 전체 매출이며 광고 유입 매출이나 순이익과는 다릅니다. 매장 상황과 실행 정도에 따라 결과는 달라질 수 있습니다.</p>
      </div>
    </section>
  );
}
