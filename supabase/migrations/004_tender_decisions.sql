-- 004: tender statuses are now just Deciding / Interested; "Not interested" deletes the tender
-- (safe to run more than once)

-- 1. statuses: deciding (default) or interested
alter table public.tenders drop constraint if exists tenders_status_check;
update public.tenders set status = 'deciding' where status in ('new', 'reviewing', 'skipped');
update public.tenders set status = 'interested' where status in ('applying', 'submitted', 'won', 'lost');
alter table public.tenders alter column status set default 'deciding';
alter table public.tenders add constraint tenders_status_check check (status in ('deciding', 'interested'));

-- 2. tenders marked "Not interested" are deleted, and remembered here so the weekly sync never adds them back
create table if not exists public.dismissed_tenders (
  id text primary key,
  buyer text,
  title text,
  dismissed_at timestamptz not null default now()
);
alter table public.dismissed_tenders enable row level security;
drop policy if exists admin_all on public.dismissed_tenders;
create policy admin_all on public.dismissed_tenders for all to authenticated using (public.is_admin()) with check (public.is_admin());
revoke all on public.dismissed_tenders from anon, authenticated;
grant select, insert, delete on public.dismissed_tenders to authenticated;
grant all on public.dismissed_tenders to service_role;

-- 3. one call that records the rejection and deletes the tender (admins only)
create or replace function public.dismiss_tender(tid text)
returns void
language plpgsql
security invoker
set search_path = public
as $$
begin
  if not public.is_admin() then
    raise exception 'Only admins can do this' using errcode = '42501';
  end if;
  insert into public.dismissed_tenders (id, buyer, title)
    select id, buyer, title from public.tenders where id = tid
    on conflict (id) do nothing;
  delete from public.tenders where id = tid;
end;
$$;
revoke all on function public.dismiss_tender(text) from public, anon;
grant execute on function public.dismiss_tender(text) to authenticated;

-- 4. admins may delete a dismissed tender's Word draft from storage
drop policy if exists "admins delete proposals" on storage.objects;
create policy "admins delete proposals" on storage.objects
  for delete to authenticated
  using (bucket_id = 'proposals' and public.is_admin());
