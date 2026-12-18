-- KalaSetu product ownership, verified-purchase ratings, and order access.
-- Set order_status to 'completed' only from a trusted backend or Supabase admin.

alter table public.orders
  add column if not exists customer_id uuid references auth.users (id),
  add column if not exists order_status text not null default 'pending';

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conrelid = 'public.orders'::regclass
      and conname = 'orders_order_status_check'
  ) then
    alter table public.orders
      add constraint orders_order_status_check
      check (order_status in ('pending', 'completed'));
  end if;
end;
$$;

alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

drop policy if exists "KalaSetu products are publicly readable" on public.products;
create policy "KalaSetu products are publicly readable"
  on public.products for select to anon, authenticated
  using (true);

drop policy if exists "KalaSetu artisans insert their own products" on public.products;
create policy "KalaSetu artisans insert their own products"
  on public.products for insert to authenticated
  with check (
    artisan_id::text = (select auth.uid())::text
    and (select auth.jwt() -> 'user_metadata' ->> 'role') = 'artisan'
  );

drop policy if exists "KalaSetu product insert owner restriction" on public.products;
create policy "KalaSetu product insert owner restriction"
  on public.products as restrictive for insert to authenticated
  with check (
    artisan_id::text = (select auth.uid())::text
    and (select auth.jwt() -> 'user_metadata' ->> 'role') = 'artisan'
  );

drop policy if exists "KalaSetu product delete requests" on public.products;
create policy "KalaSetu product delete requests"
  on public.products for delete to authenticated
  using (true);

drop policy if exists "KalaSetu product delete owner restriction" on public.products;
create policy "KalaSetu product delete owner restriction"
  on public.products as restrictive for delete to authenticated
  using (
    artisan_id::text = (select auth.uid())::text
    and (select auth.jwt() -> 'user_metadata' ->> 'role') = 'artisan'
  );

drop policy if exists "KalaSetu customers read their own orders" on public.orders;
create policy "KalaSetu customers read their own orders"
  on public.orders for select to authenticated
  using (customer_id = (select auth.uid()));

drop policy if exists "KalaSetu customers are limited to their own orders" on public.orders;
create policy "KalaSetu customers are limited to their own orders"
  on public.orders as restrictive for select to authenticated
  using (customer_id = (select auth.uid()));

drop policy if exists "KalaSetu customers create pending orders" on public.orders;
create policy "KalaSetu customers create pending orders"
  on public.orders for insert to authenticated
  with check (customer_id = (select auth.uid()) and order_status = 'pending');

drop policy if exists "KalaSetu order insert restriction" on public.orders;
create policy "KalaSetu order insert restriction"
  on public.orders as restrictive for insert to authenticated
  with check (customer_id = (select auth.uid()) and order_status = 'pending');

drop policy if exists "KalaSetu customers can only update pending orders" on public.orders;
create policy "KalaSetu customers can only update pending orders"
  on public.orders for update to authenticated
  using (customer_id = (select auth.uid()) and order_status = 'pending')
  with check (customer_id = (select auth.uid()) and order_status = 'pending');

drop policy if exists "KalaSetu order update owner restriction" on public.orders;
create policy "KalaSetu order update owner restriction"
  on public.orders as restrictive for update to authenticated
  using (customer_id = (select auth.uid()) and order_status = 'pending')
  with check (customer_id = (select auth.uid()) and order_status = 'pending');

drop policy if exists "KalaSetu customers delete pending orders" on public.orders;
create policy "KalaSetu customers delete pending orders"
  on public.orders for delete to authenticated
  using (customer_id = (select auth.uid()) and order_status = 'pending');

drop policy if exists "KalaSetu order delete owner restriction" on public.orders;
create policy "KalaSetu order delete owner restriction"
  on public.orders as restrictive for delete to authenticated
  using (customer_id = (select auth.uid()) and order_status = 'pending');

drop policy if exists "KalaSetu order item visibility" on public.order_items;
create policy "KalaSetu order item visibility"
  on public.order_items for select to authenticated
  using (
    exists (
      select 1 from public.orders o
      where o.id = order_items.order_id
        and o.customer_id = (select auth.uid())
    )
    or exists (
      select 1 from public.products p
      where p.id = order_items.product_id
        and p.artisan_id::text = (select auth.uid())::text
    )
  );

