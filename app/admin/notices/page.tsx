import Link from "next/link";
import { listNotices } from "@/lib/data/notices";
import { NoticeAdminListItem } from "@/components/notice/notice-admin-list-item";
import { Button } from "@/components/ui/button";

// 공지 데이터는 자주 바뀌므로 빌드 시점 스냅샷이 아니라 매 요청마다 새로 조회합니다.
export const dynamic = "force-dynamic";

export default async function AdminNoticesPage() {
  const notices = await listNotices();

  return (
    <div className="mx-auto flex w-full max-w-[720px] flex-col gap-6 px-6 py-10">
      <div className="flex items-center justify-between">
        <h1 className="text-[22px] font-extrabold tracking-[-0.02em] text-ink">판촉공지 관리</h1>
        <Link href="/admin/notices/new">
          <Button size="sm" className="w-auto px-4">
            + 새 공지
          </Button>
        </Link>
      </div>

      {notices.length === 0 ? (
        <p className="rounded-card border border-black/5 bg-white px-6 py-14 text-center text-[14px] text-black/45 shadow-[0_1px_2px_rgba(0,0,0,.025)]">
          등록된 공지가 없습니다. &quot;+ 새 공지&quot;로 첫 공지를 올려보세요.
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {notices.map((notice) => (
            <NoticeAdminListItem key={notice.id} notice={notice} />
          ))}
        </div>
      )}
    </div>
  );
}
