-- Phase 3: structured game catalogue and requirements.
create table if not exists public.games (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  description text,
  genre text,
  platform text not null default 'PC',
  size_gb numeric(8,2) not null default 0 check (size_gb >= 0),
  price_usd numeric(12,2) not null default 0 check (price_usd >= 0),
  available boolean not null default false,
  pc_level text check (pc_level in ('Low-end','Mid-range','High-end')),
  release_year integer,
  multiplayer text check (multiplayer in ('Single-player','Multiplayer')),
  minimum_cpu text,
  minimum_ram text,
  minimum_gpu text,
  recommended_cpu text,
  recommended_ram text,
  recommended_gpu text,
  compatibility_notes text,
  cover_url text,
  screenshots jsonb not null default '[]'::jsonb,
  featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.games enable row level security;
create policy "public read games" on public.games for select to anon, authenticated using (true);
create policy "admin manage games" on public.games for all to authenticated
  using (exists(select 1 from public.admin_users a where a.user_id=auth.uid()))
  with check (exists(select 1 from public.admin_users a where a.user_id=auth.uid()));
