-- Vivanet admin database (full setup for a new project; existing projects: run supabase/migrations/*.sql)
-- Paste this whole file into Supabase → SQL Editor → New query → Run. Safe to run again.
--
-- Who can do what (Row Level Security):
--   * The public website (anon key) can only INSERT new leads and visit events. It can never read anything back.
--   * Only people listed in public.admins (by login email) can read and change data.
--   * The weekly tender job uses the service_role key (kept in a GitHub secret) and bypasses these rules.

create extension if not exists pgcrypto;

-- ── Admins ──────────────────────────────────────────────────────────────
create table if not exists public.admins (
  email text primary key,
  added_at timestamptz not null default now()
);

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where lower(email) = lower(auth.jwt() ->> 'email'));
$$;

-- ── Leads (people who reached out) ─────────────────────────────────────
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 120),
  organisation text check (char_length(organisation) <= 160),
  email text check (char_length(email) <= 160),
  phone text check (char_length(phone) <= 40),
  service text check (char_length(service) <= 80),
  message text check (char_length(message) <= 4000),
  source text not null default 'form' check (source in ('form', 'whatsapp', 'call', 'email', 'referral', 'tender', 'manual')),
  page text check (char_length(page) <= 200),
  status text not null default 'new' check (status in ('new', 'contacted', 'site_visit', 'quoted', 'won', 'lost')),
  value_kes numeric check (value_kes >= 0),
  next_follow_up date,
  next_step text check (char_length(next_step) <= 300),
  notes text
);
create index if not exists leads_created_idx on public.leads (created_at desc);
create index if not exists leads_follow_up_idx on public.leads (next_follow_up);

create table if not exists public.lead_activity (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads (id) on delete cascade,
  created_at timestamptz not null default now(),
  kind text not null default 'note' check (kind in ('note', 'status', 'call', 'email', 'whatsapp', 'meeting', 'done')),
  body text not null check (char_length(body) <= 4000)
);
create index if not exists lead_activity_lead_idx on public.lead_activity (lead_id, created_at desc);

-- ── Tenders and funding (filled weekly by the report job) ───────────────
create table if not exists public.tenders (
  id text primary key,                      -- stable key from buyer + requirement
  kind text not null default 'tender' check (kind in ('tender', 'funding', 'prequalification')),
  section text,
  buyer text not null,
  title text not null,
  reference text,
  posted text,                              -- as written in the report ("10 Nov 2026" / "not confirmed")
  closes text,
  closes_on date,                           -- parsed date, for sorting and "closing soon"
  fit text,
  link text,
  first_seen date not null default current_date,
  last_seen date not null default current_date,
  status text not null default 'new' check (status in ('new', 'reviewing', 'applying', 'submitted', 'won', 'lost', 'skipped')),
  next_step text check (char_length(next_step) <= 300),
  next_step_on date,
  notes text,
  updated_at timestamptz not null default now()
);
create index if not exists tenders_closes_idx on public.tenders (closes_on);
create index if not exists tenders_seen_idx on public.tenders (last_seen desc);

-- ── Tasks ───────────────────────────────────────────────────────────────
create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  title text not null check (char_length(title) between 1 and 300),
  due date,
  priority text not null default 'normal' check (priority in ('low', 'normal', 'high')),
  done boolean not null default false,
  done_at timestamptz,
  lead_id uuid references public.leads (id) on delete set null,
  tender_id text references public.tenders (id) on delete set null
);
create index if not exists tasks_due_idx on public.tasks (due);

-- ── Website events (anonymous: no names, no IP addresses) ───────────────
create table if not exists public.events (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  type text not null check (type in ('pageview', 'click')),
  path text not null check (char_length(path) <= 200),
  label text check (char_length(label) <= 80),     -- for clicks: call / whatsapp / directions / survey / email
  referrer text check (char_length(referrer) <= 200),
  session text check (char_length(session) <= 40), -- random id per browser tab, not linked to a person
  device text check (device in ('mobile', 'tablet', 'desktop'))
);
create index if not exists events_created_idx on public.events (created_at desc);

-- keep updated_at fresh
create or replace function public.touch() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;
drop trigger if exists leads_touch on public.leads;
create trigger leads_touch before update on public.leads for each row execute function public.touch();
drop trigger if exists tenders_touch on public.tenders;
create trigger tenders_touch before update on public.tenders for each row execute function public.touch();

-- a tender is first seen in the report it first appears in (not on the day it was synced)
create or replace function public.tender_first_seen() returns trigger language plpgsql as $$
begin new.first_seen = least(new.first_seen, new.last_seen); return new; end $$;
drop trigger if exists tenders_first_seen on public.tenders;
create trigger tenders_first_seen before insert on public.tenders for each row execute function public.tender_first_seen();

-- ── Row Level Security ──────────────────────────────────────────────────
alter table public.admins enable row level security;
alter table public.leads enable row level security;
alter table public.lead_activity enable row level security;
alter table public.tenders enable row level security;
alter table public.tasks enable row level security;
alter table public.events enable row level security;

do $$
declare t text;
begin
  foreach t in array array['leads', 'lead_activity', 'tenders', 'tasks', 'events'] loop
    execute format('drop policy if exists admin_all on public.%I', t);
    execute format('create policy admin_all on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;

drop policy if exists admin_read on public.admins;
create policy admin_read on public.admins for select to authenticated using (public.is_admin());

-- the public website may only add a brand-new lead from the survey form
drop policy if exists site_insert on public.leads;
create policy site_insert on public.leads for insert to anon
  with check (status = 'new' and source = 'form' and value_kes is null and next_follow_up is null and notes is null and next_step is null);

-- …and anonymous visit / click events
drop policy if exists site_insert on public.events;
create policy site_insert on public.events for insert to anon with check (true);

-- start from no access, then grant only what each role needs
revoke all on public.admins, public.leads, public.lead_activity, public.tenders, public.tasks, public.events from anon, authenticated;
grant usage on schema public to anon, authenticated, service_role;
grant all on public.admins, public.leads, public.lead_activity, public.tenders, public.tasks, public.events to service_role;
grant insert on public.leads, public.events to anon;
grant select, insert, update, delete on public.leads, public.lead_activity, public.tenders, public.tasks, public.events to authenticated;
grant select on public.admins to authenticated;

-- ── Your admin login ────────────────────────────────────────────────────
-- Replace with the email you use to log in (create that user in Authentication → Users → Add user).
insert into public.admins (email) values ('hellenalianya@gmail.com') on conflict do nothing;

-- Tailored proposals (also in migrations/003_proposals.sql)

alter table public.tenders add column if not exists proposal_path text check (char_length(proposal_path) <= 300);
alter table public.tenders add column if not exists proposal_summary text check (char_length(proposal_summary) <= 1000);

insert into storage.buckets (id, name, public)
values ('proposals', 'proposals', false)
on conflict (id) do nothing;

drop policy if exists "admins read proposals" on storage.objects;
create policy "admins read proposals" on storage.objects
  for select to authenticated
  using (bucket_id = 'proposals' and public.is_admin());
