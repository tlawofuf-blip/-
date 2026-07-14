import { notFound } from "next/navigation";
import { getLink } from "@/lib/data/links";
import { LinkForm } from "@/components/link-card/link-form";

export const dynamic = "force-dynamic";

export default async function AdminEditLinkPage({ params }: { params: { id: string } }) {
  const link = await getLink(params.id);
  if (!link) notFound();

  return (
    <div className="mx-auto w-full max-w-[720px] px-6 py-10">
      <h1 className="mb-6 text-[22px] font-extrabold tracking-[-0.02em] text-ink">링크 수정</h1>
      <LinkForm mode="edit" initialLink={link} />
    </div>
  );
}
