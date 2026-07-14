import { NextResponse } from "next/server";
import { getSessionRole } from "@/lib/auth";
import { deleteLink, getLink, updateLink } from "@/lib/data/links";
import { uploadImage } from "@/lib/data/storage";
import { getErrorMessage } from "@/lib/utils";

const LINK_THUMBNAIL_BUCKET = "link-thumbnails";

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  if (getSessionRole() !== "admin") {
    return NextResponse.json({ message: "권한이 없습니다." }, { status: 403 });
  }

  const existing = await getLink(params.id);
  if (!existing) {
    return NextResponse.json({ message: "존재하지 않는 링크입니다." }, { status: 404 });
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
  const keepThumbnailUrl = formData.get("keepThumbnailUrl");
  const thumbnail = formData.get("thumbnail");

  try {
    let thumbnailUrl: string | null =
      typeof keepThumbnailUrl === "string" && keepThumbnailUrl ? keepThumbnailUrl : null;
    if (thumbnail instanceof File && thumbnail.size > 0) {
      thumbnailUrl = await uploadImage(LINK_THUMBNAIL_BUCKET, thumbnail);
    }

    const link = await updateLink(params.id, {
      title: title.trim(),
      url: url.trim(),
      thumbnailUrl,
      sortOrder: typeof sortOrderRaw === "string" && sortOrderRaw ? Number(sortOrderRaw) : 0,
    });
    return NextResponse.json({ link });
  } catch (error) {
    const message = getErrorMessage(error, "링크 수정 중 오류가 발생했습니다.");
    return NextResponse.json({ message }, { status: 500 });
  }
}

export async function DELETE(_request: Request, { params }: { params: { id: string } }) {
  if (getSessionRole() !== "admin") {
    return NextResponse.json({ message: "권한이 없습니다." }, { status: 403 });
  }
  await deleteLink(params.id);
  return NextResponse.json({ ok: true });
}
