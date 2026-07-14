import { createServerSupabaseClient } from "@/lib/supabase/server";

export interface LinkCard {
  id: string;
  title: string;
  url: string;
  thumbnailUrl: string | null;
  sortOrder: number;
  createdAt: string;
}

interface LinkRow {
  id: string;
  title: string;
  url: string;
  thumbnail_url: string | null;
  sort_order: number;
  created_at: string;
}

function mapLink(row: LinkRow): LinkCard {
  return {
    id: row.id,
    title: row.title,
    url: row.url,
    thumbnailUrl: row.thumbnail_url,
    sortOrder: row.sort_order,
    createdAt: row.created_at,
  };
}

// 매니저 홈 대시보드용: 정해진 순서대로 노출
export async function listLinks(): Promise<LinkCard[]> {
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase.from("links").select("*").order("sort_order", { ascending: true });
  if (error) throw error;
  return (data as LinkRow[]).map(mapLink);
}

export async function getLink(id: string): Promise<LinkCard | null> {
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase.from("links").select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  return data ? mapLink(data as LinkRow) : null;
}

export interface LinkInput {
  title: string;
  url: string;
  thumbnailUrl: string | null;
  sortOrder: number;
}

export async function createLink(input: LinkInput): Promise<LinkCard> {
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase
    .from("links")
    .insert({ title: input.title, url: input.url, thumbnail_url: input.thumbnailUrl, sort_order: input.sortOrder })
    .select()
    .single();
  if (error) throw error;
  return mapLink(data as LinkRow);
}

export async function updateLink(id: string, input: LinkInput): Promise<LinkCard> {
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase
    .from("links")
    .update({ title: input.title, url: input.url, thumbnail_url: input.thumbnailUrl, sort_order: input.sortOrder })
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return mapLink(data as LinkRow);
}

export async function deleteLink(id: string): Promise<void> {
  const supabase = createServerSupabaseClient();
  const { error } = await supabase.from("links").delete().eq("id", id);
  if (error) throw error;
}
