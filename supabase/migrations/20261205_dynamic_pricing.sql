begin;
alter table public.orders drop constraint if exists orders_payment_amount_check;
alter table public.orders add constraint orders_payment_amount_check check (payment_amount > 0 and payment_amount <= 100000000);
alter table public.orders alter column payment_amount drop default;
create table if not exists public.pricing_settings (
  id integer primary key check (id = 1),
  price integer not null check (price > 0 and price <= 100000000),
  anchor_price integer check (anchor_price is null or (anchor_price >= price and anchor_price <= 100000000))
);
insert into public.pricing_settings values (1, 49000, 199000) on conflict (id) do nothing;
alter table public.pricing_settings enable row level security;
revoke all on public.pricing_settings from anon, authenticated;
grant select, update on public.pricing_settings to service_role;
commit;
