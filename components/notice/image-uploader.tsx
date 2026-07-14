"use client";

import { useEffect, useMemo, useRef } from "react";
import { ImagePlus, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ImageUploaderProps {
  existingUrls: string[];
  onRemoveExisting: (url: string) => void;
  newFiles: File[];
  onAddFiles: (files: File[]) => void;
  onRemoveNewFile: (index: number) => void;
}

// support.js/image-slot.js의 "드롭하면 채워지고 저장된다"는 UX 개념만 참고해
// 실제 업로드(uploadImage)와 연결되는 React 컴포넌트로 새로 구현했습니다.
export function ImageUploader({
  existingUrls,
  onRemoveExisting,
  newFiles,
  onAddFiles,
  onRemoveNewFile,
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFiles(fileList: FileList | null) {
    if (!fileList || fileList.length === 0) return;
    onAddFiles(Array.from(fileList));
  }

  return (
    <div className="flex flex-col gap-3">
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
          handleFiles(event.dataTransfer.files);
        }}
        className={cn(
          "flex h-28 cursor-pointer flex-col items-center justify-center gap-2 rounded-control border border-dashed border-black/15 bg-black/[.02] text-center transition-colors hover:border-primary",
        )}
      >
        <ImagePlus size={22} className="text-black/40" />
        <span className="text-[13px] text-black/45">클릭하거나 이미지를 끌어다 놓으세요</span>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(event) => {
            handleFiles(event.target.files);
            event.target.value = "";
          }}
        />
      </div>

      {(existingUrls.length > 0 || newFiles.length > 0) && (
        <div className="grid grid-cols-4 gap-2">
          {existingUrls.map((url) => (
            <ImageThumb key={url} src={url} onRemove={() => onRemoveExisting(url)} />
          ))}
          {newFiles.map((file, index) => (
            <NewFileThumb key={`${file.name}-${index}`} file={file} onRemove={() => onRemoveNewFile(index)} />
          ))}
        </div>
      )}
    </div>
  );
}

function ImageThumb({ src, onRemove }: { src: string; onRemove: () => void }) {
  return (
    <div className="group relative aspect-square overflow-hidden rounded-control bg-black/5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" className="h-full w-full object-cover" />
      <button
        type="button"
        onClick={onRemove}
        className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-black/60 text-white"
        aria-label="이미지 삭제"
      >
        <X size={14} />
      </button>
    </div>
  );
}

function NewFileThumb({ file, onRemove }: { file: File; onRemove: () => void }) {
  const url = useMemo(() => URL.createObjectURL(file), [file]);
  useEffect(() => () => URL.revokeObjectURL(url), [url]);

  return <ImageThumb src={url} onRemove={onRemove} />;
}
