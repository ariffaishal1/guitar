# FretForge — Studio Latihan Gitar Elektrik Pribadi (v2)

Website pribadi untuk transisi **akustik → pemain reguler siap panggung → jago lead** (Rock / Alt-Rock → Hard Rock → Post-Hardcore / Metal) berbasis **Kurikulum 10 Bab Zero-Gap** (*mastery-gated / Rule of 5*).

Dokumentasi desain lengkap (v1 + v2) ada di [docs/DESIGN.md](docs/DESIGN.md).

---

## Fitur Utama (v2)

- **Kurikulum Modular 10 Bab (`src/lib/curriculum/chapters/bab-01.ts..bab-10.ts`)**:
  - **Fase 1 (Bab 1–5)**: Reset & 3-Point Muting, Peta Fretboard Senar 6 & 5 + Oktaf, Palm Muting & Sinkopasi, Drop D & Metal Gallops, Triad 3-Senar + Bending/Vibrato/Pentatonic Box 1–2.
  - **Fase 2 (Bab 6–10)**: 5 Posisi Pentatonic & Vocal Phrasing, Biomekanika Alternate Picking (*Pickslanting / Speed Bursts*), Fluid Legato & 3NPS Natural Minor, Chord-Tone Targeting + Harmonic Minor + Dual Harmonies, String-Skipping Arpeggios + Sweep Picking + Pinch Harmonics & Soloing.
- **Halaman Bab 4 Tab**: `1. Panduan & Video Demo`, `2. Drill & Checklist Lulus (Rule of 5)`, `3. Rutinitas 35–40 Menit`, `4. Lagu 3-Tahap`.
- **Layered Practice Studio (`/latihan/[id]`)**:
  - **3 Level Progresi** per drill (*Dasar Lambat → Variasi → Lick Musikal*).
  - **Cara Main (Step-by-Step)** & **Diagnosa Kesalahan** (*Gejala → Penyebab → Perbaikan*).
  - **Audio Preview Web Audio (*Zero SoundFont*)** langsung dari pola tab pada kecepatan `60% / 80% / 100%` (saling eksklusif dengan metronom).
  - **Pelacak *Rule of 5***, **Fretboard SVG**, **Tablatur monospace**, **Metronom Lookahead Presisi** (+ *Gallop* & *Auto-Ramp*), serta **Log BPM & Sparkline**.
- **22 Lagu Kurasi + Video Demo Teknik** (YouTube Embed *click-to-load* + fallback buka di tab baru) + **Drill/Lagu Custom**.

---

## 1. Jalankan Lokal (Tanpa Supabase Dulu)

Selama file `.env` belum diisi dan aplikasi dijalankan dengan `npm run dev`, aplikasi otomatis aktif dalam **Mode Preview Lokal** (`localStorage`).

```bash
npm install
npm run dev
```

Buka `http://localhost:5173`.

---

## 2. Colok Supabase (Nol Migrasi Tambahan)

Skema v2 **100% kompatibel** dengan [`supabase/schema.sql`](supabase/schema.sql) (checklist kriteria lulus disimpan memakai konvensi `item_key = 'gate:<slug>-<no>'` pada `item_progress`).

1. Buat proyek baru di [Supabase](https://supabase.com) (region **Singapore / `ap-southeast-1`**).
2. Di **Authentication → Sign In / Providers → Email**, matikan *"Allow new users to sign up"*.
3. Di **Authentication → Users → Add user**, buat 1 akun email + password milikmu dan centang *"Auto Confirm User"*.
4. Atur **Authentication → URL Configuration** (`Site URL` & `Redirect URLs`).
5. Jalankan seluruh isi [`supabase/schema.sql`](supabase/schema.sql) di **SQL Editor**, lalu verifikasi dengan [`supabase/verify.sql`](supabase/verify.sql).
6. Salin `.env.example` menjadi `.env` lalu isi `PUBLIC_SUPABASE_URL` dan `PUBLIC_SUPABASE_PUBLISHABLE_KEY` (*Publishable key* atau *anon key*, **bukan** `sb_secret_`).
7. Restart `npm run dev`.

---

## 3. Deploy ke Vercel

Proyek sudah dikonfigurasi dengan `@sveltejs/adapter-vercel` dan [`vercel.json`](vercel.json) (region **`sin1`**, runtime **Node `22.x`**, security headers, `static/favicon.svg`, dan `static/robots.txt`).

Ikuti panduan lengkap (persiapan Git, Environment Variables manual maupun Vercel–Supabase Marketplace Integration, Vercel CLI, serta checklist verifikasi pasca-deploy) di [docs/DEPLOY.md](docs/DEPLOY.md).

---

## 4. Pengujian & Build

```bash
npm run test    # Vitest (pitch, fretboard, metronom, youtube, supabase config, integritas 10 bab, merge)
npm run check   # svelte-check (0 errors, 0 warnings)
npm run build   # Build produksi Vercel (region sin1, Node 22.x)
```
