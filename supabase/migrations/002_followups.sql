-- 002: one follow-up flow instead of separate leads + tasks (safe to run more than once)
-- Each lead and tender carries its own "next step" and date; finishing one is logged as 'done'.

alter table public.leads add column if not exists next_step text check (char_length(next_step) <= 300);
alter table public.tenders add column if not exists next_step text check (char_length(next_step) <= 300);
alter table public.tenders add column if not exists next_step_on date;
create index if not exists tenders_next_step_idx on public.tenders (next_step_on);

alter table public.lead_activity drop constraint if exists lead_activity_kind_check;
alter table public.lead_activity add constraint lead_activity_kind_check
  check (kind in ('note', 'status', 'call', 'email', 'whatsapp', 'meeting', 'done'));

-- the public website still may only add a plain new lead (no next step either)
drop policy if exists site_insert on public.leads;
create policy site_insert on public.leads for insert to anon
  with check (status = 'new' and source = 'form' and value_kes is null and next_follow_up is null
              and notes is null and next_step is null);
