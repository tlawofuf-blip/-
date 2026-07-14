-- 링크허브 스키마
-- Supabase 프로젝트 생성 후, 좌측 메뉴 SQL Editor에서 이 파일 내용을 그대로 붙여넣고 실행하세요.
--
-- 서버(Next.js API 라우트)가 service_role 키로만 접근하고, 클라이언트가 anon 키로
-- 이 테이블에 직접 접근하는 경로는 만들지 않습니다. 그래서 RLS는 켜두되 별도 정책 없이
-- service_role 접근만 허용되는 상태(기본값)로 둡니다.

create extension if not exists "pgcrypto";

-- 판촉공지
create table if not exists notices (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  image_urls text[] not null default '{}',
  start_at timestamptz,
  end_at timestamptz,
  priority integer not null default 0,
  is_pinned boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 대시보드 링크 카드 (관리자 전용 등록)
create table if not exists links (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  url text not null,
  thumbnail_url text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 매니저 건의사항
create table if not exists suggestions (
  id uuid primary key default gen_random_uuid(),
  author_name text not null,
  content text not null,
  status text not null default '접수' check (status in ('접수', '처리중', '완료')),
  admin_reply text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table notices enable row level security;
alter table links enable row level security;
alter table suggestions enable row level security;

-- 공지 이미지 / 링크 썸네일용 스토리지 버킷 (공개 읽기, 업로드는 서버에서 service_role로만)
insert into storage.buckets (id, name, public)
values ('notice-images', 'notice-images', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('link-thumbnails', 'link-thumbnails', true)
on conflict (id) do nothing;
