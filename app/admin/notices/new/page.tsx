import { NoticeForm } from "@/components/notice/notice-form";

export default function AdminNewNoticePage() {
  return (
    <div className="mx-auto w-full max-w-[720px] px-6 py-10">
      <h1 className="mb-6 text-[22px] font-extrabold tracking-[-0.02em] text-ink">새 공지 작성</h1>
      <NoticeForm mode="create" />
    </div>
  );
}
