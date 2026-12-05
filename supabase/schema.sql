create extension if not exists pgcrypto;
create table public.orders (
  id uuid primary key default gen_random_uuid(),
  order_code text unique not null default ('ORD-' || upper(substr(gen_random_uuid()::text, 1, 8))),
  created_at timestamptz not null default now(),
  slug text unique not null check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and length(slug) <= 64 and slug not in ('order','orders','admin','api')),
  theme text not null check (theme in ('pasangan','sahabat')),
  recipient_name text not null, sender_name text not null,
  pin text not null check (pin ~ '^\d{4}$'),
  wa_number text not null check (wa_number ~ '^628[0-9]{7,12}$'),
  cards jsonb not null, song_title text not null, audio_url text not null default '',
  payer_name text not null, payment_amount integer not null check (payment_amount > 0 and payment_amount <= 100000000),
  payment_verified boolean not null default false, receipt_url text not null,
  status text not null default 'pending' check (status in ('pending','published','archived')),
  check (status <> 'published' or payment_verified)
);
alter table public.orders enable row level security;
-- API server checks the designated operator; anonymous clients cannot read PINs, letters, or receipts.
revoke all on public.orders from anon, authenticated;
create view public.operator_revenue_summary with (security_invoker = true) as
select count(*) filter (where payment_verified) as total_paid_customers,
coalesce(sum(payment_amount) filter (where payment_verified),0) as total_revenue_idr,
count(*) filter (where not payment_verified and status = 'pending') as pending_verification_count,
count(*) filter (where status = 'published') as published_urls_count from public.orders;
revoke all on public.operator_revenue_summary from anon, authenticated;
create function public.slug_available(candidate text) returns boolean language sql security definer set search_path = public as $$
 select candidate not in ('admin','order','orders','api') and not exists(select 1 from orders where slug = candidate);
$$;
revoke execute on function public.slug_available(text) from public;
grant execute on function public.slug_available(text) to service_role;
create table public.pin_attempts (key text primary key, attempts integer not null, started_at timestamptz not null);
alter table public.pin_attempts enable row level security;
revoke all on public.pin_attempts from anon, authenticated;
create function public.allow_pin_attempt(attempt_key text) returns boolean language plpgsql security definer set search_path = public as $$
declare n integer;
begin
 insert into pin_attempts values (attempt_key,1,now()) on conflict (key) do update set
 attempts = case when pin_attempts.started_at < now() - interval '10 minutes' then 1 else pin_attempts.attempts + 1 end,
 started_at = case when pin_attempts.started_at < now() - interval '10 minutes' then now() else pin_attempts.started_at end
 returning attempts into n;
 return n <= 10;
end; $$;
revoke execute on function public.allow_pin_attempt(text) from public;
grant execute on function public.allow_pin_attempt(text) to service_role;

create table public.pricing_settings (
  id integer primary key check (id = 1),
  price integer not null check (price > 0 and price <= 100000000),
  anchor_price integer check (anchor_price is null or (anchor_price >= price and anchor_price <= 100000000))
);
insert into public.pricing_settings values (1, 49000, 199000);
alter table public.pricing_settings enable row level security;
revoke all on public.pricing_settings from anon, authenticated;
grant select, update on public.pricing_settings to service_role;
