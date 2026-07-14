import { NextResponse } from "next/server";
import { getSessionRole } from "@/lib/auth";
import { updateSuggestionStatus, type SuggestionStatus } from "@/lib/data/suggestions";
import { getErrorMessage } from "@/lib/utils";

const VALID_STATUSES: SuggestionStatus[] = ["접수", "처리중", "완료"];

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  if (getSessionRole() !== "admin") {
    return NextResponse.json({ message: "권한이 없습니다." }, { status: 403 });
  }

  const body = await request.json().catch(() => null);
  const status = body?.status;
  const adminReply = body?.adminReply;

  if (typeof status !== "string" || !VALID_STATUSES.includes(status as SuggestionStatus)) {
    return NextResponse.json({ message: "상태 값이 올바르지 않습니다." }, { status: 400 });
  }
  if (adminReply !== null && typeof adminReply !== "string") {
    return NextResponse.json({ message: "답변 형식이 올바르지 않습니다." }, { status: 400 });
  }

  try {
    const suggestion = await updateSuggestionStatus(params.id, {
      status: status as SuggestionStatus,
      adminReply: adminReply ?? null,
    });
    return NextResponse.json({ suggestion });
  } catch (error) {
    const message = getErrorMessage(error, "저장 중 오류가 발생했습니다.");
    return NextResponse.json({ message }, { status: 500 });
  }
}
