"use client";

import { useState } from "react";

const FAQS = [
  {
    q: "반영구 업종만 들을 수 있나요?",
    a: "아니요! 반영구 소재로 만든 릴스이지만, 충분히 다른 업종도 적용이 가능합니다. 구조는 똑같기 때문입니다.\n\n에스테틱 · 헤어 · 네일 · 왁싱 · 속눈썹 · 피부관리샵 · 운동 스튜디오까지 모두 같은 원리로 매출을 만드는 릴스를 만드실 수 있어요.",
  },
  {
    q: "에스테틱 / 네일 / 왁싱 / 속눈썹 샵인데 들어도 될까요?",
    a: "네, 됩니다! 모든 뷰티 업종에 그대로 적용 가능해요.\n\n릴스로 매출을 만드는 원리는 업종과 상관없이 똑같기 때문입니다.\n\n✓ 에스테틱 · 케어 전후, 상담 장면, 관리 루틴\n✓ 네일 · 아트 과정, 완성 컷, 트렌드 리뷰\n✓ 왁싱 · 시술 전후 비교, 관리 팁\n✓ 속눈썹 · 시술 과정, 완성 룩, 지속 관리\n\n각 업종별로 \"누구를 위한 콘텐츠인가\"만 명확히 잡으면, 그다음은 같은 순서로 만드시면 돼요.\n\n원장님 업종에 맞게 어떻게 적용하실지 궁금하시면, 카톡 채널로 편하게 문의 주세요!",
  },
  {
    q: "릴스를 한 번도 만들어본 적 없어요. 따라 할 수 있을까요?",
    a: "네, 완전 초보자도 따라 할 수 있게 순서대로 정리했어요.\n\n1강부터 8강까지 기획 → 촬영 → 편집 → 광고까지 순서대로 따라 하시면 됩니다. 캡컷도 필요한 기능만 알려드려서 30분 안에 편집이 끝나요.",
  },
  {
    q: "메타광고 한 번도 안 해봤어요. 계정 만들기부터 알려주시나요?",
    a: "네! 메타광고는 계정 만들기부터 실전 세팅까지 다 알려드려요.\n\n7강 · 메타광고 소재 셋팅하기\n8강 · 페이스북 계정 연결하기 · 광고 페이지 만들기\n\n메타광고 처음이신 원장님도 그대로 따라만 하시면 광고 세팅 완료돼요. 크몽에서 광고 셋팅 대행받으면 건당 5만원인데, 그 원리를 직접 배우실 수 있어요.",
  },
  {
    q: "블로그라이터 PRO 이용권은 어떻게 받나요?",
    a: "결제 완료 후 자동으로 원장님 계정에 고유 쿠폰 코드가 발급됩니다.\n\n내 강의실 → 릴스 강의 페이지에 표시되는 쿠폰 코드를 복사하시고, 블로그라이터 사이트(blogwriter.co.kr/redeem)에서 등록하시면 한 달 무료 이용권이 활성화돼요.",
  },
  {
    q: "1:1 피드백은 어떻게 받나요?",
    a: "카카오톡 채널(pf.kakao.com/_yCZQn)로 원장님이 만드신 릴스와 함께 피드백 요청 주시면, 원장님이 직접 답변드립니다.\n\n피드백은 1회 포함되어 있어요.",
  },
  {
    q: "환불이 가능한가요? (솔직하게 말씀드립니다)",
    a: "솔직하게 말씀드릴게요. 결제 즉시 8강 전부 · PDF 교재 4권 · GPTs 2개 · 블로그라이터 PRO 쿠폰이 자동으로 열립니다. 그래서 원칙적으로 환불이 어려워요.\n\n대신 결제 전에 마음껏 확인하실 수 있게 다 열어뒀어요.\n\n✓ 오프닝 영상 · 캡컷 편집 맛보기 (실제 강의 톤 확인)\n✓ 커리큘럼 8강 목차 전부 공개\n✓ PDF 교재 · GPTs 부록 목록 미리보기\n✓ 실제 원장님들의 카톡 후기 6개\n\n결제창에서 '환불 불가' 체크가 있는 이유는 이것 때문이에요. 놀라지 않으시게 미리 말씀드립니다.\n\n혹시 결정이 어려우시면 카카오톡 채널로 궁금하신 점 먼저 물어봐주세요. 원장님이 직접 답변드립니다.",
  },
  {
    q: "언제까지 볼 수 있나요?",
    a: "구매 후 평생 소장 · 무제한 시청 가능합니다.\n\n결제하신 계정으로 로그인만 하시면 언제든 다시 볼 수 있고, PDF 교재도 언제든 다운로드 가능해요.",
  },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {FAQS.map((item, i) => {
        const isOpen = openIdx === i;
        return (
          <div
            key={i}
            style={{
              background: "#fff",
              border: `1px solid ${isOpen ? "#DC2743" : "#EBEBEB"}`,
              borderRadius: 14,
              overflow: "hidden",
              transition: "border-color 0.2s ease",
              boxShadow: isOpen ? "0 8px 20px rgba(220,39,67,0.1)" : "none",
            }}
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : i)}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "20px 22px",
                background: "none",
                border: "none",
                cursor: "pointer",
                textAlign: "left",
                fontFamily: "inherit",
              }}
            >
              <span
                style={{
                  minWidth: 28,
                  height: 28,
                  borderRadius: "50%",
                  background: isOpen ? "#DC2743" : "#FCE7F3",
                  color: isOpen ? "#fff" : "#DC2743",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 900,
                  fontSize: "0.85rem",
                  flexShrink: 0,
                  transition: "all 0.2s ease",
                }}
              >
                Q
              </span>
              <span
                style={{
                  flex: 1,
                  fontSize: "0.98rem",
                  fontWeight: 800,
                  color: "#1a1a1a",
                  lineHeight: 1.5,
                  wordBreak: "keep-all",
                }}
              >
                {item.q}
              </span>
              <span
                style={{
                  color: isOpen ? "#DC2743" : "#999",
                  fontSize: "1.2rem",
                  fontWeight: 900,
                  flexShrink: 0,
                  transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                  transition: "transform 0.2s ease",
                }}
              >
                +
              </span>
            </button>

            {isOpen && (
              <div
                style={{
                  padding: "0 22px 22px",
                  marginLeft: 42,
                }}
              >
                <div
                  style={{
                    background: "#FFF5F7",
                    borderLeft: "3px solid #DC2743",
                    borderRadius: 8,
                    padding: "16px 18px",
                    fontSize: "0.92rem",
                    color: "#444",
                    lineHeight: 1.85,
                    whiteSpace: "pre-line",
                    wordBreak: "keep-all",
                  }}
                >
                  {item.a}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
