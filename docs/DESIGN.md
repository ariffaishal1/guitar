# Dokumen Desain — Website Latihan Gitar Elektrik Pribadi

> **Versi**: v2 (Perombakan Materi 10 Bab Zero-Gap & Practice Studio Berlapis)  
> **Status**: Final & Tervalidasi (siap lanjut ke implementasi perombakan)  
> **Tanggal**: 28 Desember 2026  
> **Placeholder Nama Aplikasi**: `FretForge` *(bebas diganti kapan saja)*

---

## 1. Ringkasan Pemahaman (Understanding Summary)

- **Apa yang dibangun**: Website pribadi untuk latihan gitar elektrik dengan progresi **Rock / Alt-Rock / Pop-Punk (Clean → Crunch) → Hard Rock → Post-Hardcore / Metal (High-Gain)** yang kini ditingkatkan dari sekadar daftar drill singkat menjadi **sistem belajar 10 Bab Zero-Gap** yang padat (*straight to the point*), terukur, dan benar-benar dapat dipertanggungjawabkan hingga mahir.
- **Mengapa dirombak (v1 → v2)**: Pada v1, materi terlalu dipangkas (hanya 3 bullet + tab pendek per drill), lompatan kesulitan ke lagu akhir terlalu curam, jembatan teori/fretboard penting masih bolong, dan pengguna kesulitan membayangkan gerakan fisik serta bunyi pola latihan.
- **5 Pilar Perbaikan Inti (v2)**:
  1. **Penjelasan mekanika & konsep yang konkret**: Setiap bab memiliki **Mini-Handbook** padat (posisi fisik tangan kiri/kanan, sudut pick, setting tone/EQ band agar tidak *muddy*, dan alasan musikalnya).
  2. **Jembatan materi & progresi bertingkat**: Menutup celah klasik otodidak (peta nada senar 6 & 5 + oktaf, sinkopasi/upbeat/16th rest, triad 3-senar, 5 posisi pentatonik utuh, *chord-tone targeting*), memecah tiap drill menjadi **3 Level** (*Dasar Lambat → Variasi/Pindah Senar → Lick Musikal*), dan memecah tiap lagu menjadi **3 tahap latihan** (*60–80% riff/verse → 100% struktur penuh → fill/solo*).
  3. **Visual gerak & contoh bunyi instan**: **1–2 Video Demo Teknik terkurasi (YouTube Embed)** per bab dari pengajar top dunia + **Audio Preview Web Audio** (`PatternSynthEngine`) langsung dari pola tab di Practice Studio sesuai BPM aktif.
  4. **Diagnosa kesalahan & kriteria lulus objektif**: Kartu *"Diagnosa Kesalahan"* (*gejala → penyebab → perbaikan*) pada tiap bab & drill, serta **Kriteria Lulus (*Rule of 5*)** berupa 5 repetisi bersih berturut-turut tanpa tegang sebelum naik tempo/bab.
  5. **Rutinitas harian 35–40 menit (4 blok)**: Panduan alur praktik siap pakai di setiap bab (*Aktivasi → Teknik & Micro-Chunking → Fretboard/Teori/Jam → Aplikasi Lagu*).
- **Yang tetap dipertahankan dari v1**: Progresi genre, tuning fokus **E Standard & Drop D**, tujuan akhir (**transisi akustik → pemain reguler solid → jago lead**), band/lagu favorit pengguna, serta arsitektur **SvelteKit + Supabase + Vercel**.
- **Explicit Non-Goals (di luar cakupan)**:
  - Tidak mengulang dasar pemula absolut (*open chord*, *strumming* akustik dasar, cara memegang gitar dari nol).
  - Tidak berubah menjadi teks ensiklopedia bertele-tele atau kalender harian kaku berbasis tanggal.
  - Bukan platform publik, LMS multi-user, fitur sosial, atau CMS penuh di UI.
  - Tidak menggunakan *SoundFont* berat puluhan MB (audio preview tetap sintetis ringan Web Audio) maupun *pitch detection* mikrofon.
  - Tidak melakukan migrasi/perubahan skema database Supabase yang sudah ada.

---

## 2. Asumsi & Kebutuhan Non-Fungsional (NFRs)

