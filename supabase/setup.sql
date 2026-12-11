-- Run in Supabase Dashboard -> SQL Editor.
-- 1) Create the admin account first in Authentication -> Users (email + strong password).
-- 2) Copy that user's UUID and replace f181cc28-2ab0-4839-8eb1-1910cd74aaf1 below before running this script.

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.site_content (
  id integer primary key check (id = 1),
  content jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;
alter table public.site_content enable row level security;

-- Authenticated users can only check whether their own UUID is allow-listed.
drop policy if exists "admins can read own admin row" on public.admin_users;
create policy "admins can read own admin row" on public.admin_users
  for select to authenticated using (user_id = auth.uid());

-- Site content is public-readable; only allow-listed admins can modify it.
drop policy if exists "public can read site content" on public.site_content;
create policy "public can read site content" on public.site_content
  for select to anon, authenticated using (true);
drop policy if exists "admins can insert site content" on public.site_content;
create policy "admins can insert site content" on public.site_content
  for insert to authenticated with check (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));
drop policy if exists "admins can update site content" on public.site_content;
create policy "admins can update site content" on public.site_content
  for update to authenticated using (exists (select 1 from public.admin_users a where a.user_id = auth.uid()))
  with check (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

-- Public content row is created by the admin interface on first save, or insert it here.
-- Add the UUID of the account created in step 1:
insert into public.admin_users (user_id) values ('f181cc28-2ab0-4839-8eb1-1910cd74aaf1') on conflict do nothing;

-- Storage bucket for admin-uploaded images/files.
insert into storage.buckets (id, name, public, file_size_limit)
values ('site-assets', 'site-assets', true, 10485760)
on conflict (id) do update set public = true, file_size_limit = 10485760;

drop policy if exists "public can view site assets" on storage.objects;
create policy "public can view site assets" on storage.objects
  for select to anon, authenticated using (bucket_id = 'site-assets');
drop policy if exists "admins can upload site assets" on storage.objects;
create policy "admins can upload site assets" on storage.objects
  for insert to authenticated with check (
    bucket_id = 'site-assets' and exists (select 1 from public.admin_users a where a.user_id = auth.uid())
  );
drop policy if exists "admins can update site assets" on storage.objects;
create policy "admins can update site assets" on storage.objects
  for update to authenticated using (
    bucket_id = 'site-assets' and exists (select 1 from public.admin_users a where a.user_id = auth.uid())
  );
drop policy if exists "admins can delete site assets" on storage.objects;
create policy "admins can delete site assets" on storage.objects
  for delete to authenticated using (
    bucket_id = 'site-assets' and exists (select 1 from public.admin_users a where a.user_id = auth.uid())
  );

-- Explicit API privileges (RLS still restricts which rows can be read/changed).
grant select on public.site_content to anon, authenticated;
grant insert, update on public.site_content to authenticated;
grant select on public.admin_users to authenticated;
