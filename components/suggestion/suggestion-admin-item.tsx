"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import type { Suggestion, SuggestionStatus } from "@/lib/data/suggestions";

const STATUS_OPTIONS: SuggestionStatus[] = ["접수", "처리중", "완료"];

function formatDate(value: string) {
  return new Date(value).toLocaleString("ko-KR");
}

export function SuggestionAdminItem({ suggestion }: { suggestion: Suggestion }) {
  const router = useRouter();
  const [status, setStatus] = useState<SuggestionStatus>(suggestion.status);
  const [reply, setReply] = useState(suggestion.adminReply ?? "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSave() {
    setSaving(true);
    setError(null);
    try {
      const response = await fetch(`/api/admin/suggestions/${suggestion.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, adminReply: reply.trim() || null }),
      });
      if (!response.ok) {
        const data = await response.json().catch(() => null);
        setError(data?.message ?? "저장 중 오류가 발생했습니다.");
        return;
      }
      router.refresh();
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="flex flex-col gap-3 rounded-card border border-black/5 bg-white px-5 py-4 shadow-[0_1px_2px_rgba(0,0,0,.025)]">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[14px] font-semibold text-ink">{suggestion.authorName}</span>
        <span className="text-[11px] text-black/40">{formatDate(suggestion.createdAt)}</span>
      </div>
      <p className="whitespace-pre-wrap text-[14px] text-ink">{suggestion.content}</p>

      <select
        value={status}
        onChange={(event) => setStatus(event.target.value as SuggestionStatus)}
        className="h-9 w-auto self-start rounded-control border border-black/10 bg-white px-3 text-[13px] text-ink outline-none focus:border-primary"
      >
        {STATUS_OPTIONS.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>

      <textarea
        value={reply}
        onChange={(event) => setReply(event.target.value)}
        placeholder="답변을 입력하세요 (선택)"
        rows={2}
        className="w-full rounded-control border border-black/10 bg-white px-4 py-2 text-[13px] text-ink outline-none transition-colors placeholder:text-black/35 focus:border-primary"
      />

      {error && <p className="text-[12px] font-medium text-memo-red">{error}</p>}

      <Button variant="outline" size="sm" className="w-auto self-start px-4" onClick={handleSave} disabled={saving}>
        {saving ? "저장 중..." : "저장"}
      </Button>
    </div>
  );
}
