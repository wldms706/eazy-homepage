// EAZY SETUP 주차별 다운로드 자료 + 외부 링크
// 강의후기(post_type='review') 작성 시 해당 주차 자료 + 링크 접근 가능
export type WeekLink = {
  emoji?: string;
  label: string;        // 버튼에 보이는 텍스트
  description?: string; // 설명 (선택)
  url: string;          // 외부 URL
};

export type ExtraVideo = {
  url: string;
  label: string;        // 예: '메타광고 계정 만들기'
};

export type WeekMaterial = {
  filename?: string;    // 다운로드 파일명 (사용자가 보는 이름) — 파일이 있을 때만
  path?: string;        // 서버 경로 (public/files/ 기준) — 파일이 있을 때만
  size?: string;        // 표시용 파일 크기
  videoUrl?: string;    // 대표 강의 영상 임베드 URL (Bunny.net Stream 등)
  videoLabel?: string;  // videoUrl 라벨 (없으면 '강의 영상' 기본값)
  extraVideos?: ExtraVideo[]; // 추가 강의 영상들 (선택)
  links?: WeekLink[];   // 외부 링크들 (GPTs, 영상, 도구 등)
};

export const WEEK_MATERIALS: Record<number, WeekMaterial> = {
  3: {
    filename: 'EAZY SETUP 3회차 콘텐츠 수업 자료.pptx',
    path: '/files/silhang-making/week3-content.pptx',
    size: '4.5MB',
    links: [
      {
        emoji: '🧵',
        label: '쓰레드 글뽑기 GPTs',
        description: '쓰레드용 글 자동 생성',
        url: 'https://chatgpt.com/g/g-699c51dfa9148191b3c535048a016035-sseuredeu-geulbbobgi',
      },
    ],
  },
  5: {
    videoUrl: 'https://iframe.mediadelivery.net/embed/678577/fd518cd1-e752-4a66-a070-f7faf2cdaf92',
  },
  6: {
    videoUrl: 'https://iframe.mediadelivery.net/embed/678577/7d478190-2c31-4e33-b42b-17a18a91a5f3',
  },
  7: {
    videoUrl: 'https://iframe.mediadelivery.net/embed/678577/ea04ce2f-2db7-47a0-aeb9-686857cda206',
    videoLabel: '메타광고 셋팅',
    extraVideos: [
      {
        url: 'https://iframe.mediadelivery.net/embed/678577/48021796-a5fb-49c0-871d-bf653671b5b2',
        label: '메타광고 계정 만들기',
      },
    ],
  },
};

export function getWeekMaterial(weekNo: number | null | undefined): WeekMaterial | null {
  if (weekNo == null) return null;
  return WEEK_MATERIALS[weekNo] ?? null;
}

export function hasAnyContent(material: WeekMaterial | null): boolean {
  if (!material) return false;
  return Boolean(material.path) || Boolean(material.videoUrl) || (material.links?.length ?? 0) > 0;
}
