import { SETUP_FOURTH_FORM_EMBED } from './setup-intake';
import { SETUP_CAL_LINK, FIT_CAL_LINK } from './cal-booking';
import { SECOND_SEMINAR_PRICE, SECOND_SEMINAR_REGULAR_PRICE, SECOND_SEMINAR_REFUND_TEXT, SECOND_SEMINAR_PRODUCT_ID, SECOND_SEMINAR_NAME, SECOND_SEMINAR_PATH, SECOND_SEMINAR_FORM_URL, SECOND_SEMINAR_FORM_EMBED } from './seminar-survey';
import { SEMINAR_SURVEY_URL, SEMINAR_SURVEY_EMBED, SEMINAR_SURVEY_LABEL, SEMINAR_SURVEY_DESCRIPTION } from './seminar-survey';

// 판매 상품 정의 — 결제 승인(confirm)과 내 강의실(my-courses)에서 공용으로 사용
export type Product = {
  id: string;
  name: string;
  price: number;
  regularPrice?: number;
  description?: string;
  // 'video': 영상 강의 (썸네일 → 클릭 → iframe 재생)
  // 'program': 코칭 프로그램 (영상 없음, 학습 게시판으로 진입)
  // 'document': PDF/문서 자료 (썸네일 → 다운로드)
  // 'service': 홈페이지 제작 등 서비스 신청 (결제 후 상담 진행)
  type: 'video' | 'program' | 'document' | 'service';
  videoUrl?: string;     // type='video'일 때 필수 (본 강의 1강, 구매자용)
  videoLabel?: string;   // videoUrl 라벨 (예: '1강 · 릴스 기획')
  additionalVideos?: { url: string; label: string; thumbnail?: string }[]; // 추가 강의 영상들 (2강, 3강, ...)
  previewVideoUrl?: string; // 상세페이지에 무료 공개하는 미리보기/오프닝 영상 (선택)
  // 강의 교재·자료 (구매자만 my-courses에서 접근)
  materials?: Array<
    | { type: 'pdf'; title: string; url: string; size?: string; filename?: string; description?: string }
    | { type: 'link'; title: string; url: string; description?: string; emoji?: string }
  >;
  fileUrl?: string;      // type='document'일 때 다운로드 경로 (예: /files/...pdf)
  fileName?: string;     // 다운로드 시 파일명 (예: '사전상담지.pdf')
  fileSize?: string;     // 표시용 (예: '937KB · 6페이지')
  thumbnail: string;     // 카드 썸네일 (이미지 URL)
  detailUrl?: string;    // 상세/구매 페이지 URL (없으면 카드만 표시)
  forSale?: boolean;     // true면 /courses 목록에 노출
  badge?: string;        // 카드에 표시할 배지 (예: '신규', '마감')
  // 선착순 런칭가 (선택)
  launchPrice?: number;  // 런칭가
  launchLimit?: number;  // 선착순 명수 (이 명수까지 launchPrice 적용)
  // 과거 신청자 등에게만 열어주는 예전 가격 (결제 승인 시 이 금액도 허용)
  legacyPrices?: number[];
  // 선택 옵션 (예: 촬영 출장비 — 거리별 가산)
  // price는 부가세 포함 실제 결제 가산액. 결제 승인 시 서버가 이 목록으로 금액을 검증한다.
  addOns?: { id: string; label: string; price: number; note?: string }[];
  // 결제 완료 화면에 폼을 그대로 띄운다 (탈리 임베드). nextStepUrl 대신 사용.
  embedFormSrc?: string;
  // 결제 완료 후 이동시킬 외부 URL (예: 실전 클래스는 구글 폼)
  nextStepUrl?: string;
  nextStepLabel?: string;
  nextStepDesc?: string;   // 결제 완료 화면에서 그 단계를 설명하는 문구 (상품마다 다름)
  // 두 번째 액션 (예: Cal.com 예약)
  bookingUrl?: string;
  bookingLabel?: string;
  // Cal.com 팝업 임베드 (URL 링크 대신 팝업으로 열기)
  bookingCal?: {
    namespace: string;   // Cal.com 임베드 네임스페이스 (예: '60min')
    link: string;        // data-cal-link 값 (예: SETUP_CAL_LINK)
    brandColor?: string;
    layout?: 'month_view' | 'week_view'; // 기본 month_view
    inline?: boolean;    // true면 팝업 버튼 대신 달력을 화면에 그대로 띄운다
  };
};

