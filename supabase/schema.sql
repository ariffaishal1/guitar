-- =============================================================================
-- FretForge — Skema Database Supabase (Siap Tempel di SQL Editor)
-- =============================================================================
-- Langkah setup akun tunggal (privat):
-- 1. Buat proyek baru di Supabase (pilih region Singapore / ap-southeast-1).
-- 2. Buka Authentication → Sign In / Providers → Email:
--    - Nonaktifkan "Allow new users to sign up" agar registrasi publik tertutup.
-- 3. Buka Authentication → Users → "Add user" → Create new user
--    (buat 1 akun pemilik email + password dan centang "Auto Confirm User").
-- 4. Buka Authentication → URL Configuration:
--    - Site URL: https://nama-project-kamu.vercel.app (atau http://localhost:5173 saat uji lokal)
--    - Redirect URLs: tambahkan https://nama-project-kamu.vercel.app/** dan http://localhost:5173/**
-- 5. Buka SQL Editor, tempel seluruh isi file ini, lalu klik Run.
-- 6. Jalankan `supabase/verify.sql` untuk memastikan tabel, index, dan RLS aktif.
-- 7. Salin `.env.example` menjadi `.env` dan isi URL + Publishable Key.
-- =============================================================================

-- 1. Status, BPM terbaik, dan catatan per drill / lagu / custom item
create table if not exists public.item_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  item_key text not null, -- contoh: 'drill:b2-gallop', 'song:b2-helena', 'custom:<uuid>'
  status text not null default 'todo' check (status in ('todo', 'in_progress', 'mastered')),
  best_bpm integer check (best_bpm is null or (best_bpm >= 40 and best_bpm <= 300)),
  notes text not null default '',
  last_practiced_at timestamptz not null default now(),
  primary key (user_id, item_key)
);

-- 2. Riwayat kenaikan BPM dan sesi latihan
create table if not exists public.practice_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  item_key text not null,
  bpm integer not null check (bpm >= 40 and bpm <= 300),
  duration_sec integer check (duration_sec is null or duration_sec >= 0),
  created_at timestamptz not null default now()
);

create index if not exists practice_logs_user_item_created_idx
  on public.practice_logs (user_id, item_key, created_at desc);

-- 3. Drill dan lagu custom milik pengguna
create table if not exists public.custom_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null check (kind in ('drill', 'song')),
  chapter_slug text, -- opsional, menautkan ke bab tertentu
  title text not null,
  artist text,
  tuning text not null default 'E Standard' check (tuning in ('E Standard', 'Drop D', 'Other')),
  target_bpm integer check (target_bpm is null or (target_bpm >= 40 and target_bpm <= 300)),
  youtube_url text,
  tab_text text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists custom_items_user_created_idx
  on public.custom_items (user_id, created_at desc);

create index if not exists custom_items_user_chapter_idx
  on public.custom_items (user_id, chapter_slug)
  where chapter_slug is not null;

-- Aktifkan Row Level Security (RLS) di ketiga tabel
alter table public.item_progress enable row level security;
alter table public.practice_logs enable row level security;
alter table public.custom_items enable row level security;

-- Policies: hanya pemilik terautentikasi ((select auth.uid()) = user_id) yang boleh membaca & mengubah.
-- Membungkus auth.uid() dengan (select ...) membuat Postgres mengevaluasinya sekali per query (initPlan).
drop policy if exists "item_progress_owner_all" on public.item_progress;
create policy "item_progress_owner_all"
  on public.item_progress
  for all
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "practice_logs_owner_all" on public.practice_logs;
create policy "practice_logs_owner_all"
  on public.practice_logs
  for all
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "custom_items_owner_all" on public.custom_items;
create policy "custom_items_owner_all"
  on public.custom_items
  for all
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
