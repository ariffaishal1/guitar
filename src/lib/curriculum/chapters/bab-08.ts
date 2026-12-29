import type { Chapter } from '../types';

export const bab08: Chapter = {
	slug: 'bab-8-legato-3nps-natural-minor',
	number: 8,
	phase: 2,
	phaseLabel: 'FASE 2 · JAGO LEAD',
	title: 'Fluid Legato, 7 Pola 3NPS Natural Minor & Sequencing',
	shortTitle: 'Legato & 3NPS Scales',
	toneStage: 'High-Gain Liquid Lead',
	summary:
		'Bangun permainan legato yang bertenaga untuk mengurangi beban tangan kanan sambil memetakan 7 bentuk 3NPS Natural Minor (Aeolian) dan sequencing ala John Petrucci.',
	tunings: ['E Standard'],
	handbook: {
		goal: 'Menguasai seluruh peta nada Natural Minor (Aeolian) secara simetris 3 nada per senar sehingga jari kirimu bergerak lincah & bersih di high-gain tanpa selalu bergantung pada pick.',
		toneTip:
			'Legato terdengar jauh lebih cair di pickup Neck dengan sedikit tambahan kompresi/sustain (gain sedang-tinggi), namun wajib latihan tanpa efek sesekali untuk mengecek kekuatan jari kiri.',
		coreConcepts: [
			'3-Notes-Per-String (3NPS) memberi tepat 3 nada di tiap senar (6 senar × 3 = 18 nada per posisi), sehingga pola jarinya simetris dan nyaman dipakai untuk legato maupun alternate picking cepat.',
			'Seluruh 7 pola 3NPS sebenarnya adalah 1 tangga nada yang sama (C Mayor / A Natural Minor) dimulai dari 7 titik nada berbeda di sepanjang neck.',
			'Scale sequencing (pola 3-an, 4-an, 6-an ala Petrucci) mengubah urutan tangga nada datar menjadi frasa solo yang lebih musikal.'
		],
		mechanics: [
			'Hammer-on: jatuhkan jari cepat dari jarak dekat tepat di samping kawat fret seperti tombol piano tegas.',
			'Pull-off (kesalahan yang sering terjadi): jangan angkat jari tegak lurus ke udara, melainkan sentil (flick) senar tipis ke bawah menuju lantai agar volumenya setara nada petikan.',
			'Redam senar atas memakai sisi bawah telunjuk kiri agar tidak ikut berbunyi saat jari bergerak di senar bawah.'
		],
		commonMistakes: [
			{
				symptom: 'Pull-off terdengar sangat pelan dan menghilang dibanding hammer-on.',
				cause: 'Jari hanya diangkat ke atas sehingga senar tidak menerima tenaga petikan baru.',
				fix: 'Tambahkan gerakan sentilan kecil ke arah lantai dengan ujung jari tepat saat melepaskan nada.'
			},
			{
				symptom: 'Muncul suara berantakan dari senar atas saat melaju di senar B dan e.',
				cause: 'Tidak menggeser telapak kanan turun menjaga senar bass.',
				fix: 'Tempelkan sisi tangan kanan ringan di senar 4–6 untuk meredam dengung saat jari bermain di senar tipis.'
			}
		],
		demoVideos: [
			{
				id: 'demo-b8-legato',
				title: 'Legato Workout & Clean Hammer-On / Pull-Off',
				channel: 'Ben Eller',
				youtubeId: 'APiwDzIwBCg',
				durationHint: '~11 mnt',
				whatToWatch:
					'Amati bagaimana Ben memisahkan gerakan "finger dance" agar jari tidak kaku dan selalu menyentuh senar tetangga untuk meredam noise.',
				searchQuery: 'Ben Eller improve your legato fast guitar workout'
			}
		]
	},
	routine: [
		{
			order: 1,
			label: 'Aktivasi Pull-Off Flick',
			durationMin: 5,
			focus: 'Ulangi 3NPS hammer-on/pull-off di 1 senar (tanpa pick setelah nada pertama) sampai suara rata.',
			targetHref: '/latihan/b8-lethal-legato',
			targetLabel: 'Buka Lethal Legato'
		},
		{
			order: 2,
			label: '3NPS Neck Map (Aeolian)',
			durationMin: 15,
			focus: 'Latih koneksi bentuk utama A Aeolian (fret 5) menuju posisi atas (fret 7–10–12).',
			targetHref: '/latihan/b8-3nps-neck-map',
			targetLabel: 'Buka 3NPS Neck Map'
		},
		{
			order: 3,
			label: 'Petrucci 4-Note Sequencing',
			durationMin: 10,
			focus: 'Latih pola grouping 4-an dalam 2 versi: legato penuh dan strict alternate picking.',
			targetHref: '/latihan/b8-petrucci-sequencing',
			targetLabel: 'Buka Petrucci Sequencing'
		},
		{
			order: 4,
			label: 'Aplikasi Lagu',
			durationMin: 10,
			focus: 'Mainkan outro solo Fade to Black atau melodi cepat Knights of Cydonia.',
			targetHref: '/bab/bab-8-legato-3nps-natural-minor#lagu',
			targetLabel: 'Lihat Lagu Bab 8'
		}
	],
	graduationGates: [
		{
			id: 'g8-1',
			itemKey: 'gate:bab-8-legato-3nps-natural-minor-1',
			text: 'Lethal Legato Lv 2 bersih 5× berturut-turut di 105 BPM (triplet) hanya memetik 1× per senar.'
		},
		{
			id: 'g8-2',
			itemKey: 'gate:bab-8-legato-3nps-natural-minor-2',
			text: 'Mampu menavigasi minimal 3 bentuk 3NPS A Aeolian (fret 5, 7, 10) tanpa melihat diagram terus.'
		},
		{
			id: 'g8-3',
			itemKey: 'gate:bab-8-legato-3nps-natural-minor-3',
			text: 'Petrucci Sequencing Lv 3 rata di 115 BPM (1/16) tanpa volume pull-off menghilang.'
		}
	],
	drills: [
		{
			id: 'b8-lethal-legato',
			itemKey: 'drill:b8-lethal-legato',
			chapterSlug: 'bab-8-legato-3nps-natural-minor',
			title: 'Lethal Legato 3NPS (Hammer-On & Pull-Off Flick)',
			sourceCredit: 'Ben Eller / Bernth',
			tuning: 'E Standard',
			timeSignature: '4/4',
			startBpm: 68,
			targetBpm: 140,
			defaultSubdivision: 'triplet',
			whyItMatters:
				'Legato bersih menghilangkan bunyi petikan kaku sehingga solo ballad rock/metal (seperti Fade to Black & Nightmare) terdengar halus seperti vokal.',
			stepByStep: [
				'Petik cukup nada pertama pada tiap senar; seluruh nada berikutnya dibunyikan oleh jari kiri.',
				'Saat turun (pull-off), sentil senar tipis ke bawah menuju lantai supaya nadanya tetap tajam.',
				'Rekam audio HP dan cek: apakah nada ke-2 & ke-3 sama keras dengan nada ke-1 yang dipetik?'
			],
			diagnostics: [
				{
					symptom: 'Jari kelingking sangat lemah saat hammer-on.',
					cause: 'Kurangnya latihan independen jari 3–4.',
					fix: 'Tambahkan 2 menit khusus Level 1 dengan fokus pada ketukan bersih jari manis→kelingking (7h8 dan 8p7).'
				}
			],
			levels: [
				{
					level: 1,
					title: 'Dasar: Loop 1 Senar (5h7h8p7p5)',
					startBpm: 68,
					targetBpm: 105,
					defaultSubdivision: 'triplet',
					tip: 'Cukup petik 1 kali di awal ketukan 1 dan 3.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 4,
						maxFret: 10,
						caption: '3NPS Legato Senar e (Fret 5–7–8)',
						markers: [
							{ string: 1, fret: 5, isRoot: true, finger: 1 },
							{ string: 1, fret: 7, finger: 3 },
							{ string: 1, fret: 8, finger: 4 }
						]
					},
					tab: `    Pick 1x per 6 nada!
e |-5h7h8p7p5h7--5h7h8p7p5h7-|
B |--------------------------|
G |--------------------------|
D |--------------------------|
A |--------------------------|
E |--------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 1, fret: 5, beat: 0, durationBeats: 0.3, technique: 'normal' },
						{ string: 1, fret: 7, beat: 0.33, durationBeats: 0.3, technique: 'legato' },
						{ string: 1, fret: 8, beat: 0.66, durationBeats: 0.3, technique: 'legato' },
						{ string: 1, fret: 7, beat: 1, durationBeats: 0.3, technique: 'legato' },
						{ string: 1, fret: 5, beat: 1.33, durationBeats: 0.3, technique: 'legato' },
						{ string: 1, fret: 7, beat: 1.66, durationBeats: 0.3, technique: 'legato' },
						{ string: 1, fret: 5, beat: 2, durationBeats: 0.3, technique: 'normal' },
						{ string: 1, fret: 7, beat: 2.33, durationBeats: 0.3, technique: 'legato' },
						{ string: 1, fret: 8, beat: 2.66, durationBeats: 0.3, technique: 'legato' },
						{ string: 1, fret: 7, beat: 3, durationBeats: 0.3, technique: 'legato' },
						{ string: 1, fret: 5, beat: 3.33, durationBeats: 0.3, technique: 'legato' },
						{ string: 1, fret: 7, beat: 3.66, durationBeats: 0.3, technique: 'legato' }
					]
				},
				{
					level: 2,
					title: 'Variasi: Naik 3 Senar (D → G → B)',
					startBpm: 72,
					targetBpm: 118,
					defaultSubdivision: 'triplet',
					tip: 'Selaraskan jeda pindah senar supaya aliran triplet tetap stabil tanpa melompat.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 4,
						maxFret: 11,
						caption: 'A Aeolian 3NPS (D:5-7-9, G:5-7-9, B:6-8-10)',
						markers: [
							{ string: 4, fret: 5, finger: 1 },
							{ string: 4, fret: 7, isRoot: true, finger: 3 },
							{ string: 4, fret: 9, finger: 4 },
							{ string: 3, fret: 5, finger: 1 },
							{ string: 3, fret: 7, finger: 3 },
							{ string: 3, fret: 9, finger: 4 },
							{ string: 2, fret: 6, finger: 1 },
							{ string: 2, fret: 8, finger: 2 },
							{ string: 2, fret: 10, isRoot: true, finger: 4 }
						]
					},
					tab: `e |-------------------------------|
B |-------------6h8h10p8p6--------|
G |-------5h7h9------------9p7p5--|
D |-5h7h9-------------------------|
A |-------------------------------|
E |-------------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 4, fret: 5, beat: 0, durationBeats: 0.3, technique: 'normal' },
						{ string: 4, fret: 7, beat: 0.33, durationBeats: 0.3, technique: 'legato' },
						{ string: 4, fret: 9, beat: 0.66, durationBeats: 0.3, technique: 'legato' },
						{ string: 3, fret: 5, beat: 1, durationBeats: 0.3, technique: 'normal' },
						{ string: 3, fret: 7, beat: 1.33, durationBeats: 0.3, technique: 'legato' },
						{ string: 3, fret: 9, beat: 1.66, durationBeats: 0.3, technique: 'legato' },
						{ string: 2, fret: 6, beat: 2, durationBeats: 0.3, technique: 'normal' },
						{ string: 2, fret: 8, beat: 2.33, durationBeats: 0.3, technique: 'legato' },
						{ string: 2, fret: 10, beat: 2.66, durationBeats: 0.3, technique: 'legato' },
						{ string: 2, fret: 8, beat: 3, durationBeats: 0.3, technique: 'legato' },
						{ string: 2, fret: 6, beat: 3.33, durationBeats: 0.3, technique: 'legato' },
						{ string: 3, fret: 9, beat: 3.66, durationBeats: 0.32, technique: 'normal' }
					]
				},
				{
					level: 3,
					title: 'Musikal: Liquid Cascade (Gaya Satriani / Kirk)',
					startBpm: 80,
					targetBpm: 140,
					defaultSubdivision: 'triplet',
					tip: 'Selesaikan di nada e10 atau A (B10) dengan vibrato lebar penuh perasaan.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 5,
						maxFret: 11,
						caption: 'Cascade 3NPS e → B → G → D',
						markers: [
							{ string: 1, fret: 7, finger: 1 },
							{ string: 1, fret: 8, finger: 2 },
							{ string: 1, fret: 10, finger: 4 },
							{ string: 2, fret: 6, finger: 1 },
							{ string: 2, fret: 8, finger: 2 },
							{ string: 2, fret: 10, isRoot: true, finger: 4 },
							{ string: 3, fret: 7, finger: 1 },
							{ string: 3, fret: 9, finger: 3 }
						]
					},
					tab: `e |-10p8p7---------8p7------------|
B |--------10p8p6------10p8p6-----|
G |---------------------------9~~-|
D |-------------------------------|
A |-------------------------------|
E |-------------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 1, fret: 10, beat: 0, durationBeats: 0.3, technique: 'normal' },
						{ string: 1, fret: 8, beat: 0.33, durationBeats: 0.3, technique: 'legato' },
						{ string: 1, fret: 7, beat: 0.66, durationBeats: 0.3, technique: 'legato' },
						{ string: 2, fret: 10, beat: 1, durationBeats: 0.3, technique: 'normal' },
						{ string: 2, fret: 8, beat: 1.33, durationBeats: 0.3, technique: 'legato' },
						{ string: 2, fret: 6, beat: 1.66, durationBeats: 0.3, technique: 'legato' },
						{ string: 1, fret: 8, beat: 2, durationBeats: 0.3, technique: 'normal' },
						{ string: 1, fret: 7, beat: 2.33, durationBeats: 0.3, technique: 'legato' },
						{ string: 2, fret: 10, beat: 2.66, durationBeats: 0.3, technique: 'normal' },
						{ string: 2, fret: 8, beat: 3, durationBeats: 0.3, technique: 'legato' },
						{ string: 2, fret: 6, beat: 3.33, durationBeats: 0.3, technique: 'legato' },
						{ string: 3, fret: 9, beat: 3.66, durationBeats: 0.35, technique: 'normal' }
					]
				}
			]
		},
		{
			id: 'b8-3nps-neck-map',
			itemKey: 'drill:b8-3nps-neck-map',
			chapterSlug: 'bab-8-legato-3nps-natural-minor',
			title: 'Navigasi 3NPS Natural Minor (Aeolian) Lintas Neck',
			sourceCredit: 'John Petrucci / Troy Stetina',
			tuning: 'E Standard',
			timeSignature: '4/4',
			startBpm: 72,
			targetBpm: 125,
			defaultSubdivision: '1/8',
			whyItMatters:
				'Membuka seluruh neck dari fret 5 sampai fret 17 dalam satu warna minor dramatis tanpa harus menghafal rumus teori rumit.',
			stepByStep: [
				'Kuasai 3 bentuk awal dulu: A Aeolian (fret 5), B Locrian (fret 7), dan C Ionian/Major (fret 8).',
				'Semua bentuk ini menggunakan himpunan nada yang 100% sama (A-B-C-D-E-F-G).',
				'Gunakan slide pada jari manis atau kelingking untuk meluncur mulus dari posisi fret 5 → 7 → 8.'
			],
			diagnostics: [
				{
					symptom: 'Jari terasa meregang menyakitkan di posisi fret rendah.',
					cause: 'Ibu jari terlalu naik di atas tepi fretboard.',
					fix: 'Turunkan ibu jari ke tengah belakang neck agar jari telunjuk sampai kelingking mendapat jangkauan alami.'
				}
			],
			levels: [
				{
					level: 1,
					title: 'Dasar: Bentuk 1 A Aeolian (6 Senar)',
					startBpm: 72,
					targetBpm: 100,
					defaultSubdivision: 'triplet',
					tip: 'Catat 3 posisi Root A: E5, D7, dan B10.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 4,
						maxFret: 11,
						caption: 'A Natural Minor / Aeolian 3NPS (Root = Oranye)',
						markers: [
							{ string: 6, fret: 5, isRoot: true, finger: 1 },
							{ string: 6, fret: 7, finger: 2 },
							{ string: 6, fret: 8, finger: 4 },
							{ string: 5, fret: 5, finger: 1 },
							{ string: 5, fret: 7, finger: 2 },
							{ string: 5, fret: 8, finger: 4 },
							{ string: 4, fret: 5, finger: 1 },
							{ string: 4, fret: 7, isRoot: true, finger: 3 },
							{ string: 4, fret: 9, finger: 4 },
							{ string: 3, fret: 5, finger: 1 },
							{ string: 3, fret: 7, finger: 3 },
							{ string: 3, fret: 9, finger: 4 }
						]
					},
					tab: `e |-------------------------------|
B |-------------------------------|
G |-------------------5-7-9-------|
D |-------------5-7-9-------------|
A |-------5-7-8-------------------|
E |-5-7-8-------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 6, fret: 5, beat: 0, durationBeats: 0.3 },
						{ string: 6, fret: 7, beat: 0.33, durationBeats: 0.3 },
						{ string: 6, fret: 8, beat: 0.66, durationBeats: 0.3 },
						{ string: 5, fret: 5, beat: 1, durationBeats: 0.3 },
						{ string: 5, fret: 7, beat: 1.33, durationBeats: 0.3 },
						{ string: 5, fret: 8, beat: 1.66, durationBeats: 0.3 },
						{ string: 4, fret: 5, beat: 2, durationBeats: 0.3 },
						{ string: 4, fret: 7, beat: 2.33, durationBeats: 0.3 },
						{ string: 4, fret: 9, beat: 2.66, durationBeats: 0.3 },
						{ string: 3, fret: 5, beat: 3, durationBeats: 0.3 },
						{ string: 3, fret: 7, beat: 3.33, durationBeats: 0.3 },
						{ string: 3, fret: 9, beat: 3.66, durationBeats: 0.32 }
					]
				},
				{
					level: 2,
					title: 'Variasi: Slide Posisi 5 → 7 → 8 (Senar G & B)',
					startBpm: 76,
					targetBpm: 112,
					defaultSubdivision: '1/8',
					tip: 'Seluruh perpindahan horizontal ini membuka jalur solo panjang lintas neck.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 4,
						maxFret: 13,
						caption: 'Koneksi Horizontal Aeolian (Senar G & B)',
						markers: [
							{ string: 3, fret: 5, finger: 1 },
							{ string: 3, fret: 7, finger: 2 },
							{ string: 3, fret: 9, finger: 4 },
							{ string: 2, fret: 6, finger: 1 },
							{ string: 2, fret: 8, finger: 2 },
							{ string: 2, fret: 10, isRoot: true, finger: 4 },
							{ string: 2, fret: 12, finger: 4 },
							{ string: 1, fret: 10, finger: 1 },
							{ string: 1, fret: 12, finger: 3 }
						]
					},
					tab: `e |--------------------10-12~~-|
B |----------6-8-10/12---------|
G |-5-7-9----------------------|
D |----------------------------|
A |----------------------------|
E |----------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 3, fret: 5, beat: 0, durationBeats: 0.45 },
						{ string: 3, fret: 7, beat: 0.5, durationBeats: 0.45 },
						{ string: 3, fret: 9, beat: 1, durationBeats: 0.45 },
						{ string: 2, fret: 6, beat: 1.5, durationBeats: 0.45 },
						{ string: 2, fret: 8, beat: 2, durationBeats: 0.45 },
						{ string: 2, fret: 10, beat: 2.5, durationBeats: 0.45 },
						{ string: 2, fret: 12, beat: 3, durationBeats: 0.35, technique: 'legato' },
						{ string: 1, fret: 10, beat: 3.35, durationBeats: 0.3 },
						{ string: 1, fret: 12, beat: 3.65, durationBeats: 0.35 }
					]
				},
				{
					level: 3,
					title: 'Musikal: Aeolian Hero Run (E12 Resolve)',
					startBpm: 82,
					targetBpm: 125,
					defaultSubdivision: 'triplet',
					tip: 'Akhiri dengan vibrato kuat pada nada A (fret 17 senar e) atau E (fret 12 senar e).',
					fretboard: {
						tuning: 'E Standard',
						minFret: 6,
						maxFret: 14,
						caption: 'Run Naik Aeolian Menuju Nada Tinggi (e12)',
						markers: [
							{ string: 3, fret: 7, finger: 1 },
							{ string: 3, fret: 9, finger: 3 },
							{ string: 3, fret: 10, finger: 4 },
							{ string: 2, fret: 8, finger: 1 },
							{ string: 2, fret: 10, isRoot: true, finger: 3 },
							{ string: 2, fret: 12, finger: 4 },
							{ string: 1, fret: 8, finger: 1 },
							{ string: 1, fret: 10, finger: 2 },
							{ string: 1, fret: 12, finger: 4 }
						]
					},
					tab: `e |-------------8-10-12-10-8----|
