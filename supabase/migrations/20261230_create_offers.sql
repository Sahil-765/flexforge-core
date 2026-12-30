create extension if not exists pgcrypto;

create table if not exists public.offers (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  category text not null check (category in ('regular', 'festival')),
  discount_type text not null check (discount_type in ('percentage', 'fixed', 'benefit')),
  discount_value numeric,
  benefit_description text,
  start_at timestamptz not null,
  expires_at timestamptz not null,
  priority integer not null default 0,
  is_enabled boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint offers_expiry_after_start check (expires_at > start_at),
  constraint offers_discount_value_non_negative check (
    discount_value is null or discount_value >= 0
  ),
  constraint offers_percentage_max_100 check (
    discount_type <> 'percentage' or (discount_value is not null and discount_value > 0 and discount_value <= 100)
  ),
  constraint offers_fixed_positive check (
    discount_type <> 'fixed' or (discount_value is not null and discount_value > 0)
  ),
  constraint offers_benefit_description_required check (
    discount_type <> 'benefit' or (benefit_description is not null and length(trim(benefit_description)) > 0)
  )
);

create or replace function public.set_offers_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_offers_updated_at on public.offers;
create trigger trg_offers_updated_at
before update on public.offers
for each row
execute function public.set_offers_updated_at();

alter table public.offers enable row level security;

drop policy if exists "Public can read active offers" on public.offers;
create policy "Public can read active offers"
on public.offers
for select
to anon, public
using (
  is_enabled = true
  and now() >= start_at
  and now() < expires_at
);

drop policy if exists "Public cannot insert offers" on public.offers;
create policy "Public cannot insert offers"
on public.offers
for insert
to anon, public
with check (false);

drop policy if exists "Public cannot update offers" on public.offers;
create policy "Public cannot update offers"
on public.offers
for update
to anon, public
using (false)
with check (false);

drop policy if exists "Public cannot delete offers" on public.offers;
create policy "Public cannot delete offers"
on public.offers
for delete
to anon, public
using (false);

drop policy if exists "Admins can manage offers" on public.offers;
create policy "Admins can manage offers"
on public.offers
for all
to authenticated
using ((auth.jwt() ->> 'role') = 'admin')
with check ((auth.jwt() ->> 'role') = 'admin');

create index if not exists offers_active_window_idx
  on public.offers (is_enabled, start_at, expires_at);

create index if not exists offers_priority_expiry_idx
  on public.offers (priority desc, expires_at asc);

-- Extend existing leads (enquiries) table without altering/deleting existing rows
alter table public.leads
  add column if not exists offer_id uuid references public.offers(id) on delete set null;

create index if not exists leads_offer_id_idx on public.leads (offer_id);