| Kategori | Spesifikasi / Asumsi |
| :--- | :--- |
| **Skala** | 1 pengguna aktif (pribadi). Volume data kecil: 10 bab, 25–30 drill (masing-masing 3 level), 20+ lagu & video demo, ratusan–ribuan log BPM. Aman berjalan di *free tier* Vercel & Supabase (\$0/bulan). |
| **Keamanan & Privasi** | Privat khusus pemilik tunggal. Registrasi publik (*Sign Up*) dinonaktifkan di Supabase; hanya 1 akun dibuat manual. Semua route selain `/login` dilindungi autentikasi *server-side*, dan seluruh tabel memakai **Row Level Security (RLS)** (`auth.uid() = user_id`). |
| **Performa** | Metronom & `PatternSynthEngine` berbasis **Web Audio API murni (*Zero SoundFont*)** sehingga instan di laptop & HP tanpa menambah ukuran *bundle* besar. Semua video demo & lagu YouTube memakai *click-to-load* (`youtube-nocookie.com`). Region Vercel & Supabase sama-sama di Singapura (`sin1`). |
| **Reliabilitas & Ketersediaan** | Sesi latihan aktif (materi, Fretboard SVG, Tab, Metronom, dan Audio Preview) berjalan 100% di sisi klien tanpa terganggu lag jaringan. Sintesis audio otomatis berhenti saat berpindah level/halaman atau tab tidak aktif (`visibilitychange`) serta menghormati *autoplay policy* iOS/Android. |
| **Maintenance & Modularitas** | Kurikulum 10 bab dipecah modular per file di `src/lib/curriculum/chapters/bab-01.ts` s/d `bab-10.ts` agar rapi, *type-safe*, dan mudah diperbarui via Git tanpa migrasi DB. |
| **Kompatibilitas Data** | 100% kompatibel dengan `supabase/schema.sql` v1 (3 tabel ramping + RLS). Progres checklist kriteria lulus bab disimpan pada `item_progress` menggunakan awalan `item_key = 'gate:<slug>-<no>'`. |
| **Bahasa & Tuning** | Seluruh panduan teks, mekanika fisik, diagnosa, dan ringkasan berbahasa **Indonesia** (dengan istilah gitar internasional). Video demo teknik terkurasi boleh berbahasa **Inggris**. Tuning fokus: **E Standard (`E A D G B E`)** dan **Drop D (`D A D G B E`)**. |

---

## 3. Decision Log Lengkap (v1 + v2)

| Versi | Keputusan | Opsi Dipertimbangkan | Alasan Dipilih |
| :--- | :--- | :--- | :--- |
| v1 | **Pendekatan Arsitektur**: Hybrid Static Curriculum + Cloud Practice Workbench | Full DB-Driven (CMS penuh) · Interactive Audio-Tab Engine (`alphaTab`) | Kurikulum statis *type-safe* instan dibuka & mudah di-maintain di Git; Supabase fokus ke state personal tanpa beban CMS/SoundFont berat. |
| v1 | **Tech Stack**: SvelteKit (Svelte 5 + TS + Tailwind CSS v4) + Supabase (`@supabase/ssr`, Postgres, Auth) + Vercel (`@sveltejs/adapter-vercel`, `sin1`) | Static SPA + localStorage · Next.js + Firebase | Sesuai preferensi pemilik; ringan, *free tier* \$0, SSR auth cookie aman, sinkron lintas laptop & HP. |
| v1 | **Progresi Genre**: Rock / Alt-Rock / Pop-Punk (Clean → Crunch) → Hard Rock → Post-Hardcore / Metal (High-Gain) | Langsung *high-gain metal* sejak Bab 1 | Jembatan lebih sehat dari akustik, menutup fondasi wajib pemain reguler, dan selaras dengan spektrum band favorit. |
| v1 | **Tuning Fokus**: E Standard & Drop D | Langsung sertakan Eb, D Std, Drop C#, Drop C | Menghindari repot setel ulang/ganti senar; pola jari identik & dapat langsung dipindah ke tuning turun. |
| v1 | **Video Lagu Akhir Bab**: YouTube Embed (*click-to-load* `youtube-nocookie.com`) + tombol **"Buka di YouTube ↗"** | Link eksternal saja · Hosting audio/video sendiri | Praktis, legal, ringan di HP, nol biaya storage, dengan *fallback* tab baru bila embed diblokir. |
| v1 | **Fleksibilitas Konten**: Kurikulum bawaan di repo + tambah Drill/Lagu Custom ringan di Supabase | Statis penuh · Full editor materi di UI | Cukup fleksibel untuk melacak riff/lagu tuning turun pribadi tanpa kompleksitas CMS. |
| v1 | **Metronom & Visual**: Custom Web Audio Lookahead Metronome (+ *Gallop* & *Auto-Ramp*) + `FretboardSVG` + monospace `TabBlock` | Library audio-tab berat · Aplikasi metronom eksternal | Presisi tinggi, ringan, dan menyatukan semua alat latihan di satu layar. |
| **v2** | **Kurikulum Diperluas: 6 Bab → 10 Bab Zero-Gap** (5 Bab Fase 1 + 5 Bab Fase 2) berbasis penguasaan (*mastery-gated / Rule of 5*) | Tetap 6 Bab dipadatkan · Kurikulum 8 Bab · Kalender harian kaku 12 Minggu (Hari 1–84) | Menghilangkan lompatan curam & celah otodidak (peta fretboard, triad, sinkopasi, 5 box pentatonik, phrasing) tanpa memaksa tempo kalender kaku yang bikin demotivasi. |
| **v2** | **Struktur Halaman Bab 4 Tab**: `Panduan & Video Demo`, `Drill & Checklist Lulus`, `Rutinitas 35–40 Menit`, `Lagu 3-Tahap` | Satu halaman panjang vertikal · Kursus video penuh tanpa teks | Menjaga materi tetap *straight to the point* & mudah dinavigasi tanpa tembok teks, sekaligus memuat handbook, checklist lulus objektif, rutinitas harian, dan pecahan lagu. |
| **v2** | **Format Drill 3-Level Progresi + Diagnosa + *Rule of 5*** | 1 tab pendek statis per drill (v1) · Banyak drill terpisah tanpa urutan | Mengajari keterampilan secara bertingkat (*Lv 1 Dasar Lambat → Lv 2 Variasi/Pindah Senar → Lv 3 Lick Musikal*) dengan patokan objektif 5 repetisi bersih berturut-turut. |
| **v2** | **Dual Audio/Visual Support**: Video Demo Teknik YouTube Embed (Inggris, panduan Indonesia) **+** `PatternSynthEngine` Web Audio sintetis murni dari pola tab | Hanya Video Demo YouTube · Hanya Audio Synth · Library SoundFont berat | Video menunjukkan gerak fisik asli dari master; synth Web Audio instan memperdengarkan ritme/nada tab pada BPM berapa pun (60/80/100%) tanpa beban *bundle*. |
| **v2** | **Modularisasi File & Nol Migrasi Skema**: Pecah ke `chapters/bab-01.ts..bab-10.ts` & simpan checklist lulus via `item_key = 'gate:<slug>-<no>'` | File tunggal `chapters.ts` · Tambah tabel baru `chapter_gates` di Supabase | File per bab rapi dan mudah dirawat; `supabase/schema.sql` tetap 100% kompatibel tanpa migrasi SQL tambahan. |

