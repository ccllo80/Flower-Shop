create policy "Discord identities only can read catalog categories"
on public.categories
as restrictive
for select
to authenticated
using (
  coalesce(
    (select auth.jwt() -> 'app_metadata' -> 'providers') @> '["discord"]'::jsonb,
    false
  )
);

create policy "Discord identities only can read catalog ranks"
on public.ranks
as restrictive
for select
to authenticated
using (
  coalesce(
    (select auth.jwt() -> 'app_metadata' -> 'providers') @> '["discord"]'::jsonb,
    false
  )
);

create policy "Discord identities only can read rank icons"
on storage.objects
as restrictive
for select
to authenticated
using (
  bucket_id <> 'rank-icons'
  or coalesce(
    (select auth.jwt() -> 'app_metadata' -> 'providers') @> '["discord"]'::jsonb,
    false
  )
);
