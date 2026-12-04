"use client";

const reviews = [
  {
    badge: "1기 · 서울",
    name: "A 원장님",
    text: (
      <>
        EAZY 코칭 받기 전 평균 월 매출이 200~300만원 사이에서 정체돼 있었어요.
        구조를 다시 잡고 실행하면서 지금은{" "}
        <strong>월 매출 500~600만원</strong>까지 안정적으로 나오고 있습니다.
      </>
    ),
    result: "200~300 → 500~600만원",
  },
  {
    badge: "1기 · 천안",
    name: "B 원장님",
    text: (
      <>
        월 350만원에서 더 안 오르고 계속 막혀 있었는데, 지은 원장님이
        가격·메뉴·홍보 흐름을 같이 잡아주셨어요. 지금은{" "}
        <strong>월 매출 700~800만원</strong>까지 올라왔습니다.
      </>
    ),
    result: "350 → 700~800만원",
  },
  {
    badge: "2기 · 경기도",
    name: "C 원장님",
    text: (
      <>
        오픈 초기라 월 매출이 140만원 정도밖에 안 됐어요. 1:1 코칭으로
        잡아준 방향대로 운영하면서{" "}
        <strong>월 600만원</strong>까지 올라왔습니다.
      </>
    ),
    result: "140 → 600만원",
  },
  {
    badge: "2기 · 경기도",
    name: "D 원장님",
    text: (
      <>
        매출 300만원에서 정체였는데, 코칭 받는 동안{" "}
        <strong>월 1,800만원</strong>까지 폭발했어요. 지금도 수강 중인데 이만큼
        오를 줄은 몰랐습니다.
      </>
    ),
    result: "300 → 1,800만원 (수강 중)",
  },
];

function ReviewCard({
  review,
}: {
  review: (typeof reviews)[0];
}) {
  return (
    <div className="review-card">
      <div className="review-header">
        <span className="review-badge">{review.badge}</span>
        <span className="review-name">{review.name}</span>
      </div>
      <p className="review-text">{review.text}</p>
      <div className="review-result">{review.result}</div>
    </div>
  );
}

export default function ReviewSlider() {
  return (
    <section className="reviews" id="reviews">
      <div className="container">
        <h2 className="section-title">구조를 만든 원장님들의 변화</h2>
        <p className="section-sub">판을 짠 원장님들의 실제 이야기</p>
      </div>
      <div className="review-slider-wrap">
        <div className="review-slider">
          {reviews.map((review, i) => (
            <ReviewCard key={`original-${i}`} review={review} />
          ))}
          {/* Duplicated for infinite scroll */}
          {reviews.map((review, i) => (
            <ReviewCard key={`clone-${i}`} review={review} />
          ))}
        </div>
      </div>
      <p
        style={{
          textAlign: "center",
          fontSize: "0.8rem",
          color: "var(--text-light)",
          marginTop: "32px",
        }}
      >
        ※ 모든 후기는 실제 카카오톡 대화 캡쳐이며, 개인정보 보호를 위해
        일부만 공개합니다.
      </p>
    </section>
  );
}
