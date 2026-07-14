"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// 매니저 전용 건의사항 작성 폼입니다. 매니저가 계정 하나를 공용으로 쓰기 때문에
// 작성자 구분을 위해 이름/매장명을 직접 입력받습니다(로그인 계정과 별개).
export function SuggestionForm() {
  const [authorName, setAuthorName] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!authorName.trim() || !content.trim()) {
      setError("이름(또는 매장명)과 건의 내용을 입력해주세요.");
      return;
    }

    setSubmitting(true);
    setError(null);
    try {
      const response = await fetch("/api/manager/suggestions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ authorName: authorName.trim(), content: content.trim() }),
      });
      if (!response.ok) {
        const data = await response.json().catch(() => null);
        setError(data?.message ?? "건의사항 등록 중 오류가 발생했습니다.");
        return;
      }
      setAuthorName("");
      setContent("");
      setSubmitted(true);
    } catch {
      setError("등록 중 문제가 발생했습니다. 잠시 후 다시 시도해주세요.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-card border border-black/5 bg-white px-6 py-14 text-center shadow-[0_1px_2px_rgba(0,0,0,.025)]">
        <span className="text-[15px] font-semibold text-ink">건의사항이 접수됐습니다.</span>
        <span className="text-[13px] text-black/45">확인 후 담당자가 처리할게요.</span>
        <Button variant="outline" size="sm" className="w-auto px-4" onClick={() => setSubmitted(false)}>
          새 건의사항 작성
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <label className="flex flex-col gap-2">
        <span className="text-[13px] font-medium text-ink">이름 / 매장명</span>
        <Input
          value={authorName}
          onChange={(event) => setAuthorName(event.target.value)}
          placeholder="예: 홍길동 / 강남점"
        />
      </label>

      <label className="flex flex-col gap-2">
        <span className="text-[13px] font-medium text-ink">건의 내용</span>
        <textarea
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder="건의하실 내용을 자유롭게 작성해주세요"
          rows={6}
          className="w-full rounded-control border border-black/10 bg-white px-4 py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-black/35 focus:border-primary"
        />
      </label>

      {error && <p className="text-[13px] font-medium text-memo-red">{error}</p>}

      <Button type="submit" disabled={submitting} className="w-auto self-start px-6">
        {submitting ? "등록 중..." : "건의사항 등록"}
      </Button>
    </form>
  );
}
