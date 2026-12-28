import type { Chapter } from '../types';

export const bab03: Chapter = {
	slug: 'bab-3-tight-rhythm-palm-muting',
	number: 3,
	phase: 1,
	phaseLabel: 'FASE 1 · PEMAIN REGULER',
	title: 'Tight Rhythm, Palm Muting, Sinkopasi, Upbeat & 16th Rest',
	shortTitle: 'Palm Muting & Groove',
	toneStage: 'Overdrive → Crunch Metal',
	summary:
		'Rahasia gitaris rhythm terdengar buas bukan karena gain maksimal, tapi ketepatan palm muting, hitungan sinkopasi, dan stamina downpicking yang terkunci metronom.',
	tunings: ['E Standard'],
	handbook: {
		goal: 'Menjadikan tangan kananmu seperti mesin drum: setiap chug rapat, setiap aksen open meledak tepat waktu, dan groove tidak meleset saat bermain bersama band.',
		toneTip:
			'Gunakan pick tebal minimal 0.88–1.14 mm dengan ujung lancip (Jazz III / Tortex Sharp) agar chug palm mute terdengar snappy dan tidak lembek.',
		coreConcepts: [
			'Sweet spot palm muting berada tepat di garis saddle bridge: geser 2 mm maju terlalu mendem (thud mati), 2 mm mundur terlalu liar (open).',
			'Sinkopasi & upbeat: menaruh aksen di hitungan "&" (off-beat) atau setelah 16th rest adalah rahasia groove Metallica, MCR, dan musik rock/metal yang menghentak.',
			'Latihan metronom di beat 2 & 4 (seperti snare drum) memaksa jam internalmu bekerja aktif, jauh lebih efektif daripada klik di setiap ketukan 1-2-3-4.'
		],
		mechanics: [
			'Tekanan telapak kanan saat palm mute harus RINGAN, hanya cukup memotong ekor getaran berlebih sambil membiarkan pitch nada tetap terdengar jelas.',
			'Untuk transisi PM → Open, cukup angkat pergelangan kanan sedikit seperti engsel pintu (2–3 mm), jangan mengangkat seluruh lengan.',
			'Downpicking cepat (ala Enter Sandman / Helena): gunakan rotasi pergelangan tangan kecil dari siku yang rileks, hindari menggenggam pick seperti palu.'
		],
		commonMistakes: [
			{
				symptom: 'Chug terdengar seperti suara "plok-plok" tanpa nada.',
				cause: 'Sisi telapak tangan diletakkan terlalu jauh ke kiri (di atas pickup bridge).',
				fix: 'Geser tangan kanan mundur tepat sampai menyentuh tempat keluarnya senar dari saddle logam.'
			},
			{
				symptom: 'Lengan bawah kanan terasa panas dan kram dalam 30 detik.',
				cause: 'Mengayun dari bahu atau menjepit pick terlalu keras saat downpicking.',
				fix: 'Berhenti, kocok lengan sampai lemas, turunkan 15 BPM, lalu pakai gerakan putar pergelangan kecil.'
			},
			{
				symptom: 'Selalu terburu-buru (rushing) saat riff berisi jeda/sinkopasi.',
				cause: 'Tidak menghitung subdivisi di dalam kepala selama ketukan istirahat.',
				fix: 'Hitung keras "1 e & a 2 e & a" sambil tetap menggerakkan kaki/tangan kecil menjaga denyut.'
			}
		],
		demoVideos: [
			{
				id: 'demo-b3-pm',
				title: 'This Is How Rock Guitar Players Palm Mute',
				channel: 'JustinGuitar',
				youtubeId: '5H7Q6dSxuQc',
				durationHint: '~8 mnt',
				whatToWatch:
					'Amati bagaimana Justin menggeser posisi telapak tangan maju-mundur untuk menunjukkan perubahan karakter suara dari open ke chug ideal.',
				searchQuery: 'JustinGuitar how rock guitar players palm mute'
			},
			{
				id: 'demo-b3-downpick',
				title: 'Downpicking Technique Breakdown',
				channel: 'Metal Rhythm Reference',
				youtubeId: 'qybgmWsoczI',
				durationHint: '~7 mnt',
				whatToWatch:
					'Perhatikan ukuran ayunan kecil tangan kanan dan posisi jangkar agar tidak kelelahan saat tempo meningkat.',
				searchQuery: 'metal downpicking technique wrist relaxation'
			}
		]
	},
	routine: [
		{
			order: 1,
			label: 'Aktivasi Chug & Sweet Spot',
			durationMin: 5,
			focus: 'Uji 8th notes palm mute di senar E open sambil mencari titik saddle paling punchy.',
			targetHref: '/latihan/b3-pm-sweet-spot',
			targetLabel: 'Buka PM Sweet Spot'
		},
		{
			order: 2,
			label: 'Sinkopasi & 16th Rest',
			durationMin: 15,
			focus: 'Latih riff sinkopasi & upbeat dengan hitungan "1 e & a" (Rule of 5 sebelum naik BPM).',
			targetHref: '/latihan/b3-syncopation-upbeat',
			targetLabel: 'Buka Sinkopasi & Upbeat'
		},
		{
			order: 3,
			label: 'Downpicking Stamina',
			durationMin: 10,
			focus: 'Speed bursts downpicking: 1 bar 8th rileks diikuti 1 bar aksen rapat ala metal klasik.',
			targetHref: '/latihan/b3-downpicking-endurance',
			targetLabel: 'Buka Downpicking Ketat'
		},
		{
			order: 4,
			label: 'Aplikasi Lagu',
			durationMin: 10,
			focus: 'Mainkan main riff Enter Sandman atau Helena dengan fokus kontras PM vs open accent.',
			targetHref: '/bab/bab-3-tight-rhythm-palm-muting#lagu',
			targetLabel: 'Lihat Lagu Bab 3'
		}
	],
	graduationGates: [
		{
			id: 'g3-1',
			itemKey: 'gate:bab-3-tight-rhythm-palm-muting-1',
			text: 'PM Sweet Spot Lv 3 bersih di 130 BPM (5× berturut-turut) dengan kontras tegas antara chug & open power chord.'
		},
		{
			id: 'g3-2',
			itemKey: 'gate:bab-3-tight-rhythm-palm-muting-2',
			text: 'Sinkopasi & Upbeat Lv 2 terkunci rapat dengan metronom (tidak rushing pada jeda).'
		},
		{
			id: 'g3-3',
			itemKey: 'gate:bab-3-tight-rhythm-palm-muting-3',
			text: 'Mampu menjaga downpicking 8th notes konstan selama 1 menit penuh di 145 BPM tanpa kram lengan.'
		}
	],
	drills: [
		{
			id: 'b3-pm-sweet-spot',
			itemKey: 'drill:b3-pm-sweet-spot',
			chapterSlug: 'bab-3-tight-rhythm-palm-muting',
			title: 'Palm Muting Sweet Spot & Open Accent',
			sourceCredit: 'Troy Stetina',
			tuning: 'E Standard',
			timeSignature: '4/4',
			startBpm: 80,
			targetBpm: 145,
			defaultSubdivision: '1/8',
			whyItMatters:
				'Kontras antara nada teredam (kecil) dan power chord lepas (besar) adalah yang membuat riff rock & metal terasa hidup dan bernapas.',
			stepByStep: [
				'Letakkan sisi kelingking telapak kanan tepat di batas logam saddle bridge.',
				'Mainkan 4 chug senar low E (downstroke semua), lalu buka pergelangan 2 mm tepat saat memetik power chord G5.',
				'Kembali mendarat di sweet spot untuk 4 chug berikutnya tanpa terdengar bunyi "bruk".'
			],
			diagnostics: [
				{
					symptom: 'Suara chug dan open chord terdengar sama-sama bising.',
					cause: 'Telapak kanan terlalu jauh ke belakang (tidak benar-benar menyentuh senar).',
					fix: 'Maju 2–3 mm ke arah pickup bridge sampai ekor getaran langsung terpotong rapi.'
				},
				{
					symptom: 'Open accent terasa terlambat dari ketukan.',
					cause: 'Mengangkat seluruh lengan saat membuka mute.',
					fix: 'Cukup putar pergelangan sedikit ke luar seperti membuka gas motor ringan.'
				}
			],
			levels: [
				{
					level: 1,
					title: 'Dasar: 8th Chug E Open + G5',
					startBpm: 80,
					targetBpm: 112,
					defaultSubdivision: '1/8',
					tip: 'Seluruh 8 nada menggunakan downstroke rata.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 0,
						maxFret: 6,
						caption: 'Low E Open Chug → G5 (Fret 3)',
						markers: [
							{ string: 6, fret: 0, isRoot: true },
							{ string: 6, fret: 3, finger: 1 },
							{ string: 5, fret: 5, finger: 3 }
						]
					},
					tab: `    P.M.-------     P.M.-------
e |------------------------------|
B |------------------------------|
G |------------------------------|
D |-------------5--------------5-|
A |-------------5--------------5-|
E |-0-0-0-0-0-0-3--0-0-0-0-0-0-3-|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 6, fret: 0, beat: 0, durationBeats: 0.4, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 0.5, durationBeats: 0.4, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 1, durationBeats: 0.4, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 1.5, durationBeats: 0.45, technique: 'normal' },
						{ string: 5, fret: 5, beat: 1.5, durationBeats: 0.45, technique: 'normal' },
						{ string: 6, fret: 0, beat: 2, durationBeats: 0.4, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 2.5, durationBeats: 0.4, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 3, durationBeats: 0.4, technique: 'palm_mute' },
						{ string: 6, fret: 3, beat: 3.5, durationBeats: 0.48, technique: 'normal' },
						{ string: 5, fret: 5, beat: 3.5, durationBeats: 0.48, technique: 'normal' }
					]
				},
				{
					level: 2,
					title: 'Variasi: Pola Chug E5 → G5 → A5',
					startBpm: 92,
					targetBpm: 128,
					defaultSubdivision: '1/8',
					tip: 'Biarkan setiap power chord di ketukan 2& dan 4& bernapas penuh sebelum kembali ke chug.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 0,
						maxFret: 8,
						caption: 'Low E Chug + Aksen G5 (3) & A5 (5)',
						markers: [
							{ string: 6, fret: 0, isRoot: true },
							{ string: 6, fret: 3, finger: 1 },
							{ string: 5, fret: 5, finger: 3 },
							{ string: 6, fret: 5, finger: 1 },
							{ string: 5, fret: 7, finger: 3 }
						]
					},
					tab: `    P.M.-----     P.M.-----
e |-----------------------------|
B |-----------------------------|
G |-----------------------------|
D |-----------5-------------7---|
A |-----------5-------------7-2-|
E |-0-0-0-0---3---0-0-0-0---5-0-|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 6, fret: 0, beat: 0, durationBeats: 0.4, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 0.5, durationBeats: 0.4, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 1, durationBeats: 0.4, technique: 'palm_mute' },
						{ string: 6, fret: 3, beat: 1.5, durationBeats: 0.48, technique: 'normal' },
						{ string: 5, fret: 5, beat: 1.5, durationBeats: 0.48, technique: 'normal' },
						{ string: 6, fret: 0, beat: 2, durationBeats: 0.4, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 2.5, durationBeats: 0.4, technique: 'palm_mute' },
						{ string: 6, fret: 5, beat: 3, durationBeats: 0.48, technique: 'normal' },
						{ string: 5, fret: 7, beat: 3, durationBeats: 0.48, technique: 'normal' },
						{ string: 6, fret: 0, beat: 3.5, durationBeats: 0.45, technique: 'normal' },
						{ string: 5, fret: 2, beat: 3.5, durationBeats: 0.45, technique: 'normal' }
					]
				},
				{
					level: 3,
					title: 'Musikal: Heavy Groove Ala Enter Sandman',
					startBpm: 100,
					targetBpm: 145,
					defaultSubdivision: '1/8',
					tip: 'Tambahkan aksen F5→E5 berat di ujung bar untuk melatih stamina downpicking + mute cepat.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 0,
						maxFret: 7,
						caption: 'Pola Low E → F5 → E5 (Phrygian Crunch)',
						markers: [
							{ string: 6, fret: 0, isRoot: true },
							{ string: 6, fret: 1, finger: 1 },
							{ string: 6, fret: 3, finger: 3 },
							{ string: 5, fret: 5, finger: 4 }
						]
					},
					tab: `    P.M.-------     P.M.---
e |----------------------------|
B |----------------------------|
G |----------------------------|
D |----------------------------|
A |-2-2-2-2---3-2---2-2-2---5--|
E |-0-0-0-0---1-0---0-0-0---3--|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 6, fret: 0, beat: 0, durationBeats: 0.4, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 0.5, durationBeats: 0.4, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 1, durationBeats: 0.4, technique: 'palm_mute' },
						{ string: 6, fret: 1, beat: 1.5, durationBeats: 0.45, technique: 'normal' },
						{ string: 6, fret: 0, beat: 2, durationBeats: 0.4, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 2.5, durationBeats: 0.4, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 3, durationBeats: 0.4, technique: 'palm_mute' },
						{ string: 6, fret: 3, beat: 3.5, durationBeats: 0.48, technique: 'normal' },
						{ string: 5, fret: 5, beat: 3.5, durationBeats: 0.48, technique: 'normal' }
					]
				}
			]
		},
		{
			id: 'b3-syncopation-upbeat',
			itemKey: 'drill:b3-syncopation-upbeat',
			chapterSlug: 'bab-3-tight-rhythm-palm-muting',
			title: 'Upbeat, Sinkopasi & 16th Rest Staccato',
			sourceCredit: 'Troy Stetina (Rhythm Vol. 1)',
			tuning: 'E Standard',
			timeSignature: '4/4',
			startBpm: 72,
			targetBpm: 128,
			defaultSubdivision: '1/16',
			whyItMatters:
				'Perbedaan terbesar antara gitaris kamar dan pemain band solid ada di akurasi hitungan off-beat (&) serta disiplin memotong nada saat istirahat.',
			stepByStep: [
				'Hitung keras "1 e & a 2 e & a" sambil kaki mengetuk stabil di 1-2-3-4.',
				'Pada aksen upbeat (hitungan "&"), pastikan nada jatuh tepat di tengah dua ketukan metronom.',
				'Gunakan telapak kanan untuk memotong suara pada tanda istirahat (staccato), karena diam adalah bagian dari ritme!'
			],
			diagnostics: [
				{
					symptom: 'Pola upbeat terasa bergeser jadi triplet/swing tanpa sengaja.',
					cause: 'Tidak mengacu pada grid 16th di kepala.',
					fix: 'Nyalakan subdivisi 1/8 atau 1/16 di metronom untuk sementara hingga telinga mengunci posisi tepat di tengah.'
				},
				{
					symptom: 'Terdengar kabur pada pola berhenti mendadak.',
					cause: 'Hanya melepas tangan kiri tanpa membantu redam dengan telapak kanan.',
					fix: 'Tutup kedua tangan bersamaan tepat di ketukan istirahat.'
				}
			],
			levels: [
				{
					level: 1,
					title: 'Dasar: Aksen Upbeat (&) di E5',
					startBpm: 72,
					targetBpm: 100,
					defaultSubdivision: '1/8',
					tip: 'Kunci hitungan: 1 (diam) & (MAIN!) 2 (diam) & (MAIN!).',
					fretboard: {
						tuning: 'E Standard',
						minFret: 0,
						maxFret: 6,
						caption: 'E5 & G5 Staccato Upbeat',
						markers: [
							{ string: 6, fret: 0, isRoot: true },
							{ string: 5, fret: 2, finger: 1 },
							{ string: 6, fret: 3, finger: 1 },
							{ string: 5, fret: 5, finger: 3 }
						]
					},
					tab: `    1  &  2  &  3  &  4  &   (x = potong rapat)
e |-------------------------|
B |-------------------------|
G |-------------------------|
D |-------------------------|
A |-x--2--x--2--x--5--x--2--|
E |-x--0--x--0--x--3--x--0--|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 6, fret: 0, beat: 0, durationBeats: 0.2, technique: 'dead_note' },
						{ string: 6, fret: 0, beat: 0.5, durationBeats: 0.35, technique: 'normal' },
						{ string: 5, fret: 2, beat: 0.5, durationBeats: 0.35, technique: 'normal' },
						{ string: 6, fret: 0, beat: 1, durationBeats: 0.2, technique: 'dead_note' },
						{ string: 6, fret: 0, beat: 1.5, durationBeats: 0.35, technique: 'normal' },
						{ string: 5, fret: 2, beat: 1.5, durationBeats: 0.35, technique: 'normal' },
						{ string: 6, fret: 3, beat: 2, durationBeats: 0.2, technique: 'dead_note' },
						{ string: 6, fret: 3, beat: 2.5, durationBeats: 0.35, technique: 'normal' },
						{ string: 5, fret: 5, beat: 2.5, durationBeats: 0.35, technique: 'normal' },
						{ string: 6, fret: 0, beat: 3, durationBeats: 0.2, technique: 'dead_note' },
						{ string: 6, fret: 0, beat: 3.5, durationBeats: 0.35, technique: 'normal' },
						{ string: 5, fret: 2, beat: 3.5, durationBeats: 0.35, technique: 'normal' }
					]
				},
				{
					level: 2,
					title: 'Variasi: Sinkopasi 16th (Anticipation)',
					startBpm: 76,
					targetBpm: 112,
					defaultSubdivision: '1/16',
					tip: 'Pukul chord sedikit lebih awal pada "2a" atau "3&" untuk dorongan rock agresif.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 0,
						maxFret: 7,
						caption: 'Sinkopasi A5–G5–E5',
						markers: [
							{ string: 6, fret: 5, isRoot: true, finger: 1 },
							{ string: 5, fret: 7, finger: 3 },
							{ string: 6, fret: 3, finger: 1 },
							{ string: 5, fret: 5, finger: 3 },
							{ string: 6, fret: 0 }
						]
					},
					tab: `    1   &  2  a   3   &   4   a
e |------------------------------|
B |------------------------------|
G |------------------------------|
D |-7---7-----5-------5----------|
A |-7---7-----5-------5---2---2--|
E |-5---5-----3---x---3---0---0--|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 6, fret: 5, beat: 0, durationBeats: 0.4, technique: 'palm_mute' },
						{ string: 6, fret: 5, beat: 0.5, durationBeats: 0.45, technique: 'normal' },
						{ string: 5, fret: 7, beat: 0.5, durationBeats: 0.45, technique: 'normal' },
						{ string: 6, fret: 3, beat: 1.75, durationBeats: 0.45, technique: 'normal' },
						{ string: 5, fret: 5, beat: 1.75, durationBeats: 0.45, technique: 'normal' },
						{ string: 6, fret: 3, beat: 2.25, durationBeats: 0.2, technique: 'dead_note' },
						{ string: 6, fret: 3, beat: 2.5, durationBeats: 0.45, technique: 'normal' },
						{ string: 5, fret: 5, beat: 2.5, durationBeats: 0.45, technique: 'normal' },
						{ string: 6, fret: 0, beat: 3, durationBeats: 0.4, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 3.75, durationBeats: 0.25, technique: 'normal' }
					]
				},
				{
					level: 3,
					title: 'Musikal: Staccato Modern Riff + 16th Rest',
					startBpm: 88,
					targetBpm: 128,
					defaultSubdivision: '1/16',
					tip: 'Setiap nada terakhir sebelum jeda wajib diputus bersih tanpa ekor distorsi.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 0,
						maxFret: 8,
						caption: 'Chug Staccato E Minor (0, 3, 5, 6)',
						markers: [
							{ string: 6, fret: 0, isRoot: true },
							{ string: 6, fret: 3, finger: 1 },
							{ string: 6, fret: 5, finger: 3 },
							{ string: 6, fret: 6, finger: 4 }
						]
					},
					tab: `    P.M.--      P.M.--      P.M.--
