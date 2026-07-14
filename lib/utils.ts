import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * shadcn 관례의 클래스 병합 헬퍼. components/ui 안의 모든 컴포넌트가 공용으로 사용합니다.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
