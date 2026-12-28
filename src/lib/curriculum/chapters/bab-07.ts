import type { Chapter } from '../types';

export const bab07: Chapter = {
	slug: 'bab-7-alternate-picking-mechanics',
	number: 7,
	phase: 2,
	phaseLabel: 'FASE 2 · JAGO LEAD',
	title: 'Biomekanika Alternate Picking (Pickslanting, 2NPS & Speed Bursts)',
	shortTitle: 'Alternate Picking',
	toneStage: 'Hard Rock → High-Gain Lead',
	summary:
		'Berhenti menabrak "tembok kecepatan". Pahami geometri escape motion (USX/DSX Troy Grady), kuasai pola 6-nada Paul Gilbert, dan terapkan speed bursts & micro-chunking.',
	tunings: ['E Standard'],
	handbook: {
		goal: 'Mencapai picking cepat, tajam, dan sinkron sempurna di lintas senar tanpa nyeri pergelangan tangan dengan memperbaiki geometri pick, bukan memaksa otot.',
		toneTip:
			'Latih alternate picking dengan gain SEDANG atau bahkan clean sekali seminggu agar tidak ada kesalahan sinkronisasi yang tertutup distorsi.',
		coreConcepts: [
			'Pickslanting / Escape Motion (Troy Grady): jika pick berjalan datar lurus, ujungnya akan terperangkap di antara dua senar ("garage spike"). Memiringkan bidang pick tipis membuat upstroke (DSX/DWPS) atau downstroke (USX/UWPS) otomatis keluar bebas di atas senar.',
			'Speed Bursts (Bernth & Ben Eller): menaikkan metronom +2 BPM terus-menerus sering melatih ketegangan. Sebaliknya, melompat ke tempo target untuk hanya 4–6 nada lalu langsung rileks melatih sistem saraf merasakan gerakan cepat yang benar.',
			'Micro-Chunking: jika 1 bagian tersendat di nada ke-7, ulangi HANYA nada 6–7–8 sampai 5× bersih berturut-turut; jangan ulang seluruh bar dari awal.'
		],
		mechanics: [
			'Hanya ujung sangat tipis pick (~1 mm) yang menyentuh senar; makin dalam pick masuk, makin besar hambatan dan makin lambat perpindahan.',
			'Gunakan Downward Pickslanting (ujung atas pick sedikit mengarah ke bawah/lantai) pada pola 2NPS (pentatonik) supaya setiap UPSTROKE bebas melompat ke senar berikutnya.',
			'Pada pola Paul Gilbert 6-note (3 nada per senar + outside crossing), perhatikan ketukan 1 selalu jatuh stabil dan gerakan pergelangan tetap kompak.'
		],
		commonMistakes: [
			{
				symptom: 'Pick terasa "nyangkut" atau bunyi srek tepat saat pindah senar.',
				cause: 'Tidak ada jalur keluar (escape path) karena pick bergerak terlalu datar di antara senar.',
				fix: 'Rekam video close-up tangan kanan dari ujung bridge dengan HP lalu terapkan sudut kemiringan ringan (pickslanting).'
			},
			{
				symptom: 'Tangan kanan lebih cepat dari jari kiri (suara tidak fokus/sloppy).',
				cause: 'Sinkronisasi dua tangan belum terkunci di tempo lambat.',
				fix: 'Turunkan tempo 20 BPM, latih pola 1 senar (Level 1) sampai tiap serangan pick berbunyi identik bersama jatuhnya jari kiri.'
			},
			{
				symptom: 'Bahu kanan ikut naik & menegang saat speed burst.',
				cause: 'Otak menganggap kecepatan = tenaga otot besar.',
				fix: 'Hentikan sejenak, jatuhkan bahu, tarik napas, dan ulangi burst hanya dengan 4 nada sangat ringan.'
			}
		],
		demoVideos: [
			{
				id: 'demo-b7-dwps',
				title: 'Cracking the Code Ep. 9: Downward Pickslanting',
				channel: 'Troy Grady',
				youtubeId: '7TnddE2k598',
				durationHint: '~14 mnt',
				whatToWatch:
					'Lihat rekaman gerak lambat posisi pick Yngwie Malmsteen; perhatikan bagaimana sudut miring kecil membuat perpindahan senar bebas hambatan.',
				searchQuery: 'Troy Grady Cracking the Code downward pickslanting'
			}
		]
	},
	routine: [
		{
			order: 1,
			label: 'Aktivasi 1-Senar Micro-Picking',
			durationMin: 5,
			focus: 'Speed bursts ringan di senar e (4 nada + istirahat) untuk membangun gerakan hemat ruang.',
			targetHref: '/latihan/b7-speed-burst-chunk',
			targetLabel: 'Buka Speed Burst & Chunk'
		},
		{
			order: 2,
			label: 'Paul Gilbert 6-Note Crossing',
			durationMin: 15,
			focus: 'Micro-chunking 6 nada di senar B & e memakai Rule of 5 sebelum menaikkan BPM.',
			targetHref: '/latihan/b7-paul-gilbert-6',
			targetLabel: 'Buka Paul Gilbert 6-Note'
		},
		{
			order: 3,
			label: '2NPS Pickslanting & Punisher',
			durationMin: 10,
			focus: 'Uji konsistensi upward escape pada 2NPS pentatonik lintas 4 senar.',
			targetHref: '/latihan/b7-pickslanting-2nps',
			targetLabel: 'Buka 2NPS & Punisher'
		},
		{
			order: 4,
			label: 'Aplikasi Lagu',
			durationMin: 10,
			focus: 'Latih Plug In Baby (riff lintas senar), Ready Steady Go, atau Master of Puppets per bagian.',
			targetHref: '/bab/bab-7-alternate-picking-mechanics#lagu',
			targetLabel: 'Lihat Lagu Bab 7'
		}
	],
	graduationGates: [
		{
			id: 'g7-1',
			itemKey: 'gate:bab-7-alternate-picking-mechanics-1',
			text: 'Single-string Speed Burst Lv 3 terdengar rata dan bebas tegang di 135+ BPM (1/16).'
		},
		{
			id: 'g7-2',
			itemKey: 'gate:bab-7-alternate-picking-mechanics-2',
			text: 'Paul Gilbert 6-Note Pattern bersih 5× berturut-turut di 120 BPM (triplet/sextuplet).'
		},
		{
			id: 'g7-3',
			itemKey: 'gate:bab-7-alternate-picking-mechanics-3',
			text: 'Mampu mengaudit rekaman close-up tangan kanan sendiri dan mengonfirmasi jalur escape bersih saat pindah senar.'
		}
	],
	drills: [
		{
			id: 'b7-speed-burst-chunk',
			itemKey: 'drill:b7-speed-burst-chunk',
			chapterSlug: 'bab-7-alternate-picking-mechanics',
			title: 'Micro-Chunking & Single-String Speed Bursts',
			sourceCredit: 'Bernth / Ben Eller',
			tuning: 'E Standard',
			timeSignature: '4/4',
			startBpm: 75,
			targetBpm: 160,
			defaultSubdivision: '1/16',
			whyItMatters:
				'Membiasakan tangan kanan dan kiri sinkron di 1 senar dulu menghilangkan 70% masalah sloppiness sebelum kamu menambah kerumitan pindah senar.',
			stepByStep: [
				'Mainkan 1 ketukan 1/8 santai diikuti ledakan 4 nada 1/16 lalu langsung rileks.',
				'Gunakan hanya ~1 mm ujung pick, karena gerakan kecil jauh lebih akurat.',
				'Naikkan tempo sementara +15 BPM hanya untuk 1 bar burst agar saraf terbiasa dengan kecepatan tinggi tanpa tegang.'
			],
			diagnostics: [
				{
					symptom: 'Nada ke-3 atau ke-4 dalam burst terdengar beradu/kabur.',
					cause: 'Jari manis/kelingking jatuh terlambat daripada petikan pick.',
					fix: 'Pecah menjadi chunk 2 nada dulu, lalu 3 nada, baru 4 nada.'
				}
			],
			levels: [
				{
					level: 1,
					title: 'Dasar: 4-Nada Burst + Jeda Rileks',
					startBpm: 75,
					targetBpm: 112,
					defaultSubdivision: '1/16',
					tip: 'Setiap selesai mendarat di nada ke-5, istirahat sejenak sambil melemaskan telapak.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 4,
						maxFret: 10,
						caption: 'Senar e (Fret 5–7–8)',
						markers: [
							{ string: 1, fret: 5, isRoot: true, finger: 1 },
							{ string: 1, fret: 7, finger: 3 },
							{ string: 1, fret: 8, finger: 4 }
						]
					},
					tab: `    D U D U D (istirahat!)   D U D U D
e |-5-7-8-7-5----------------5-7-8-7-5--|
B |-------------------------------------|
G |-------------------------------------|
D |-------------------------------------|
A |-------------------------------------|
E |-------------------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 1, fret: 5, beat: 0, durationBeats: 0.22 },
						{ string: 1, fret: 7, beat: 0.25, durationBeats: 0.22 },
						{ string: 1, fret: 8, beat: 0.5, durationBeats: 0.22 },
						{ string: 1, fret: 7, beat: 0.75, durationBeats: 0.22 },
						{ string: 1, fret: 5, beat: 1, durationBeats: 0.45 },
						{ string: 1, fret: 5, beat: 2, durationBeats: 0.22 },
						{ string: 1, fret: 7, beat: 2.25, durationBeats: 0.22 },
						{ string: 1, fret: 8, beat: 2.5, durationBeats: 0.22 },
						{ string: 1, fret: 7, beat: 2.75, durationBeats: 0.22 },
						{ string: 1, fret: 5, beat: 3, durationBeats: 0.45 }
					]
				},
				{
					level: 2,
					title: 'Variasi: Kontinu 16th Sinkronisasi',
					startBpm: 88,
					targetBpm: 135,
					defaultSubdivision: '1/16',
					tip: 'Seluruh 16 nada dalam 1 bar wajib rata volumenya, dengan aksen ringan tiap ketukan 1-2-3-4.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 4,
						maxFret: 10,
						caption: 'Senar e: Loop 5-7-8-7 Kontinu',
						markers: [
							{ string: 1, fret: 5, isRoot: true, finger: 1 },
							{ string: 1, fret: 7, finger: 3 },
							{ string: 1, fret: 8, finger: 4 }
						]
					},
					tab: `    D U D U D U D U D U D U D U D U
e |-5-7-8-7-5-7-8-7-5-7-8-7-5-7-8-7-|
B |---------------------------------|
G |---------------------------------|
D |---------------------------------|
A |---------------------------------|
E |---------------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 1, fret: 5, beat: 0, durationBeats: 0.22 },
						{ string: 1, fret: 7, beat: 0.25, durationBeats: 0.22 },
						{ string: 1, fret: 8, beat: 0.5, durationBeats: 0.22 },
						{ string: 1, fret: 7, beat: 0.75, durationBeats: 0.22 },
						{ string: 1, fret: 5, beat: 1, durationBeats: 0.22 },
						{ string: 1, fret: 7, beat: 1.25, durationBeats: 0.22 },
						{ string: 1, fret: 8, beat: 1.5, durationBeats: 0.22 },
						{ string: 1, fret: 7, beat: 1.75, durationBeats: 0.22 },
						{ string: 1, fret: 5, beat: 2, durationBeats: 0.22 },
						{ string: 1, fret: 7, beat: 2.25, durationBeats: 0.22 },
						{ string: 1, fret: 8, beat: 2.5, durationBeats: 0.22 },
						{ string: 1, fret: 7, beat: 2.75, durationBeats: 0.22 },
						{ string: 1, fret: 5, beat: 3, durationBeats: 0.22 },
						{ string: 1, fret: 7, beat: 3.25, durationBeats: 0.22 },
						{ string: 1, fret: 8, beat: 3.5, durationBeats: 0.22 },
						{ string: 1, fret: 7, beat: 3.75, durationBeats: 0.22 }
					]
				},
				{
					level: 3,
					title: 'Musikal: Tremolo Pedal Burst (Gaya Muse)',
					startBpm: 95,
					targetBpm: 160,
					defaultSubdivision: '1/16',
					tip: 'Pindahkan fragmen naik ke fret 5–7–8–10–12 seperti riff dramatis hard rock & metal.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 4,
						maxFret: 13,
						caption: 'Run Horizontal Senar e (Fret 5, 7, 8, 10, 12)',
						markers: [
							{ string: 1, fret: 5, isRoot: true, finger: 1 },
							{ string: 1, fret: 7, finger: 2 },
							{ string: 1, fret: 8, finger: 3 },
							{ string: 1, fret: 10, finger: 1 },
							{ string: 1, fret: 12, finger: 3 }
						]
					},
					tab: `e |-5-5-7-7-8-8-7-7-8-8-10-10-12-10-8-7-|
B |-------------------------------------|
G |-------------------------------------|
D |-------------------------------------|
A |-------------------------------------|
E |-------------------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 1, fret: 5, beat: 0, durationBeats: 0.22 },
						{ string: 1, fret: 5, beat: 0.25, durationBeats: 0.22 },
						{ string: 1, fret: 7, beat: 0.5, durationBeats: 0.22 },
						{ string: 1, fret: 7, beat: 0.75, durationBeats: 0.22 },
						{ string: 1, fret: 8, beat: 1, durationBeats: 0.22 },
						{ string: 1, fret: 8, beat: 1.25, durationBeats: 0.22 },
						{ string: 1, fret: 7, beat: 1.5, durationBeats: 0.22 },
						{ string: 1, fret: 7, beat: 1.75, durationBeats: 0.22 },
						{ string: 1, fret: 8, beat: 2, durationBeats: 0.22 },
						{ string: 1, fret: 8, beat: 2.25, durationBeats: 0.22 },
						{ string: 1, fret: 10, beat: 2.5, durationBeats: 0.22 },
						{ string: 1, fret: 10, beat: 2.75, durationBeats: 0.22 },
						{ string: 1, fret: 12, beat: 3, durationBeats: 0.22 },
						{ string: 1, fret: 10, beat: 3.25, durationBeats: 0.22 },
						{ string: 1, fret: 8, beat: 3.5, durationBeats: 0.22 },
						{ string: 1, fret: 7, beat: 3.75, durationBeats: 0.22 }
					]
				}
			]
		},
		{
			id: 'b7-paul-gilbert-6',
			itemKey: 'drill:b7-paul-gilbert-6',
			chapterSlug: 'bab-7-alternate-picking-mechanics',
			title: 'Paul Gilbert 6-Note Outside Crossing',
			sourceCredit: 'Paul Gilbert / Troy Grady',
			tuning: 'E Standard',
			timeSignature: '4/4',
			startBpm: 72,
			targetBpm: 145,
			defaultSubdivision: 'triplet',
			whyItMatters:
				'Salah satu latihan alternate picking paling terkenal di dunia karena memaksa kedua tangan mengatasi perpindahan senar di kecepatan shred tanpa tersandung.',
			stepByStep: [
				'Gunakan jari 1-2-4 di senar B (5-7-8) dan jari 1-3-4 di senar e (5-7-8).',
				'Pola 6 nada: e5(D) → B8(U) → B7(D) → B5(U) → B7(D) → B8(U) lalu ulangi.',
				'Gunakan Downward Pickslanting tipis agar peralihan dari e5 ke B8 bersih keluar tanpa menyangkut.'
			],
			diagnostics: [
				{
					symptom: 'Selalu tersendat saat kembali dari senar B8 ke senar e5.',
					cause: 'Arah pick belum miring keluar pada upstroke terakhir di senar B.',
					fix: 'Coba mulai seluruh pola dengan Upstroke sekali untuk membandingkan mana escape motion paling alami di tanganmu.'
				}
			],
			levels: [
				{
					level: 1,
					title: 'Dasar: 1 Siklus 6-Nada (Lambat & Bersih)',
					startBpm: 72,
					targetBpm: 102,
					defaultSubdivision: 'triplet',
					tip: 'Selesaikan 6 nada dengan jeda kecil sebelum mengulang agar tidak terburu-buru.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 4,
						maxFret: 10,
						caption: 'Pola Paul Gilbert (B: 5-7-8, e: 5)',
						markers: [
							{ string: 2, fret: 5, finger: 1 },
							{ string: 2, fret: 7, finger: 2 },
							{ string: 2, fret: 8, finger: 4 },
							{ string: 1, fret: 5, isRoot: true, finger: 1 }
						]
					},
					tab: `    D U D U D U   (berhenti)
e |-5-------------------------|
B |---8-7-5-7-8---------------|
G |---------------------------|
D |---------------------------|
A |---------------------------|
E |---------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 1, fret: 5, beat: 0, durationBeats: 0.3 },
						{ string: 2, fret: 8, beat: 0.33, durationBeats: 0.3 },
						{ string: 2, fret: 7, beat: 0.66, durationBeats: 0.3 },
						{ string: 2, fret: 5, beat: 1, durationBeats: 0.3 },
						{ string: 2, fret: 7, beat: 1.33, durationBeats: 0.3 },
						{ string: 2, fret: 8, beat: 1.66, durationBeats: 0.35 }
					]
				},
				{
					level: 2,
					title: 'Variasi: Dua Siklus Terhubung Kontinu',
					startBpm: 80,
					targetBpm: 120,
					defaultSubdivision: 'triplet',
					tip: 'Pastikan jari 1 langsung siap menekan senar e5 tepat saat jari 4 menyentuh B8.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 4,
						maxFret: 10,
						caption: 'Loop Kontinu 6-Nada (e5 → B8-7-5-7-8)',
						markers: [
							{ string: 2, fret: 5, finger: 1 },
							{ string: 2, fret: 7, finger: 2 },
							{ string: 2, fret: 8, finger: 4 },
							{ string: 1, fret: 5, isRoot: true, finger: 1 }
						]
					},
					tab: `    D U D U D U D U D U D U
e |-5-----------5-----------|
B |---8-7-5-7-8---8-7-5-7-8-|
G |-------------------------|
D |-------------------------|
A |-------------------------|
E |-------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 1, fret: 5, beat: 0, durationBeats: 0.3 },
						{ string: 2, fret: 8, beat: 0.33, durationBeats: 0.3 },
						{ string: 2, fret: 7, beat: 0.66, durationBeats: 0.3 },
						{ string: 2, fret: 5, beat: 1, durationBeats: 0.3 },
						{ string: 2, fret: 7, beat: 1.33, durationBeats: 0.3 },
						{ string: 2, fret: 8, beat: 1.66, durationBeats: 0.3 },
						{ string: 1, fret: 5, beat: 2, durationBeats: 0.3 },
						{ string: 2, fret: 8, beat: 2.33, durationBeats: 0.3 },
						{ string: 2, fret: 7, beat: 2.66, durationBeats: 0.3 },
						{ string: 2, fret: 5, beat: 3, durationBeats: 0.3 },
						{ string: 2, fret: 7, beat: 3.33, durationBeats: 0.3 },
						{ string: 2, fret: 8, beat: 3.66, durationBeats: 0.32 }
					]
				},
				{
					level: 3,
					title: 'Musikal: Full Paul Gilbert Climb',
					startBpm: 90,
					targetBpm: 145,
					defaultSubdivision: 'triplet',
					tip: 'Sertakan tangga naik e5–7–8–7–5 di siklus kedua untuk kalimat shred yang utuh.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 4,
						maxFret: 10,
						caption: 'Pola Penuh 6-Nada Naik & Turun (A Minor)',
						markers: [
							{ string: 2, fret: 5, finger: 1 },
							{ string: 2, fret: 7, finger: 2 },
							{ string: 2, fret: 8, finger: 4 },
							{ string: 1, fret: 5, isRoot: true, finger: 1 },
							{ string: 1, fret: 7, finger: 3 },
							{ string: 1, fret: 8, finger: 4 }
						]
					},
					tab: `e |-5-----------5-7-8-7-5---|
