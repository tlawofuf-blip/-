"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { LinkCard } from "@/lib/data/links";
import { Button } from "@/components/ui/button";

export function LinkAdminListItem({ link }: { link: LinkCard }) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);

  async function handleDelete() {
    if (!confirm("이 링크를 삭제할까요? 되돌릴 수 없습니다.")) return;
    setDeleting(true);
    try {
      const response = await fetch(`/api/admin/links/${link.id}`, { method: "DELETE" });
      if (!response.ok) {
        alert("삭제 중 오류가 발생했습니다.");
        return;
      }
      router.refresh();
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="flex items-center gap-4 rounded-card border border-black/5 bg-white px-5 py-4 shadow-[0_1px_2px_rgba(0,0,0,.025)]">
      {link.thumbnailUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={link.thumbnailUrl} alt="" className="h-14 w-14 shrink-0 rounded-control object-cover" />
      ) : (
        <div className="h-14 w-14 shrink-0 rounded-control bg-black/5" />
      )}

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="truncate text-[15px] font-semibold text-ink">{link.title}</span>
        <span className="truncate text-[12px] text-black/45">
          순서 {link.sortOrder} · {link.url}
        </span>
      </div>

      <div className="flex shrink-0 gap-2">
        <Link href={`/admin/links/${link.id}/edit`}>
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
