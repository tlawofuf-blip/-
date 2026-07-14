import { cookies } from "next/headers";

export const SESSION_COOKIE = "linkhub_session";

export type SessionRole = "manager" | "admin";

/**
 * 현재는 쿠키 값에 역할(role) 이름을 그대로 저장하는 최소 구현입니다.
 * TODO: 다음 단계(Supabase 등 백엔드 연동)에서 서명된 세션 토큰으로 교체 예정.
 * 지금 단계에서는 "아이디 없이 비밀번호만으로 매니저/관리자 구분"이라는 요구사항만 충족합니다.
 */
export function getSessionRole(): SessionRole | null {
  const value = cookies().get(SESSION_COOKIE)?.value;
  return value === "manager" || value === "admin" ? value : null;
}
