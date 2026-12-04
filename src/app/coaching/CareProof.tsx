import Image from "next/image";
import styles from "./CareProof.module.css";

const conversations = [
  { width: 1022, caption: "원격 세팅부터 리뷰 안내까지", alt: "광고 원격 세팅 일정과 네이버 리뷰 운영 방법을 안내하는 카카오톡 대화" },
  { width: 1091, caption: "콘텐츠 실행 현황까지 직접 확인", alt: "인스타그램 콘텐츠를 몇 개 올렸는지 확인하고 실행을 챙기는 카카오톡 대화" },
  { width: 931, caption: "릴스 제작 후 피드백과 수정까지", alt: "제작한 릴스의 목소리와 글씨체를 함께 확인하고 의견을 반영하는 카카오톡 대화" },
  { width: 773, caption: "우리 샵에 필요한 운영 방향까지", alt: "시술 사진 중심의 콘텐츠와 예약을 위한 계정 운영 방향을 조언하는 카카오톡 대화" },
];

export default function CareProof() {
  return (
    <section className={styles.section} aria-labelledby="care-proof-title">
      <div className={styles.inner}>
        <h2 id="care-proof-title" className={styles.title}>사기 아닌가요?</h2>
        <div className={styles.gallery}>
          {conversations.map((item, index) => (
            <figure className={styles.proof} key={item.caption}>
              <figcaption>{item.caption}</figcaption>
              <a href={`/images/setup-care-${index + 1}.jpg`} target="_blank" rel="noopener noreferrer" aria-label={`${item.caption} 카톡 원본 크게 보기`}>
                <Image src={`/images/setup-care-${index + 1}.jpg`} alt={item.alt} width={item.width} height={1280} unoptimized />
              </a>
            </figure>
          ))}
        </div>
        <div className={styles.story}>
          <p><span>저도 반영구 샵을 운영하며</span><span>여러 차례 마케팅 회사에 데였습니다.</span></p>
          <p><span>결국 스스로 마케팅을 공부했고,</span><span>샵 매출을 <strong>최대 2억 4천만 원</strong>까지</span><span>올린 경험을 바탕으로</span><span>마케팅 대행사를 차리게 되었습니다.</span></p>
        </div>
        <div className={styles.closing}>
          <h3><span>사기꾼이 이렇게 케어해주는 거</span><span>본 적 있으신가요?</span></h3>
          <p><span>이래도 믿기지 않으신다면</span><strong>신청하지 마십시오.</strong></p>
          <p><span>어차피 저도,</span><strong>아무나 도와주지 않습니다.</strong></p>
        </div>
      </div>
    </section>
  );
}
