/**
 * 디자인 토큰 — 색·폰트·라운드·그림자를 이 파일 한 곳에서만 정의합니다.
 * Tailwind 클래스로 못 쓰는 곳(인라인 style, JS 로직)에서는 이 객체를 참조하세요.
 * Tailwind 클래스 토큰 자체는 tailwind.config.ts에 정의돼 있습니다. 두 파일은 항상 같은 값을 유지해야 합니다.
 *
 * ★ 절대 원칙(CLAUDE.md): 화면 코드에 색 hex를 직접 박지 마세요. 반드시 이 토큰을 참조합니다.
 */
export const theme = {
  color: {
    bg: "#FFFFFF",
    ink: "#373637", // 더밸류플러스 로고 워드마크 색상과 통일
    primary: "#971E2B", // 더밸류플러스 브랜드 레드 (로고 원본에서 추출한 정확한 값)
    primarySoft: "#F5E8EA",
    memo: {
      amber: "#E6A23C",
      green: "#4CA771",
      blue: "#4A82D8",
      red: "#D86A5E",
      gray: "#B5B0A6",
    },
  },
  radius: {
    control: "14px",
    card: "20px",
    pill: "999px",
  },
  shadow: {
    card: "0 1px 2px rgba(0,0,0,.025)",
    cardSelected: "0 6px 18px rgba(0,0,0,.07)",
    editor: "0 8px 26px rgba(0,0,0,.06)",
    window: "0 24px 70px rgba(0,0,0,.16)",
  },
  font: {
    family:
      "Pretendard, -apple-system, BlinkMacSystemFont, 'Malgun Gothic', sans-serif",
  },
} as const;
