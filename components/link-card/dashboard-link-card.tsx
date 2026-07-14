"use client";

import type { LinkCard } from "@/lib/data/links";
import { playClickSound } from "@/lib/sound/click";

// 매니저 홈 대시보드에 노출되는 클릭형 링크 카드입니다. 관리자만 등록/수정하며 매니저는 클릭만 합니다.
export function DashboardLinkCard({ link }: { link: LinkCard }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={playClickSound}
      className="group flex flex-col overflow-hidden rounded-card border border-black/5 bg-white shadow-[0_1px_2px_rgba(0,0,0,.025)] transition-shadow hover:shadow-[0_6px_18px_rgba(0,0,0,.07)]"
    >
      <div className="flex aspect-video w-full items-center justify-center bg-black/5">
        {link.thumbnailUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={link.thumbnailUrl} alt="" className="h-full w-full object-cover" />
        ) : (
          <span className="text-[12px] text-black/30">썸네일 없음</span>
        )}
      </div>
      <div className="flex flex-col gap-1 px-4 py-3">
        <span className="truncate text-[14px] font-semibold text-ink">{link.title}</span>
        <span className="truncate text-[12px] text-black/40">{link.url}</span>
      </div>
    </a>
  );
}
