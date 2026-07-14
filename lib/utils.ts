import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * shadcn 관례의 클래스 병합 헬퍼. components/ui 안의 모든 컴포넌트가 공용으로 사용합니다.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Supabase Storage/PostgREST 에러는 표준 Error를 상속하지 않는 경우가 있어
 * `error instanceof Error` 체크만으로는 실제 메시지를 놓칩니다. message 속성이
 * 있으면 그대로 쓰고, 없을 때만 fallback을 반환합니다.
 */
export function getErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof Error) return error.message;
  if (error && typeof error === "object" && "message" in error && typeof error.message === "string") {
    return error.message;
  }
  return fallback;
}
