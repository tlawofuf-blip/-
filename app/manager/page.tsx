import { listLinks } from "@/lib/data/links";
import { getActivePopupNotice, listActiveNotices } from "@/lib/data/notices";
import { DashboardLinkCard } from "@/components/link-card/dashboard-link-card";
import { NoticeSummaryCard } from "@/components/notice/notice-summary-card";
import { LoginPopupModal } from "@/components/notice/login-popup-modal";

export const dynamic = "force-dynamic";

export default async function ManagerHomePage() {
  const [links, notices, popupNotice] = await Promise.all([
    listLinks(),
    listActiveNotices(),
    getActivePopupNotice(),
  ]);

  return (
    <div className="mx-auto flex w-full max-w-[720px] flex-col gap-10 px-6 py-10">
      <LoginPopupModal notice={popupNotice} />
      <section className="flex flex-col gap-4">
        <h2 className="text-[18px] font-bold tracking-[-0.02em] text-ink">대시보드 링크</h2>
        {links.length === 0 ? (
          <p className="rounded-card border border-black/5 bg-white px-6 py-10 text-center text-[14px] text-black/45 shadow-[0_1px_2px_rgba(0,0,0,.025)]">
            아직 등록된 링크가 없습니다.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {links.map((link) => (
              <DashboardLinkCard key={link.id} link={link} />
            ))}
          </div>
        )}
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-[18px] font-bold tracking-[-0.02em] text-ink">공지</h2>
        {notices.length === 0 ? (
          <p className="rounded-card border border-black/5 bg-white px-6 py-10 text-center text-[14px] text-black/45 shadow-[0_1px_2px_rgba(0,0,0,.025)]">
            게시 중인 공지가 없습니다.
          </p>
        ) : (
          <div className="flex flex-col gap-3">
            {notices.map((notice) => (
              <NoticeSummaryCard key={notice.id} notice={notice} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
