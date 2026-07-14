"use client";

import { useState } from "react";
import { X } from "lucide-react";
import type { Notice } from "@/lib/data/notices";

// 매니저가 로그인해서 홈에 도착할 때마다, 관리자가 "팝업으로도 표시" 체크한 공지가
// 있으면 이 모달이 뜹니다. 닫아도 다음 로그인 때 다시 뜹니다(팝업 옵션이 켜져 있는 동안 계속).
export function LoginPopupModal({ notice }: { notice: Notice | null }) {
  const [open, setOpen] = useState(Boolean(notice));

  if (!notice || !open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 px-4 py-8"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-[400px] overflow-hidden rounded-card border border-black/5 bg-white shadow-[0_24px_70px_rgba(0,0,0,.16)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-black/50 shadow-sm transition-colors hover:text-black/80"
            aria-label="닫기"
          >
            <X size={18} />
          </button>

          {notice.imageUrls.length > 0 && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={notice.imageUrls[0]} alt="" className="max-h-[280px] w-full object-cover" />
          )}
        </div>

        <div className="flex flex-col gap-3 px-6 py-6">
          <h2 className="text-[17px] font-extrabold tracking-[-0.02em] text-ink">{notice.title}</h2>
          <p className="whitespace-pre-wrap text-[14px] leading-relaxed text-ink/80">{notice.body}</p>
        </div>
      </div>
    </div>
  );
}
