create extension if not exists pgcrypto;

create table if not exists public.gallery_images (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  image_url text not null,
  storage_path text not null,
  is_published boolean not null default true,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.set_gallery_images_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_gallery_images_updated_at on public.gallery_images;
create trigger trg_gallery_images_updated_at
before update on public.gallery_images
for each row
execute function public.set_gallery_images_updated_at();

alter table public.gallery_images enable row level security;

drop policy if exists "Public can read published gallery images" on public.gallery_images;
create policy "Public can read published gallery images"
on public.gallery_images
for select
to anon, public
using (is_published = true);

drop policy if exists "Public cannot insert gallery images" on public.gallery_images;
create policy "Public cannot insert gallery images"
on public.gallery_images
for insert
to anon, public
with check (false);

drop policy if exists "Public cannot update gallery images" on public.gallery_images;
create policy "Public cannot update gallery images"
on public.gallery_images
for update
to anon, public
using (false)
with check (false);

drop policy if exists "Public cannot delete gallery images" on public.gallery_images;
create policy "Public cannot delete gallery images"
on public.gallery_images
for delete
to anon, public
using (false);

drop policy if exists "Admins can manage gallery images" on public.gallery_images;
create policy "Admins can manage gallery images"
on public.gallery_images
for all
to authenticated
using ((auth.jwt() ->> 'role') = 'admin')
with check ((auth.jwt() ->> 'role') = 'admin');

create index if not exists gallery_images_published_order_idx
  on public.gallery_images (is_published, display_order asc, created_at asc);

create index if not exists gallery_images_order_idx
  on public.gallery_images (display_order asc, created_at asc);

-- Create public Storage bucket for Muscle Flex gallery images
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'muscle-flex-gallery',
  'muscle-flex-gallery',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Storage object policies for muscle-flex-gallery
drop policy if exists "Public can view gallery bucket objects" on storage.objects;
create policy "Public can view gallery bucket objects"
on storage.objects
for select
to anon, public
using (bucket_id = 'muscle-flex-gallery');

drop policy if exists "Admins can insert gallery bucket objects" on storage.objects;
create policy "Admins can insert gallery bucket objects"
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'muscle-flex-gallery'
  and (auth.jwt() ->> 'role') = 'admin'
);

drop policy if exists "Admins can update gallery bucket objects" on storage.objects;
create policy "Admins can update gallery bucket objects"
on storage.objects
for update
to authenticated
using (
  bucket_id = 'muscle-flex-gallery'
  and (auth.jwt() ->> 'role') = 'admin'
)
with check (
  bucket_id = 'muscle-flex-gallery'
  and (auth.jwt() ->> 'role') = 'admin'
);

drop policy if exists "Admins can delete gallery bucket objects" on storage.objects;
create policy "Admins can delete gallery bucket objects"
on storage.objects
for delete
to authenticated
using (
  bucket_id = 'muscle-flex-gallery'
  and (auth.jwt() ->> 'role') = 'admin'
);