B |---8-7-5-7-8-----------8-|
G |-------------------------|
D |-------------------------|
A |-------------------------|
E |-------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 1, fret: 5, beat: 0, durationBeats: 0.3 },
						{ string: 2, fret: 8, beat: 0.33, durationBeats: 0.3 },
						{ string: 2, fret: 7, beat: 0.66, durationBeats: 0.3 },
						{ string: 2, fret: 5, beat: 1, durationBeats: 0.3 },
						{ string: 2, fret: 7, beat: 1.33, durationBeats: 0.3 },
						{ string: 2, fret: 8, beat: 1.66, durationBeats: 0.3 },
						{ string: 1, fret: 5, beat: 2, durationBeats: 0.3 },
						{ string: 1, fret: 7, beat: 2.33, durationBeats: 0.3 },
						{ string: 1, fret: 8, beat: 2.66, durationBeats: 0.3 },
						{ string: 1, fret: 7, beat: 3, durationBeats: 0.3 },
						{ string: 1, fret: 5, beat: 3.33, durationBeats: 0.3 },
						{ string: 2, fret: 8, beat: 3.66, durationBeats: 0.32 }
					]
				}
			]
		},
		{
			id: 'b7-pickslanting-2nps',
			itemKey: 'drill:b7-pickslanting-2nps',
			chapterSlug: 'bab-7-alternate-picking-mechanics',
			title: '2NPS Escape Motion & The Punisher Sync',
			sourceCredit: 'Ben Eller / Troy Grady',
			tuning: 'E Standard',
			timeSignature: '4/4',
			startBpm: 76,
			targetBpm: 150,
			defaultSubdivision: '1/16',
			whyItMatters:
				'Pola 2 nada per senar (pentatonik) membalik perpindahan senar tiap dua ketukan. Menguasai Downward Pickslanting menjamin solo rock/metalmu tidak pernah nyangkut.',
			stepByStep: [
				'Miringkan pick ke bawah (Downward Pickslanting) sehingga setiap UPSTROKE bebas melayang keluar dari senar.',
				'Paksa strict alternate picking (D-U-D-U); jangan menyelipkan sweep/economy picking saat latihan ini.',
				'Uji 1 pasang senar (D→G) sampai halus baru lanjut melintasi 4 senar.'
			],
			diagnostics: [
				{
					symptom: 'Muncul suara petikan ganda atau pick berhenti saat naik dari G ke D.',
					cause: 'Mencoba naik ke senar atas sesudah upstroke tanpa menyesuaikan escape motion.',
					fix: 'Gunakan pola 2NPS menurun atau miringkan pick ke atas/two-way escape pada nada terakhir.'
				}
			],
			levels: [
				{
					level: 1,
					title: 'Dasar: 2NPS Senar D & G (Fret 5–7)',
					startBpm: 76,
					targetBpm: 112,
					defaultSubdivision: '1/8',
					tip: 'Seluruh 8 nada mengikuti D-U-D-U tanpa lompat arah.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 4,
						maxFret: 8,
						caption: '2NPS A Minor Pentatonic (Senar D & G)',
						markers: [
							{ string: 4, fret: 5, finger: 1 },
							{ string: 4, fret: 7, isRoot: true, finger: 3 },
							{ string: 3, fret: 5, finger: 1 },
							{ string: 3, fret: 7, finger: 3 }
						]
					},
					tab: `    D U D U D U D U
e |-----------------|
B |-----------------|
G |---5-7-5---5-7-5-|
D |-5-7-----7-5-7---|
A |-----------------|
E |-----------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 4, fret: 5, beat: 0, durationBeats: 0.45 },
						{ string: 4, fret: 7, beat: 0.5, durationBeats: 0.45 },
						{ string: 3, fret: 5, beat: 1, durationBeats: 0.45 },
						{ string: 3, fret: 7, beat: 1.5, durationBeats: 0.45 },
						{ string: 3, fret: 5, beat: 2, durationBeats: 0.45 },
						{ string: 4, fret: 7, beat: 2.5, durationBeats: 0.45 },
						{ string: 4, fret: 5, beat: 3, durationBeats: 0.45 },
						{ string: 3, fret: 7, beat: 3.5, durationBeats: 0.45 }
					]
				},
				{
					level: 2,
					title: 'Variasi: 2NPS Lintas 4 Senar (D → G → B → e)',
					startBpm: 84,
					targetBpm: 128,
					defaultSubdivision: '1/16',
					tip: 'Seluruh pola turun ke senar tipis adalah jalur ideal DWPS, karena upstroke terakhir tiap senar selalu lolos!',
					fretboard: {
						tuning: 'E Standard',
						minFret: 4,
						maxFret: 9,
						caption: '2NPS Box 1 Empat Senar Atas',
						markers: [
							{ string: 4, fret: 5, finger: 1 },
							{ string: 4, fret: 7, isRoot: true, finger: 3 },
							{ string: 3, fret: 5, finger: 1 },
							{ string: 3, fret: 7, finger: 3 },
							{ string: 2, fret: 5, finger: 1 },
							{ string: 2, fret: 8, finger: 4 },
							{ string: 1, fret: 5, isRoot: true, finger: 1 },
							{ string: 1, fret: 8, finger: 4 }
						]
					},
					tab: `    D U D U D U D U D U D U D U D U
e |-------5-8-5-8---8-5-------------|
B |-----5-8-------------8-5---------|
G |---5-7-------------------7-5-----|
D |-5-7-------------------------7-5-|
A |---------------------------------|
E |---------------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 4, fret: 5, beat: 0, durationBeats: 0.22 },
						{ string: 4, fret: 7, beat: 0.25, durationBeats: 0.22 },
						{ string: 3, fret: 5, beat: 0.5, durationBeats: 0.22 },
						{ string: 3, fret: 7, beat: 0.75, durationBeats: 0.22 },
						{ string: 2, fret: 5, beat: 1, durationBeats: 0.22 },
						{ string: 2, fret: 8, beat: 1.25, durationBeats: 0.22 },
						{ string: 1, fret: 5, beat: 1.5, durationBeats: 0.22 },
						{ string: 1, fret: 8, beat: 1.75, durationBeats: 0.22 },
						{ string: 1, fret: 8, beat: 2, durationBeats: 0.22 },
						{ string: 1, fret: 5, beat: 2.25, durationBeats: 0.22 },
						{ string: 2, fret: 8, beat: 2.5, durationBeats: 0.22 },
						{ string: 2, fret: 5, beat: 2.75, durationBeats: 0.22 },
						{ string: 3, fret: 7, beat: 3, durationBeats: 0.22 },
						{ string: 3, fret: 5, beat: 3.25, durationBeats: 0.22 },
						{ string: 4, fret: 7, beat: 3.5, durationBeats: 0.22 },
						{ string: 4, fret: 5, beat: 3.75, durationBeats: 0.22 }
					]
				},
				{
					level: 3,
					title: 'Musikal: Punisher Riff Crossing (Alternate Ketat)',
					startBpm: 92,
					targetBpm: 150,
					defaultSubdivision: '1/16',
					tip: 'Pola melompat ganjil-genap ini menguji tangan kanan agar tetap sinkron pada inside maupun outside picking.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 4,
						maxFret: 9,
						caption: 'Pola Punisher Sinkronisasi (G & B)',
						markers: [
							{ string: 3, fret: 5, finger: 1 },
							{ string: 3, fret: 6, finger: 2 },
							{ string: 3, fret: 7, finger: 3 },
							{ string: 2, fret: 5, finger: 1 },
							{ string: 2, fret: 6, finger: 2 },
							{ string: 2, fret: 8, finger: 4 }
						]
					},
					tab: `e |---------------------------------|
B |-----5-6-8-6-5-------5-8-6-5-----|
G |-5-6-7---------7-6-5---------7-5-|
D |---------------------------------|
A |---------------------------------|
E |---------------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 3, fret: 5, beat: 0, durationBeats: 0.22 },
						{ string: 3, fret: 6, beat: 0.25, durationBeats: 0.22 },
						{ string: 3, fret: 7, beat: 0.5, durationBeats: 0.22 },
						{ string: 2, fret: 5, beat: 0.75, durationBeats: 0.22 },
						{ string: 2, fret: 6, beat: 1, durationBeats: 0.22 },
						{ string: 2, fret: 8, beat: 1.25, durationBeats: 0.22 },
						{ string: 2, fret: 6, beat: 1.5, durationBeats: 0.22 },
						{ string: 2, fret: 5, beat: 1.75, durationBeats: 0.22 },
						{ string: 3, fret: 7, beat: 2, durationBeats: 0.22 },
						{ string: 3, fret: 6, beat: 2.25, durationBeats: 0.22 },
						{ string: 3, fret: 5, beat: 2.5, durationBeats: 0.22 },
						{ string: 2, fret: 5, beat: 2.75, durationBeats: 0.22 },
						{ string: 2, fret: 8, beat: 3, durationBeats: 0.22 },
						{ string: 2, fret: 6, beat: 3.25, durationBeats: 0.22 },
						{ string: 2, fret: 5, beat: 3.5, durationBeats: 0.22 },
						{ string: 3, fret: 7, beat: 3.75, durationBeats: 0.22 }
					]
				}
			]
		}
	],
	songs: [
		{
			id: 'b7-plug-in-baby',
			itemKey: 'song:b7-plug-in-baby',
			chapterSlug: 'bab-7-alternate-picking-mechanics',
			title: 'Plug In Baby',
			artist: 'Muse',
			tuning: 'E Standard',
			focusTag: 'Cross-String Alternate Picking (Harmonic Minor)',
			youtubeId: 'dbB-mICjkQM',
			practiceStages: [
				{
					stage: 1,
					title: 'Main Riff Lambat (Chunk 4 Nada)',
					tempoHint: '60–75%',
					focus: 'Pastikan transisi lintas senar tidak terdengar bertumpuk di distorsi.'
				},
				{
					stage: 2,
					title: 'Riff 90% + Chorus Power Chords',
					tempoHint: '80–95%',
					focus: 'Kontrol redam saat masuk ke chord lebar chorus.'
				},
				{
					stage: 3,
					title: 'Full Song 100%',
					tempoHint: '100%',
					focus: 'Tuntaskan riff pembuka di awal & akhir lagu tanpa tegang bahu.'
				}
			]
		},
		{
			id: 'b7-ready-steady-go',
			itemKey: 'song:b7-ready-steady-go',
			chapterSlug: 'bab-7-alternate-picking-mechanics',
			title: 'Ready Steady Go',
			artist: "L'Arc~en~Ciel",
			tuning: 'E Standard',
			focusTag: 'High-Energy Alternate Picking & Sync',
			youtubeId: 'NZdjDUjzUiQ',
			practiceStages: [
				{
					stage: 1,
					title: 'Intro Riff & Verse Driving',
					tempoHint: '65–80%',
					focus: 'Jaga konsistensi down-up di tempo tinggi.'
				},
				{
					stage: 2,
					title: 'Bridge & Solo Pendek',
					tempoHint: '80–95%',
					focus: 'Pecah bagian alternate cepat jadi chunk 1 bar.'
				},
				{
					stage: 3,
					title: 'Play-Through Penuh',
					tempoHint: '100%',
					focus: 'Pertahankan energi stabil sampai akhir lagu.'
				}
			]
		},
		{
			id: 'b7-master-of-puppets',
			itemKey: 'song:b7-master-of-puppets',
			chapterSlug: 'bab-7-alternate-picking-mechanics',
			title: 'Master of Puppets',
			artist: 'Metallica',
			tuning: 'E Standard',
			focusTag: 'Downpicking Stamina & Fast Lead Alternate',
			youtubeId: 'xnKhsTXoKCI',
			practiceStages: [
				{
					stage: 1,
					title: 'Main Riff Downpick Lambat',
					tempoHint: '60–75%',
					focus: 'Bangun relaksasi pergelangan tangan; jangan kejar 100% dulu.'
				},
				{
					stage: 2,
					title: 'Interlude Bersih & Verse',
					tempoHint: '75–90%',
					focus: 'Latih perpindahan bersih antara palm-muted riff dan harmoni interlude.'
				},
				{
					stage: 3,
					title: 'Build Speed Bertahap',
					tempoHint: '90–100%',
					focus: 'Gunakan speed bursts 1–2 bar sampai lolos Rule of 5.'
				}
			]
		}
	]
};