---

## 4. Kurasi Kurikulum Esensial v2 (2 Fase · 10 Bab Zero-Gap)

### 4.1 Sumber Pedagogi & Rujukan Utama

1. **Troy Stetina (*Metal Rhythm Vol. 1–2* & *Metal Lead Vol. 1–2*)** — Hafalan nada senar 5–6, *upbeat/syncopation/16th rest*, *palm muting*, harmonisasi kunci mayor/minor, progresi solo bertahap, *modes*, & *harmonic minor*.
2. **Guthrie Govan (*Creative Guitar Vol. 1–2*)** — *Theory Without Tears*, efisiensi gerak minimal, *vocal phrasing*, jeda napas, *diagnostic practicing*, & cara mengubah teori jadi lick musikal.
3. **Gig-Ready Band Roadmap & Riset Plateau Otodidak** — Triad 3-senar (agar tidak tabrakan dengan bass), setting EQ *band mix* (*mids* & kontrol gain), *5 posisi pentatonik utuh*, serta *chord-tone targeting*.
4. **Ben Eller ("Uncle Ben")** — *3-Point High-Gain Muting*, *2NPS / Punisher alternate picking*, *Lethal Legato*, dan *Speed Bursts*.
5. **Troy Grady (*Cracking the Code*)** — Biomekanika *pickslanting / escape motion* (USX/DSX).
6. **John Petrucci (*Rock Discipline*), Paul Gilbert (*Intense Rock*) & Bernth** — *Warm-up* bebas cedera, *3NPS sequencing*, *string-skipping*, *sweep picking*, serta metode *micro-chunking* & *Rule of 5*.
7. **Signals Music Studio & JustinGuitar Electric** — Penjelasan visual *fretboard mapping*, triad, dan *bending/vibrato* untuk video demo pendukung.

### 4.2 Catatan Tuning untuk Band Favorit