e |---------------------------------|
B |---------------------------------|
G |---------------------------------|
D |---------------------------------|
A |---------------------------------|
E |-0-0-0--x-3--0-0-0--x-5--0-0-6-5-|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 6, fret: 0, beat: 0, durationBeats: 0.2, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 0.25, durationBeats: 0.2, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 0.5, durationBeats: 0.2, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 0.75, durationBeats: 0.15, technique: 'dead_note' },
						{ string: 6, fret: 3, beat: 1, durationBeats: 0.35, technique: 'normal' },
						{ string: 6, fret: 0, beat: 1.5, durationBeats: 0.2, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 1.75, durationBeats: 0.2, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 2, durationBeats: 0.2, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 2.25, durationBeats: 0.15, technique: 'dead_note' },
						{ string: 6, fret: 5, beat: 2.5, durationBeats: 0.35, technique: 'normal' },
						{ string: 6, fret: 0, beat: 3, durationBeats: 0.2, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 3.25, durationBeats: 0.2, technique: 'palm_mute' },
						{ string: 6, fret: 6, beat: 3.5, durationBeats: 0.25, technique: 'normal' },
						{ string: 6, fret: 5, beat: 3.75, durationBeats: 0.25, technique: 'normal' }
					]
				}
			]
		},
		{
			id: 'b3-downpicking-endurance',
			itemKey: 'drill:b3-downpicking-endurance',
			chapterSlug: 'bab-3-tight-rhythm-palm-muting',
			title: 'Downpicking Ketat & Stamina Tempo',
			sourceCredit: 'Bernth / Troy Stetina',
			tuning: 'E Standard',
			timeSignature: '4/4',
			startBpm: 110,
			targetBpm: 175,
			defaultSubdivision: '1/8',
			whyItMatters:
				'Downpicking memberi serangan nada yang jauh lebih galak & seragam dibanding alternate picking pada riff thrash, pop-punk cepat, dan emo chorus.',
			stepByStep: [
				'Jaga hanya ~1.5 mm ujung pick mengenai senar supaya ayunan balik ke atas tidak membuang waktu.',
				'Gunakan pola kecepatan bertahap: 1 bar downpick santai + 1 bar buru cepat dengan relaksasi penuh di bahu.',
				'Berhenti segera jika otot lengan terasa kaku; tunggu 20 detik baru ulangi.'
			],
			diagnostics: [
				{
					symptom: 'Setelah 4 bar, tempo mulai melambat dan tangan kaku.',
					cause: 'Menggunakan otot siku/bahu penuh dan menekan pick terlalu kencang.',
					fix: 'Pindahkan pusat gerak ke rotasi pergelangan tangan & turunkan 15 BPM sampai terasa memantul ringan.'
				}
			],
			levels: [
				{
					level: 1,
					title: 'Dasar: 8th Downpick Rata (Low E)',
					startBpm: 110,
					targetBpm: 140,
					defaultSubdivision: '1/8',
					tip: 'Seluruh 8 nada adalah Downstroke (D) dengan volume & warna suara identik.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 0,
						maxFret: 4,
						caption: 'Anchor Senar Low E Open (PM)',
						markers: [{ string: 6, fret: 0, isRoot: true }]
					},
					tab: `    D D D D D D D D  (P.M.---------)
e |-----------------|
B |-----------------|
G |-----------------|
D |-----------------|
A |-----------------|
E |-0-0-0-0-0-0-0-0-|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 6, fret: 0, beat: 0, durationBeats: 0.4, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 0.5, durationBeats: 0.4, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 1, durationBeats: 0.4, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 1.5, durationBeats: 0.4, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 2, durationBeats: 0.4, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 2.5, durationBeats: 0.4, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 3, durationBeats: 0.4, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 3.5, durationBeats: 0.4, technique: 'palm_mute' }
					]
				},
				{
					level: 2,
					title: 'Variasi: Chug + Pergantian Bass Note',
					startBpm: 120,
					targetBpm: 158,
					defaultSubdivision: '1/8',
					tip: 'Selaraskan jatuhnya jari kiri tepat bersamaan dengan serangan downstroke.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 0,
						maxFret: 5,
						caption: 'Low E Pedal → F# (2) → G (3)',
						markers: [
							{ string: 6, fret: 0, isRoot: true },
							{ string: 6, fret: 2, finger: 1 },
							{ string: 6, fret: 3, finger: 2 }
						]
					},
					tab: `    D D D D D D D D  (P.M.---------)
e |-----------------|
B |-----------------|
G |-----------------|
D |-----------------|
A |-----------------|
E |-0-0-2-0-0-3-0-2-|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 6, fret: 0, beat: 0, durationBeats: 0.4, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 0.5, durationBeats: 0.4, technique: 'palm_mute' },
						{ string: 6, fret: 2, beat: 1, durationBeats: 0.4, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 1.5, durationBeats: 0.4, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 2, durationBeats: 0.4, technique: 'palm_mute' },
						{ string: 6, fret: 3, beat: 2.5, durationBeats: 0.4, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 3, durationBeats: 0.4, technique: 'palm_mute' },
						{ string: 6, fret: 2, beat: 3.5, durationBeats: 0.4, technique: 'palm_mute' }
					]
				},
				{
					level: 3,
					title: 'Musikal: Fast Punk/Thrash Pedal (Prep Puppets)',
					startBpm: 135,
					targetBpm: 175,
					defaultSubdivision: '1/8',
					tip: 'Gunakan micro-chunk 4 nada dulu, baru sambungkan menjadi 1 bar utuh.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 0,
						maxFret: 4,
						caption: 'Kromatik Turun E Standard (Prep Master of Puppets)',
						markers: [
							{ string: 6, fret: 0, isRoot: true },
							{ string: 5, fret: 2, finger: 1 },
							{ string: 5, fret: 1, finger: 1 },
							{ string: 6, fret: 3, finger: 3 },
							{ string: 6, fret: 2, finger: 2 }
						]
					},
					tab: `    D D D D D D D D  (P.M.---------)
e |-----------------|
B |-----------------|
G |-----------------|
D |-----------------|
A |---2-0-1-0-------|
E |-0---------3-0-2-|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 6, fret: 0, beat: 0, durationBeats: 0.4, technique: 'palm_mute' },
						{ string: 5, fret: 2, beat: 0.5, durationBeats: 0.4, technique: 'normal' },
						{ string: 6, fret: 0, beat: 1, durationBeats: 0.4, technique: 'palm_mute' },
						{ string: 5, fret: 1, beat: 1.5, durationBeats: 0.4, technique: 'normal' },
						{ string: 6, fret: 0, beat: 2, durationBeats: 0.4, technique: 'palm_mute' },
						{ string: 6, fret: 3, beat: 2.5, durationBeats: 0.4, technique: 'normal' },
						{ string: 6, fret: 0, beat: 3, durationBeats: 0.4, technique: 'palm_mute' },
						{ string: 6, fret: 2, beat: 3.5, durationBeats: 0.4, technique: 'normal' }
					]
				}
			]
		}
	],
	songs: [
		{
			id: 'b3-enter-sandman',
			itemKey: 'song:b3-enter-sandman',
			chapterSlug: 'bab-3-tight-rhythm-palm-muting',
			title: 'Enter Sandman',
			artist: 'Metallica',
			tuning: 'E Standard',
			focusTag: 'Heavy Palm Muting & Tight Groove',
			youtubeId: 'CD-E-LDc384',
			practiceStages: [
				{
					stage: 1,
					title: 'Main Riff Bersih & PM Verse',
					tempoHint: '65–80%',
					focus: 'Jaga artikulasi nada F–E di main riff dan keketatan chug low E.'
				},
				{
					stage: 2,
					title: 'Pre-Chorus & Chorus Power Chords',
					tempoHint: '85–100%',
					focus: 'Latih perubahan aksen F#5 → G5 → F5 → E5 tanpa buru-buru.'
				},
				{
					stage: 3,
					title: 'Full Rhythm + Intro/Bridge',
					tempoHint: '100%',
					focus: 'Rekam 1 take rhythm penuh dan periksa apakah palm mute stabil di seluruh lagu.'
				}
			]
		},
		{
			id: 'b3-helena',
			itemKey: 'song:b3-helena',
			chapterSlug: 'bab-3-tight-rhythm-palm-muting',
			title: 'Helena',
			artist: 'My Chemical Romance',
			tuning: 'E Standard',
			focusTag: 'Octave Chords & Fast Downpicking Chugs',
			youtubeId: 'UCCyoocDxBA',
			practiceStages: [
				{
					stage: 1,
					title: 'Intro Octave & Verse PM Chugs',
					tempoHint: '65–80%',
					focus: 'Bersihkan octave slide dan pastikan senar D tengah selalu mati.'
				},
				{
					stage: 2,
					title: 'Chorus Cepat & Breakdown',
					tempoHint: '85–100%',
					focus: 'Jaga pergelangan tetap lentur pada downpicking beruntun di tempo cepat.'
				},
				{
					stage: 3,
					title: 'Play-Through Penuh',
					tempoHint: '100%',
					focus: 'Satukan seluruh bagian dari intro sampai outro dengan groove menyatu.'
				}
			]
		}
	]
};
