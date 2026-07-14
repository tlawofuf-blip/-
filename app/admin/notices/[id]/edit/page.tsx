import { notFound } from "next/navigation";
import { getNotice } from "@/lib/data/notices";
import { NoticeForm } from "@/components/notice/notice-form";

export const dynamic = "force-dynamic";

export default async function AdminEditNoticePage({ params }: { params: { id: string } }) {
  const notice = await getNotice(params.id);
  if (!notice) notFound();

  return (
    <div className="mx-auto w-full max-w-[720px] px-6 py-10">
      <h1 className="mb-6 text-[22px] font-extrabold tracking-[-0.02em] text-ink">공지 수정</h1>
      <NoticeForm mode="edit" initialNotice={notice} />
    </div>
  );
}
