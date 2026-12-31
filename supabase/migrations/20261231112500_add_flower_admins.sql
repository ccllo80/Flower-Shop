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