export const PRODUCTS: Record<string, Product> = {
  'vibe-coding-20261126-private': {
    id: 'vibe-coding-20261126-private',
    name: '바이브코딩으로 홈페이지 만들기 · 라이브 다시보기',
    price: 0,
    description: '개별 초청 계정 전용 다시보기',
    type: 'video',
    videoUrl: 'https://player.mediadelivery.net/embed/678577/f62a61ee-2251-46f5-8e3f-581de3316881?autoplay=false&loop=false&muted=false&preload=true&responsive=true',
    videoLabel: '바이브코딩 홈페이지 만들기 라이브',
    thumbnail: '/thumbnails/homepage-basic.svg',
    forSale: false,
  },

  'homepage-reels-package': {
    id: 'homepage-reels-package',
    name: '홈페이지 + 릴스 3편 제작 패키지',
    price: 1320000,
    description: '홈페이지 원페이지 · 릴스 3편 제작 · 메타광고 강의 제공. 신청폼과 카톡으로 진행합니다.',
    type: 'service',
    thumbnail: '/thumbnails/homepage-basic.svg',
    detailUrl: '/products/homepage-reels-package',
    forSale: true,
    embedFormSrc: 'https://tally.so/embed/0VVAD6?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1',
    nextStepUrl: 'https://tally.so/r/0VVAD6',
    nextStepLabel: '제작 신청서 작성하기',
    nextStepDesc: '신청서와 자료를 제출해주세요. 확인 후 카톡으로 안내드립니다. 메타광고 강의는 나의 강의실에서 시청할 수 있습니다.',
  },

  // ===== 릴스 강의 (신규 런칭 준비 중 — 아직 미공개) =====
  'reels-class': {
    id: 'reels-class',
    name: '따라만 하면 매출로 연결되는 릴스 만들기',
    price: 209000,
    description: '뷰티샵 원장님을 위한 릴스 실전 강의 · 기획 → 촬영 → 편집 → 메타광고까지 총 8강 커리큘럼',
    type: 'video',
    // 본 강의 영상 (구매자만 my-courses에서 시청)
    videoUrl: 'https://iframe.mediadelivery.net/embed/678577/2e4b2bbf-a7ce-4291-82ba-8831135cd2bd',
    videoLabel: '1강 · 우리가 알던 릴스는 릴스가 아니다',
    additionalVideos: [
      {
        url: 'https://iframe.mediadelivery.net/embed/678577/6305c30e-8108-4c22-b246-745edeeac604',
        label: '2강 · 이제 춤 안춰도 되는 릴스를 만들자',
        thumbnail: 'https://vz-330f6a14-c17.b-cdn.net/6305c30e-8108-4c22-b246-745edeeac604/thumbnail_84bf77bf.jpg',
      },
      {
        url: 'https://iframe.mediadelivery.net/embed/678577/85102e33-95ac-4d1b-a532-7983f24d9bfc',
        label: '3강 · 릴스 기획이 왜 필요한가',
        thumbnail: 'https://vz-330f6a14-c17.b-cdn.net/85102e33-95ac-4d1b-a532-7983f24d9bfc/thumbnail_a496068e.jpg',
      },
      {
        url: 'https://iframe.mediadelivery.net/embed/678577/540c5983-4081-4a13-b463-fd3c45808961',
        label: '4강 · 돈되는 릴스? 나도 만들 수 있다',
        thumbnail: 'https://vz-330f6a14-c17.b-cdn.net/540c5983-4081-4a13-b463-fd3c45808961/thumbnail_4f936429.jpg',
      },
      {
        url: 'https://iframe.mediadelivery.net/embed/678577/9d766698-618a-4e71-8e4b-891b965ea17a',
        label: '5강 · 돈이 되는 릴스에 필수로 들어가야 하는 장면',
        thumbnail: 'https://vz-330f6a14-c17.b-cdn.net/9d766698-618a-4e71-8e4b-891b965ea17a/thumbnail_8e3a5bf3.jpg',
      },
      {
        url: 'https://iframe.mediadelivery.net/embed/678577/eb0a5a25-c711-4f4b-8c97-c89b3162bf54',
        label: '6강 · 30분 뚝딱 캡컷 편집',
        thumbnail: 'https://vz-330f6a14-c17.b-cdn.net/eb0a5a25-c711-4f4b-8c97-c89b3162bf54/thumbnail_2b9e730f.jpg',
      },
      {
        url: 'https://iframe.mediadelivery.net/embed/678577/ea04ce2f-2db7-47a0-aeb9-686857cda206',
        label: '7강 · 메타광고 소재 셋팅하기',
        thumbnail: 'https://vz-330f6a14-c17.b-cdn.net/ea04ce2f-2db7-47a0-aeb9-686857cda206/thumbnail_272e680b.jpg',
      },
      {
        url: 'https://iframe.mediadelivery.net/embed/678577/48021796-a5fb-49c0-871d-bf653671b5b2',
        label: '8강 · 페이스북 계정 연결하기, 광고 페이지 만들기',
        thumbnail: 'https://vz-330f6a14-c17.b-cdn.net/48021796-a5fb-49c0-871d-bf653671b5b2/thumbnail_7a37fe04.jpg',
      },
    ],
    // 오프닝 영상 (무료 공개용, 상세 페이지에 임베드)
    previewVideoUrl: 'https://iframe.mediadelivery.net/embed/678577/3dfc4e10-4640-4b8f-9ee1-231ed0e0fb13',
    thumbnail: 'https://vz-330f6a14-c17.b-cdn.net/2e4b2bbf-a7ce-4291-82ba-8831135cd2bd/thumbnail_5faccef5.jpg',
    detailUrl: '/products/reels-class',
    forSale: true, // ✅ 오픈!
    badge: '🔥 신규 런칭',
    materials: [
      {
        type: 'pdf',
        title: 'How To Make Reels? · 릴스 메인 교재',
        url: '/files/reels-class/reels-main-guide.pdf',
        filename: '릴스강의_메인교재_EAZY.pdf',
        size: '39MB · 52페이지',
        description: '강의 전체 흐름을 정리한 메인 교재 (전 강의 시청 시 함께 보세요)',
      },
      {
        type: 'pdf',
        title: '릴스 촬영 가이드',
        url: '/files/reels-class/reels-shooting-guide.pdf',
        filename: '릴스_촬영가이드_EAZY.pdf',
        size: '68MB · 20페이지',
        description: '촬영 각도·구도·필요한 장면 정리 · 촬영 실습 함께 보세요',
      },
      {
        type: 'pdf',
        title: '뷰티샵 메타광고 가이드',
        url: '/files/reels-class/meta-ad-guide.pdf',
        filename: '뷰티샵_메타광고_가이드_EAZY.pdf',
        size: '1.5MB',
        description: '메타광고 계정 설정부터 광고 소재까지 실전 가이드',
      },
      {
        type: 'pdf',
        title: '릴스 대사로 블로그 랜딩페이지 만드는 법',
        url: '/files/reels-class/reels-to-blog-landing.pdf',
        filename: '릴스대사로_블로그_랜딩페이지_만드는법_EAZY.pdf',
        size: '1.5MB',
        description: '릴스에서 뽑은 대사를 활용해 상위노출 블로그 랜딩 페이지로 확장하는 실전 가이드',
      },
      {
        type: 'link',
        title: '릴스 기획서 GPTs',
        url: 'https://chatgpt.com/g/g-6a45c7ee916081919898dc0eebbb06e2-rilseu-gihoegseo',
        emoji: '📝',
        description: '릴스 주제·구성·후킹을 자동으로 짜주는 전용 GPT',
      },
      {
        type: 'link',
        title: '릴스 대사 뽑기 GPTs v2',
        url: 'https://chatgpt.com/g/g-699ae58f7f8081919bbaad42e513eb19-rilseu-daesabbobgi-ver2',
        emoji: '🤖',
        description: '330만원 코칭 원장님만 쓰던 대본 GPT (강한 후킹 자동 생성)',
      },
    ],
  },
  // ===== 영상 강의 =====
  'meta-ad-class': {
    id: 'meta-ad-class',
    name: '뷰티샵 메타광고 가이드',
    price: 33000,
    description: '메타광고 계정 만들기부터 첫 광고 집행까지 · 크몽에서 대행 시 5만원 받는 내용',
    type: 'video',
    videoUrl: 'https://iframe.mediadelivery.net/embed/678577/48021796-a5fb-49c0-871d-bf653671b5b2',
    videoLabel: '1강 · 메타광고 계정 세팅 가이드',
    additionalVideos: [
      {
        url: 'https://iframe.mediadelivery.net/embed/678577/ea04ce2f-2db7-47a0-aeb9-686857cda206',
        label: '2강 · 메타광고 소재 셋팅하기',
      },
    ],
    thumbnail: '/thumbnails/meta-ad-class.png',
    detailUrl: '/products/meta-ad-class',
    forSale: true,
  },
  // ===== 사전상담지 — 한국어 (메인 상품, 가장 먼저) =====
  'pre-consult-guide': {
    id: 'pre-consult-guide',
    name: '컴플레인 줄이고 소개율 올리는 마법 사전상담지',
    price: 55000,
    description: '뷰티샵 원장님을 위한 6페이지 고객 신뢰를 만드는 상담 프로세스 + 가이드 영상 (반영구화장 이해 · 유지기간 · 컬러 · 브로우 쉐입 · 얼굴 구조 · 페이스 밸런스)',
    type: 'document',
    videoUrl: 'https://iframe.mediadelivery.net/embed/678577/1f9387e3-24d1-4de9-b21a-9772cc320618',
    fileUrl: '/files/pre-consult-guide.pdf',
    fileName: '뷰티샵_사전상담지_EAZY.pdf',
    fileSize: '937KB · 6페이지 PDF',
    thumbnail: '/images/pre-consult-guide-cover.jpg',
    detailUrl: '/products/pre-consult-guide',
    forSale: true,
  },
  // ===== 힉스필드 강의 (신규) · 이미지→영상 AI 활용법 =====
  'higgsfield-class': {
    id: 'higgsfield-class',
    name: '힉스필드로 이미지→영상 만들기',
    price: 64900,
    description: '사진 한 장으로 릴스 영상 만드는 힉스필드 AI 활용 완전 정복 · 4강',
    type: 'video',
    videoUrl: 'https://iframe.mediadelivery.net/embed/678577/88236b22-241b-4c90-b7f8-844fe4b4230c',
    videoLabel: '1강 · 힉스필드 활용 예시',
    additionalVideos: [
      {
        url: 'https://iframe.mediadelivery.net/embed/678577/7c555187-be8b-4b62-8ff8-b0b1a5a48d91',
        label: '2강 · 힉스필드 가입 및 이미지를 영상으로 바꾸기',
      },
      {
        url: 'https://iframe.mediadelivery.net/embed/678577/c7d9699a-54cf-42dc-9fb8-fe16fbefd611',
        label: '3강 · 내 모습도 이미지에서 영상으로 바꿔보기',
      },
      {
        url: 'https://iframe.mediadelivery.net/embed/678577/bdb5d156-d2e8-494a-bd17-96ab2969566e',
        label: '4강 · 눈썹은 그대로, 얼굴만 바꾸기',
      },
    ],
    thumbnail: '/thumbnails/higgsfield.jpg',
    detailUrl: '/products/higgsfield-class',
    forSale: true,
    badge: '🎁 신규',
    materials: [
      {
        type: 'pdf',
        title: '힉스필드 · 이미지 모델 용도 가이드',
        url: '/files/higgsfield-class/힉스필드_이미지모델_용도.pdf',
        filename: '힉스필드_이미지모델_용도.pdf',
        size: '442KB',
        description: '어떤 이미지 모델을 어떤 상황에 쓰는지 · 활용 유형 정리',
      },
      {
        type: 'pdf',
        title: '힉스필드 · 영상 모델 설명서',
        url: '/files/higgsfield-class/힉스필드_영상모델_설명.pdf',
        filename: '힉스필드_영상모델_설명.pdf',
        size: '460KB',
        description: '영상 생성 모델별 특징·차이·선택 기준 정리',
      },
    ],
  },

  // ===== 힉스필드 + 릴스 세트 (2만원 할인) =====
  'higgsfield-plus-reels': {
    id: 'higgsfield-plus-reels',
    name: '힉스필드 + 릴스 강의 세트',
    price: 253900,
    // 라이브 특가(선착순 50명 209,000원) 2026-08-03 마감 → 정가 복귀
    description: '힉스필드 강의(4강) + 릴스 강의(8강) 세트 · 정가 273,900원에서 2만원 할인',
    type: 'video',
    thumbnail: '/thumbnails/higgsfield-reels-bundle.png',
    detailUrl: '/products/reels-higgsfield-set', // 세트 전용 상세페이지
    forSale: true, // ✅ /courses 목록에 노출
    badge: '🎁 세트 2만원 할인',
    // 결제 완료 시 higgsfield-class + reels-class 두 개 접근 권한 자동 부여 (payments/confirm 라우터 참고)
  },

  // ===== 입술 사전상담지 (신규) =====
  'lip-pre-consult-guide': {
    id: 'lip-pre-consult-guide',
    name: '입술 반영구 사전상담지',
    price: 33000,
    description: '입술 반영구 시술 전 필수 상담지 · 입술문신의 이해 · 시술 전 체크리스트 · 중화작업 · 컬러 · 립쉐입 · 사후관리 타임라인 총 6페이지',
    type: 'document',
    // 6장을 한 파일로 묶은 PDF — 낱장 jpg는 아래 materials 에서 따로 볼 수 있다
    fileUrl: '/files/lip-pre-consult-guide/lip-pre-consult-guide.pdf',
    fileName: '입술_사전상담지_EAZY.pdf',
    fileSize: '1.0MB · 6페이지 PDF',
    thumbnail: '/files/lip-pre-consult-guide/05.jpg',
    detailUrl: '/products/lip-pre-consult-guide',
    forSale: true,
    badge: '💋 신규',
    materials: [
      { type: 'link', title: '01 · 입술문신의 이해', url: '/files/lip-pre-consult-guide/01.jpg', emoji: '📄', description: '점막 특성과 시술 깊이의 이해' },
      { type: 'link', title: '02 · 시술 전 체크리스트', url: '/files/lip-pre-consult-guide/02.jpg', emoji: '📋', description: '입술 시술 전 필수 확인 사항' },
      { type: 'link', title: '03 · 중화 작업', url: '/files/lip-pre-consult-guide/03.jpg', emoji: '🎨', description: '입술 톤 정리 · 색 중화 원리' },
      { type: 'link', title: '04 · 컬러', url: '/files/lip-pre-consult-guide/04.jpg', emoji: '🎨', description: '피부톤·라이프스타일별 립 컬러' },
      { type: 'link', title: '05 · 립 쉐입', url: '/files/lip-pre-consult-guide/05.jpg', emoji: '💋', description: '본연 입술 라인을 살린 4가지 디자인' },
      { type: 'link', title: '06 · 사후관리 타임라인', url: '/files/lip-pre-consult-guide/06.jpg', emoji: '⏱', description: '시술 직후 ~ 4주까지 회복 관리' },
    ],
  },

  // ===== 사전상담지 — 해외 언어 (EN / JA / DE) =====
  'pre-consult-guide-en': {
    id: 'pre-consult-guide-en',
    name: 'Pre-Consultation Guide for Permanent Makeup Artists (English)',
    price: 31900,
    description: 'A 6-page consultation guide used by Korean PMU experts. Reduce complaints, raise prices, get more referrals.',
    type: 'document',
    fileUrl: '/files/pre-consult-guide-en.pdf',
    fileName: 'Pre-Consultation_Guide_EAZY_EN.pdf',
    fileSize: '1.0MB · 6 pages PDF',
    thumbnail: '/images/pre-consult-guide-en-cover.jpg',
    detailUrl: '/products/pre-consult-guide-en',
    forSale: true,
    badge: '🌍 English',
  },
  'pre-consult-guide-ja': {
    id: 'pre-consult-guide-ja',
    name: 'パーマネントメイクアップ アーティストのための事前カウンセリングガイド (日本語)',
    price: 31900,
    description: '韓国のPMU専門家が使用する6ページのカウンセリングガイド。クレームを減らし、価格を上げ、紹介を増やす。',
    type: 'document',
    fileUrl: '/files/pre-consult-guide-ja.pdf',
    fileName: '事前カウンセリングガイド_EAZY_JP.pdf',
    fileSize: '970KB · 6ページ PDF',
    thumbnail: '/images/pre-consult-guide-ja-cover.jpg',
    detailUrl: '/products/pre-consult-guide-ja',
    forSale: true,
    badge: '🌍 日本語',
  },
  'pre-consult-guide-de': {
    id: 'pre-consult-guide-de',
    name: 'Beratungsleitfaden für Permanent Make-up (Deutsch)',
    price: 31900,
    description: 'Ein 6-seitiger Beratungsleitfaden — Beschwerden reduzieren, Preise erhöhen, Empfehlungen gewinnen.',
    type: 'document',
    fileUrl: '/files/pre-consult-guide-de.pdf',
    fileName: 'Beratungsleitfaden_EAZY_DE.pdf',
    fileSize: '999KB · 6 Seiten PDF',
    thumbnail: '/images/pre-consult-guide-de-cover.jpg',
    detailUrl: '/products/pre-consult-guide-de',
    forSale: true,
    badge: '🌍 Deutsch',
  },
  'silhang-making': {
    id: 'silhang-making',
    // id는 그대로 유지 — 바꾸면 기존 구매자 강의실에서 자료가 사라짐
    name: 'EAZY SETUP',
    // 2026-10-29: 공급가 300만원 + 부가세 30만원 = 실제 결제 총액 330만원
    price: 3300000,
    // 1기(8월) 신청자 25명 전용 가격 — 250만원 + 부가세 = 275만원
    // /products/eazy-setup-1st 에서만 안내하며, 결제 승인 시 이 금액도 통과시킨다
    // 1,980,000 = 180만 + 부가세 18만 (별도 안내용 특별가)
    legacyPrices: [3118500, 2750000, 1980000], // 3,118,500 = 1:1 컨설팅(165,000) 차감 후 잔금
    description: '매출 구조 실행 패키지 — 홈페이지·네이버 노출·메타광고·블로그 (촬영은 별도 옵션)',
    type: 'program',
    thumbnail: '/images/coaching.png',
    detailUrl: '/coaching',
    badge: '2026년 모집 마감',
    // 결제 완료 화면에 탈리 폼을 그대로 띄운다 (기획 + 랜딩페이지 질문이 한 폼에 들어있음)
    // 2026-08-26: 기존 구글 폼(홈페이지 제작용)을 이 탈리 폼으로 교체했다.
    embedFormSrc: SETUP_FOURTH_FORM_EMBED,
    nextStepLabel: '진행 정보 작성',
    nextStepDesc: '기획과 홈페이지 제작에 필요한 정보를 한 번에 받습니다. 아래에서 바로 작성해주세요.',
    // 기획 1:1 미팅 예약 (Cal.com 팝업) — 이 미팅이 시작되면 환불 불가 기준 시점이 된다
    bookingLabel: '기획 1:1 미팅 예약',
    bookingCal: {
      namespace: '60min',
      link: SETUP_CAL_LINK,
      brandColor: '#001cff',
      layout: 'month_view',
      inline: true,   // 결제 완료 화면에 달력을 그대로 띄운다 (폼 → 예약까지 한 화면)
    },
    // 촬영 대행(선택) — 서울 기준 거리별 출장비. 전부 부가세 포함 실제 가산액.
    // 공급가 400,000 + 부가세 40,000 = 440,000 부터, 서울 기준 100km마다 +110,000(부가세 포함)
    // ⚠️ 금액·구간 수정 시 src/app/products/eazy-setup/CheckoutClient.tsx 의 ADD_ONS도 함께 고칠 것
    addOns: [
      { id: 'none', label: '촬영 대행 없이 진행', price: 0, note: '원장님이 찍어 보내주신 소재로 편집·광고 진행' },
      { id: 'seoul', label: '서울 · 경기권', price: 440000, note: '서울 기준 100km 이내' },
      { id: 'tier2', label: '서울 기준 100~200km', price: 550000, note: '충청 · 강원권' },
      { id: 'tier3', label: '서울 기준 200~300km', price: 660000, note: '전북 · 경북권' },
      { id: 'tier4', label: '서울 기준 300km 이상', price: 770000, note: '부산 · 경남 · 전남권' },
    ],
    // forSale: false — /courses 목록에는 노출 X (코칭은 별도 신청)
    // 내 강의실(/my-courses)에서는 구매한 회원에게 그대로 보임
  },

  'eazy-boost': {
    id: 'eazy-boost',
    name: 'EAZY BOOST',
    price: 2420000, // 공급가 220만원 + 부가세 22만원
    description: '광고 전용 랜딩페이지 · 광고용 릴스 3편 · 인스타그램 콘텐츠 기획 · 메타 광고 세팅·운영',
    type: 'service',
    thumbnail: '/images/coaching.png',
    detailUrl: '/products/eazy-boost',
    forSale: false,
    embedFormSrc: 'https://tally.so/embed/jaA7NE?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1',
    nextStepLabel: '진행 정보 작성',
    nextStepDesc: '광고 기획과 소개 페이지 제작에 필요한 정보를 알려주세요.',
    bookingLabel: '기획 1:1 미팅 예약',
    bookingCal: { namespace: '60min', link: SETUP_CAL_LINK, brandColor: '#001cff', layout: 'month_view', inline: true },
    addOns: [
      { id: 'none', label: '촬영 대행 없이 진행', price: 0 },
      { id: 'seoul', label: '서울 · 경기권', price: 440000 },
      { id: 'tier2', label: '서울 기준 100~200km', price: 550000 },
      { id: 'tier3', label: '서울 기준 200~300km', price: 660000 },
      { id: 'tier4', label: '서울 기준 300km 이상', price: 770000 },
    ],
  },

  // ===== EAZY 1:1 뷰티샵 매출 구조 실전 클래스 (60분 온라인) =====
  'consulting-1on1': {
    id: 'consulting-1on1',
    name: 'EAZY 1:1 뷰티샵 매출 구조 실전 클래스',
    price: 165000, // 공급가 150,000 + 부가세 10%(15,000) = 165,000 결제

    description: '60분 온라인 1:1 · 원장님 매장의 매출 구조를 진단하고 우선순위를 정리해드립니다',
    type: 'service',
    thumbnail: '/thumbnails/consulting-1on1.svg',
    detailUrl: '/products/consulting',
    // 결제 완료 후 순서대로 진행: 사전 질문지 → 일정 예약
    nextStepUrl: 'https://forms.gle/xFuQ4ovrMgkf83776',
    nextStepLabel: '사전 질문지 작성하러 가기',
    nextStepDesc: '원장님 인스타·블로그·플레이스와 스토리를 알려주시면 사전 분석을 진행합니다.',
    // 2026-09-03 예약 재연결 — 전용 이벤트 'FIT 컨설팅'을 새로 만들어 붙였다.
    // EAZY SETUP은 '60분 컨설팅'(60min) 이벤트를 쓰므로 캘린더에서 서로 구분된다.
    bookingLabel: '상담 일정 예약',
    bookingCal: {
      namespace: 'fit-컨설팅',
      link: FIT_CAL_LINK,
      brandColor: '#001cff',
      layout: 'month_view',
      inline: true,   // 결제 완료 화면에 달력을 그대로 띄운다
    },
    // forSale: false — /courses 목록에는 노출 X (실전 클래스는 별도 신청)
  },

  // ===== 뷰티샵 홈페이지 만들기 · BASIC (제작 대행 신청) =====
  'homepage-basic': {
    id: 'homepage-basic',
    name: '뷰티샵 홈페이지 만들기 · BASIC',
    price: 550000,
    description: '고객이 검색해서 찾아오는 1인샵 홈페이지 · 반응형 · 자체 도메인 · 국내·해외 원장님 모두 가능',
    type: 'service',
    thumbnail: '/thumbnails/homepage-basic.svg',
    detailUrl: '/products/homepage-basic',
    // 결제 완료 후 제작 요청서(구글폼) 작성
    nextStepUrl: 'https://forms.gle/TDg78h3QomJfoaQCA',
    nextStepLabel: '제작 요청서 작성하러 가기',
    nextStepDesc: '홈페이지에 들어갈 매장 정보·시술 소개·사진을 알려주시면 제작을 시작합니다.',
    // forSale: false — /courses 목록에는 노출 X (서비스 신청)
  },

  // ===== 반플루언서 세미나 · 반영구 대전환 (2026.10.26 SKY31) =====
  'banfluencer-seminar': {
    id: 'banfluencer-seminar',
    name: '반영구 대전환 세미나 · 반플루언서',
    price: 149000, // 얼리버드가 (부가세 포함)
    description: '10/26(월) 롯데월드타워 SKY31 · 반영구 원장 3인이 여는 4시간 세미나',
    type: 'service',
    thumbnail: '/images/seminar/thumb.jpg',
    detailUrl: '/banfluencer',
    embedFormSrc: SEMINAR_SURVEY_EMBED,
    nextStepUrl: SEMINAR_SURVEY_URL,
    nextStepLabel: SEMINAR_SURVEY_LABEL,
    nextStepDesc: SEMINAR_SURVEY_DESCRIPTION,
    // forSale: false — /courses 목록에는 노출 X (세미나 신청)
  },

  [SECOND_SEMINAR_PRODUCT_ID]: {
    id: SECOND_SEMINAR_PRODUCT_ID,
    name: SECOND_SEMINAR_NAME,
    price: SECOND_SEMINAR_PRICE,
    regularPrice: SECOND_SEMINAR_REGULAR_PRICE,
    description: '2026년 12월 10일(목) · 서울 · 장소와 시간 추후 공지 · 2차 전용 신청',
    type: 'service',
    thumbnail: '/images/seminar/second-seminar.svg',
    detailUrl: SECOND_SEMINAR_PATH,
    embedFormSrc: SECOND_SEMINAR_FORM_EMBED,
    nextStepUrl: SECOND_SEMINAR_FORM_URL,
    nextStepLabel: '2차 신청서 · 12월 10일',
    nextStepDesc: `결제하신 성함과 연락처로 2차 신청서를 꼭 제출해주세요. ${SECOND_SEMINAR_REFUND_TEXT}`,
  },

  // ===== 네이버 플레이스 개설 대행 (샵인샵·사업자 미보유) =====
  'naver-place-setup': {
    id: 'naver-place-setup',
    name: '네이버 플레이스 개설 대행',
    price: 200000, // 부가세 포함
    description: '샵인샵·사업자 미보유로 플레이스를 못 내신 원장님을 위한 개설 대행',
    type: 'service',
    thumbnail: '/thumbnails/naver-place-setup.svg',
    detailUrl: '/products/naver-place',
    // forSale: false — /courses 목록에는 노출 X (서비스 신청)
  },

  // ===== 네이버 예약 오픈 대행 (플레이스 보유) =====
  'naver-booking-setup': {
    id: 'naver-booking-setup',
    name: '네이버 예약 오픈 대행',
    price: 100000, // 부가세 포함
    description: '플레이스는 있는데 예약을 못 여신 원장님을 위한 예약 세팅 대행',
    type: 'service',
    thumbnail: '/thumbnails/naver-booking-setup.svg',
    detailUrl: '/products/naver-place',
    // forSale: false — /courses 목록에는 노출 X (서비스 신청)
  },

  // ===== 네이버 플레이스 + 예약 오픈 패키지 (3만원 할인) =====
  'naver-place-bundle': {
    id: 'naver-place-bundle',
    name: '네이버 플레이스 개설 + 예약 오픈 패키지',
    price: 270000, // 부가세 포함 · 20만 + 10만 = 30만에서 3만원 할인
    description: '플레이스 개설부터 예약 오픈까지 한 번에 · 따로 하면 30만원',
    type: 'service',
    thumbnail: '/thumbnails/naver-place-bundle.svg',
    detailUrl: '/products/naver-place',
    // forSale: false — /courses 목록에는 노출 X (서비스 신청)
  },

  // ===== 뷰티샵 홈페이지 만들기 · STANDARD (다페이지 · 브랜딩) =====
  'homepage-standard': {
    id: 'homepage-standard',
    name: '뷰티샵 홈페이지 만들기 · STANDARD',
    price: 1100000, // 부가세 포함
    description: '다페이지 구성 · 포트폴리오 · 브랜딩 디자인 · 국내/해외 다국어 가능',
    type: 'service',
    thumbnail: '/thumbnails/homepage-standard.svg',
    detailUrl: '/products/homepage-standard',
    // 결제 완료 후 제작 요청서(구글폼) 작성 — BASIC과 동일한 폼
    nextStepUrl: 'https://forms.gle/TDg78h3QomJfoaQCA',
    nextStepLabel: '제작 요청서 작성하러 가기',
    nextStepDesc: '홈페이지에 들어갈 매장 정보·시술 소개·사진을 알려주시면 제작을 시작합니다.',
    // forSale: false — /courses 목록에는 노출 X (서비스 신청)
  },

  // ===== 뷰티샵 홈페이지 만들기 · PLUS (2페이지 이상 · 해외+아카데미) =====
  'homepage-plus': {
    id: 'homepage-plus',
    name: '뷰티샵 홈페이지 만들기 · PLUS',
    price: 880000,
    description: '2페이지 이상 홈페이지 · 해외+아카데미 페이지 포함 · 반응형 · 자체 도메인',
    type: 'service',
    thumbnail: '/thumbnails/homepage-plus.svg',
    detailUrl: '/products/homepage-basic', // basic 페이지 내 옵션으로 함께 결제
    // forSale: false — /courses 목록에는 노출 X (서비스 신청)
  },
};

export function getForSaleProducts(): Product[] {
  return Object.values(PRODUCTS).filter((p) => p.forSale);
}

export function getProduct(id: string): Product | null {
  return PRODUCTS[id] ?? null;
}

// 결제 금액에서 선택된 옵션을 역산 (금액 변조 방지 검증용)
// 클라이언트가 보낸 옵션 값을 믿지 않고, 서버가 가진 목록에서만 찾는다.
export function findAddOnByAmount(
  productId: string,
  paidAmount: number,
  basePrice: number,
): { id: string; label: string; price: number } | null {
  const product = getProduct(productId);
  if (!product?.addOns) return null;
  const diff = paidAmount - basePrice;
  return product.addOns.find((a) => a.price === diff) ?? null;
}
