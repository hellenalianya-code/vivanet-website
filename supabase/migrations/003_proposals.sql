-- 003: tailored proposal drafts written by the weekly research (safe to run more than once)
-- The weekly job uploads each Word draft to the private "proposals" storage bucket and links it
-- to its tender. Only admins can download them; the public website cannot see them at all.

alter table public.tenders add column if not exists proposal_path text check (char_length(proposal_path) <= 300);
alter table public.tenders add column if not exists proposal_summary text check (char_length(proposal_summary) <= 1000);

insert into storage.buckets (id, name, public)
values ('proposals', 'proposals', false)
on conflict (id) do nothing;

drop policy if exists "admins read proposals" on storage.objects;
create policy "admins read proposals" on storage.objects
  for select to authenticated
  using (bucket_id = 'proposals' and public.is_admin());
