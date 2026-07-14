import { notFound } from "next/navigation";
import { getNotice } from "@/lib/data/notices";

export const dynamic = "force-dynamic";

function formatDate(value: string | null) {
  if (!value) return null;
  return new Date(value).toLocaleDateString("ko-KR");
}

export default async function ManagerNoticeDetailPage({ params }: { params: { id: string } }) {
  const notice = await getNotice(params.id);
  if (!notice) notFound();

  const period =
    notice.startAt || notice.endAt
      ? `${formatDate(notice.startAt) ?? "제한없음"} ~ ${formatDate(notice.endAt) ?? "제한없음"}`
      : "게시기간 제한 없음";

  return (
    <div className="mx-auto flex w-full max-w-[720px] flex-col gap-6 px-6 py-10">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          {notice.isPinned && (
            <span className="rounded-pill bg-primary-soft px-2 py-0.5 text-[11px] font-semibold text-primary">
              고정
            </span>
          )}
          <h1 className="text-[22px] font-extrabold tracking-[-0.02em] text-ink">{notice.title}</h1>
        </div>
        <span className="text-[12px] text-black/45">{period}</span>
      </div>

      {notice.imageUrls.length > 0 && (
        <div className="grid grid-cols-2 gap-3">
          {notice.imageUrls.map((url) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={url} src={url} alt="" className="w-full rounded-card object-cover" />
          ))}
        </div>
      )}

      <p className="whitespace-pre-wrap text-[15px] leading-relaxed text-ink">{notice.body}</p>
    </div>
  );
}
