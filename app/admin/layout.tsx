import { AppShell } from "@/components/common/app-shell";

// 관리자 화면 전용 네비게이션입니다. 매니저 화면(app/manager)과는 완전히 분리된 메뉴입니다.
const NAV_ITEMS = [
  { href: "/admin", label: "홈" },
  { href: "/admin/notices", label: "공지 관리" },
  { href: "/admin/links", label: "링크 관리" },
  { href: "/admin/suggestions", label: "건의사항" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AppShell navItems={NAV_ITEMS}>{children}</AppShell>;
}
