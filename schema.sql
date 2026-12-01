-- Run this entire file in Supabase SQL Editor.
create table if not exists public.vehicles (
 id uuid primary key default gen_random_uuid(),
 stock_number text not null unique,
 vin text not null unique,
 year integer,
 make text,
 model text,
 mileage integer,
 acquisition_cost numeric(12,2) not null default 0,
 status text not null default 'In Recon' check (status in ('In Recon','Ready for Auction','At Auction','Sold','Hold')),
 auction_location text,
 auction_date date,
 lane text,
 lot text,
 sale_price numeric(12,2),
 auction_fees numeric(12,2) not null default 0,
 transportation_cost numeric(12,2) not null default 0,
 other_selling_costs numeric(12,2) not null default 0,
 notes text,
 created_at timestamptz not null default now(),
 created_by uuid references auth.users(id)
);
create table if not exists public.recon_items (
 id uuid primary key default gen_random_uuid(),
 vehicle_id uuid not null references public.vehicles(id) on delete cascade,
 category text not null,
 description text,
 vendor text,
 cost numeric(12,2) not null default 0,
 status text not null default 'Completed' check (status in ('Pending','In Progress','Completed')),
 completed_at date,
 created_at timestamptz not null default now(),
 created_by uuid references auth.users(id)
);
alter table public.vehicles enable row level security;
alter table public.recon_items enable row level security;
drop policy if exists "Authenticated staff can view vehicles" on public.vehicles;
create policy "Authenticated staff can view vehicles" on public.vehicles for select to authenticated using (true);
drop policy if exists "Authenticated staff can add vehicles" on public.vehicles;
create policy "Authenticated staff can add vehicles" on public.vehicles for insert to authenticated with check (true);
drop policy if exists "Authenticated staff can update vehicles" on public.vehicles;
create policy "Authenticated staff can update vehicles" on public.vehicles for update to authenticated using (true) with check (true);
drop policy if exists "Authenticated staff can delete vehicles" on public.vehicles;
create policy "Authenticated staff can delete vehicles" on public.vehicles for delete to authenticated using (true);
drop policy if exists "Authenticated staff can view recon" on public.recon_items;
create policy "Authenticated staff can view recon" on public.recon_items for select to authenticated using (true);
drop policy if exists "Authenticated staff can add recon" on public.recon_items;
create policy "Authenticated staff can add recon" on public.recon_items for insert to authenticated with check (true);
drop policy if exists "Authenticated staff can update recon" on public.recon_items;
create policy "Authenticated staff can update recon" on public.recon_items for update to authenticated using (true) with check (true);
drop policy if exists "Authenticated staff can delete recon" on public.recon_items;
create policy "Authenticated staff can delete recon" on public.recon_items for delete to authenticated using (true);
-- Profit calculation can be added after sale/fee fields are populated.