drop policy if exists "KalaSetu order item visibility restriction" on public.order_items;
create policy "KalaSetu order item visibility restriction"
  on public.order_items as restrictive for select to authenticated
  using (
    exists (
      select 1 from public.orders o
      where o.id = order_items.order_id
        and o.customer_id = (select auth.uid())
    )
    or exists (
      select 1 from public.products p
      where p.id = order_items.product_id
        and p.artisan_id::text = (select auth.uid())::text
    )
  );

drop policy if exists "KalaSetu customers add items to pending orders" on public.order_items;
create policy "KalaSetu customers add items to pending orders"
  on public.order_items for insert to authenticated
  with check (
    exists (
      select 1 from public.orders o
      where o.id = order_items.order_id
        and o.customer_id = (select auth.uid())
        and o.order_status = 'pending'
    )
  );

drop policy if exists "KalaSetu order item insert restriction" on public.order_items;
create policy "KalaSetu order item insert restriction"
  on public.order_items as restrictive for insert to authenticated
  with check (
    exists (
      select 1 from public.orders o
      where o.id = order_items.order_id
        and o.customer_id = (select auth.uid())
        and o.order_status = 'pending'
    )
  );

drop policy if exists "KalaSetu customers update pending order items" on public.order_items;
create policy "KalaSetu customers update pending order items"
  on public.order_items for update to authenticated
  using (
    exists (
      select 1 from public.orders o
      where o.id = order_items.order_id
        and o.customer_id = (select auth.uid())
        and o.order_status = 'pending'
    )
  )
  with check (
    exists (
      select 1 from public.orders o
      where o.id = order_items.order_id
        and o.customer_id = (select auth.uid())
        and o.order_status = 'pending'
    )
  );

drop policy if exists "KalaSetu order item update restriction" on public.order_items;
create policy "KalaSetu order item update restriction"
  on public.order_items as restrictive for update to authenticated
  using (
    exists (
      select 1 from public.orders o
      where o.id = order_items.order_id
        and o.customer_id = (select auth.uid())
        and o.order_status = 'pending'
    )
  )
  with check (
    exists (
      select 1 from public.orders o
      where o.id = order_items.order_id
        and o.customer_id = (select auth.uid())
        and o.order_status = 'pending'
    )
  );

drop policy if exists "KalaSetu customers delete pending order items" on public.order_items;
create policy "KalaSetu customers delete pending order items"
  on public.order_items for delete to authenticated
  using (
    exists (
      select 1 from public.orders o
      where o.id = order_items.order_id
        and o.customer_id = (select auth.uid())
        and o.order_status = 'pending'
    )
  );

drop policy if exists "KalaSetu order item delete restriction" on public.order_items;
create policy "KalaSetu order item delete restriction"
  on public.order_items as restrictive for delete to authenticated
  using (
    exists (
      select 1 from public.orders o
      where o.id = order_items.order_id
        and o.customer_id = (select auth.uid())
        and o.order_status = 'pending'
    )
  );

drop function if exists public.has_completed_purchase(uuid);

create or replace function public.has_completed_purchase(p_product_id text)
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1
    from public.orders o
    join public.order_items oi on oi.order_id = o.id
    where o.customer_id = (select auth.uid())
      and o.order_status = 'completed'
      and oi.product_id::text = p_product_id
  );
$$;

revoke all on function public.has_completed_purchase(text) from public;
grant execute on function public.has_completed_purchase(text) to authenticated;

do $$
declare
  product_id_type text;
begin
  select format_type(attribute.atttypid, attribute.atttypmod)
  into product_id_type
  from pg_attribute attribute
  where attribute.attrelid = 'public.products'::regclass
    and attribute.attname = 'id'
    and not attribute.attisdropped;

  if product_id_type is null then
    raise exception 'Could not determine public.products.id type';
  end if;

  execute format(
    'create table if not exists public.product_reviews (
      id uuid primary key default gen_random_uuid(),
      product_id %s not null references public.products (id) on delete cascade,
      customer_id uuid not null references auth.users (id) on delete cascade,
      rating smallint not null check (rating between 1 and 5),
      comment text check (comment is null or char_length(comment) <= 1000),
      created_at timestamptz not null default now(),
      unique (customer_id, product_id)
    )',
    product_id_type
  );
end;
$$;

create or replace view public.product_rating_summaries as
  select
    product_id,
    round(avg(rating)::numeric, 1) as average_rating,
    count(*)::integer as review_count
  from public.product_reviews
  group by product_id;

