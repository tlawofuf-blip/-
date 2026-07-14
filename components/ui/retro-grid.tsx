import { cn } from "@/lib/utils";

/**
 * RetroGrid — 화이트(라이트) 전용 버전.
 * 원본 데모는 검은 배경 + 네온 텍스트 조합이지만, CLAUDE.md 절대 원칙(다크 배경 테마 금지,
 * 두 시스템 모두 흰 배경 기준)에 맞춰 dark: 배리언트를 전부 제거하고 흰 배경에서만 보이도록
 * 그리드 선 색을 ink 톤의 저채도 회색으로 바꿨습니다.
 */
export function RetroGrid({
  className,
  angle = 65,
}: {
  className?: string;
  angle?: number;
}) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 size-full overflow-hidden opacity-70 [perspective:200px]",
        className,
      )}
      style={{ "--grid-angle": `${angle}deg` } as React.CSSProperties}
    >
      {/* Grid */}
      <div className="absolute inset-0 [transform:rotateX(var(--grid-angle))]">
        <div
          className={cn(
            "animate-grid",
            "[background-repeat:repeat] [background-size:60px_60px] [height:300vh] [inset:0%_0px] [margin-left:-50%] [transform-origin:100%_0_0] [width:600vw]",
            // 그리드 선 색상은 ink(#373637) 토큰을 낮은 불투명도로 사용 (Tailwind 임의값 안에서
            // 테마 컬러를 직접 참조할 수 없어 hex를 그대로 씁니다 — tailwind.config.ts의 ink와 동일 값 유지 필수)
            "[background-image:linear-gradient(to_right,rgba(55,54,55,0.10)_1px,transparent_0),linear-gradient(to_bottom,rgba(55,54,55,0.10)_1px,transparent_0)]",
          )}
        />
      </div>
      {/* Background Gradient — 흰 배경으로만 페이드 */}
      <div className="absolute inset-0 bg-gradient-to-t from-white via-white/70 to-transparent to-90%" />
    </div>
  );
}
