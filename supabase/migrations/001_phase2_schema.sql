-- DiskGaming Phase 2 schema. Apply in the Supabase SQL editor.
create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.inventory_items (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null check (category in ('Game','Hard Drive','Accessory','Service')),
  description text,
  price numeric(12,2) check (price is null or price >= 0),
  stock integer not null default 0 check (stock >= 0),
  available boolean not null default false,
  featured boolean not null default false,
  condition text,
  compatibility text,
  specs jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.inventory_images (
  id uuid primary key default gen_random_uuid(),
  item_id uuid not null references public.inventory_items(id) on delete cascade,
  storage_path text not null,
  alt_text text,
  created_at timestamptz not null default now()
);

create table if not exists public.promotions (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  item_id uuid references public.inventory_items(id) on delete cascade,
  discount_price numeric(12,2) check (discount_price is null or discount_price >= 0),
  starts_at timestamptz,
  ends_at timestamptz,
  active boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;
alter table public.inventory_items enable row level security;
alter table public.inventory_images enable row level security;
alter table public.promotions enable row level security;
alter table public.site_settings enable row level security;

-- Admin identity registry: bootstrap the first admin manually (instructions in README).
create policy "admins read own registry row" on public.admin_users
  for select to authenticated using (user_id = auth.uid());

create policy "admin full access inventory" on public.inventory_items
  for all to authenticated using (exists(select 1 from public.admin_users a where a.user_id=auth.uid()))
  with check (exists(select 1 from public.admin_users a where a.user_id=auth.uid()));
create policy "admin full access inventory images" on public.inventory_images
  for all to authenticated using (exists(select 1 from public.admin_users a where a.user_id=auth.uid()))
  with check (exists(select 1 from public.admin_users a where a.user_id=auth.uid()));
create policy "admin full access promotions" on public.promotions
  for all to authenticated using (exists(select 1 from public.admin_users a where a.user_id=auth.uid()))
  with check (exists(select 1 from public.admin_users a where a.user_id=auth.uid()));
create policy "admin full access settings" on public.site_settings
  for all to authenticated using (exists(select 1 from public.admin_users a where a.user_id=auth.uid()))
  with check (exists(select 1 from public.admin_users a where a.user_id=auth.uid()));

-- Public catalogue reads; no public writes.
create policy "public read inventory" on public.inventory_items
  for select to anon, authenticated using (true);
create policy "public read image metadata" on public.inventory_images
  for select to anon, authenticated using (true);
create policy "public read active promotions" on public.promotions
  for select to anon, authenticated using (active=true and (starts_at is null or starts_at<=now()) and (ends_at is null or ends_at>=now()));
create policy "public read settings" on public.site_settings
  for select to anon, authenticated using (true);

-- Storage bucket for catalogue images (create via Dashboard or API).
insert into storage.buckets (id,name,public) values ('diskgaming-images','diskgaming-images',true)
  on conflict (id) do nothing;
create policy "public read DiskGaming images" on storage.objects
  for select to anon, authenticated using (bucket_id='diskgaming-images');
create policy "admins upload DiskGaming images" on storage.objects
  for insert to authenticated with check (bucket_id='diskgaming-images' and exists(select 1 from public.admin_users a where a.user_id=auth.uid()));
create policy "admins update DiskGaming images" on storage.objects
  for update to authenticated using (bucket_id='diskgaming-images' and exists(select 1 from public.admin_users a where a.user_id=auth.uid()))
  with check (bucket_id='diskgaming-images' and exists(select 1 from public.admin_users a where a.user_id=auth.uid()));
create policy "admins delete DiskGaming images" on storage.objects
  for delete to authenticated using (bucket_id='diskgaming-images' and exists(select 1 from public.admin_users a where a.user_id=auth.uid()));
