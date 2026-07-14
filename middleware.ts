import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE } from "@/lib/auth";

// 경로 접두사별로 필요한 role을 매핑합니다.
// 새 보호 페이지가 생기면 이 맵과 아래 matcher에만 추가하면 됩니다(하드코딩 최소화).
const PROTECTED: Record<string, "manager" | "admin"> = {
  "/manager": "manager",
  "/admin": "admin",
};

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const matchedPrefix = Object.keys(PROTECTED).find((prefix) =>
    pathname.startsWith(prefix),
  );
  if (!matchedPrefix) {
    return NextResponse.next();
  }

  const role = request.cookies.get(SESSION_COOKIE)?.value;
  const requiredRole = PROTECTED[matchedPrefix];

  if (role !== requiredRole) {
    const loginUrl = new URL("/login", request.url);
    return NextResponse.redirect(loginUrl);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/manager/:path*", "/admin/:path*"],
};