B |------8-10-12-------------10-|
G |-7-9-10----------------------|
D |-----------------------------|
A |-----------------------------|
E |-----------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 3, fret: 7, beat: 0, durationBeats: 0.3 },
						{ string: 3, fret: 9, beat: 0.33, durationBeats: 0.3 },
						{ string: 3, fret: 10, beat: 0.66, durationBeats: 0.3 },
						{ string: 2, fret: 8, beat: 1, durationBeats: 0.3 },
						{ string: 2, fret: 10, beat: 1.33, durationBeats: 0.3 },
						{ string: 2, fret: 12, beat: 1.66, durationBeats: 0.3 },
						{ string: 1, fret: 8, beat: 2, durationBeats: 0.3 },
						{ string: 1, fret: 10, beat: 2.33, durationBeats: 0.3 },
						{ string: 1, fret: 12, beat: 2.66, durationBeats: 0.3 },
						{ string: 1, fret: 10, beat: 3, durationBeats: 0.3 },
						{ string: 1, fret: 8, beat: 3.33, durationBeats: 0.3 },
						{ string: 2, fret: 10, beat: 3.66, durationBeats: 0.35 }
					]
				}
			]
		},
		{
			id: 'b8-petrucci-sequencing',
			itemKey: 'drill:b8-petrucci-sequencing',
			chapterSlug: 'bab-8-legato-3nps-natural-minor',
			title: 'Petrucci 3NPS Sequencing (Pola 4-an & 6-an)',
			sourceCredit: 'John Petrucci (Rock Discipline)',
			tuning: 'E Standard',
			timeSignature: '4/4',
			startBpm: 70,
			targetBpm: 132,
			defaultSubdivision: '1/16',
			whyItMatters:
				'Sequencing membuat telingamu dan jarimu mampu menciptakan solo bergaya modern progressive/metal (Dream Theater, A7X, BVB) langsung dari scale yang sudah kamu hafal.',
			stepByStep: [
				'Gunakan aturan sederhana 4-nada: maju 4 nada, mundur 2 nada, lalu maju 4 nada lagi.',
				'Latih dengan 2 mode: versi Legato penuh dulu, lalu ulangi dengan strict Alternate Picking.',
				'Fokuskan aksen halus di awal setiap kelompok 4 nada.'
			],
			diagnostics: [
				{
					symptom: 'Hafal urutannya secara lambat tapi kacau ketika tempo naik.',
					cause: 'Belum memotong ke kelompok 4 nada (otak membaca 16 nada sekaligus).',
					fix: 'Kelompokkan secara visual tiap 4 angka dan beri aksen tipis pada nada ke-1, ke-5, ke-9, ke-13.'
				}
			],
			levels: [
				{
					level: 1,
					title: 'Dasar: Pola 3-an (Triplet Sequence)',
					startBpm: 70,
					targetBpm: 104,
					defaultSubdivision: 'triplet',
					tip: 'Pola 3 nada naik: (1-2-3), (2-3-4), (3-4-5)... sangat enak dimainkan dalam triplet.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 4,
						maxFret: 10,
						caption: 'A Aeolian Senar D & G (Fret 5–7–9)',
						markers: [
							{ string: 4, fret: 5, finger: 1 },
							{ string: 4, fret: 7, isRoot: true, finger: 3 },
							{ string: 4, fret: 9, finger: 4 },
							{ string: 3, fret: 5, finger: 1 },
							{ string: 3, fret: 7, finger: 3 },
							{ string: 3, fret: 9, finger: 4 }
						]
					},
					tab: `e |-------------------------------|
B |-------------------------------|
G |-----------5-----5-7---5-7-9---|
D |-5-7-9-7-9---9-5-----7---------|
A |-------------------------------|
E |-------------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 4, fret: 5, beat: 0, durationBeats: 0.3 },
						{ string: 4, fret: 7, beat: 0.33, durationBeats: 0.3, technique: 'legato' },
						{ string: 4, fret: 9, beat: 0.66, durationBeats: 0.3, technique: 'legato' },
						{ string: 4, fret: 7, beat: 1, durationBeats: 0.3 },
						{ string: 4, fret: 9, beat: 1.33, durationBeats: 0.3, technique: 'legato' },
						{ string: 3, fret: 5, beat: 1.66, durationBeats: 0.3 },
						{ string: 4, fret: 9, beat: 2, durationBeats: 0.3 },
						{ string: 3, fret: 5, beat: 2.33, durationBeats: 0.3 },
						{ string: 3, fret: 7, beat: 2.66, durationBeats: 0.3, technique: 'legato' },
						{ string: 3, fret: 5, beat: 3, durationBeats: 0.3 },
						{ string: 3, fret: 7, beat: 3.33, durationBeats: 0.3, technique: 'legato' },
						{ string: 3, fret: 9, beat: 3.66, durationBeats: 0.32, technique: 'legato' }
					]
				},
				{
					level: 2,
					title: 'Variasi: Pola 4-an (16th Shred Sequence)',
					startBpm: 76,
					targetBpm: 118,
					defaultSubdivision: '1/16',
					tip: 'Selalu tandai aksen lembut pada ketukan 1, 2, 3, dan 4.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 4,
						maxFret: 11,
						caption: 'Pola 4-an Senar G & B (G:5-7-9, B:6-8-10)',
						markers: [
							{ string: 3, fret: 5, finger: 1 },
							{ string: 3, fret: 7, finger: 3 },
							{ string: 3, fret: 9, finger: 4 },
							{ string: 2, fret: 6, finger: 1 },
							{ string: 2, fret: 8, finger: 2 },
							{ string: 2, fret: 10, isRoot: true, finger: 4 }
						]
					},
					tab: `e |---------------------------------|
B |---------6-------6-8-----6-8-10--|
G |-5-7-9-7---9-7-5-----9-7---------|
D |---------------------------------|
A |---------------------------------|
E |---------------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 3, fret: 5, beat: 0, durationBeats: 0.22 },
						{ string: 3, fret: 7, beat: 0.25, durationBeats: 0.22 },
						{ string: 3, fret: 9, beat: 0.5, durationBeats: 0.22 },
						{ string: 3, fret: 7, beat: 0.75, durationBeats: 0.22 },
						{ string: 2, fret: 6, beat: 1, durationBeats: 0.22 },
						{ string: 3, fret: 9, beat: 1.25, durationBeats: 0.22 },
						{ string: 3, fret: 7, beat: 1.5, durationBeats: 0.22 },
						{ string: 3, fret: 5, beat: 1.75, durationBeats: 0.22 },
						{ string: 2, fret: 6, beat: 2, durationBeats: 0.22 },
						{ string: 2, fret: 8, beat: 2.25, durationBeats: 0.22 },
						{ string: 3, fret: 9, beat: 2.5, durationBeats: 0.22 },
						{ string: 3, fret: 7, beat: 2.75, durationBeats: 0.22 },
						{ string: 2, fret: 6, beat: 3, durationBeats: 0.22 },
						{ string: 2, fret: 8, beat: 3.25, durationBeats: 0.22 },
						{ string: 2, fret: 10, beat: 3.5, durationBeats: 0.45 }
					]
				},
				{
					level: 3,
					title: 'Musikal: Petrucci 6-Note Pyramid Run',
					startBpm: 82,
					targetBpm: 132,
					defaultSubdivision: 'triplet',
					tip: 'Pola naik-turun cepat 6 nada per senar yang jadi andalan solo modern progressive/metal.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 5,
						maxFret: 11,
						caption: '3NPS Piramida (B:6-8-10, e:7-8-10)',
						markers: [
							{ string: 2, fret: 6, finger: 1 },
							{ string: 2, fret: 8, finger: 2 },
							{ string: 2, fret: 10, isRoot: true, finger: 4 },
							{ string: 1, fret: 7, finger: 1 },
							{ string: 1, fret: 8, finger: 2 },
							{ string: 1, fret: 10, finger: 4 }
						]
					},
					tab: `e |-------7h8h10p8p7--------------|
B |-6h8h10-----------10p8p6-10~~~~|
G |-------------------------------|
D |-------------------------------|
A |-------------------------------|
E |-------------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 2, fret: 6, beat: 0, durationBeats: 0.3, technique: 'normal' },
						{ string: 2, fret: 8, beat: 0.33, durationBeats: 0.3, technique: 'legato' },
						{ string: 2, fret: 10, beat: 0.66, durationBeats: 0.3, technique: 'legato' },
						{ string: 1, fret: 7, beat: 1, durationBeats: 0.3, technique: 'normal' },
						{ string: 1, fret: 8, beat: 1.33, durationBeats: 0.3, technique: 'legato' },
						{ string: 1, fret: 10, beat: 1.66, durationBeats: 0.3, technique: 'legato' },
						{ string: 1, fret: 8, beat: 2, durationBeats: 0.3, technique: 'legato' },
						{ string: 1, fret: 7, beat: 2.33, durationBeats: 0.3, technique: 'legato' },
						{ string: 2, fret: 10, beat: 2.66, durationBeats: 0.3, technique: 'normal' },
						{ string: 2, fret: 8, beat: 3, durationBeats: 0.3, technique: 'legato' },
						{ string: 2, fret: 6, beat: 3.33, durationBeats: 0.3, technique: 'legato' },
						{ string: 2, fret: 10, beat: 3.66, durationBeats: 0.35, technique: 'normal' }
					]
				}
			]
		}
	],
	songs: [
		{
			id: 'b8-knights-of-cydonia',
			itemKey: 'song:b8-knights-of-cydonia',
			chapterSlug: 'bab-8-legato-3nps-natural-minor',
			title: 'Knights of Cydonia',
			artist: 'Muse',
			tuning: 'E Standard',
			focusTag: 'Tremolo picking, legato, dan run lead panjang',
			youtubeId: 'G_sBOsh-vyI',
			practiceStages: [
				{
					stage: 1,
					title: 'Melodi Tremolo Pembuka',
					tempoHint: '65–80%',
					focus: 'Jaga artikulasi tremolo tetap rileks tanpa menegang.'
				},
				{
					stage: 2,
					title: 'Riff Berat Akhir & Legato Run',
					tempoHint: '80–95%',
					focus: 'Kunci ritme berat bersama drum sebelum naik ke tempo asli.'
				},
				{
					stage: 3,
					title: 'Play-Through Penuh',
					tempoHint: '100%',
					focus: 'Tuntaskan seluruh lagu dengan dinamika dramatis.'
				}
			]
		},
		{
			id: 'b8-fade-to-black',
			itemKey: 'song:b8-fade-to-black',
			chapterSlug: 'bab-8-legato-3nps-natural-minor',
			title: 'Fade to Black (Outro Solo)',
			artist: 'Metallica',
			tuning: 'E Standard',
			focusTag: 'Natural minor melodis dan legato panjang',
			youtubeId: '9HZ_tx8aWuA',
			practiceStages: [
				{
					stage: 1,
					title: 'Arpeggio Intro & Melody Theme',
					tempoHint: '75–90%',
					focus: 'Latih kejernihan arpeggio dan sustain legato panjang.'
				},
				{
					stage: 2,
					title: 'Outro Solo (Chunk 4 Bar)',
					tempoHint: '60–80%',
					focus: 'Pelajari run 3NPS & sequence hammer-on/pull-off pelan sampai mulus.'
				},
				{
					stage: 3,
					title: 'Full Outro Solo 100%',
					tempoHint: '100%',
					focus: 'Fokus pada rasa melodis dan akurasi bend klimaks di akhir solo.'
				}
			]
		}
	]
};
