import { NextResponse } from "next/server";
import { getSessionRole } from "@/lib/auth";
import { deleteNotice, getNotice, updateNotice } from "@/lib/data/notices";
import { uploadImage } from "@/lib/data/storage";
import { getErrorMessage } from "@/lib/utils";

const NOTICE_IMAGE_BUCKET = "notice-images";

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  if (getSessionRole() !== "admin") {
    return NextResponse.json({ message: "권한이 없습니다." }, { status: 403 });
  }

  const existing = await getNotice(params.id);
  if (!existing) {
    return NextResponse.json({ message: "존재하지 않는 공지입니다." }, { status: 404 });
  }

  const formData = await request.formData();
  const title = formData.get("title");
  const body = formData.get("body");

  if (typeof title !== "string" || !title.trim()) {
    return NextResponse.json({ message: "제목을 입력해주세요." }, { status: 400 });
  }
  if (typeof body !== "string" || !body.trim()) {
    return NextResponse.json({ message: "본문을 입력해주세요." }, { status: 400 });
  }

  const startAt = formData.get("startAt");
  const endAt = formData.get("endAt");
  const priorityRaw = formData.get("priority");
  const isPinned = formData.get("isPinned") === "true";
  const isPopup = formData.get("isPopup") === "true";
  const keepImageUrls = formData.getAll("keepImageUrls").filter((value): value is string => typeof value === "string");
  const newImages = formData.getAll("images").filter((value): value is File => value instanceof File && value.size > 0);

  try {
    const uploadedUrls = await Promise.all(newImages.map((file) => uploadImage(NOTICE_IMAGE_BUCKET, file)));
    const notice = await updateNotice(params.id, {
      title: title.trim(),
      body: body.trim(),
      imageUrls: [...keepImageUrls, ...uploadedUrls],
      startAt: typeof startAt === "string" && startAt ? startAt : null,
      endAt: typeof endAt === "string" && endAt ? endAt : null,
      priority: typeof priorityRaw === "string" && priorityRaw ? Number(priorityRaw) : 0,
      isPinned,
      isPopup,
    });
    return NextResponse.json({ notice });
  } catch (error) {
    const message = getErrorMessage(error, "공지 수정 중 오류가 발생했습니다.");
    return NextResponse.json({ message }, { status: 500 });
  }
}

export async function DELETE(_request: Request, { params }: { params: { id: string } }) {
  if (getSessionRole() !== "admin") {
    return NextResponse.json({ message: "권한이 없습니다." }, { status: 403 });
  }
  await deleteNotice(params.id);
  return NextResponse.json({ ok: true });
}
