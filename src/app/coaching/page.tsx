import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { Poppins, Playfair_Display } from "next/font/google";
import LiveReplay from "./LiveReplay";
import WaitlistForm from "./WaitlistForm";
import BlueStoryVideo from "./BlueStoryVideo";
import { EAZY_SETUP_PUBLIC } from "@/lib/launch";
import s from "./BlueCoaching.module.css";

// 파랑 에디토리얼 디자인 (피그마 P0ZukMhioYpHZYjIjLsBab 「모집 페이지 (현재 vs 파랑 시안)」). 문구·숫자는 이전 페이지 원문 그대로.
const poppins = Poppins({ weight: ["600", "800"], subsets: ["latin"], variable: "--font-poppins", display: "swap" });
const playfair = Playfair_Display({ weight: ["700"], style: ["normal", "italic"], subsets: ["latin"], variable: "--font-playfair", display: "swap" });

export const metadata: Metadata = {
  title: "EAZY SETUP - 뷰티샵 매출 구조 실행 패키지 | 손님 늘리기·릴스·광고",
  description:
    "네일샵·반영구·피부관리실 원장님을 위한 매출 구조 실행 패키지. 홈페이지·네이버 노출·메타광고·블로그까지 직접 세팅해드리는 EAZY SETUP.",
  keywords: [
    "뷰티샵 손님 늘리는 법", "네일샵 손님 늘리는 법", "반영구 손님 안와요", "반영구 손님 늘리기", "피부관리실 매출",
    "피부관리실 손님 늘리기", "1인샵 매출 올리기", "1인샵 마케팅 배우기", "뷰티샵 릴스 만들기", "네일샵 릴스",
    "뷰티샵 광고", "네일샵 인스타 광고", "1인샵 진단",
  ],
  alternates: { canonical: "https://www.jjeen-eazy.com/coaching" },
  // 공개 전에는 검색엔진 색인·미리보기 차단
  robots: EAZY_SETUP_PUBLIC ? undefined : { index: false, follow: false },
  openGraph: {
    title: "EAZY SETUP - 뷰티샵 매출 구조 실행 패키지",
    description: "원장님 손님 늘리는 법, 릴스, 광고까지. 매출의 판을 짜는 EAZY SETUP.",
    url: "https://www.jjeen-eazy.com/coaching",
    images: ["https://www.jjeen-eazy.com/about-hero.png"],
    type: "website",
  },
};

