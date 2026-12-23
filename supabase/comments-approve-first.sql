-- Run in Supabase > SQL Editor. Makes new comments wait for approval, and limits their size.

-- 1. Size limits, enforced by the database itself
alter table public.comments
  add constraint comments_name_len check (char_length(name) between 1 and 60),
  add constraint comments_body_len check (char_length(body) between 2 and 2000);

-- 2. Visitors may only insert comments that are NOT approved yet
drop policy if exists "Anyone can submit a comment" on public.comments;

create policy "Anyone can submit a comment"
  on public.comments
  for insert
  to anon, authenticated
  with check (approved = false);
