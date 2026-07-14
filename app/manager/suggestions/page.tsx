import { SuggestionForm } from "@/components/suggestion/suggestion-form";

export default function ManagerSuggestionsPage() {
  return (
    <div className="mx-auto w-full max-w-[720px] px-6 py-10">
      <h1 className="mb-6 text-[22px] font-extrabold tracking-[-0.02em] text-ink">건의사항 작성</h1>
      <SuggestionForm />
    </div>
  );
}