- **Langsung bisa di E Standard & Drop D**: Oasis, Radiohead, Nirvana (*Smells Like Teen Spirit*), Green Day (*American Idiot*), My Chemical Romance, Muse, L'Arc~en~Ciel, Metallica, Avenged Sevenfold, dan Bring Me The Horizon (*Can You Feel My Heart*).
- **Tuning turun (pola jari 100% sama)**:
  - **Guns N' Roses**: umumnya **Eb Standard** (½ nada turun) → bentuk identik **E Standard**.
  - **Saosin** (*D Standard*), **Black Veil Brides** (*Drop C#*), **Pierce The Veil / Alesana / sebagian besar BMTH** (*Drop C / lebih rendah*) → teknik *pedal-point*, *octaves*, dan *breakdown* memakai pola **100% identik dengan Drop D** (dilacak lewat fitur **Custom Items** saat memakai tuning turun atau *pitch-shifter*).

---

### 4.3 FASE 1 — Pemain Reguler Siap Panggung (Bab 1–5)

1. **Bab 1 — Reset Akustik, Grip Pick, 3-Point Muting & Dasar Tone Band** (`Clean → Crunch`, `E Standard`)
   - *Fokus*: Melepas *heavy grip* akustik (*light touch*), sudut & grip pick, **3-Point High-Gain Muting**, transisi *pickup/volume*, setting EQ *band mix* (*mids* & batas gain agar tidak *muddy*).
   - *Lagu (3 tahap latihan)*: **Radiohead – *Creep*** (`E`), **Nirvana – *Smells Like Teen Spirit*** (`E`).
2. **Bab 2 — Peta Fretboard Wajib (Senar 6 & 5 + Pola Oktaf), Power & Octave Chords** (`Crunch`, `E Standard`)
   - *Fokus*: Menghafal nada alami & kromatik di senar 6 dan 5, trik pola oktaf untuk cari nada cepat di senar 4–3, *root-6/root-5 power chords*, serta *octave chords* rapat khas pop-punk/emo/post-hardcore.
   - *Lagu (3 tahap latihan)*: **Green Day – *American Idiot*** (`E`), **My Chemical Romance – *Teenagers*** (`E`).
3. **Bab 3 — Tight Rhythm, Palm Muting, Sinkopasi, Upbeat & 16th Rest** (`Overdrive → Crunch Metal`, `E Standard`)
   - *Fokus*: *Sweet spot palm muting*, *downpicking* vs *alternate*, hitungan *upbeat* / sinkopasi, *16th rest* (staccato & jeda rapat), dan *groove* terkunci metronom (termasuk klik di beat 2 & 4).
   - *Lagu (3 tahap latihan)*: **Metallica – *Enter Sandman*** (`E`), **My Chemical Romance – *Helena*** (`E`).
4. **Bab 4 — Drop D, Metal Gallops, Pedal-Point Riff & Dinamika Modern** (`Overdrive → High-Gain`, `E Standard` & `Drop D`)
   - *Fokus*: *One-finger power chord* Drop D, **metal gallop** (`8th + 16th + 16th`, D-U-D), **pedal-point riffs** khas metalcore/post-hardcore, *hammer-on* tegas di atas *chug* open D, dan kontrol dinamika *clean ↔ high-gain*.
   - *Lagu (3 tahap latihan)*: **Bring Me The Horizon – *Can You Feel My Heart*** (`E`), **Avenged Sevenfold – *Unholy Confessions*** (`Drop D`).
5. **Bab 5 — Triad 3-Senar (G-B-e), Harmoni Kunci & Fill Pertama (Bending, Vibrato, Pentatonic Box 1–2)** *(Ujian Milestone Pemain Reguler)* (`Crunch → Lead Overdrive`, `E Standard`)
   - *Fokus*: 3 inversi **triad mayor & minor** di senar G-B-e (agar tidak bertabrakan frekuensi dengan bass), dasar harmonisasi progresi kunci (I-IV-V-vi), *pitch-accurate bending* (½ & 1 nada), *wrist vibrato* ikut metronom, dan koneksi **Minor Pentatonic Box 1 → Box 2**.
   - *Lagu (3 tahap latihan)*: **Oasis – *Live Forever*** (`E`), **Oasis – *Don't Look Back in Anger*** (`E`), **My Chemical Romance – *Welcome to the Black Parade*** (`E`).

---

### 4.4 FASE 2 — Jago Lead Modern Rock & Metal (Bab 6–10)

6. **Bab 6 — 5 Posisi Pentatonic Utuh, Blues Scale & *Vocal Phrasing*** (`Lead Overdrive`, `E Standard`)
   - *Fokus*: Menghubungkan seluruh **5 posisi Minor/Major Pentatonic** lintas neck, menambahkan *blue note* (`♭5`), teknik ekspresi (*pre-bend*, *slow bend*, *rake*, *double-stops*), serta *vocal phrasing* (jeda napas, pengulangan motif, dinamika keras-pelan).
   - *Lagu (3 tahap latihan)*: **L'Arc~en~Ciel – *Driver's High*** (`E`), **Metallica – *Seek & Destroy*** (`E`).
7. **Bab 7 — Biomekanika *Alternate Picking* (Pickslanting USX/DSX, 2NPS, Speed Bursts & Chunking)** (`Hard Rock → High-Gain Lead`, `E Standard`)
   - *Fokus*: Analisis sudut pick & jalur keluar senar (**USX / DSX pickslanting** Troy Grady), *economy of motion*, *2NPS & outside/inside string crossing* (Paul Gilbert 6-note & Ben Eller *Punisher*), metode **micro-chunking** & **speed bursts** bebas tegang.
   - *Lagu (3 tahap latihan)*: **Muse – *Plug In Baby*** (`E`), **L'Arc~en~Ciel – *Ready Steady Go*** (`E`), **Metallica – *Master of Puppets*** (`E`).
8. **Bab 8 — *Fluid Legato*, 7 Pola 3NPS Natural Minor (Aeolian) & Sequencing Lintas Neck** (`High-Gain Liquid Lead`, `E Standard`)
   - *Fokus*: *Hammer-on* bertenaga & *pull-off flick* tanpa noise (Ben Eller *Lethal Legato* + Bernth), pemetaan **7 pola 3NPS Natural Minor (Aeolian)** di seluruh neck, dan *scale sequencing* pola 3-an, 4-an, 6-an (Petrucci).
   - *Lagu (3 tahap latihan)*: **Muse – *Knights of Cydonia*** (`E`), **Metallica – *Fade to Black* (Outro Solo)** (`E`).
9. **Bab 9 — *Chord-Tone Targeting*, Harmonic Minor / Dorian & *Dual-Guitar Harmonies*** (`Modern Metal Lead`, `E Standard` & `Drop D`)
   - *Fokus*: Mendaratkan nada solo tepat pada nada chord (1-3-5) saat progresi berubah, nuansa **Harmonic Minor** & **Dorian** untuk warna dramatis/gelap, serta menyusun **dual-guitar harmony** interval 3rd diatonic (khas A7X, BVB, PTV, MCR).
   - *Lagu (3 tahap latihan)*: **Avenged Sevenfold – *Nightmare*** (`Drop D`), **My Chemical Romance – *Dead!*** (`E`).
10. **Bab 10 — Vocabulary Lead Lanjutan: String-Skipping Arpeggios, Sweep Picking, Pinch Harmonics & Struktur Solo** (`Modern High-Gain Solo`, `E Standard` & `Drop D`)
    - *Fokus*: *String-skipping arpeggios* (Paul Gilbert), teknik **3-string & 5-string sweep picking** (mayor, minor, diminished), *pinch harmonics / squeals* di *sweet spot* pick, dan arsitektur membangun solo penuh (pembuka → klimaks → resolusi).
    - *Lagu (3 tahap latihan)*: **Avenged Sevenfold – *Bat Country*** (`Drop D`), plus **Bonus Referensi Tuning Turun**: **Guns N' Roses – *Sweet Child O' Mine*** (`Eb Standard`, pola jari identik E Standard) & panduan adaptasi Drop C/C# (Saosin, PTV, BVB, Alesana, BMTH) via fitur Custom Items.

---

## 5. Desain Teknis Final (v2)

### 5.1 Arsitektur Data Modular (`src/lib/curriculum/`)

File tunggal lama `chapters.ts` dipecah menjadi:

```text
src/lib/curriculum/
├── types.ts              # Definisi tipe v2 (backward-compatible)
├── index.ts              # Registry 10 bab + helper merge progress, gates, last practiced
├── chapters.ts           # Re-export CHAPTERS, ALL_DRILLS, ALL_SONGS (compat)
└── chapters/
    ├── bab-01.ts
    ├── bab-02.ts
    ├── ...
    └── bab-10.ts
```

#### Kontrak Tipe Data Baru (`types.ts`)
- **`DemoVideo`**: `{ id, title, channel, youtubeId, durationHint?, whatToWatch }` — 1–2 video demo teknik terkurasi per bab.
- **`DiagnosticTip`**: `{ symptom, cause, fix }` — diagnosa *gejala → penyebab → perbaikan* di tingkat bab & drill.
- **`ChapterHandbook`**: `{ goal, toneTip?, coreConcepts: string[], mechanics: string[], commonMistakes: DiagnosticTip[], demoVideos: DemoVideo[] }`.
- **`RoutineBlock`**: `{ order, label, durationMin, focus, targetHref?, targetLabel? }` — 4 blok jadwal sesi 35–40 menit per bab.
- **`GraduationGate`**: `{ id, itemKey: 'gate:<slug>-<no>', text }` — checklist kriteria lulus objektif (*Rule of 5*).
- **`AudioPatternNote`**: `{ string: 1|2|3|4|5|6, fret: number, beat: number, durationBeats: number, technique?: 'normal'|'palm_mute'|'dead_note'|'bend'|'legato', bendSemitones?: number }`.
- **`DrillLevel`**: `{ level: 1|2|3, title, startBpm, targetBpm, defaultSubdivision, tab, fretboard: FretboardConfig, tip, audioNotes: AudioPatternNote[], loopBeats: number }`.
- **`DrillItem`**: `id`, `itemKey`, `chapterSlug`, `title`, `sourceCredit`, `tuning`, `timeSignature`, `whyItMatters`, `stepByStep: string[]`, `diagnostics: DiagnosticTip[]`, `levels: [DrillLevel, DrillLevel, DrillLevel]` (beserta properti kompatibilitas default dari level 1 bila dibutuhkan).
- **`SongPracticeStage`**: `{ stage: 1|2|3, title, tempoHint, focus }`.
- **`SongItem`**: Data v1 + `practiceStages: SongPracticeStage[]`.

---

### 5.2 Skema Database Supabase (Nol Perubahan dari v1)

Tetap memakai **3 tabel ramping + RLS** yang sudah tertulis di [`supabase/schema.sql`](file:///Users/yayatnurhidayat/Documents/arif/guitar/supabase/schema.sql):

1. **`item_progress`** (`(user_id, item_key)` PK, `status`, `best_bpm`, `notes`, `last_practiced_at`)
   - Konvensi `item_key` lengkap:
     - `drill:<drillId>` — status, *best BPM*, dan catatan drill (melacak perkembangan latihan lintas level).
     - `song:<songId>` — status latihan lagu akhir bab.
     - **`gate:<chapterSlug>-<no>`** — *(baru di v2)* status tercentang (`'mastered'` / `'todo'`) untuk checklist **Kriteria Lulus Bab (*Rule of 5*)**.
     - `custom:<uuid>` — progres item custom milik pengguna.
2. **`practice_logs`** (`id`, `user_id`, `item_key`, `bpm`, `duration_sec`, `created_at`) dengan index `(user_id, item_key, created_at desc)`.
3. **`custom_items`** (`id`, `user_id`, `kind`, `chapter_slug`, `title`, `artist`, `tuning`, `target_bpm`, `youtube_url`, `tab_text`, `created_at`).

---

### 5.3 Spesifikasi UI Baru (Halaman Bab & Practice Studio)

#### Halaman Bab (`/bab/[slug]`) — Navigasi 4 Tab Rapi
1. **Panduan & Video Demo**: Ringkasan tujuan bab, tips tone/EQ band (jika relevan), poin konsep & mekanika fisik, kartu **Kesalahan Umum** (*Gejala → Penyebab → Perbaikan*), dan 1–2 `YouTubeEmbedCard` video demo teknik (*click-to-load* + fokus yang perlu diperhatikan + tombol tab baru).
2. **Drill & Checklist Lulus**: Daftar drill berurutan (indikator progres, sumber, tuning, PB BPM, jumlah level) + panel **Checklist Kriteria Lulus Bab (*Rule of 5*)** interaktif yang langsung tersimpan via `/api/progress` (atau `previewStore` di mode dev lokal).
3. **Rutinitas 35–40 Menit**: 4 kartu blok berurutan (*Aktivasi 5 mnt → Teknik & Chunking 15 mnt → Fretboard/Teori/Jam 10 mnt → Aplikasi Lagu 10 mnt*) lengkap dengan tombol pintas langsung ke drill/lagu terkait.
4. **Lagu 3-Tahap**: Grid `YouTubeEmbedCard` lagu populer akhir bab, masing-masing menampilkan **Pecahan 3 Tahap Latihan** (*Tahap 1: Riff/Verse 60–80% → Tahap 2: Struktur Penuh 100% → Tahap 3: Fill/Solo*).

#### Practice Studio (`/latihan/[id]`) — Berlapis & Interaktif
- **Pemilih Level (`Level 1 · Dasar`, `Level 2 · Variasi`, `Level 3 · Musikal`)**: Mengganti level secara instan memperbarui `FretboardSVG`, `TabBlock`, **Target BPM**, dan data `audioNotes` pada Audio Preview (sekaligus menghentikan audio yang sedang berjalan).
- **Kartu Panduan & Diagnosa** (2 tab ringkas):
  - *Cara Main (Step-by-Step)*: Posisi tangan, gerakan pick, tips *chunking / speed bursts*.
  - *Diagnosa Kesalahan*: Daftar *gejala → penyebab → perbaikan* spesifik untuk drill ini.
- **Kontrol Audio Preview di Kartu `TabBlock`**:
  - Tombol **▶ Dengar Contoh** / **⏹ Stop** (loop sesuai BPM metronom saat ini), pilihan tempo cepat **`60%` · `80%` · `100%`**, dan indikator ketukan visual aktif.
- **Pelacak *Rule of 5*** di Panel Kanan (Desktop) / kartu kompak (Mobile):
  - 5 tombol lingkaran repetisi bersih (`1–5`) + tombol *Reset* jika sempat meleset. Saat mencapai 5/5 bersih, muncul umpan balik positif siap naik tempo/level atau simpan log BPM.

---

### 5.4 Spesifikasi `PatternSynthEngine` (`src/lib/audio/patternSynth.ts`)

- **Kalkulasi Frekuensi Hz Akurat** (`src/lib/guitar/pitch.ts`):
  - Nada open senar 6 → 1:
    - **E Standard**: `E2 (40), A2 (45), D3 (50), G3 (55), B3 (59), E4 (64)` (nomor MIDI).
    - **Drop D**: `D2 (38), A2 (45), D3 (50), G3 (55), B3 (59), E4 (64)`.
  - Formula: $f = 440 \times 2^{(\text{midi} - 69) / 12}$ dengan $\text{midi} = \text{openMidi} + \text{fret}$.
- **Sintesis Ringan (*Zero SoundFont*)**:
  - `OscillatorNode` (`sawtooth` ringan + `BiquadFilterNode` lowpass) + `WaveShaperNode` overdrive halus (tanpa library eksternal).
  - Diferensiasi artikulasi per `technique`:
    - `normal`: attack cepat, decay natural sesuai `durationBeats`.
    - `palm_mute`: lowpass lebih tertutup (`~650 Hz`), decay pendek & perkusif (`~0.11 s`).
    - `dead_note`: short burst noise terfilter (*chug/clack* tanpa pitch dominan).
    - `bend`: *exponential/linear ramp* frekuensi dari nada fret menuju `+{bendSemitones}` semitone.
    - `legato`: attack lebih lembut, tanpa transient pick keras.
- **Koordinasi Audio**: Scheduler *lookahead* yang terpisah tetapi saling mengunci (*mutual exclusion*): memulai `PatternSynthEngine` otomatis memanggil `stop()` pada `PrecisionMetronome`, dan sebaliknya.

---

### 5.5 Error Handling, Edge Cases & Risiko

| Kasus / Risiko | Mitigasi |
| :--- | :--- |
| **Tabrakan audio Metronom vs Audio Preview** | Event/callback mutual exclusion memastikan hanya 1 engine Web Audio berjalan pada satu waktu. Ganti Level 1/2/3, navigasi keluar, atau `visibilitychange` (tab disembunyikan) otomatis menghentikan & membersihkan kedua engine. |
| **Akurasi nada Drop D & bend** | `pitch.ts` menghitung MIDI/Hz langsung dari tuning drill (`E Standard` vs `Drop D`) dan diuji otomatis oleh Vitest. |
| **Ketahanan Video Demo YouTube** | Video demo terkurasi memakai ID 11 karakter valid, *click-to-load* (`youtube-nocookie.com`), dan selalu menyediakan tombol **"Buka di YouTube ↗"** sebagai *fallback* jika embed diblokir oleh pemilik channel/region. |
| **Performa & ukuran halaman bab** | Konten kurikulum modular dimuat statis; seluruh iframe YouTube baru di-mount saat diklik sehingga halaman 10 bab tetap sangat ringan di mobile. |
| **Kompatibilitas progress lama (v1)** | Drill dan lagu yang memakai `item_key` lama tetap aman; item baru (termasuk `gate:`) default ke `'todo'` bila belum tercatat di Supabase / `localStorage`. |

---

### 5.6 Strategi Testing

- **Unit Test (`Vitest`)**:
  - `src/lib/guitar/pitch.test.ts` — validasi frekuensi Hz `E Standard` (E2 = 82.41 Hz) & `Drop D` (D2 = 73.42 Hz) serta kalkulasi target frekuensi *bend* (+1 & +2 semitone).
  - `src/lib/audio/metronomeMath.test.ts` — subdivisi (`1/4`, `1/8`, `triplet`, `1/16`, `gallop`), *Auto-Ramp*, dan *Tap Tempo*.
  - `src/lib/curriculum/integrity.test.ts` — **test integritas kurikulum penuh**: memastikan 10 bab lengkap (5 Fase 1 + 5 Fase 2), tiap bab memiliki `handbook` + 1–2 `demoVideos` valid (ID 11 char) + 4 blok `routine` (total 30–45 menit) + `graduationGates` unik, tiap drill memiliki tepat 3 level dengan `fretboard`, `tab`, dan `audioNotes` valid (string 1–6, fret ≥ 0, beat ≥ 0), serta seluruh lagu memiliki 3 `practiceStages` dan YouTube ID valid.
  - `src/lib/curriculum/merge.test.ts` — *merge* progress 10 bab, *graduation gates* (`gate:`), `best_bpm`, dan *last practiced item*.
  - `src/lib/youtube.test.ts` & `src/lib/guitar/fretboard.test.ts` — parser URL YouTube dan pemetaan fret.
- **Static & Build Verification**:
  - `npm run test` → seluruh test lulus.
  - `npm run check` (`svelte-check`) → **0 errors, 0 warnings**.
  - `npm run build` (`@sveltejs/adapter-vercel`, `sin1`) → sukses bersih.

---

## 6. Arah Visual & Sistem Desain (Analog Tube Amp & Studio Console)

- **Design Read**: Aplikasi *workbench* latihan gitar elektrik pribadi dan kurikulum 10 bab berbasis penguasaan untuk gitaris yang bertransisi dari akustik menuju pemain reguler dan lead rock/metal, dengan bahasa visual **Analog Tube Amp & Studio Console (Dark)** dan dial **ENERGY 2 / RHYTHM 3 / MOTION 1**.
- **Alasan Tema Gelap (R-21)**: Dipilih eksplisit oleh pemilik aplikasi untuk sesi latihan di sebelah ampli dan *stand* gitar tanpa silau layar saat membaca tablatur atau menatap metronom.
- **Identitas & Logo (R-23)**: Wordmark tipografis `FretForge` dengan mark geometris minimal berupa 3 garis senar tipis yang dipotong 1 bar fret berwarna brass, tanpa ilustrasi atau ikon gitar generik.

### Palet Terverifikasi WCAG AA (2 Netral Inti + 1 Aksen Brass + Status Fungsional)

| Token | Nilai | Fungsi & Verifikasi Kontras |
| :--- | :--- | :--- |
| `--bg-chassis` | `#11100E` | Kanvas utama charcoal tolex hangat |
| `--bg-panel` | `#1A1815` | Panel modul konsol matte |
| `--bg-well` | `#141210` | Area cekung fretboard, tablatur, dan input |
| `--bg-raised` | `#23201C` | Permukaan hover atau elemen aktif |
| `--border-hairline` | `#2D2924` | Garis pemisah struktural antar modul/baris |
| `--border-control` | `#786F64` | Batas kontrol interaktif (`>= 3.29:1` terhadap semua permukaan) |
| `--ink-primary` | `#F3EFE8` | Teks utama ivory (`15.46:1` di atas `#1A1815`) |
| `--ink-secondary` | `#C2B9AC` | Teks sekunder parchment (`9.14:1` di atas `#1A1815`) |
| `--ink-muted` | `#A69D90` | Label metadata dan angka fret (`6.62:1` di atas `#1A1815`) |
| `--brass` | `#E5A024` | Aksen tunggal tube brass (tombol utama, tab aktif, root fret; `8.42:1` dengan tinta `#14110C`) |
| `--brass-hover` | `#F0B23E` | Hover brass, teks aksen, dan focus ring (`9.40:1` di atas `#1A1815`) |
| `--brass-tint` | `#261E11` | Latar sorotan tip/catatan nada (teks `#F5C463`, `10.15:1`) |
| `--pass` / `--pass-text` | `#22C55E` / `#34D399` | Status selesai dan Rule of 5 (`6.54:1` dengan `#052E16`, `9.22:1` di atas `#1A1815`) |
| `--alert-text` / `--alert-bg` | `#FCA5A5` / `#2A1517` | Diagnosa gejala dan pesan error (`9.33:1` di atas `#1A1815`, `11.92:1` untuk `#FECACA` di `#2A1517`) |
| `--scale-steel` | `#56C2F5` | Penanda nada scale pada diagram SVG fretboard (`8.95:1` dengan `#071824`) |

### Tipografi & Alasan Pemilihan (R-06)

- **Display (`Archivo`, 600/700/800)**: Neo-grotesque tegas yang merujuk pada *faceplate* ampli dan sampul metode gitar, tetap terbaca jelas pada judul bab berbahasa Indonesia yang panjang.
- **Body (`IBM Plex Sans`, 400/500/600/700)**: Dirancang untuk keterbacaan buku panduan teknis pada paragraf handbook dan diagnosa kesalahan.
- **Mono (`IBM Plex Mono`, 400/500/600/700)**: Dikhususkan untuk tablatur, angka BPM, kode tuning, dan indeks saluran (`01`..`10`), bukan dekorasi judul besar.

### Radius, Permukaan & Motif Identitas (R-10, R-11, R-12, R-13, R-31)

- **Skala Radius**: `6px` untuk panel konsol, `4px` untuk kontrol interaktif, `3px` untuk pelat status/tuning. Bentuk lingkaran penuh hanya dipakai pada elemen fisik melingkar (penanda fret, LED ketukan, dan tombol putar bundar mobile).
- **Tanpa Glassmorphism & Glow Dekoratif**: Seluruh permukaan header, bar metronom mobile, dan toast memakai warna matte solid; bayangan neon dan bola cahaya latar dihapus agar fokus visual jatuh pada fretboard, tab, dan kontrol aktif.
- **Motif Identitas**: Indeks saluran monospaced (`01`..`10` pada bab, `01`..`03` pada drill, `01`..`04` pada rutinitas), garis pemisah hairline `1px`, dan meter progres persegi panjang tipis.

