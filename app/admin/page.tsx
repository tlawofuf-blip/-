"use client";

import Link from "next/link";
import { playClickSound } from "@/lib/sound/click";

const SECTIONS = [
  { href: "/admin/notices", label: "판촉공지 관리", description: "공지 작성 · 이미지 업로드 · 고정/순서" },
  { href: "/admin/links", label: "대시보드 링크 관리", description: "매니저 홈에 노출되는 링크 카드 관리" },
  { href: "/admin/suggestions", label: "매니저 건의사항", description: "매니저가 올린 건의사항 확인 · 답변" },
];

export default function AdminHomePage() {
  return (
    <div className="mx-auto flex w-full max-w-[720px] flex-col gap-6 px-6 py-10">
      <h1 className="text-[22px] font-extrabold tracking-[-0.02em] text-ink">관리자 홈</h1>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {SECTIONS.map((section) => (
          <Link
            key={section.href}
            href={section.href}
            onClick={playClickSound}
            className="flex flex-col gap-1 rounded-card border border-black/5 bg-white px-5 py-6 shadow-[0_1px_2px_rgba(0,0,0,.025)] transition-shadow hover:shadow-[0_6px_18px_rgba(0,0,0,.07)]"
          >
            <span className="text-[15px] font-semibold text-ink">{section.label}</span>
            <span className="text-[12px] text-black/45">{section.description}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
