import { NextResponse } from "next/server";
import { getSessionRole } from "@/lib/auth";
import { createLink } from "@/lib/data/links";
import { uploadImage } from "@/lib/data/storage";
import { getErrorMessage } from "@/lib/utils";

const LINK_THUMBNAIL_BUCKET = "link-thumbnails";

export async function POST(request: Request) {
  if (getSessionRole() !== "admin") {
    return NextResponse.json({ message: "권한이 없습니다." }, { status: 403 });
  }

  const formData = await request.formData();
  const title = formData.get("title");
  const url = formData.get("url");

  if (typeof title !== "string" || !title.trim()) {
    return NextResponse.json({ message: "제목을 입력해주세요." }, { status: 400 });
  }
  if (typeof url !== "string" || !url.trim()) {
    return NextResponse.json({ message: "URL을 입력해주세요." }, { status: 400 });
  }

  const sortOrderRaw = formData.get("sortOrder");
  const thumbnail = formData.get("thumbnail");

  try {
    let thumbnailUrl: string | null = null;
    if (thumbnail instanceof File && thumbnail.size > 0) {
      thumbnailUrl = await uploadImage(LINK_THUMBNAIL_BUCKET, thumbnail);
    }

    const link = await createLink({
      title: title.trim(),
      url: url.trim(),
      thumbnailUrl,
      sortOrder: typeof sortOrderRaw === "string" && sortOrderRaw ? Number(sortOrderRaw) : 0,
    });
    return NextResponse.json({ link }, { status: 201 });
  } catch (error) {
    const message = getErrorMessage(error, "링크 등록 중 오류가 발생했습니다.");
    return NextResponse.json({ message }, { status: 500 });
  }
}
