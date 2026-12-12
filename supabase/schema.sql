-- ==========================================================================
-- UNDERBOI — Supabase
-- --------------------------------------------------------------------------
-- Ejecutá todo este archivo en el SQL Editor de tu proyecto de Supabase.
-- Crea la tabla del contenido, las políticas de seguridad (RLS) y el bucket
-- de imágenes. Es seguro volver a ejecutarlo.
-- ==========================================================================

-- 1. Tabla con todo el contenido del sitio en un único documento JSON ------
create table if not exists public.site_content (
  id bigint primary key,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.site_content enable row level security;

drop policy if exists "site_content_public_read" on public.site_content;
create policy "site_content_public_read"
  on public.site_content
  for select
  using (true);

drop policy if exists "site_content_auth_insert" on public.site_content;
create policy "site_content_auth_insert"
  on public.site_content
  for insert
  to authenticated
  with check (true);

drop policy if exists "site_content_auth_update" on public.site_content;
create policy "site_content_auth_update"
  on public.site_content
  for update
  to authenticated
  using (true)
  with check (true);

-- 2. Bucket público para fotos --------------------------------------------
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do update set public = excluded.public;

drop policy if exists "media_public_read" on storage.objects;
create policy "media_public_read"
  on storage.objects
  for select
  using (bucket_id = 'media');

drop policy if exists "media_auth_insert" on storage.objects;
create policy "media_auth_insert"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'media');

drop policy if exists "media_auth_update" on storage.objects;
create policy "media_auth_update"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'media');

drop policy if exists "media_auth_delete" on storage.objects;
create policy "media_auth_delete"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'media');
