import { createServerSupabaseClient } from "@/lib/supabase/server";

const ALLOWED_IMAGE_TYPES = ["image/png", "image/jpeg", "image/webp", "image/gif"];
const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5MB

// 공지 이미지·링크 썸네일 등, 버킷 이름만 바꿔서 재사용하는 공용 업로드 헬퍼입니다.
export async function uploadImage(bucket: string, file: File): Promise<string> {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    throw new Error("지원하지 않는 이미지 형식입니다. (PNG/JPEG/WEBP/GIF만 가능)");
  }
  if (file.size > MAX_IMAGE_BYTES) {
    throw new Error("이미지 용량은 5MB를 넘을 수 없습니다.");
  }

  const supabase = createServerSupabaseClient();
  const ext = file.name.split(".").pop() || "png";
  const path = `${crypto.randomUUID()}.${ext}`;

  const { error } = await supabase.storage.from(bucket).upload(path, file, {
    contentType: file.type,
    upsert: false,
  });
  if (error) throw error;

  const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  return data.publicUrl;
}
