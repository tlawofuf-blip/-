"use client";

import { useEffect, useMemo, useRef } from "react";
import { ImagePlus, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ThumbnailUploaderProps {
  existingUrl: string | null;
  onRemoveExisting: () => void;
  newFile: File | null;
  onSelectFile: (file: File) => void;
  onRemoveNewFile: () => void;
}

// components/notice/image-uploader.tsx와 같은 드래그&드롭 개념이지만,
// 링크 카드는 썸네일 1장만 필요해서 단일 이미지용으로 따로 만들었습니다.
export function ThumbnailUploader({
  existingUrl,
  onRemoveExisting,
  newFile,
  onSelectFile,
  onRemoveNewFile,
}: ThumbnailUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const previewUrl = useMemo(() => (newFile ? URL.createObjectURL(newFile) : null), [newFile]);
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const displayUrl = previewUrl ?? existingUrl;

  function handleFile(file: File | undefined) {
    if (!file) return;
    onSelectFile(file);
  }

  if (displayUrl) {
    return (
      <div className="group relative aspect-video w-full max-w-[240px] overflow-hidden rounded-control bg-black/5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={displayUrl} alt="" className="h-full w-full object-cover" />
        <button
          type="button"
          onClick={() => (previewUrl ? onRemoveNewFile() : onRemoveExisting())}
          className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-black/60 text-white"
          aria-label="썸네일 삭제"
        >
          <X size={14} />
        </button>
      </div>
    );
  }

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => inputRef.current?.click()}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") inputRef.current?.click();
      }}
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => {
        event.preventDefault();
        handleFile(event.dataTransfer.files[0]);
      }}
      className={cn(
        "flex h-28 w-full max-w-[240px] cursor-pointer flex-col items-center justify-center gap-2 rounded-control border border-dashed border-black/15 bg-black/[.02] text-center transition-colors hover:border-primary",
      )}
    >
      <ImagePlus size={22} className="text-black/40" />
      <span className="text-[13px] text-black/45">썸네일 이미지 선택</span>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(event) => {
          handleFile(event.target.files?.[0]);
          event.target.value = "";
        }}
      />
    </div>
  );
}
