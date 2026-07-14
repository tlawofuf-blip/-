"use client";

import { useState } from "react";
import Link from "next/link";
import { LogoutButton } from "@/components/common/logout-button";
import { SubscriptionCalculatorModal } from "@/components/subscription-calculator/subscription-calculator-modal";
import { playClickSound } from "@/lib/sound/click";

interface NavItem {
  href: string;
  label: string;
}

interface AppShellProps {
  navItems: NavItem[];
  children: React.ReactNode;
}

// 관리자/매니저 레이아웃이 상단 네비게이션 구조만 다르고 나머지는 동일해서 공용화했습니다.
// 각 role의 메뉴 목록(navItems)만 layout.tsx에서 넘겨줍니다.
export function AppShell({ navItems, children }: AppShellProps) {
  const [calculatorOpen, setCalculatorOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-10 border-b border-black/5 bg-white/90 backdrop-blur-sm">
        <div className="mx-auto flex w-full max-w-[720px] items-center justify-between gap-4 px-6 py-3">
          <Link href={navItems[0].href} className="shrink-0" onClick={playClickSound}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo-horizontal.png" alt="더밸류플러스" className="h-6 w-auto" />
          </Link>
          <nav className="flex flex-1 items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={playClickSound}
                className="rounded-control px-3 py-2 text-[14px] font-medium text-ink/70 transition-colors hover:bg-black/5 hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              playClickSound();
              setCalculatorOpen(true);
            }}
            className="rounded-control px-3 py-2 text-[14px] font-medium text-pink-500 transition-colors hover:bg-black/5 hover:text-pink-600"
          >
            구독 위약금 계산기
          </button>
          <LogoutButton />
        </div>
      </header>
      {children}
      <SubscriptionCalculatorModal open={calculatorOpen} onClose={() => setCalculatorOpen(false)} />
    </div>
  );
}
