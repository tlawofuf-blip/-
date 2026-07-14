import { NextResponse } from "next/server";
import { getSessionRole } from "@/lib/auth";
import { createNotice, listNotices } from "@/lib/data/notices";
import { uploadImage } from "@/lib/data/storage";
import { getErrorMessage } from "@/lib/utils";

const NOTICE_IMAGE_BUCKET = "notice-images";

export async function GET() {
  if (getSessionRole() !== "admin") {
    return NextResponse.json({ message: "권한이 없습니다." }, { status: 403 });
  }
  const notices = await listNotices();
  return NextResponse.json({ notices });
}

export async function POST(request: Request) {
  if (getSessionRole() !== "admin") {
    return NextResponse.json({ message: "권한이 없습니다." }, { status: 403 });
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
  const images = formData.getAll("images").filter((value): value is File => value instanceof File && value.size > 0);

  try {
    const imageUrls = await Promise.all(images.map((file) => uploadImage(NOTICE_IMAGE_BUCKET, file)));
    const notice = await createNotice({
      title: title.trim(),
      body: body.trim(),
      imageUrls,
      startAt: typeof startAt === "string" && startAt ? startAt : null,
      endAt: typeof endAt === "string" && endAt ? endAt : null,
      priority: typeof priorityRaw === "string" && priorityRaw ? Number(priorityRaw) : 0,
      isPinned,
      isPopup,
    });
    return NextResponse.json({ notice }, { status: 201 });
  } catch (error) {
    const message = getErrorMessage(error, "공지 등록 중 오류가 발생했습니다.");
    return NextResponse.json({ message }, { status: 500 });
  }
}
