-- Flower Shop data model.
-- Apply this file to a dedicated Flower Shop Supabase project after reviewing it.
-- All catalog reads require an authenticated Discord-backed Supabase session.
-- Writes are intentionally server-only and must pass the Discord admin allowlist check.

create extension if not exists pgcrypto;

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  description text not null default '',
  theme_key text not null default 'crimson',
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.ranks (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.categories(id) on delete cascade,
  name text not null,
  slug text not null,
  price_amount numeric(12, 2) not null check (price_amount >= 0),
  currency_code char(3),
  icon_path text,
  short_description text not null default '',
  description text not null default '',
  perks jsonb not null default '[]'::jsonb check (jsonb_typeof(perks) = 'array'),
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (category_id, slug)
);

create table if not exists public.store_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists categories_set_updated_at on public.categories;
create trigger categories_set_updated_at
before update on public.categories
for each row execute function public.set_updated_at();

drop trigger if exists ranks_set_updated_at on public.ranks;
create trigger ranks_set_updated_at
before update on public.ranks
for each row execute function public.set_updated_at();

drop trigger if exists store_settings_set_updated_at on public.store_settings;
create trigger store_settings_set_updated_at
before update on public.store_settings
for each row execute function public.set_updated_at();

alter table public.categories enable row level security;
alter table public.ranks enable row level security;
alter table public.store_settings enable row level security;

drop policy if exists "Authenticated visitors can read active categories" on public.categories;
create policy "Authenticated visitors can read active categories"
on public.categories for select
to authenticated
using (is_active = true);

drop policy if exists "Authenticated visitors can read active ranks" on public.ranks;
create policy "Authenticated visitors can read active ranks"
on public.ranks for select
to authenticated
using (
  is_active = true
  and exists (
    select 1 from public.categories
    where categories.id = ranks.category_id
      and categories.is_active = true
  )
);

-- No client-side INSERT, UPDATE, or DELETE policies are granted.
-- Admin mutations go through server routes after checking the Discord user ID.
revoke all on public.categories, public.ranks, public.store_settings from anon, authenticated;
grant usage on schema public to authenticated;
grant select on public.categories, public.ranks to authenticated;
revoke all on public.store_settings from anon, authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'rank-icons',
  'rank-icons',
  false,
  5242880,
  array['image/png', 'image/jpeg', 'image/webp']
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Authenticated visitors can read rank icons" on storage.objects;
create policy "Authenticated visitors can read rank icons"
on storage.objects for select
to authenticated
using (
  bucket_id = 'rank-icons'
  and exists (
    select 1
    from public.ranks
    join public.categories on categories.id = ranks.category_id
    where ranks.icon_path = storage.objects.name
      and ranks.is_active = true
      and categories.is_active = true
  )
);

-- Atomic manual ordering. These functions are invoker-rights and callable only
-- by the server-side service role used after Discord admin verification.

create or replace function public.reorder_categories(p_ids uuid[])
returns void
language plpgsql
set search_path = ''
as $$
begin
  if p_ids is null then
    raise exception 'Category ID list is required';
  end if;

  if cardinality(p_ids) = 0 then
    return;
  end if;

  if (
    select count(*) from public.categories
    where id = any(p_ids)
  ) <> cardinality(p_ids) then
    raise exception 'Category IDs must be unique and belong to this store';
  end if;

  update public.categories as category
  set sort_order = array_position(p_ids, category.id) - 1
  where category.id = any(p_ids);
end;
$$;

create or replace function public.reorder_ranks(p_category_id uuid, p_ids uuid[])
returns void
language plpgsql
set search_path = ''
as $$
begin
  if p_category_id is null or p_ids is null then
    raise exception 'Category ID and rank ID list are required';
  end if;

  if cardinality(p_ids) = 0 then
    return;
  end if;

  if (
    select count(*) from public.ranks
    where category_id = p_category_id and id = any(p_ids)
  ) <> cardinality(p_ids) then
    raise exception 'Rank IDs must be unique and belong to the selected category';
  end if;

  update public.ranks as rank
  set sort_order = array_position(p_ids, rank.id) - 1
  where rank.category_id = p_category_id and rank.id = any(p_ids);
end;
$$;

revoke all on function public.reorder_categories(uuid[]) from public, anon, authenticated;
revoke all on function public.reorder_ranks(uuid, uuid[]) from public, anon, authenticated;
grant execute on function public.reorder_categories(uuid[]) to service_role;
grant execute on function public.reorder_ranks(uuid, uuid[]) to service_role;

-- Flower admin team (added by the owner from the dashboard).
create table if not exists public.admins (
  discord_id text primary key check (discord_id ~ '^[0-9]{17,20}$'),
  created_at timestamptz not null default now()
);

-- Only server routes using the secret key may read or change the team.
alter table public.admins enable row level security;
revoke all on public.admins from anon, authenticated;
grant usage on schema public to service_role;
grant select, insert, delete on public.admins to service_role;
grant select, insert, update, delete on public.categories, public.ranks to service_role;