const R = "/images/setup-first-reviews/";
const FEATURED = [
  { id: "01", title: "설득하지 않아도 예약으로 이어지는 기반", before: "50만원 미만", after: "543만 5천원",
    period: "시작 전 → 10월 전체 매출 · 10월 금액은 11/16 원장님 정정 보고 반영. 아래 원문 캡처의 623만5천원은 |정정 전 응답입니다.",
    quote: "내가 굳이 손님을 설득시켜서 예약을 하게 할 필요가 없다는 것.",
    proofs: [{ kind: "sales", label: "매출 전후", h: 210 }, { kind: "good", label: "도움됐던 점", h: 77 }, { kind: "good-more", label: "문의와 예약 변화", h: 85 }] },
  { id: "04", title: "고객이 한눈에 확인할 수 있도록", before: "110만원", after: "580만원", period: "9월 → 10월 전체 매출",
    quote: "가장 도움이 됐던 부분은 기존에 부족했던 온라인 홍보 채널을 정리하고, 샵을 알릴 수 있는 기반을 마련했다는 점인 것 같아요!",
    proofs: [{ kind: "sales", label: "매출 전후", h: 192 }, { kind: "good", label: "도움됐던 점", h: 184 }] },
];
const MORE = [
  { name: "뷰티샵 사례 06", note: "별도 10/15~11/13 집계:|문의 45명·예약 21명", to: "786만", from: "9월 320만원 → 11월" },
  { name: "뷰티샵 사례 03", note: "“하루하루가 행복하다ㅋㅋ”", to: "497만", from: "100만원 초반 → 진행 후" },
  { name: "뷰티샵 사례 02", note: "“기자단도 해주셔서 도움이 많이 되었습니다”", to: "467만", from: "228만원 → 10월" },
  { name: "뷰티샵 사례 07", note: "9월 571만5천 →|10월 497만5천 → 11월", to: "609만", from: "11월 · 운영자 확인 기준" },
  { name: "헤드스파 · 오픈 3개월 차", note: "매출 0원에서 시작 ·|11월 350만 →|12월은 18일 만에 약 500만", to: "500만", from: "12월 1~18일" },
];
const MODULES = [
  { n: "01", t: ["검색한 고객이", "믿고 예약할 수 있게"], d: "네이버에서 우리 샵을 찾았을 때, 이름부터 리뷰와 예약까지 확인할 수 있도록 준비합니다.",
    items: ["현재 네이버 플레이스 이름 확인", "우리 샵을 알아보기 쉽도록 플레이스 이름 정비", "네이버 예약 기능이 열려 있는지 확인", "예약 기능이 없다면 새로 개설", "고객이 방문 전 참고할 네이버 블로그 리뷰 작업"] },
  { n: "02", t: ["무엇을 올릴지부터,", "릴스 제작까지"], d: "매일 ‘오늘은 뭘 올리지?’ 고민하지 않도록, 계정 분석부터 한 달 콘텐츠와 릴스 3개를 준비합니다.",
    items: ["현재 인스타그램 계정과 콘텐츠 분석", "우리 샵의 강점에 맞는 콘텐츠 방향 정리", "계정 분석을 반영한 맞춤 콘텐츠 30일분 제공", "광고용 릴스의 주제·구성·대사 기획", "보내주신 촬영 소재로 광고용 릴스 2개 제작", "우리 샵의 매력을 알리는 브랜딩 릴스 1개 제작"] },
  { n: "03", t: ["관심 있는 고객을", "문의와 예약까지"], d: "샵을 소개할 전용 홈페이지를 만들고, 검색 등록과 광고 측정 환경을 세팅한 뒤 광고를 시작하는 방법까지 안내합니다.",
    items: ["우리 샵만의 전용 랜딩 홈페이지 제작", "고객이 샵과 서비스를 이해할 수 있도록 페이지 구성", "홈페이지에서 문의·예약으로 이어지는 동선 구성", "광고 반응을 측정할 메타 픽셀 세팅", "홈페이지를 네이버 검색에 등록하는 서치어드바이저 작업", "원장님이 직접 광고를 시작할 수 있도록 메타 광고 세팅법 안내"] },
];
const CARE = [
  { w: 1022, c: "원격 세팅부터 리뷰 안내까지", alt: "광고 원격 세팅 일정과 네이버 리뷰 운영 방법을 안내하는 카카오톡 대화" },
  { w: 1091, c: "콘텐츠 실행 현황까지 직접 확인", alt: "인스타그램 콘텐츠를 몇 개 올렸는지 확인하고 실행을 챙기는 카카오톡 대화" },
  { w: 931, c: "릴스 제작 후 피드백과 수정까지", alt: "제작한 릴스의 목소리와 글씨체를 함께 확인하고 의견을 반영하는 카카오톡 대화" },
  { w: 773, c: "우리 샵에 필요한 운영 방향까지", alt: "시술 사진 중심의 콘텐츠와 예약을 위한 계정 운영 방향을 조언하는 카카오톡 대화" },
];

function Head({ lab, en, h2, desc, long }: { lab: string; en: string; h2: ReactNode; desc?: ReactNode; long?: boolean }) {
  return (
    <div className={s.head}>
      <p className={s.lab}>{lab}</p>
      <p className={`${s.en} ${s.big} ${long ? s.bigLong : ""}`} aria-hidden="true">{en}</p>
      <h2 className={`${s.kr} ${s.h2}`}>{h2}</h2>
      {desc && <p className={s.desc}>{desc}</p>}
    </div>
  );
}

