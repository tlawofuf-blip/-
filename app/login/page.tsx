import { RetroGrid } from "@/components/ui/retro-grid";
import { LoginForm } from "@/components/login/login-form";
import { ApplianceShowcase } from "@/components/login/appliance-showcase";

export default function LoginPage() {
  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-white px-4 py-10">
      <RetroGrid />
      <ApplianceShowcase />

      {/* 카드 뒤 은은한 브랜드 컬러 글로우 */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-soft opacity-70 blur-3xl"
      />

      <div className="relative z-10 flex w-full max-w-[380px] flex-col items-center gap-8 overflow-hidden rounded-card border border-black/5 bg-white/95 px-7 py-10 shadow-[0_24px_70px_rgba(0,0,0,.10)] backdrop-blur-sm">
        <span
          aria-hidden
          className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary/0 via-primary to-primary/0"
        />

        <div className="flex flex-col items-center gap-3 text-center">
          {/* 더밸류플러스 로고: public/brand/logo-vertical.png (누끼 처리된 원본 자산) */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo-vertical.png" alt="더밸류플러스" className="h-auto w-[136px]" />
          <span className="text-[13px] text-black/45">매니저 · 관리자 로그인</span>
        </div>

        <LoginForm />
      </div>
    </main>
  );
}
