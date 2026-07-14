import { LinkForm } from "@/components/link-card/link-form";

export default function AdminNewLinkPage() {
  return (
    <div className="mx-auto w-full max-w-[720px] px-6 py-10">
      <h1 className="mb-6 text-[22px] font-extrabold tracking-[-0.02em] text-ink">새 링크 등록</h1>
      <LinkForm mode="create" />
    </div>
  );
}
