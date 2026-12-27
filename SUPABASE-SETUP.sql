-- Buttercream Club — cross-device content store
-- Run this once in your Supabase project (SQL editor). Then paste the project
-- URL + anon (publishable) key into assets/bc-sync.js to turn on cross-device sync.

create table if not exists public.site_content (
  key   text primary key,
  value jsonb,
  updated_at timestamptz default now()
);

alter table public.site_content enable row level security;

-- Public site needs to READ content; the admin console needs to UPSERT it.
-- These open policies are fine for non-sensitive shop content (prices, flavors,
-- hours). Keep anything private out of this table.
drop policy if exists bc_read on public.site_content;
create policy bc_read on public.site_content
  for select using (true);

drop policy if exists bc_write on public.site_content;
create policy bc_write on public.site_content
  for insert with check (true);

drop policy if exists bc_update on public.site_content;
create policy bc_update on public.site_content
  for update using (true) with check (true);
