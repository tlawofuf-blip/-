import { AppShell } from "@/components/common/app-shell";

// 매니저 화면 전용 네비게이션입니다. 관리자 화면(app/admin)과는 완전히 분리된 메뉴입니다.
const NAV_ITEMS = [
  { href: "/manager", label: "홈" },
  { href: "/manager/suggestions", label: "건의사항" },
];

export default function ManagerLayout({ children }: { children: React.ReactNode }) {
  return <AppShell navItems={NAV_ITEMS}>{children}</AppShell>;
}
