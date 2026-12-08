"use client";

import styles from "./CoachingTabs.module.css";

// EAZY SETUP = 실행메이킹에서 코칭·오프라인 방문을 걷어낸 구성
// 촬영은 패키지에 포함되지 않고, 원하는 경우에만 별도 대행 옵션
const PACKAGES = [
  {
    num: "01", title: ["검색한 고객이", "믿고 예약할 수 있게"],
    desc: "네이버에서 우리 샵을 찾았을 때, 이름부터 리뷰와 예약까지 확인할 수 있도록 준비합니다.",
    items: [
      "현재 네이버 플레이스 이름 확인",
      "우리 샵을 알아보기 쉽도록 플레이스 이름 정비",
      "네이버 예약 기능이 열려 있는지 확인",
      "예약 기능이 없다면 새로 개설",
      "고객이 방문 전 참고할 네이버 블로그 리뷰 작업",
    ],
  },
  {
    num: "02", title: ["무엇을 올릴지부터,", "릴스 제작까지"],
    desc: "매일 ‘오늘은 뭘 올리지?’ 고민하지 않도록, 계정 분석부터 한 달 콘텐츠와 릴스 3개를 준비합니다.",
    items: [
      "현재 인스타그램 계정과 콘텐츠 분석",
      "우리 샵의 강점에 맞는 콘텐츠 방향 정리",
      "계정 분석을 반영한 맞춤 콘텐츠 30일분 제공",
      "광고용 릴스의 주제·구성·대사 기획",
      "보내주신 촬영 소재로 광고용 릴스 2개 제작",
      "우리 샵의 매력을 알리는 브랜딩 릴스 1개 제작",
    ],
  },
  {
    num: "03", title: ["관심 있는 고객을", "문의와 예약까지"],
    desc: "샵을 소개할 전용 홈페이지를 만들고, 검색 등록과 광고 측정 환경을 세팅한 뒤 광고를 시작하는 방법까지 안내합니다.",
    items: [
      "우리 샵만의 전용 랜딩 홈페이지 제작",
      "고객이 샵과 서비스를 이해할 수 있도록 페이지 구성",
      "홈페이지에서 문의·예약으로 이어지는 동선 구성",
      "광고 반응을 측정할 메타 픽셀 세팅",
      "홈페이지를 네이버 검색에 등록하는 서치어드바이저 작업",
      "원장님이 직접 광고를 시작할 수 있도록 메타 광고 세팅법 안내",
    ],
  },
];

// 신청 CTA는 같은 페이지 하단의 탈리 신청서 섹션으로 스크롤
export const APPLY_URL = "#apply";

// 촬영 대행 (선택 옵션) — 서울 기준 거리에 따라 출장비 가산
const SHOOTING_TIERS = [
  { area: "서울 · 경기권", price: "400,000원~" },
  { area: "서울 기준 100km 구간마다", price: "+100,000원" },
];

