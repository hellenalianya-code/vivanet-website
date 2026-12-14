-- 005: private software projects, shown only in the admin panel (safe to run more than once)
-- Project details live in this table and screenshots in the private "software" storage bucket,
-- so nothing about these projects is in the public website or its code.

create table if not exists public.software_projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]{2,60}$'),
  name text not null check (char_length(name) between 1 and 120),
  tagline text check (char_length(tagline) <= 200),
  status text not null default 'in_progress' check (status in ('idea', 'in_progress', 'pilot', 'live', 'paused')),
  summary text check (char_length(summary) <= 4000),
  features jsonb not null default '[]'::jsonb,
  live_url text check (char_length(live_url) <= 300),
  repo_url text check (char_length(repo_url) <= 300),
  notes text check (char_length(notes) <= 8000),
  sort int not null default 100,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.software_projects enable row level security;
drop policy if exists admin_all on public.software_projects;
create policy admin_all on public.software_projects for all to authenticated
  using (public.is_admin()) with check (public.is_admin());
-- this database starts every table with no access (see schema.sql), so grant it explicitly
revoke all on public.software_projects from anon, authenticated;
grant select, insert, update, delete on public.software_projects to authenticated;
grant all on public.software_projects to service_role;

-- screenshots: software/<project slug>/<file>
insert into storage.buckets (id, name, public)
values ('software', 'software', false)
on conflict (id) do nothing;

drop policy if exists "admins read software" on storage.objects;
create policy "admins read software" on storage.objects for select to authenticated
  using (bucket_id = 'software' and public.is_admin());
drop policy if exists "admins add software" on storage.objects;
create policy "admins add software" on storage.objects for insert to authenticated
  with check (bucket_id = 'software' and public.is_admin());
drop policy if exists "admins change software" on storage.objects;
create policy "admins change software" on storage.objects for update to authenticated
  using (bucket_id = 'software' and public.is_admin());
drop policy if exists "admins delete software" on storage.objects;
create policy "admins delete software" on storage.objects for delete to authenticated
  using (bucket_id = 'software' and public.is_admin());