revoke all on public.product_rating_summaries from public;
grant select on public.product_rating_summaries to anon, authenticated;

drop function if exists public.get_my_product_review(text);
create function public.get_my_product_review(p_product_id text)
returns table (rating smallint, comment text)
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select review.rating, review.comment
  from public.product_reviews review
  where review.product_id::text = p_product_id
  and review.customer_id = (select auth.uid())
  limit 1;
$$;

revoke all on function public.get_my_product_review(text) from public;
grant execute on function public.get_my_product_review(text) to authenticated;

drop function if exists public.save_product_review(text, smallint, text);
create function public.save_product_review(
  p_product_id text,
  p_rating smallint,
  p_comment text default null
)
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  if auth.uid() is null then
    raise exception 'Sign in before submitting a review';
  end if;
  if p_rating is null or p_rating < 1 or p_rating > 5 then
    raise exception 'Rating must be between 1 and 5';
  end if;
  if p_comment is not null and char_length(p_comment) > 1000 then
    raise exception 'Review comment must be 1000 characters or fewer';
  end if;
  if not public.has_completed_purchase(p_product_id) then
    raise exception 'A completed purchase is required to review this product';
  end if;

  insert into public.product_reviews (product_id, customer_id, rating, comment)
  select product.id, (select auth.uid()), p_rating, nullif(btrim(p_comment), '')
  from public.products product
  where product.id::text = p_product_id
  on conflict (customer_id, product_id)
  do update set
    rating = excluded.rating,
    comment = excluded.comment;

  if not found then
    raise exception 'Product not found';
  end if;
end;
$$;

revoke all on function public.save_product_review(text, smallint, text) from public;
grant execute on function public.save_product_review(text, smallint, text) to authenticated;

alter table public.product_reviews enable row level security;
revoke select on public.product_reviews from anon, authenticated;
grant select (product_id, rating, comment, created_at) on public.product_reviews to anon, authenticated;
grant insert, update, delete on public.product_reviews to authenticated;

drop policy if exists "KalaSetu reviews are publicly readable" on public.product_reviews;
drop policy if exists "KalaSetu review select restriction" on public.product_reviews;
drop policy if exists "KalaSetu customers read their own reviews" on public.product_reviews;
create policy "KalaSetu reviews are publicly readable"
  on public.product_reviews for select to anon, authenticated
  using (true);

drop policy if exists "KalaSetu customers submit verified reviews" on public.product_reviews;
create policy "KalaSetu customers submit verified reviews"
  on public.product_reviews for insert to authenticated
  with check (
    customer_id = (select auth.uid())
    and public.has_completed_purchase(product_id::text)
  );

drop policy if exists "KalaSetu review insert restriction" on public.product_reviews;
create policy "KalaSetu review insert restriction"
  on public.product_reviews as restrictive for insert to authenticated
  with check (
    customer_id = (select auth.uid())
    and public.has_completed_purchase(product_id::text)
  );

drop policy if exists "KalaSetu customers update their verified reviews" on public.product_reviews;
create policy "KalaSetu customers update their verified reviews"
  on public.product_reviews for update to authenticated
  using (
    customer_id = (select auth.uid())
    and public.has_completed_purchase(product_id::text)
  )
  with check (
    customer_id = (select auth.uid())
    and public.has_completed_purchase(product_id::text)
  );

drop policy if exists "KalaSetu review update restriction" on public.product_reviews;
create policy "KalaSetu review update restriction"
  on public.product_reviews as restrictive for update to authenticated
  using (
    customer_id = (select auth.uid())
    and public.has_completed_purchase(product_id::text)
  )
  with check (
    customer_id = (select auth.uid())
    and public.has_completed_purchase(product_id::text)
  );

drop policy if exists "KalaSetu customers delete their verified reviews" on public.product_reviews;
create policy "KalaSetu customers delete their verified reviews"
  on public.product_reviews for delete to authenticated
  using (
    customer_id = (select auth.uid())
    and public.has_completed_purchase(product_id::text)
  );

drop policy if exists "KalaSetu review delete restriction" on public.product_reviews;
create policy "KalaSetu review delete restriction"
  on public.product_reviews as restrictive for delete to authenticated
  using (
    customer_id = (select auth.uid())
    and public.has_completed_purchase(product_id::text)
  );