export default function CoachingPage() {
  return (
    <div className={`${s.page} ${poppins.variable} ${playfair.variable}`}>
      {/* HERO */}
      <section className={s.hero}>
        <div className={s.top}><Link href="/" className={s.logo}>EAZY.</Link><Link href="/" className={s.back}>← 돌아가기</Link></div>
        <div>
          <p className={s.lab} style={{ color: "#B9C9FF" }}>2027 February · EAZY SETUP</p>
          <p className={`${s.en} ${s.giant}`} aria-hidden="true">EAZY<br /><span>SETUP</span></p>
          <h1 className={`${s.kr} ${s.h1}`}>2월 이지셋업<br /><span>사전 신청 접수 중</span></h1>
          <p className={s.heroDesc}>우리 샵을 알리는 콘텐츠부터<br />검색·홈페이지·문의·예약까지 함께 <span className={s.nw}>준비하는 8주.</span></p>
          <div className={s.pills}><span className={s.pill}>2027년 2월 참여 예정</span><span className={s.pill}>지금 사전 신청 가능</span></div>
        </div>
        <div>
          <div className={s.price}>
            <span className={s.tag}>8주 집중 세팅 · 6개 영역 올인원</span>
            <p className={`${s.num} ${s.priceNum}`}>300<small>만원</small></p>
            <p className={s.small} style={{ marginTop: 6 }}>부가세 30만 원 별도 · 총 330만 원 (광고비 별도)</p>
            <ul className={s.checks}>
              <li>전용 홈페이지 제작</li><li>릴스 3편 기획·편집</li><li>플레이스·블로그 기자단</li>
              <li>메타 픽셀·광고 세팅</li><li>30일 맞춤 콘텐츠</li><li>블로그라이터 PRO 6개월</li>
            </ul>
            <a className={s.btn} href="#apply">2월 사전 신청하기 →</a>
            <a className={s.ghost} href="#setup-program">어떤 작업을 해주나요? ↓</a>
          </div>
          <p className={s.heroNote}>2월 초·중순 희망 시기를 선택해 주세요. 신청 내용을 검토한 뒤 개별 연락드립니다.</p>
        </div>
      </section>

      {/* 01 RESULTS */}
      <section id="setup-results" className={`${s.sec} ${s.white}`}>
        <Head lab="01 — 실제 매출과 후기" en="RESULTS" h2={<>샵의 변화,<br />매출과 후기를 한곳에서.</>} desc="참여 원장님들의 매장 전체 매출과 실제 후기입니다. 각 사례의 집계 기간을 함께 확인해 주세요." />
        <div className={s.body}>
          <div className={s.feat}>
            <p className={s.caseTag}>뷰티샵 사례 05 · 익명</p>
            <h3>9월에서 11월까지의 매출 변화</h3>
            <p className={s.featFrom}>9월 55만원 →</p>
            <p className={`${s.num} ${s.featTo}`}>949<small className={s.unit}>만원</small></p>
            <p className={s.small} style={{ color: "#9FB0E0", marginTop: 14 }}>11월 · 매장 전체 월매출 · 11월 확정 금액은 <span className={s.nw}>운영자 확인 기준.</span></p>
          </div>
          {FEATURED.map((c) => (
            <article className={s.case} key={c.id}>
              <p className={s.caseTag}>뷰티샵 사례 {c.id} · 익명</p>
              <h3>{c.title}</h3>
              <div className={s.row}><span className={s.from}>{c.before} →</span><span className={s.num}>{c.after}</span></div>
              <p className={s.small} style={{ marginTop: 6 }}>{c.period.split("|").map((t, k) => (k ? <span key={k} className={s.nw}>{t}</span> : t))}</p>
              <blockquote className={s.quote}>“{c.quote}”</blockquote>
              <div className={s.proofs}>
                {c.proofs.map((p) => (
                  <a key={p.kind} href={`${R}${c.id}-${p.kind}.jpg`} target="_blank" rel="noopener noreferrer" aria-label={`익명 참여자 ${c.id} ${p.label} 원문 크게 보기`}>
                    <Image src={`${R}${c.id}-${p.kind}.jpg`} alt={`익명 참여자 ${c.id}의 ${p.label} 설문 원문 캡처`} width={1060} height={p.h} unoptimized />
                  </a>
                ))}
              </div>
              <p className={s.small} style={{ marginTop: 8 }}>원장님이 직접 작성한 설문 원문 · 캡처를 누르면 <span className={s.nw}>크게 볼 수 있습니다 ↗</span></p>
            </article>
          ))}
          <p className={`${s.lab} ${s.more}`}>More results</p>
          <div className={s.list}>
            {MORE.map((m) => (
              <div key={m.name}><div><b>{m.name}</b><small>{m.note.split("|").map((t, k) => <span key={k} className={s.chunk}>{t}</span>)}</small></div><p className={s.num}>{m.to}<span>{m.from}</span></p></div>
            ))}
          </div>
          <div className={s.headspa}>
            <Image src="/images/setup-headspa-kakao.png" alt="헤드스파 원장님 카카오톡 후기: 이지셋업 이후 신규 유입이 약 13명 늘고 모두 티켓팅으로 이어졌으며, 하나씩 알려준 설명이 도움이 됐다는 내용" width={726} height={621} unoptimized />
            <Image src="/images/setup-headspa-kakao-dec.jpg" alt="헤드스파 원장님 카카오톡: 12월 매출이 500 정도 됐고, 첫 주에 회원권을 크게 결제받았다는 내용" width={1179} height={942} unoptimized />
          </div>
          <p className={s.small} style={{ marginTop: 16 }}>헤드스파 사례는 매출이 없던 오픈 시점부터 함께 준비해 회원권 결제로 이어졌습니다. 시작 상황과 금액은 운영자 확인 기준이며, 신규 오픈 사례이므로 증가 배수는 계산하지 않았습니다. 이름과 상호명은 제외하고, 매출 변화와 도움됐던 부분을 발췌했습니다. 매출은 참여자가 설문에 작성한 월 전체 매출이며 광고 유입 매출이나 순이익과는 다릅니다. 매장 상황과 실행 정도에 따라 결과는 달라질 수 있습니다.</p>
        </div>
      </section>

      <section className={s.band}><p>2월 사전 신청 접수 중 · 아래에서 신청서를 작성해 주세요.</p><a className={`${s.btn} ${s.btnWhite}`} href="#apply">2월 사전 신청하기 →</a></section>

      {/* 02 STORY */}
      <section className={`${s.sec} ${s.navy}`}>
        <Head lab="02 — 원장님의 실제 이야기" en="STORY" h2={<>가장 크게 달라진 건?<br /><span className={s.accent}>매출과 예약 수.</span></>} desc="황장순 원장님이 직접 들려주는 변화. 그 이야기를 먼저 확인하세요." />
        <div className={s.body}>
          <div className={s.storyGrid}>
            <BlueStoryVideo />
            <div>
              <div className={s.steps3}>
                <div><span>6월 매출</span><b>100만 원 미만</b></div>
                <div className={s.hot}><span>7월 반영구 매출</span><b>700만 원대 후반</b></div>
                <div className={s.hot}><span>8월 매출</span><b>800만 원대 후반</b></div>
              </div>
              <div className={s.total}>
                <p className={s.small}>7~9월 누적 고객</p>
                <p className={s.num}>167<small className={s.unit} style={{ fontSize: 26 }}>명</small></p>
                <p className={s.small} style={{ marginTop: 8 }}>2026년 9월 22일 기준</p>
              </div>
              <Image className={s.kakao} src="/images/jangsoon-kakao-167.jpg" alt="황장순 원장님 카카오톡 후기: 신규 고객이 세 달 합쳐서 167명이라고 전한 메시지" width={1179} height={495} unoptimized />
              <p className={s.small} style={{ marginTop: 10 }}>원장님이 직접 보내주신 카톡 후기 · 실행메이킹 참여 사례 · 개별 사례이며 매장 상황과 실행에 따라 결과는 달라질 수 있습니다.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 03 BOTH */}
      <section id="setup-connection" className={s.sec}>
        <Head lab="03 — 우리 샵의 다음 변화" en="BOTH." h2={<>네이버 vs 인스타그램<br />뭐가 더 중요할까요?</>} />
        <div className={s.body}>
          <p className={`${s.kr} ${s.answer}`}>중요한 건,<br />둘 다 동시에 준비하는 것.</p>
          <p className={s.desc}>인스타그램에서 관심을 가져도, 검색했을 때 정보가 없고 예약할 곳이 없다면? 고객의 관심이 예약까지 이어지기 어렵습니다.</p>
          <div className={s.flow}>
            <div><p className={s.lab}>01 · 발견</p><b>콘텐츠와 릴스</b><span>우리 샵에 관심을 갖고</span></div>
            <div><p className={s.lab}>02 · 확인</p><b>플레이스와 리뷰</b><span>믿고 방문할 곳인지 살피고</span></div>
            <div><p className={s.lab}>03 · 예약</p><b>홈페이지와 예약</b><span>문의와 예약으로 이어지도록</span></div>
          </div>
          <div className={s.state}>
            <p className={s.kr}>하나만 하고 기다릴<br />선택지는 없습니다.</p>
            <p>검색도, 콘텐츠도, 예약할 곳도 필요하니까.<br /><b>그래서 이 모든 것을 세팅해드립니다.</b></p>
          </div>
        </div>
      </section>

      {/* 04 PROGRAM */}
      <section id="setup-program" className={`${s.sec} ${s.white}`}>
        <Head lab="04 — Program" en="PROGRAM" long h2={<>이 모든 연결,<br />이지셋업이 세팅합니다</>}
          desc={<>2월 참여 · 8주 프로젝트 · 사전 신청 접수 중<br />원장님이 혼자 해야 했던 것들, 내 샵에 맞춰 한 번에. 발견 → 확인 → 문의 → 예약, 이 흐름을 연결하는 8주 프로젝트입니다.</>} />
        <div className={s.body}>
          <div className={s.mods}>
            {MODULES.map((m) => (
              <div className={s.mod} key={m.n}>
                <p className={s.num}>{m.n}</p>
                <h3>{m.t[0]}<br />{m.t[1]}</h3>
                <p>{m.d}</p>
                <ul>{m.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
          <p className={s.lab} style={{ marginTop: 30 }}>진행하면 무엇이 남나요?</p>
          <h3 className={`${s.kr} ${s.sub}`}>내 샵에 맞는 기획과<br />실제로 사용할 제작물</h3>
          <p className={s.desc}>먼저 기획폼과 1:1 줌미팅으로 메뉴·가격·지역·고객층을 살핍니다. 어떤 시술을 누구에게 알릴지 정하고, 그 내용으로 홈페이지·콘텐츠·광고 소재를 연결합니다.</p>
          <div className={s.grid2}>
            <div className={s.cell}><b>홈페이지</b><span>샵 소개, 주력 메뉴와 가격, 실제 사례, 위치, 문의·예약 버튼을 갖춘 전용 페이지를 제작합니다.</span></div>
            <div className={s.cell}><b>릴스 총 3편</b><span>주제·대사·촬영 가이드를 준비하고 원장님이 보내주신 영상으로 편집합니다. 준비와 반응을 보며 순차 제작합니다.</span></div>
            <div className={s.cell}><b>네이버·블로그</b><span>플레이스와 예약 동선을 점검하고 기자단 리뷰를 준비합니다. 블로그라이터 PRO 6개월 쿠폰도 제공합니다.</span></div>
            <div className={s.cell}><b>콘텐츠·광고</b><span>30일 콘텐츠 주제와 메타 광고 세팅 방법을 안내하고, 홈페이지의 픽셀·측정 환경을 준비합니다.</span></div>
          </div>
          <div className={s.roles}>
            <div className={`${s.role} ${s.roleA}`}><b>지은·예인이 함께 하는 일</b><span>지은은 주력 메뉴·메시지·콘텐츠 방향을 정하고 결과물을 검수합니다. 예인 매니저는 자료 수집, 일정 안내와 홈페이지 제작 진행을 돕습니다. 고객별 단톡방에서 소통합니다.</span></div>
            <div className={`${s.role} ${s.roleB}`}><b>원장님이 준비하고 실행할 일</b><span>기획폼 작성, 사진·영상·사업자 자료 전달, 제작물 확인이 필요합니다. 안내받은 콘텐츠 게시, 고객 상담·예약 응대와 문의·매출 기록도 함께 진행합니다.</span></div>
          </div>
          <p className={s.lab} style={{ marginTop: 30 }}>8주는 이렇게 진행해요</p>
          <div className={s.weeks}>
            <div><p className={s.num}>1</p><div><b>기획·자료 준비</b><span>기획폼과 줌미팅, 주력 메뉴·가격·타깃 정리</span></div></div>
            <div><p className={s.num}>2</p><div><b>검색·제작 세팅</b><span>네이버·기자단 준비, 촬영 가이드와 홈페이지·릴스 제작</span></div></div>
            <div><p className={s.num}>3</p><div><b>실행·점검</b><span>콘텐츠 게시와 광고 세팅, 문의·예약·매출 기록을 보며 보완</span></div></div>
          </div>
          <p className={s.small} style={{ marginTop: 14 }}>자료 제출과 검수 일정에 따라 제작 순서는 조정됩니다. <span className={s.nw}>광고비·출장 촬영·추가 언어 제작은</span> 별도이며, 구체적인 작업 범위는 시작 전 안내드립니다.</p>
        </div>
      </section>

      {/* 05 VALUE */}
      <section className={s.sec}>
        <Head lab="05 — 따로 맡기면 얼마일까요?" en="VALUE" h2={<>이렇게 한 번에 다 해주는<br />대행업체, 보신 적 있으신가요?</>}
          desc="네이버 + 인스타그램 + 릴스까지. 여기에 샵 전용 홈페이지와 광고 세팅 안내까지. 같은 작업을 하나씩 맡기면, 이렇게 됩니다." />
        <div className={s.body}>
          <div className={s.vrows}>
            <div className={s.vrow}><span>전용 홈페이지 제작</span><b>55~110만 원+</b></div>
            <div className={s.vrow}><span>릴스 기획·편집 3편</span><b>60~90만 원+</b></div>
            <div className={s.vrow}><span>네이버 플레이스 정비 + 기자단</span><b>50~80만 원+</b></div>
            <div className={s.vrow}><span>메타 픽셀·광고 세팅 + 30일 콘텐츠</span><b>100만 원+</b></div>
            <div className={s.vrow}><span>블로그라이터 PRO 6개월 + 8주 피드백</span><b>12만 원+</b></div>
            <div className={s.vsum}><span>따로 맡기면 최소 합계</span><b>280~400만 원+</b></div>
            <p className={s.small} style={{ textAlign: "right" }}>매달 대행비 별도</p>
          </div>
          <div className={s.vours}><span>이지셋업 8주 올인원 패키지</span><p className={s.num}>300<small className={s.unit} style={{ fontSize: 20 }}>만 원</small></p><span>VAT 별도</span></div>
          <p className={s.lab} style={{ marginTop: 40 }}>대행사와 무엇이 다른가요?</p>
          <h3 className={`${s.kr} ${s.sub}`}>끝나고 나면<br />내 샵에 남는 것이 다릅니다.</h3>
          <div className={s.vsrow}>
            <div className={`${s.vs} ${s.them}`}><p className={s.lab}>일반 대행사</p><b>매달 비용만 나가고 계약 끝나면 0</b><ul><li>계정·노하우가 샵에 안 남음</li><li>담당자와 끝없는 소통 반복</li><li>샵 색깔 없는 복붙 콘텐츠</li></ul></div>
            <div className={`${s.vs} ${s.us}`}><p className={s.lab}>EAZY SETUP</p><b>한 번 세팅하면 샵에 자산이 남습니다</b><ul><li>홈페이지·릴스·픽셀 영구 보유</li><li>1인샵 맞춤 기획 + 직접 운영법</li><li>이후에도 혼자 돌리는 구조 완성</li></ul></div>
          </div>
        </div>
      </section>

      {/* 06 TRUST */}
      <section className={`${s.sec} ${s.navy}`}>
        <Head lab="06 — 사기 아닌가요?" en="TRUST" h2={<>사기꾼이 이렇게<br />케어해주는 거<br /><span className={s.accent}>본 적 있으신가요?</span></>} />
        <div className={s.body}>
          <div className={s.care}>
            {CARE.map((c, i) => (
              <a key={c.c} href={`/images/setup-care-${i + 1}.jpg`} target="_blank" rel="noopener noreferrer" aria-label={`${c.c} 카톡 원본 크게 보기`}>
                <Image src={`/images/setup-care-${i + 1}.jpg`} alt={c.alt} width={c.w} height={1280} unoptimized />
              </a>
            ))}
          </div>
          <p className={s.story}>저도 반영구 샵을 운영하며 여러 차례 마케팅 회사에 데였습니다. 결국 스스로 마케팅을 공부했고, <b>샵 매출을 최대 2억 4천만 원까지</b> 올린 경험을 바탕으로 마케팅 대행사를 차리게 되었습니다.</p>
          <p className={`${s.kr} ${s.bigQ}`}>이래도 믿기지 않으신다면<br /><span>신청하지 마십시오.</span></p>
          <p className={s.story} style={{ marginTop: 12 }}>어차피 저도, 아무나 도와주지 않습니다.</p>
        </div>
      </section>

      {/* 07 LIVE — 기존 다시보기·타임라인 그대로 (어두운 배경용) */}
      <section className={`${s.sec} ${s.navy}`} style={{ background: "#0B1026" }}>
        <Head lab="07 — Free Live" en="LIVE" h2={<>EAZY SETUP이 뭔지<br />직접 듣고 판단하세요</>} desc={<>무료 라이브에서 설명드린 내용입니다.<br /><b style={{ color: "#fff" }}>핵심만 보시려면 그대로 재생하세요.</b></>} />
        <div className={s.body}><LiveReplay /></div>
      </section>

      {/* 08 APPLY */}
      <section id="apply" className={`${s.sec} ${s.apply}`}>
        <Head lab="08 — 2027년 2월 참여 · 사전 신청 접수 중" en="APPLY" h2={<>2월 이지셋업<br />지금 사전 신청하세요</>} desc="2월 초·중순 중 희망 시기를 선택해 신청해 주세요. 신청 내용을 검토한 뒤 개별 연락드립니다." />
        <div className={s.body}>
          <div className={s.pcard}>
            <p className={s.lab}>신청 검토 후 개별 연락 · 결제 후 최종 확정</p>
            <p className={s.num}>300<small className={s.unit} style={{ fontSize: 24 }}>만원</small></p>
            <p className={s.small} style={{ marginTop: 8 }}>공급가 3,000,000원 + 부가세 300,000원 · <span className={s.nw}>총 3,300,000원</span> · <span className={s.nw}>광고비 별도</span></p>
            <p className={s.lead}>검색 · 콘텐츠 · 홈페이지를 세팅하고<br />메타 광고 세팅 방법까지 안내합니다.</p>
            <p className={s.small}>추가요금이 발생될 수 있습니다. 홈페이지·릴스 언어 추가 등 요청 범위에 따라 별도 견적이 안내됩니다.</p>
          </div>
          <div className={s.opt}>
            <p className={s.lab}>Option · 촬영 대행</p>
            <b>촬영까지 맡기고 싶으시면</b>
            <p>패키지에는 촬영이 포함되지 않습니다. 원장님이 찍어 보내주신 소재로 릴스를 제작하고, 직접 촬영을 원하시면 아래 금액으로 별도 진행합니다.</p>
            <div className={s.r} style={{ marginTop: 10 }}><span>서울 · 경기권</span><span>400,000원~</span></div>
            <div className={s.r}><span>서울 기준 100km 구간마다</span><span>+100,000원</span></div>
            <p style={{ fontSize: 12, marginTop: 8 }}>* 부가세 별도 · 매장 상황과 촬영 분량에 따라 달라질 수 있어 정확한 금액은 상담 시 안내드립니다.</p>
          </div>
          <div className={s.flow3}><div className={s.on}>사전 신청</div><div>검토 및<br />개별 연락</div><div>결제 후<br />최종 확정</div></div>
          <p style={{ textAlign: "center", fontWeight: 800, margin: "8px 0 12px" }}>2월 이지셋업 사전 신청을 받고 있습니다.</p>
          <div className={s.form}><WaitlistForm formId="GezXMO" title="2027년 2월 이지셋업 사전 신청서" /></div>
          <a className={`${s.btn} ${s.btnWhite}`} style={{ marginTop: 14 }} href="https://tally.so/r/GezXMO" target="_blank" rel="noopener noreferrer">신청폼이 보이지 않으면 새 창에서 작성하기 ↗</a>
          <p className={`${s.small} ${s.applyNote}`}>참여 비용 300만원 · 부가세 30만원 별도 · 총 330만원 · 광고비는 별도입니다.<br />사전 신청만으로 참여가 확정되지는 않습니다. 최종 인원과 진행 일정은 검토 후 개별 안내드립니다.</p>
        </div>
      </section>
      <footer className={s.foot}><Link href="/" className={s.logo}>EAZY.</Link><p>찐이지 EAZY · EAZY SETUP</p></footer>
    </div>
  );
}
