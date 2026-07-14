import { listSuggestions } from "@/lib/data/suggestions";
import { SuggestionAdminItem } from "@/components/suggestion/suggestion-admin-item";

export const dynamic = "force-dynamic";

export default async function AdminSuggestionsPage() {
  const suggestions = await listSuggestions();

  return (
    <div className="mx-auto flex w-full max-w-[720px] flex-col gap-6 px-6 py-10">
      <h1 className="text-[22px] font-extrabold tracking-[-0.02em] text-ink">매니저 건의사항</h1>

      {suggestions.length === 0 ? (
        <p className="rounded-card border border-black/5 bg-white px-6 py-14 text-center text-[14px] text-black/45 shadow-[0_1px_2px_rgba(0,0,0,.025)]">
          아직 등록된 건의사항이 없습니다.
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {suggestions.map((suggestion) => (
            <SuggestionAdminItem key={suggestion.id} suggestion={suggestion} />
          ))}
        </div>
      )}
    </div>
  );
}
