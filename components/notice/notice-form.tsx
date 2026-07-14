"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ImageUploader } from "./image-uploader";
import type { Notice } from "@/lib/data/notices";

interface NoticeFormProps {
  mode: "create" | "edit";
  initialNotice?: Notice;
}

function toDateInputValue(iso: string | null) {
  if (!iso) return "";
  return iso.slice(0, 10);
}

// 관리자 전용 공지 작성/수정 폼입니다. mode에 따라 등록(POST) / 수정(PATCH) API로 나뉩니다.
export function NoticeForm({ mode, initialNotice }: NoticeFormProps) {
  const router = useRouter();
  const [title, setTitle] = useState(initialNotice?.title ?? "");
  const [body, setBody] = useState(initialNotice?.body ?? "");
  const [startAt, setStartAt] = useState(toDateInputValue(initialNotice?.startAt ?? null));
  const [endAt, setEndAt] = useState(toDateInputValue(initialNotice?.endAt ?? null));
  const [priority, setPriority] = useState(String(initialNotice?.priority ?? 0));
  const [isPinned, setIsPinned] = useState(initialNotice?.isPinned ?? false);
  const [isPopup, setIsPopup] = useState(initialNotice?.isPopup ?? false);
  const [existingUrls, setExistingUrls] = useState(initialNotice?.imageUrls ?? []);
  const [newFiles, setNewFiles] = useState<File[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim() || !body.trim()) {
      setError("제목과 본문을 입력해주세요.");
      return;
    }

    const formData = new FormData();
    formData.set("title", title.trim());
    formData.set("body", body.trim());
    formData.set("startAt", startAt ? `${startAt}T00:00:00` : "");
    formData.set("endAt", endAt ? `${endAt}T23:59:59` : "");
    formData.set("priority", priority || "0");
    formData.set("isPinned", String(isPinned));
    formData.set("isPopup", String(isPopup));
    existingUrls.forEach((url) => formData.append("keepImageUrls", url));
    newFiles.forEach((file) => formData.append("images", file));

    setSaving(true);
    setError(null);
    try {
      const endpoint = mode === "create" ? "/api/admin/notices" : `/api/admin/notices/${initialNotice?.id}`;
      const response = await fetch(endpoint, {
        method: mode === "create" ? "POST" : "PATCH",
        body: formData,
      });
      if (!response.ok) {
        const data = await response.json().catch(() => null);
        setError(data?.message ?? "저장 중 오류가 발생했습니다.");
        return;
      }
      router.push("/admin/notices");
      router.refresh();
    } catch {
      setError("저장 중 문제가 발생했습니다. 잠시 후 다시 시도해주세요.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <label className="flex flex-col gap-2">
        <span className="text-[13px] font-medium text-ink">제목</span>
        <Input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="공지 제목" />
      </label>

      <label className="flex flex-col gap-2">
        <span className="text-[13px] font-medium text-ink">본문</span>
        <textarea
          value={body}
          onChange={(event) => setBody(event.target.value)}
          placeholder="공지 내용을 입력하세요"
          rows={6}
          className="w-full rounded-control border border-black/10 bg-white px-4 py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-black/35 focus:border-primary"
        />
      </label>

      <div className="flex flex-col gap-2">
        <span className="text-[13px] font-medium text-ink">첨부 이미지</span>
        <ImageUploader
          existingUrls={existingUrls}
          onRemoveExisting={(url) => setExistingUrls((prev) => prev.filter((item) => item !== url))}
          newFiles={newFiles}
          onAddFiles={(files) => setNewFiles((prev) => [...prev, ...files])}
          onRemoveNewFile={(index) => setNewFiles((prev) => prev.filter((_, i) => i !== index))}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <label className="flex flex-col gap-2">
          <span className="text-[13px] font-medium text-ink">게시 시작일</span>
          <Input type="date" value={startAt} onChange={(event) => setStartAt(event.target.value)} />
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-[13px] font-medium text-ink">게시 종료일</span>
          <Input type="date" value={endAt} onChange={(event) => setEndAt(event.target.value)} />
        </label>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <label className="flex flex-col gap-2">
          <span className="text-[13px] font-medium text-ink">우선순위 (숫자가 클수록 상단)</span>
          <Input
            type="number"
            value={priority}
            onChange={(event) => setPriority(event.target.value)}
          />
        </label>
        <label className="flex items-center gap-2 self-end pb-3">
          <input
            type="checkbox"
            checked={isPinned}
            onChange={(event) => setIsPinned(event.target.checked)}
            className="h-4 w-4 accent-primary"
          />
          <span className="text-[14px] text-ink">상단 고정</span>
        </label>
      </div>

      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={isPopup}
          onChange={(event) => setIsPopup(event.target.checked)}
          className="h-4 w-4 accent-primary"
        />
        <span className="text-[14px] text-ink">매니저 로그인 시 팝업으로도 표시</span>
      </label>

      {error && <p className="text-[13px] font-medium text-memo-red">{error}</p>}

      <Button type="submit" disabled={saving} className="w-auto self-start px-6">
        {saving ? "저장 중..." : mode === "create" ? "공지 등록" : "수정 저장"}
      </Button>
    </form>
  );
}
