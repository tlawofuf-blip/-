"use client";

import Link from "next/link";
import type { Notice } from "@/lib/data/notices";
import { playClickSound } from "@/lib/sound/click";

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("ko-KR");
}

// 매니저 홈에서 보이는 읽기 전용 공지 요약 카드입니다. 클릭하면 상세 페이지로 이동합니다.
// 관리자용 목록 아이템(notice-admin-list-item.tsx)과 레이아웃은 비슷하지만
// 수정/삭제 버튼이 없고 상세 페이지로 링크된다는 점이 다릅니다.
export function NoticeSummaryCard({ notice }: { notice: Notice }) {
  return (
    <Link
      href={`/manager/notices/${notice.id}`}
      onClick={playClickSound}
      className="flex items-center gap-4 rounded-card border border-black/5 bg-white px-5 py-4 shadow-[0_1px_2px_rgba(0,0,0,.025)] transition-shadow hover:shadow-[0_6px_18px_rgba(0,0,0,.07)]"
    >
      {notice.imageUrls[0] ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={notice.imageUrls[0]} alt="" className="h-14 w-14 shrink-0 rounded-control object-cover" />
      ) : (
        <div className="h-14 w-14 shrink-0 rounded-control bg-black/5" />
      )}

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex items-center gap-2">
          {notice.isPinned && (
            <span className="rounded-pill bg-primary-soft px-2 py-0.5 text-[11px] font-semibold text-primary">
              고정
            </span>
          )}
          <span className="truncate text-[15px] font-semibold text-ink">{notice.title}</span>
        </div>
        <span className="truncate text-[12px] text-black/45">{notice.body}</span>
      </div>

      <span className="shrink-0 text-[11px] text-black/35">{formatDate(notice.createdAt)}</span>
    </Link>
  );
}
