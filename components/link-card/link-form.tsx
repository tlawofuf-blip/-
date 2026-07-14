"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ThumbnailUploader } from "./thumbnail-uploader";
import type { LinkCard } from "@/lib/data/links";

interface LinkFormProps {
  mode: "create" | "edit";
  initialLink?: LinkCard;
}

// 관리자 전용 링크 카드 작성/수정 폼입니다. components/notice/notice-form.tsx와
// 구조는 비슷하지만(등록/수정 API 분기, FormData 전송) 필드가 제목·URL·썸네일 1장·순서로 더 단순합니다.
export function LinkForm({ mode, initialLink }: LinkFormProps) {
  const router = useRouter();
  const [title, setTitle] = useState(initialLink?.title ?? "");
  const [url, setUrl] = useState(initialLink?.url ?? "");
  const [sortOrder, setSortOrder] = useState(String(initialLink?.sortOrder ?? 0));
  const [existingThumbnailUrl, setExistingThumbnailUrl] = useState(initialLink?.thumbnailUrl ?? null);
  const [newThumbnailFile, setNewThumbnailFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim() || !url.trim()) {
      setError("제목과 URL을 입력해주세요.");
      return;
    }

    const formData = new FormData();
    formData.set("title", title.trim());
    formData.set("url", url.trim());
    formData.set("sortOrder", sortOrder || "0");
    if (existingThumbnailUrl) formData.set("keepThumbnailUrl", existingThumbnailUrl);
    if (newThumbnailFile) formData.set("thumbnail", newThumbnailFile);

    setSaving(true);
    setError(null);
    try {
      const endpoint = mode === "create" ? "/api/admin/links" : `/api/admin/links/${initialLink?.id}`;
      const response = await fetch(endpoint, {
        method: mode === "create" ? "POST" : "PATCH",
        body: formData,
      });
      if (!response.ok) {
        const data = await response.json().catch(() => null);
        setError(data?.message ?? "저장 중 오류가 발생했습니다.");
        return;
      }
      router.push("/admin/links");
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
        <Input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="링크 제목" />
      </label>

      <label className="flex flex-col gap-2">
        <span className="text-[13px] font-medium text-ink">URL</span>
        <Input type="url" value={url} onChange={(event) => setUrl(event.target.value)} placeholder="https://" />
      </label>

      <div className="flex flex-col gap-2">
        <span className="text-[13px] font-medium text-ink">썸네일 이미지</span>
        <ThumbnailUploader
          existingUrl={existingThumbnailUrl}
          onRemoveExisting={() => setExistingThumbnailUrl(null)}
          newFile={newThumbnailFile}
          onSelectFile={setNewThumbnailFile}
          onRemoveNewFile={() => setNewThumbnailFile(null)}
        />
      </div>

      <label className="flex flex-col gap-2">
        <span className="text-[13px] font-medium text-ink">순서 (숫자가 작을수록 먼저 노출)</span>
        <Input type="number" value={sortOrder} onChange={(event) => setSortOrder(event.target.value)} />
      </label>

      {error && <p className="text-[13px] font-medium text-memo-red">{error}</p>}

      <Button type="submit" disabled={saving} className="w-auto self-start px-6">
        {saving ? "저장 중..." : mode === "create" ? "링크 등록" : "수정 저장"}
      </Button>
    </form>
  );
}
