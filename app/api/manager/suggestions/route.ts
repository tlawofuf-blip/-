import { NextResponse } from "next/server";
import { getSessionRole } from "@/lib/auth";
import { createSuggestion } from "@/lib/data/suggestions";
import { getErrorMessage } from "@/lib/utils";

export async function POST(request: Request) {
  if (getSessionRole() !== "manager") {
    return NextResponse.json({ message: "권한이 없습니다." }, { status: 403 });
  }

  const body = await request.json().catch(() => null);
  const authorName = body?.authorName;
  const content = body?.content;

  if (typeof authorName !== "string" || !authorName.trim()) {
    return NextResponse.json({ message: "이름(또는 매장명)을 입력해주세요." }, { status: 400 });
  }
  if (typeof content !== "string" || !content.trim()) {
    return NextResponse.json({ message: "건의 내용을 입력해주세요." }, { status: 400 });
  }

  try {
    const suggestion = await createSuggestion({ authorName: authorName.trim(), content: content.trim() });
    return NextResponse.json({ suggestion }, { status: 201 });
  } catch (error) {
    const message = getErrorMessage(error, "건의사항 등록 중 오류가 발생했습니다.");
    return NextResponse.json({ message }, { status: 500 });
  }
}
