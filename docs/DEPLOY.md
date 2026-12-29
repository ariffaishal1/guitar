# Panduan Setup Supabase & Deploy Vercel: FretForge

Panduan langkah demi langkah untuk menyiapkan database **Supabase** (region Singapore `ap-southeast-1`, akun tunggal privat) dan men-deploy **FretForge** ke **Vercel** (region `sin1`, Node `22.x`).

---

## 1. Setup Proyek Supabase

1. **Buat proyek baru** di [Supabase Dashboard](https://supabase.com/dashboard):
   - Pilih region **Southeast Asia (Singapore), `ap-southeast-1`** agar selaras dengan region fungsi Vercel (`sin1`).
   - Simpan password database di tempat aman.

2. **Tutup registrasi publik**:
   - Buka **Authentication → Sign In / Providers → Email**.
   - Pastikan **Allow new users to sign up** dalam posisi **OFF**.

3. **Buat 1 akun pemilik (privat)**:
   - Buka **Authentication → Users → Add user → Create new user**.
   - Masukkan email dan password milikmu.
   - **Centang "Auto Confirm User"** agar bisa langsung login tanpa verifikasi email.

4. **Atur URL Configuration (Auth)**:
   - Buka **Authentication → URL Configuration**.
   - **Site URL**: `https://<nama-project-kamu>.vercel.app` (bisa diperbarui setelah deploy pertama; saat uji lokal boleh `http://localhost:5173`).
   - **Redirect URLs**: tambahkan:
     - `http://localhost:5173/**`
     - `https://<nama-project-kamu>.vercel.app/**`

5. **Jalankan skema database & verifikasi**:
   - Buka **SQL Editor → New query**.
   - Tempel seluruh isi [`supabase/schema.sql`](../supabase/schema.sql), lalu klik **Run**.
   - Jalankan seluruh isi [`supabase/verify.sql`](../supabase/verify.sql) dan pastikan:
     - 3 tabel (`custom_items`, `item_progress`, `practice_logs`) memiliki `rowsecurity = true`.
     - 3 index (`practice_logs_user_item_created_idx`, `custom_items_user_created_idx`, `custom_items_user_chapter_idx`) terdaftar.
     - 3 RLS policy (`*_owner_all`) aktif untuk role `{authenticated}` dengan `(select auth.uid()) = user_id`.

6. **Salin API Credentials**:
   - Buka **Project Settings → API Keys**.
   - Salin **Project URL** (`https://<project-ref>.supabase.co`).
   - Salin **Publishable key** (`sb_publishable_...`) atau legacy **anon key**.
   - **Jangan pernah** memakai **Secret key** (`sb_secret_...`) atau `service_role`. Aplikasi memiliki guard keamanan yang otomatis menolaknya.

---

## 2. Uji Lokal dengan Supabase

1. Salin `.env.example` menjadi `.env`:
   ```bash
   cp .env.example .env
   ```
2. Isi nilai yang disalin pada langkah 1.6:
   ```env
   PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
   PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
   ```
3. Jalankan dev server:
   ```bash
   npm run dev
   ```
4. Cek endpoint health di `http://localhost:5173/api/health`:
   ```json
   { "ok": true, "supabaseConfigured": true, "previewMode": false }
   ```
5. Buka `http://localhost:5173`; halaman akan otomatis diarahkan ke `/login`. Masuk memakai akun pemilik, lalu coba ubah status drill atau simpan log BPM dan refresh halaman untuk memastikan data tersimpan di Supabase.

---

## 3. Persiapan Git & Deploy ke Vercel

> Direktori proyek saat ini belum diinisialisasi sebagai repository Git. Pilih salah satu opsi deploy di bawah.

### Opsi A: Deploy via GitHub + Vercel Dashboard (Direkomendasikan)

1. Inisialisasi Git dan push ke repository privat GitHub:
   ```bash
   git init
   git add .
   git commit -m "Prepare FretForge for Vercel and Supabase deployment"
   git branch -M main
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main
   ```
   *(File `.env`, `.vercel`, dan `supabase/.temp` sudah masuk `.gitignore` sehingga tidak ikut ter-commit.)*

2. Buka [Vercel Dashboard](https://vercel.com/new) → **Import Git Repository** → pilih repo tersebut.
   - Framework Preset akan otomatis terdeteksi **SvelteKit** (diperkuat oleh [`vercel.json`](../vercel.json)).
   - Node.js Version: **22.x** (sesuai `engines.node` dan `svelte.config.js`).

3. Set **Environment Variables** (pilih environment **Production** & **Preview**):
   - **Cara Manual**:
     - `PUBLIC_SUPABASE_URL` = `https://<project-ref>.supabase.co`
     - `PUBLIC_SUPABASE_PUBLISHABLE_KEY` = `sb_publishable_...`
   - **Atau via Vercel–Supabase Marketplace Integration**: hubungkan proyek Supabase ke proyek Vercel. Server FretForge otomatis mengenali `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, serta salinan `NEXT_PUBLIC_SUPABASE_*` maupun `anon key` legacy.

4. Klik **Deploy**.

### Opsi B: Deploy via Vercel CLI

```bash
npx vercel login
npx vercel
```

Tambahkan environment variables pada proyek Vercel (bisa lewat Dashboard atau CLI):

```bash
npx vercel env add PUBLIC_SUPABASE_URL production
npx vercel env add PUBLIC_SUPABASE_PUBLISHABLE_KEY production
```

Lalu deploy produksi:

```bash
npx vercel --prod
```

---

## 4. Checklist Verifikasi Pasca-Deploy

1. Buka `https://<domain-kamu>.vercel.app/api/health` → harus mengembalikan HTTP `200` dengan:
   ```json
   { "ok": true, "supabaseConfigured": true, "previewMode": false }
   ```
2. Buka `https://<domain-kamu>.vercel.app/` dalam mode incognito → harus redirect ke `/login?next=%2F`.
3. Periksa header respons (DevTools → Network) untuk memastikan header keamanan (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Robots-Tag: noindex, nofollow`) serta `Cache-Control: private, no-store` pada halaman terautentikasi.
4. Login dengan akun pemilik:
   - Ubah status **Checklist Kriteria Lulus Bab** di `/bab/...` lalu refresh → status tetap tersimpan.
   - Simpan **Log BPM** dan catatan di `/latihan/...` lalu refresh → nilai PB dan sparkline tetap muncul.
   - Tambah dan hapus 1 item di `/custom` → data tersinkron dan bersih setelah dihapus.
5. Jika ada halaman gagal memuat data dari Supabase, cek **Vercel Dashboard → Logs (Runtime Logs)** karena setiap error query sudah dicatat jelas dengan prefix `[route ...]` atau `[api/...]`.
6. Buka tab baru di HP/perangkat lain, login ke URL yang sama → pastikan progres tersinkron lintas perangkat.
