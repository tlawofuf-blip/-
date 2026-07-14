import type { Config } from "tailwindcss";

// ★ 디자인 토큰은 이 파일 한 곳에서만 정의합니다.
// 색·라운드·폰트를 화면 코드에 직접 hex로 박지 말고 여기 값을 참조하세요.
// (CLAUDE.md 절대 원칙 4번: 하드코딩 금지)
const config: Config = {
  darkMode: undefined, // 다크 모드 미사용 — CLAUDE.md 절대 원칙: "다크(어두운) 배경 테마 금지"
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#373637", // 더밸류플러스 로고 워드마크 색상과 통일
        primary: "#971E2B", // 더밸류플러스 브랜드 레드 (로고 원본에서 추출한 정확한 값)
        "primary-soft": "#F5E8EA",
        memo: {
          amber: "#E6A23C",
          green: "#4CA771",
          blue: "#4A82D8",
          red: "#D86A5E",
          gray: "#B5B0A6",
        },
      },
      fontFamily: {
        sans: [
          "Pretendard",
          "-apple-system",
          "BlinkMacSystemFont",
          "Malgun Gothic",
          "sans-serif",
        ],
      },
      borderRadius: {
        control: "14px",
        card: "20px",
        pill: "999px",
      },
      animation: {
        grid: "grid 15s linear infinite",
      },
      keyframes: {
        grid: {
          "0%": { transform: "translateY(-50%)" },
          "100%": { transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
