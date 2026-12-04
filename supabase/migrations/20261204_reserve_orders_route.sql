-- Run on an existing database after checking that no customer owns the slug 'orders'.
begin;
alter table public.orders drop constraint orders_slug_check;
alter table public.orders add constraint orders_slug_check check (
  slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and length(slug) <= 64
  and slug not in ('order','orders','admin','api')
);
create or replace function public.slug_available(candidate text) returns boolean
language sql security definer set search_path = public as $$
 select candidate not in ('admin','order','orders','api') and not exists(select 1 from orders where slug = candidate);
$$;
commit;
