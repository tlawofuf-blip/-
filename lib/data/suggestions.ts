import { createServerSupabaseClient } from "@/lib/supabase/server";

export type SuggestionStatus = "접수" | "처리중" | "완료";

export interface Suggestion {
  id: string;
  authorName: string;
  content: string;
  status: SuggestionStatus;
  adminReply: string | null;
  createdAt: string;
  updatedAt: string;
}

interface SuggestionRow {
  id: string;
  author_name: string;
  content: string;
  status: SuggestionStatus;
  admin_reply: string | null;
  created_at: string;
  updated_at: string;
}

function mapSuggestion(row: SuggestionRow): Suggestion {
  return {
    id: row.id,
    authorName: row.author_name,
    content: row.content,
    status: row.status,
    adminReply: row.admin_reply,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

// 관리자용: 최신순
export async function listSuggestions(): Promise<Suggestion[]> {
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase.from("suggestions").select("*").order("created_at", { ascending: false });
  if (error) throw error;
  return (data as SuggestionRow[]).map(mapSuggestion);
}

export async function createSuggestion(input: { authorName: string; content: string }): Promise<Suggestion> {
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase
    .from("suggestions")
    .insert({ author_name: input.authorName, content: input.content })
    .select()
    .single();
  if (error) throw error;
  return mapSuggestion(data as SuggestionRow);
}

export async function updateSuggestionStatus(
  id: string,
  input: { status: SuggestionStatus; adminReply: string | null },
): Promise<Suggestion> {
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase
    .from("suggestions")
    .update({ status: input.status, admin_reply: input.adminReply, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return mapSuggestion(data as SuggestionRow);
}
