import Link from "next/link";
import { listLinks } from "@/lib/data/links";
import { LinkAdminListItem } from "@/components/link-card/link-admin-list-item";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

export default async function AdminLinksPage() {
  const links = await listLinks();

  return (
    <div className="mx-auto flex w-full max-w-[720px] flex-col gap-6 px-6 py-10">
      <div className="flex items-center justify-between">
        <h1 className="text-[22px] font-extrabold tracking-[-0.02em] text-ink">대시보드 링크 관리</h1>
        <Link href="/admin/links/new">
          <Button size="sm" className="w-auto px-4">
            + 새 링크
          </Button>
        </Link>
      </div>

      {links.length === 0 ? (
        <p className="rounded-card border border-black/5 bg-white px-6 py-14 text-center text-[14px] text-black/45 shadow-[0_1px_2px_rgba(0,0,0,.025)]">
          등록된 링크가 없습니다. &quot;+ 새 링크&quot;로 첫 링크를 올려보세요.
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {links.map((link) => (
            <LinkAdminListItem key={link.id} link={link} />
          ))}
        </div>
      )}
    </div>
  );
}
