import { createServerSupabaseClient } from "@/lib/supabase/server";

export interface Notice {
  id: string;
  title: string;
  body: string;
  imageUrls: string[];
  startAt: string | null;
  endAt: string | null;
  priority: number;
  isPinned: boolean;
  isPopup: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface NoticeInput {
  title: string;
  body: string;
  imageUrls: string[];
  startAt: string | null;
  endAt: string | null;
  priority: number;
  isPinned: boolean;
  isPopup: boolean;
}

interface NoticeRow {
  id: string;
  title: string;
  body: string;
  image_urls: string[];
  start_at: string | null;
  end_at: string | null;
  priority: number;
  is_pinned: boolean;
  is_popup: boolean;
  created_at: string;
  updated_at: string;
}

function mapNotice(row: NoticeRow): Notice {
  return {
    id: row.id,
    title: row.title,
    body: row.body,
    imageUrls: row.image_urls,
    startAt: row.start_at,
    endAt: row.end_at,
    priority: row.priority,
    isPinned: row.is_pinned,
    isPopup: row.is_popup,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function toRow(input: NoticeInput) {
  return {
    title: input.title,
    body: input.body,
    image_urls: input.imageUrls,
    start_at: input.startAt,
    end_at: input.endAt,
    priority: input.priority,
    is_pinned: input.isPinned,
    is_popup: input.isPopup,
  };
}

// 관리자 목록: 고정 우선 → 우선순위 내림차순 → 최신순
export async function listNotices(): Promise<Notice[]> {
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase
    .from("notices")
    .select("*")
    .order("is_pinned", { ascending: false })
    .order("priority", { ascending: false })
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data as NoticeRow[]).map(mapNotice);
}

// 매니저 화면용: 게시기간이 현재 유효한 공지만
export async function listActiveNotices(): Promise<Notice[]> {
  const supabase = createServerSupabaseClient();
  const nowIso = new Date().toISOString();
  const { data, error } = await supabase
    .from("notices")
    .select("*")
    .or(`start_at.is.null,start_at.lte.${nowIso}`)
    .or(`end_at.is.null,end_at.gte.${nowIso}`)
    .order("is_pinned", { ascending: false })
    .order("priority", { ascending: false })
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data as NoticeRow[]).map(mapNotice);
}

// 매니저 로그인 직후 팝업으로 띄울 공지: is_popup=true이고 게시기간이 유효한 것 중 최우선 1건
export async function getActivePopupNotice(): Promise<Notice | null> {
  const supabase = createServerSupabaseClient();
  const nowIso = new Date().toISOString();
  const { data, error } = await supabase
    .from("notices")
    .select("*")
    .eq("is_popup", true)
    .or(`start_at.is.null,start_at.lte.${nowIso}`)
    .or(`end_at.is.null,end_at.gte.${nowIso}`)
    .order("is_pinned", { ascending: false })
    .order("priority", { ascending: false })
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (error) throw error;
  return data ? mapNotice(data as NoticeRow) : null;
}

export async function getNotice(id: string): Promise<Notice | null> {
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase.from("notices").select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  return data ? mapNotice(data as NoticeRow) : null;
}

export async function createNotice(input: NoticeInput): Promise<Notice> {
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase.from("notices").insert(toRow(input)).select().single();
  if (error) throw error;
  return mapNotice(data as NoticeRow);
}

export async function updateNotice(id: string, input: NoticeInput): Promise<Notice> {
  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase
    .from("notices")
    .update({ ...toRow(input), updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return mapNotice(data as NoticeRow);
}

export async function deleteNotice(id: string): Promise<void> {
  const supabase = createServerSupabaseClient();
  const { error } = await supabase.from("notices").delete().eq("id", id);
  if (error) throw error;
}
