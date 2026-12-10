-- Phase 4: physical product catalog (hard drives and accessories).
create table if not exists public.product_categories (
 id uuid primary key default gen_random_uuid(),
 name text not null unique,
 kind text not null check(kind in ('drive','accessory')),
 created_at timestamptz not null default now()
);
create table if not exists public.products (
 id uuid primary key default gen_random_uuid(),
 slug text not null unique,
 name text not null,
 kind text not null check(kind in ('drive','accessory')),
 category_id uuid references public.product_categories(id) on delete set null,
 description text,
 price_usd numeric(12,2) not null default 0 check(price_usd>=0),
 condition text not null check(condition in ('New','Used','Refurbished')),
 available boolean not null default false,
 stock_quantity integer not null default 0 check(stock_quantity>=0),
 compatibility text,
 specifications jsonb not null default '{}'::jsonb,
 photos jsonb not null default '[]'::jsonb,
 featured boolean not null default false,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
create table if not exists public.hard_drive_details (
 product_id uuid primary key references public.products(id) on delete cascade,
 capacity text not null,
 drive_type text not null check(drive_type in ('HDD','SSD')),
 included_games jsonb not null default '[]'::jsonb
);
alter table public.product_categories enable row level security;
alter table public.products enable row level security;
alter table public.hard_drive_details enable row level security;
create policy "public read product categories" on public.product_categories for select to anon,authenticated using(true);
create policy "admin manage product categories" on public.product_categories for all to authenticated
 using(exists(select 1 from public.admin_users a where a.user_id=auth.uid()))
 with check(exists(select 1 from public.admin_users a where a.user_id=auth.uid()));
create policy "public read products" on public.products for select to anon,authenticated using(true);
create policy "admin manage products" on public.products for all to authenticated
 using(exists(select 1 from public.admin_users a where a.user_id=auth.uid()))
 with check(exists(select 1 from public.admin_users a where a.user_id=auth.uid()));
create policy "public read drive details" on public.hard_drive_details for select to anon,authenticated using(true);
create policy "admin manage drive details" on public.hard_drive_details for all to authenticated
 using(exists(select 1 from public.admin_users a where a.user_id=auth.uid()))
 with check(exists(select 1 from public.admin_users a where a.user_id=auth.uid()));
