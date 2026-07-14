import { NextResponse } from "next/server";
import { SESSION_COOKIE, type SessionRole } from "@/lib/auth";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const role = body?.role as SessionRole | undefined;
  const password = body?.password as string | undefined;

  if (role !== "manager" && role !== "admin") {
    return NextResponse.json(
      { message: "로그인 유형이 올바르지 않습니다." },
      { status: 400 },
    );
  }
  if (!password) {
    return NextResponse.json(
      { message: "비밀번호를 입력해주세요." },
      { status: 400 },
    );
  }

  // 비밀번호는 코드에 하드코딩하지 않고 환경변수(.env.local)에서 불러옵니다.
  const expected =
    role === "manager" ? process.env.MANAGER_PASSWORD : process.env.ADMIN_PASSWORD;

  if (!expected) {
    return NextResponse.json(
      {
        message:
          "서버에 비밀번호가 설정돼 있지 않습니다. .env.local의 MANAGER_PASSWORD / ADMIN_PASSWORD 값을 확인해주세요.",
      },
      { status: 500 },
    );
  }

  if (password !== expected) {
    return NextResponse.json(
      { message: "비밀번호가 올바르지 않습니다." },
      { status: 401 },
    );
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(SESSION_COOKIE, role, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8, // 8시간 유지
  });
  return response;
}
