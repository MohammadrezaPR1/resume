-- ============================================================
-- Resume Portfolio Schema + RLS + Storage Bucket (Supabase)
-- Run this script first in Supabase Dashboard -> SQL Editor
-- ============================================================

-- 1. Site Profile (Singleton row id = 1)
create table if not exists public.site_profile (
  id int primary key default 1 check (id = 1),
  full_name_en text not null default '',
  full_name_fa text not null default '',
  role_en text not null default '',
  role_fa text not null default '',
  availability_en text not null default '',
  availability_fa text not null default '',
  hero_bio_en text not null default '',
  hero_bio_fa text not null default '',
  about_p1_en text not null default '',
  about_p1_fa text not null default '',
  about_p2_en text not null default '',
  about_p2_fa text not null default '',
  contact_intro_en text not null default '',
  contact_intro_fa text not null default '',
  email text not null default '',
  phone text not null default '',
  linkedin_url text not null default '',
  github_url text not null default '',
  updated_at timestamptz not null default now()
);

-- 2. About Pillars (Highlight cards)
create table if not exists public.about_pillars (
  id uuid primary key default gen_random_uuid(),
  title_en text not null,
  title_fa text not null,
  desc_en text not null,
  desc_fa text not null,
  icon_key text not null default 'brain',
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- 3. Education
create table if not exists public.education (
  id uuid primary key default gen_random_uuid(),
  period text not null default '',
  degree_en text not null,
  degree_fa text not null,
  institution_en text not null,
  institution_fa text not null,
  details_en text not null default '',
  details_fa text not null default '',
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- 4. Experiences
create table if not exists public.experiences (
  id uuid primary key default gen_random_uuid(),
  role_en text not null,
  role_fa text not null,
  company_en text not null,
  company_fa text not null,
  period text not null,
  bullets_en jsonb not null default '[]'::jsonb,
  bullets_fa jsonb not null default '[]'::jsonb,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- 5. Projects
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique,
  title_en text not null,
  title_fa text not null,
  category text not null default 'ai' check (category in ('ai', 'web')),
  category_label_en text not null default '',
  category_label_fa text not null default '',
  desc_en text not null default '',
  desc_fa text not null default '',
  tech text[] not null default '{}',
  images text[] not null default '{}',
  is_featured boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- 6. Skill Groups
create table if not exists public.skill_groups (
  id uuid primary key default gen_random_uuid(),
  title_en text not null,
  title_fa text not null,
  icon_key text not null default 'brain',
  skills text[] not null default '{}',
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- ============================================================
-- Grant Table Permissions to anon & authenticated roles
-- ============================================================
grant usage on schema public to anon, authenticated;

grant select on
  public.site_profile,
  public.about_pillars,
  public.education,
  public.experiences,
  public.projects,
  public.skill_groups
to anon;

grant select, insert, update, delete on
  public.site_profile,
  public.about_pillars,
  public.education,
  public.experiences,
  public.projects,
  public.skill_groups
to authenticated;

-- ============================================================
-- Enable Row Level Security (RLS)
-- ============================================================
alter table public.site_profile enable row level security;
alter table public.about_pillars enable row level security;
alter table public.education enable row level security;
alter table public.experiences enable row level security;
alter table public.projects enable row level security;
alter table public.skill_groups enable row level security;

-- Helper: Public read + Authenticated admin write for every table
do $$
declare
  tbl text;
begin
  foreach tbl in array array[
    'site_profile',
    'about_pillars',
    'education',
    'experiences',
    'projects',
    'skill_groups'
  ]
  loop
    execute format('drop policy if exists "Public read %1$s" on public.%1$s;', tbl);
    execute format('create policy "Public read %1$s" on public.%1$s for select using (true);', tbl);

    execute format('drop policy if exists "Admin insert %1$s" on public.%1$s;', tbl);
    execute format('create policy "Admin insert %1$s" on public.%1$s for insert to authenticated with check (true);', tbl);

    execute format('drop policy if exists "Admin update %1$s" on public.%1$s;', tbl);
    execute format('create policy "Admin update %1$s" on public.%1$s for update to authenticated using (true) with check (true);', tbl);

    execute format('drop policy if exists "Admin delete %1$s" on public.%1$s;', tbl);
    execute format('create policy "Admin delete %1$s" on public.%1$s for delete to authenticated using (true);', tbl);
  end loop;
end $$;

-- ============================================================
-- Storage Bucket for Project Screenshots
-- ============================================================
insert into storage.buckets (id, name, public)
values ('project-images', 'project-images', true)
on conflict (id) do nothing;

drop policy if exists "Public view project-images" on storage.objects;
create policy "Public view project-images"
  on storage.objects for select
  using (bucket_id = 'project-images');

drop policy if exists "Admin upload project-images" on storage.objects;
create policy "Admin upload project-images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'project-images');

drop policy if exists "Admin update project-images" on storage.objects;
create policy "Admin update project-images"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'project-images');

drop policy if exists "Admin delete project-images" on storage.objects;
create policy "Admin delete project-images"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'project-images');
