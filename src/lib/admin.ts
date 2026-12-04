// 관리자 이메일 목록
export const ADMIN_EMAILS = [
  'wldms706@naver.com',
  'wldms706@gmail.com',
];

// 관리자 Supabase user_id 목록 (커뮤니티 등에서 빠른 식별용)
export const ADMIN_USER_IDS = [
  'aaeecf38-ae03-4979-9090-23d17810c1fe', // wldms706@naver.com (메인)
  '748c8485-3d5f-4246-9c60-6050f70c2bb5', // wldms706@gmail.com
];

export function isAdminEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  return ADMIN_EMAILS.includes(email.toLowerCase().trim());
}

export function isAdminUserId(userId: string | null | undefined): boolean {
  if (!userId) return false;
  return ADMIN_USER_IDS.includes(userId);
}
