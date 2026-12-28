-- =============================================================================
-- FretForge — Verifikasi Read-Only Skema Supabase
-- =============================================================================
-- Tempel dan jalankan di Supabase SQL Editor setelah menjalankan `schema.sql`.
-- Hasil yang diharapkan:
--   1. Ketiga tabel (`custom_items`, `item_progress`, `practice_logs`) memiliki `rowsecurity = true`.
--   2. Index `practice_logs_user_item_created_idx`, `custom_items_user_created_idx`,
--      dan `custom_items_user_chapter_idx` terdaftar.
--   3. Ketiga RLS policy aktif untuk role `{authenticated}` dengan `(select auth.uid()) = user_id`.
-- =============================================================================

-- 1. Cek tabel & status RLS
select
  tablename,
  rowsecurity
from pg_tables
where schemaname = 'public'
  and tablename in ('item_progress', 'practice_logs', 'custom_items')
order by tablename;

-- 2. Cek index yang dibutuhkan
select
  tablename,
  indexname,
  indexdef
from pg_indexes
where schemaname = 'public'
  and tablename in ('item_progress', 'practice_logs', 'custom_items')
order by tablename, indexname;

-- 3. Cek RLS policies
select
  tablename,
  policyname,
  roles,
  cmd,
  qual,
  with_check
from pg_policies
where schemaname = 'public'
  and tablename in ('item_progress', 'practice_logs', 'custom_items')
order by tablename, policyname;
