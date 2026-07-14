"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Notice } from "@/lib/data/notices";
import { Button } from "@/components/ui/button";

function formatDate(value: string | null) {
  if (!value) return null;
  return new Date(value).toLocaleDateString("ko-KR");
}

export function NoticeAdminListItem({ notice }: { notice: Notice }) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);

  async function handleDelete() {
    if (!confirm("이 공지를 삭제할까요? 되돌릴 수 없습니다.")) return;
    setDeleting(true);
    try {
      const response = await fetch(`/api/admin/notices/${notice.id}`, { method: "DELETE" });
      if (!response.ok) {
        alert("삭제 중 오류가 발생했습니다.");
        return;
      }
      router.refresh();
    } finally {
      setDeleting(false);
    }
  }

  const period =
    notice.startAt || notice.endAt
      ? `${formatDate(notice.startAt) ?? "제한없음"} ~ ${formatDate(notice.endAt) ?? "제한없음"}`
      : "게시기간 제한 없음";

  return (
    <div className="flex items-center gap-4 rounded-card border border-black/5 bg-white px-5 py-4 shadow-[0_1px_2px_rgba(0,0,0,.025)]">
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
          {notice.isPopup && (
            <span className="rounded-pill bg-pink-50 px-2 py-0.5 text-[11px] font-semibold text-pink-500">
              팝업
            </span>
          )}
          <span className="truncate text-[15px] font-semibold text-ink">{notice.title}</span>
        </div>
        <span className="text-[12px] text-black/45">
          우선순위 {notice.priority} · {period}
        </span>
      </div>

      <div className="flex shrink-0 gap-2">
        <Link href={`/admin/notices/${notice.id}/edit`}>
          <Button variant="outline" size="sm" className="w-auto px-3">
            수정
          </Button>
        </Link>
        <Button
          variant="outline"
          size="sm"
          className="w-auto px-3 text-memo-red"
          onClick={handleDelete}
          disabled={deleting}
        >
          삭제
        </Button>
      </div>
    </div>
  );
}
