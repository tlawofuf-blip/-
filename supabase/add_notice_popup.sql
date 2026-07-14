-- 판촉공지에 "로그인 팝업으로도 표시" 여부를 추가합니다.
-- Supabase SQL Editor에서 이 파일 내용을 그대로 붙여넣고 실행하세요.

alter table notices add column if not exists is_popup boolean not null default false;
