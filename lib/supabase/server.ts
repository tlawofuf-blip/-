import { createClient } from "@supabase/supabase-js";

/**
 * 서버 전용 Supabase 클라이언트입니다. service_role 키를 사용해 RLS를 우회하므로
 * API 라우트/서버 컴포넌트에서만 import 하세요. 클라이언트(브라우저) 번들에 절대 포함되면 안 됩니다.
 */
export function createServerSupabaseClient() {
  const url = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey) {
    throw new Error(
      "SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY 환경변수가 설정되지 않았습니다. .env.local을 확인하세요.",
    );
  }

  return createClient(url, serviceRoleKey, {
    auth: { persistSession: false },
    // Next.js가 fetch 응답을 캐싱해 관리자 화면에 최신 데이터가 반영되지 않는 문제를 막기 위해
    // Supabase 요청은 항상 캐시 없이(no-store) 보냅니다.
    global: {
      fetch: (input, init) => fetch(input, { ...init, cache: "no-store" }),
    },
  });
}
