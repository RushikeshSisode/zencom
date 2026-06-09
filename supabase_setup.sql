-- Run this SQL in your Supabase project's SQL Editor


create table if not exists public.registrations (
  id           uuid primary key default gen_random_uuid(),
  email        text not null,
  plan         text,
  billing_cycle text,
  site_name    text,
  created_at   timestamptz not null default now(),

  -- prevent duplicate emails per site
  constraint registrations_email_site_unique unique (email, site_name)
);

-- Enable Row Level Security
alter table public.registrations enable row level security;

-- Drop policies first so re-running never errors
drop policy if exists "Allow public inserts" on public.registrations;
drop policy if exists "Restrict reads" on public.registrations;

-- Allow anyone to INSERT (public registration form)
create policy "Allow public inserts" on public.registrations
  for insert to anon with check (true);

-- Only authenticated users / service role can SELECT
create policy "Restrict reads" on public.registrations
  for select to authenticated using (true);
