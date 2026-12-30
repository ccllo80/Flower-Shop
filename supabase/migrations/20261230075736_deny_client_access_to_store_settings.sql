create policy "No client access to store settings"
on public.store_settings
as restrictive
for all
to anon, authenticated
using (false)
with check (false);