export default function CoachingTabs() {
  return (
    <section id="setup-program" className={`sec ${styles.program}`} style={{ scrollMarginTop: 76 }}>
      <div className="inner" style={{ textAlign: "center", marginBottom: "32px" }}>
        <p style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--accent)", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "12px" }}>Program</p>
        <h2 className="title" style={{ marginBottom: "8px" }}>이 모든 연결, 이지셋업이 세팅합니다</h2>
      </div>

      <div className={styles.content}>
        {/* 헤드라인 */}
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <span className="badge" style={{ background: "#FF4444", color: "#fff" }}>2월 참여 대기 · 8주 프로젝트 · 1월 10일 사전 신청 오픈</span>
          <h3 className="title" style={{ marginTop: "12px" }}>
            원장님이 혼자 해야 했던 것들,<br />
            <span style={{ color: "var(--accent)" }}>내 샵에 맞춰 한 번에.</span>
          </h3>
          <p className={styles.intro}>
            <span>따로 맡기던 마케팅 작업을</span>
            <span>이지셋업에서 한 번에.</span>
            <strong className={styles.flow}>발견 → 확인 → 문의 → 예약</strong>
            <span>이 흐름을 연결하는</span>
            <span><strong>8주 프로젝트</strong>입니다.</span>
          </p>
        </div>

        <div className={styles.responsibilities}>
          <p className={styles.sectionLabel}>진행하면 무엇이 남나요?</p>
          <h3>내 샵에 맞는 기획과<br />실제로 사용할 제작물을 만듭니다.</h3>
          <p>먼저 기획폼과 1:1 줌미팅으로 메뉴·가격·지역·고객층을 살핍니다. 어떤 시술을 누구에게 알릴지 정하고, 그 내용으로 홈페이지·콘텐츠·광고 소재를 연결합니다.</p>
          <dl>
            <div><dt>홈페이지</dt><dd>샵 소개, 주력 메뉴와 가격, 실제 사례, 위치, 문의·예약 버튼을 갖춘 전용 페이지를 제작합니다.</dd></div>
            <div><dt>릴스 총 3편</dt><dd>주제·대사·촬영 가이드를 준비하고 원장님이 보내주신 영상으로 편집합니다. 한 번에 모두 전달하기보다 준비와 반응을 보며 순차 제작합니다.</dd></div>
            <div><dt>네이버·블로그</dt><dd>플레이스와 예약 동선을 점검하고 기자단 리뷰를 준비합니다. 원장님이 직접 글을 이어갈 수 있도록 블로그라이터 PRO 6개월 쿠폰도 제공합니다.</dd></div>
            <div><dt>콘텐츠·광고</dt><dd>30일 콘텐츠 주제와 메타 광고 세팅 방법을 안내하고, 홈페이지의 픽셀·측정 환경을 준비합니다.</dd></div>
          </dl>
          <div className={styles.roles}>
            <div><h4>지은·예인이 함께 하는 일</h4><p>지은은 주력 메뉴·메시지·콘텐츠 방향을 정하고 결과물을 검수합니다. 예인 매니저는 자료 수집, 일정 안내와 홈페이지 제작 진행을 돕습니다. 고객별 단톡방에서 소통합니다.</p></div>
            <div><h4>원장님이 준비하고 실행할 일</h4><p>기획폼 작성, 사진·영상·사업자 자료 전달, 제작물 확인이 필요합니다. 안내받은 콘텐츠 게시, 고객 상담·예약 응대와 문의·매출 기록도 함께 진행합니다.</p></div>
          </div>
          <h4>8주는 이렇게 진행해요</h4>
          <ol><li><strong>기획·자료 준비</strong> — 기획폼과 줌미팅, 주력 메뉴·가격·타깃 정리</li><li><strong>검색·제작 세팅</strong> — 네이버·기자단 준비, 촬영 가이드와 홈페이지·릴스 제작</li><li><strong>실행·점검</strong> — 콘텐츠 게시와 광고 세팅, 문의·예약·매출 기록을 보며 보완</li></ol>
          <p className={styles.scopeNote}>자료 제출과 검수 일정에 따라 제작 순서는 조정됩니다. 광고비·출장 촬영·추가 언어 제작은 별도이며, 구체적인 작업 범위는 시작 전 안내드립니다.</p>
        </div>

        {/* 패키지 3개 */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px", marginBottom: "40px" }}>
          {PACKAGES.map((p) => (
            <div key={p.num} className={styles.card} style={{
              border: "1px solid #EBEBEB", borderRadius: "16px",
              padding: "28px 24px", background: "#fff",
            }}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "16px", flexWrap: "wrap", marginBottom: "12px" }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: "0.85rem", color: "var(--accent)", fontWeight: 800, marginBottom: "6px" }}>{p.num}</p>
                  <h4 className={styles.cardTitle}>{p.title.map((line) => <span key={line}>{line}</span>)}</h4>
                </div>
              </div>
              <p className={styles.cardDesc}>{p.desc}</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                {p.items.map((it, i) => (
                  <div key={i} className={styles.item} style={{ fontSize: "0.9rem", color: "#333", paddingLeft: "18px", position: "relative", lineHeight: 1.7 }}>
                    <span style={{ position: "absolute", left: 0, color: "var(--accent)", fontWeight: 800 }}>✓</span>
                    {it}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{ background: "#101421", borderRadius: "20px", padding: "40px 22px", textAlign: "center", marginBottom: "32px", color: "#fff" }}>
          <p style={{ color: "#a9c3ff", fontSize: "0.9rem", fontWeight: 800, marginBottom: "16px" }}>네이버 + 인스타그램 + 릴스까지</p>
          <h3 style={{ fontSize: "clamp(1.3rem, 4.5vw, 1.7rem)", fontWeight: 900, lineHeight: 1.6, wordBreak: "keep-all" }}>
            이렇게 한 번에 다 해주는<br />대행업체, 보신 적 있으신가요?
          </h3>
          <p style={{ color: "#c6cede", fontSize: "0.95rem", lineHeight: 1.9, marginTop: "20px", wordBreak: "keep-all" }}>
            여기에 샵 전용 홈페이지와 광고 세팅 안내까지.<br />
            이지셋업은 우리 샵에 필요한 작업을<br />
            하나의 흐름으로 연결합니다.
          </p>
        </div>

        {/* 따로 맡기면 얼마일까요? — 가치 비교 */}
        <div className={styles.valueCard}>
          <p className={styles.blockLabel}>따로 맡기면 얼마일까요?</p>
          <h3>같은 작업을 하나씩 맡기면,<br />이렇게 됩니다.</h3>
          <ul className={styles.valueList}>
            <li><span>전용 홈페이지 제작</span><strong>55~110만 원+</strong></li>
            <li><span>릴스 기획·편집 3편</span><strong>60~90만 원+</strong></li>
            <li><span>네이버 플레이스 정비 + 기자단</span><strong>50~80만 원+</strong></li>
            <li><span>메타 픽셀·광고 세팅 + 30일 콘텐츠</span><strong>100만 원+</strong></li>
            <li><span>블로그라이터 PRO 6개월 + 8주 피드백</span><strong>12만 원+</strong></li>
          </ul>
          <div className={styles.valueSubtotal}>
            <span>따로 맡기면 최소 합계</span>
            <strong>280~400만 원+ <em>(매달 대행비 별도)</em></strong>
          </div>
          <div className={styles.valueHighlight}>
            <span>이지셋업 8주 올인원 패키지</span>
            <strong>300만 원 <em>(VAT 별도)</em></strong>
          </div>
        </div>

        {/* 대행사와 무엇이 다른가요? */}
        <div className={styles.compareWrap}>
          <p className={styles.blockLabel}>대행사와 무엇이 다른가요?</p>
          <h3>끝나고 나면 내 샵에 남는 것이 다릅니다.</h3>
          <div className={styles.compareGrid}>
            <div className={styles.compareCard}>
              <p className={styles.compareTag}>일반 대행사</p>
              <p className={styles.compareLead}>매달 비용만 나가고 계약 끝나면 0</p>
              <ul>
                <li>계정·노하우가 샵에 안 남음</li>
                <li>담당자와 끝없는 소통 반복</li>
                <li>샵 색깔 없는 복붙 콘텐츠</li>
              </ul>
            </div>
            <div className={`${styles.compareCard} ${styles.compareCardEazy}`}>
              <p className={styles.compareTag}>EAZY SETUP</p>
              <p className={styles.compareLead}>한 번 세팅하면 샵에 자산이 남습니다</p>
              <ul>
                <li>홈페이지·릴스·픽셀 영구 보유</li>
                <li>1인샵 맞춤 기획 + 직접 운영법</li>
                <li>이후에도 혼자 돌리는 구조 완성</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 런칭 특가 — 강조 */}
        <div className="price-card" style={{ padding: "36px 24px", marginBottom: "20px" }}>
          <p style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.6)", marginBottom: "10px", letterSpacing: "1px" }}>2027년 2월 참여 · 1월 10일 사전 신청 오픈</p>
          <p style={{ color: "#ff8888", fontSize: "1rem", fontWeight: 800, marginBottom: "14px", wordBreak: "keep-all" }}>신청 검토 후 개별 연락 · 결제 후 최종 확정</p>
          <p className="price-num" style={{ fontSize: "2.6rem" }}>300만원</p>
          <p className="price-sub" style={{ marginTop: "10px", lineHeight: 1.8 }}>
            공급가 3,000,000원 + 부가세 300,000원 · 총 3,300,000원<br />
            광고비 별도<br />
            검색 · 콘텐츠 · 홈페이지를 세팅하고<br />
            메타 광고 세팅 방법까지 안내합니다.
          </p>
          <p style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.65)", marginTop: 14, lineHeight: 1.8, wordBreak: "keep-all" }}>
            추가요금이 발생될 수 있습니다.<br />
            홈페이지·릴스 언어 추가 등 요청 범위에 따라 별도 견적이 안내됩니다.
          </p>
        </div>

        {/* 촬영 대행 (선택 옵션) */}
        <div style={{
          border: "1px solid #EBEBEB", borderRadius: "16px",
          padding: "28px 24px", background: "#fff", marginBottom: "20px",
        }}>
          <p style={{ fontSize: "0.8rem", fontWeight: 800, color: "var(--accent)", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "10px" }}>
            Option · 촬영 대행
          </p>
          <h4 style={{ fontSize: "1.15rem", fontWeight: 900, color: "#1a1a1a", marginBottom: "10px", wordBreak: "keep-all" }}>
            촬영까지 맡기고 싶으시면
          </h4>
          <p style={{ fontSize: "0.92rem", color: "#666", lineHeight: 1.8, marginBottom: "18px", wordBreak: "keep-all" }}>
            패키지에는 촬영이 포함되지 않습니다. 원장님이 찍어 보내주신 소재로 릴스를 제작하고,
            직접 촬영을 원하시면 아래 금액으로 별도 진행합니다.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "14px" }}>
            {SHOOTING_TIERS.map((t) => (
              <div key={t.area} style={{
                display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px",
                background: "#F8F8F8", borderRadius: "10px", padding: "14px 16px",
                fontSize: "0.92rem", wordBreak: "keep-all",
              }}>
                <span style={{ color: "#333", fontWeight: 600 }}>{t.area}</span>
                <span style={{ fontWeight: 900, color: "#1a1a1a", whiteSpace: "nowrap" }}>{t.price}</span>
              </div>
            ))}
          </div>

          <p style={{ fontSize: "0.85rem", color: "#666", lineHeight: 1.8, wordBreak: "keep-all" }}>
            서울 · 경기권은 40만원부터 시작하고, 서울에서 거리가 100km 멀어질 때마다 10만원씩 붙습니다.
          </p>
          <p style={{ fontSize: "0.75rem", color: "#999", marginTop: "10px", lineHeight: 1.7 }}>
            * 부가세 별도 · 매장 상황과 촬영 분량에 따라 달라질 수 있어 정확한 금액은 상담 시 안내드립니다.
          </p>
        </div>

      </div>
    </section>
  );
}
