-- Bugbear's Bookshelf: database schema for Supabase (Postgres).
--
-- Run this in Supabase > SQL Editor on a fresh project.
-- Before running: replace you@example.com (it appears in several places) with the
-- same email you use for ADMIN_EMAIL.
--
-- Not included here: Auth settings. In Supabase > Authentication > Sign In / Providers,
-- turn OFF "Allow new users to sign up", then create your admin user by hand.

-- Tables ---------------------------------------------------------------------

create table public.posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text not null default '',
  body text not null default '',
  cover text not null default '/images/home.jpg',
  type text not null default 'Personal Reflection',
  tags text[] not null default '{}',
  featured boolean not null default false,
  published boolean not null default true,
  published_on date not null default current_date,
  spine_color text,
  book_width integer check (book_width between 30 and 160),
  book_height integer check (book_height between 150 and 500),
  created_at timestamptz not null default now()
);

create table public.comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 60),
  body text not null check (char_length(body) between 2 and 2000),
  approved boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.reading_list (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 200),
  author text not null default '' check (char_length(author) <= 120),
  status text not null default 'reading' check (status in ('reading', 'next', 'finished')),
  note text not null default '' check (char_length(note) <= 300),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Row Level Security ---------------------------------------------------------
-- The anon key is public, so these policies are what actually protect the data.

alter table public.posts enable row level security;
alter table public.comments enable row level security;
alter table public.reading_list enable row level security;

-- posts: the public reads published posts, only the admin writes
create policy "Public can read published posts" on public.posts
  for select to public using (published = true);
create policy "Admin can read all posts" on public.posts
  for select to authenticated using ((auth.jwt() ->> 'email') = 'you@example.com');
create policy "Admin can insert posts" on public.posts
  for insert to authenticated with check ((auth.jwt() ->> 'email') = 'you@example.com');
create policy "Admin can update posts" on public.posts
  for update to authenticated
  using ((auth.jwt() ->> 'email') = 'you@example.com')
  with check ((auth.jwt() ->> 'email') = 'you@example.com');
create policy "Admin can delete posts" on public.posts
  for delete to authenticated using ((auth.jwt() ->> 'email') = 'you@example.com');

-- reading_list: the public reads, only the admin writes
create policy "Public can read reading list" on public.reading_list
  for select to public using (true);
create policy "Admin can insert reading list" on public.reading_list
  for insert to authenticated with check ((auth.jwt() ->> 'email') = 'you@example.com');
create policy "Admin can update reading list" on public.reading_list
  for update to authenticated
  using ((auth.jwt() ->> 'email') = 'you@example.com')
  with check ((auth.jwt() ->> 'email') = 'you@example.com');
create policy "Admin can delete reading list" on public.reading_list
  for delete to authenticated using ((auth.jwt() ->> 'email') = 'you@example.com');

-- comments: anyone can submit one, but only as "not approved yet", and only on an existing post.
-- The public sees approved comments only. The admin approves, hides and deletes.
create policy "Anyone can submit a comment" on public.comments
  for insert to anon, authenticated
  with check (
    approved = false
    and exists (select 1 from public.posts p where p.id = comments.post_id)
  );
create policy "Public can read visible comments" on public.comments
  for select to public using (approved = true);
create policy "Admin can read all comments" on public.comments
  for select to authenticated using ((auth.jwt() ->> 'email') = 'you@example.com');
create policy "Admin can update comments" on public.comments
  for update to authenticated
  using ((auth.jwt() ->> 'email') = 'you@example.com')
  with check ((auth.jwt() ->> 'email') = 'you@example.com');
create policy "Admin can delete comments" on public.comments
  for delete to authenticated using ((auth.jwt() ->> 'email') = 'you@example.com');

-- Storage: public bucket for post cover images, only the admin uploads or deletes ------------

insert into storage.buckets (id, name, public)
values ('covers', 'covers', true)
on conflict (id) do nothing;

create policy "Admin can upload covers" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'covers' and (auth.jwt() ->> 'email') = 'you@example.com');
create policy "Admin can delete covers" on storage.objects
  for delete to authenticated
  using (bucket_id = 'covers' and (auth.jwt() ->> 'email') = 'you@example.com');
