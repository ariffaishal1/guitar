import type { Chapter } from '../types';

export const bab10: Chapter = {
	slug: 'bab-10-arpeggios-sweep-pinch-soloing',
	number: 10,
	phase: 2,
	phaseLabel: 'FASE 2 · JAGO LEAD',
	title: 'Vocabulary Lead Lanjutan: Arpeggios, Sweep, Pinch & Soloing',
	shortTitle: 'Sweep, Pinch & Solo',
	toneStage: 'Modern High-Gain Solo',
	summary:
		'Bab puncak! Satukan seluruh senjata lead modern: string-skipping arpeggio, sweep picking 3- & 5-senar, pinch harmonics menggigit, dan arsitektur membangun solo penuh.',
	tunings: ['E Standard', 'Drop D'],
	handbook: {
		goal: 'Menguasai teknik lead tingkat lanjut yang bersih dan bebas suara menumpuk, serta mampu merancang solo penuh (awal → klimaks → resolusi) di atas lagu hard rock/metal.',
		toneTip:
			'Pinch harmonics paling mudah keluar di pickup Bridge dengan Gain tinggi dan sedikit tambahan Treble/Presence. Saat sweep picking, gunakan pickup Neck untuk suara bulat dan pastikan noise control 2 tangan aktif.',
		coreConcepts: [
			'String-Skipping Arpeggio (Paul Gilbert) melewati 1 senar dengan sengaja untuk menciptakan lompatan interval lebar yang modern & sangat enak di alternate/legato.',
			'Sweep Picking adalah SATU sapuan pick mulus ke bawah (D-D-D) atau atas (U-U-U), BUKAN petikan terpisah, dan tangan kiri wajib memutus setiap nada sesaat setelah berbunyi agar tidak berubah menjadi chord.',
			'Struktur Solo Profesional: Pembuka (motif sederhana di register menengah) → Pengembangan (sequence/harmony/naik oktaf) → Klimaks (bend tinggi, sweep/pinch) → Resolusi (pulang ke chord tone).'
		],
		mechanics: [
			'Sweep Picking: miringkan tangan kiri ringan untuk rolling finger di fret yang sama saat berpindah senar tanpa membiarkan 2 senar berdenging bersamaan.',
			'Pinch Harmonic: tahan pick sangat pendek (~1 mm), lalu putar sedikit ibu jari kanan sehingga daging tepinya langsung menyenggol senar sesaat setelah ujung pick.',
			'Cari "sweet spot" node harmonic dengan menggeser letak tangan kanan di antara bridge dan neck pickup, karena setiap fret punya titik jeritan terbaik yang berbeda!'
		],
		commonMistakes: [
			{
				symptom: 'Sweep arpeggio terdengar seperti chord strum biasa yang kotor.',
				cause: 'Jari kiri masih menahan nada sebelumnya saat pindah ke senar berikutnya.',
				fix: 'Latih di 60 BPM: bunyikan 1 nada bersih, ANGKAT tekanan sedikit sampai mati total, baru bunyikan nada berikutnya.'
			},
			{
				symptom: 'Pinch harmonic cuma terdengar seperti nada mati "pluk".',
				cause: 'Jempol terlalu kuat menekan senar atau tidak menyentuh tepat di titik node harmonic.',
				fix: 'Geser posisi tangan kanan maju-mundur 5 mm sambil mengulang 1 nada (fret 7 senar G) sampai suara squeal meledak jernih.'
			}
		],
		demoVideos: [
			{
				id: 'demo-b10-sweep',
				title: 'UNLOCK Your Sweep Picking Potential!',
				channel: 'Ben Eller',
				youtubeId: 'fM7txtFLIqk',
				durationHint: '~15 mnt',
				whatToWatch:
					'Perhatikan cara Ben menyinkronkan gerakan sapuan lambat pick dengan pengangkatan jari kiri (rolling) supaya tidak satu pun nada menumpuk.',
				searchQuery: 'Ben Eller unlock sweep picking potential'
			},
			{
				id: 'demo-b10-pinch',
				title: 'Your Pinch Harmonics Suck (Sweet Spot Guide)',
				channel: 'Ben Eller',
				youtubeId: 'tjrKUwWenBg',
				durationHint: '~11 mnt',
				whatToWatch:
					'Amati sudut ibu jari tepat setelah ujung pick menyerang senar dan perbedaan posisi node di sepanjang badan gitar.',
				searchQuery: 'Ben Eller your pinch harmonics suck'
			}
		]
	},
	routine: [
		{
			order: 1,
			label: 'Aktivasi String-Skipping',
			durationMin: 5,
			focus: 'Pemanasan Paul Gilbert skipping senar B pada triad A minor dengan tempo santai.',
			targetHref: '/latihan/b10-string-skipping-arpeggios',
			targetLabel: 'Buka String-Skipping'
		},
		{
			order: 2,
			label: 'Sweep Picking 3 → 5 Senar',
			durationMin: 15,
			focus: 'Latih sapuan bersih 1 nada per waktu di 65–95 BPM sebelum menaikkan kecepatan (Rule of 5).',
			targetHref: '/latihan/b10-sweep-picking-3-5',
			targetLabel: 'Buka Sweep Picking'
		},
		{
			order: 3,
			label: 'Pinch Harmonics & Solo Arc',
			durationMin: 10,
			focus: 'Cari titik node harmonic paling nyaring lalu susun solo 4 bar (awal → klimaks → resolusi).',
			targetHref: '/latihan/b10-pinch-solo-arc',
			targetLabel: 'Buka Pinch & Solo Arc'
		},
		{
			order: 4,
			label: 'Aplikasi Lagu (Boss Final)',
			durationMin: 10,
			focus: 'Bongkar Avenged Sevenfold – Bat Country bertahap + referensi bonus Guns N\' Roses.',
			targetHref: '/bab/bab-10-arpeggios-sweep-pinch-soloing#lagu',
			targetLabel: 'Lihat Lagu Bab 10'
		}
	],
	graduationGates: [
		{
			id: 'g10-1',
			itemKey: 'gate:bab-10-arpeggios-sweep-pinch-soloing-1',
			text: '3-String Sweep Arpeggio (Am) bersih tanpa tumpukan chord 5× berturut-turut di 105 BPM (triplet).'
		},
		{
			id: 'g10-2',
			itemKey: 'gate:bab-10-arpeggios-sweep-pinch-soloing-2',
			text: 'Mampu memicu pinch harmonic nyaring secara konsisten di fret 5–7–9 senar G dan D.'
		},
		{
			id: 'g10-3',
			itemKey: 'gate:bab-10-arpeggios-sweep-pinch-soloing-3',
			text: 'Menyelesaikan & merekam 1 solo penuh favorit (Bat Country / Nightmare / Sweet Child O\' Mine) atau improvisasi orisinal 1 menit.'
		}
	],
	drills: [
		{
			id: 'b10-string-skipping-arpeggios',
			itemKey: 'drill:b10-string-skipping-arpeggios',
			chapterSlug: 'bab-10-arpeggios-sweep-pinch-soloing',
			title: 'Paul Gilbert String-Skipping Triad Arpeggios',
			sourceCredit: 'Paul Gilbert',
			tuning: 'E Standard',
			timeSignature: '4/4',
			startBpm: 70,
			targetBpm: 140,
			defaultSubdivision: '1/16',
			whyItMatters:
				'Melewati senar dengan hammer-on/pull-off memberi suara arpeggio modern super lebar, alternatif keren sebelum kamu benar-benar menguasai sweep 5-senar.',
			stepByStep: [
				'Gunakan senar G dan senar e (lewati senar B dengan sengaja).',
				'Pastikan telapak kanan tetap meredam senar bass dan jari telunjuk kiri meredam tipis senar B yang dilewati.',
				'Pindahkan bentuk minor & mayor ini mengikuti progresi Am → F → G.'
			],
			diagnostics: [
				{
					symptom: 'Senar B ikut berbunyi open saat pick melompat dari G ke e.',
					cause: 'Lompatan pick menyerempet senar tengah yang tidak teredam.',
					fix: 'Angkat lengkung lompatan pick sedikit dan sandarkan bagian bawah jari manis pada senar B.'
				}
			],
			levels: [
				{
					level: 1,
					title: 'Dasar: Am Triad (Skip Senar B)',
					startBpm: 70,
					targetBpm: 102,
					defaultSubdivision: '1/8',
					tip: 'Sengaja lewati senar B dan rasakan lompatan suara dramatisnya!',
					fretboard: {
						tuning: 'E Standard',
						minFret: 4,
						maxFret: 10,
						caption: 'A Minor Triad (G:5-9, e:5-8)',
						markers: [
							{ string: 3, fret: 5, finger: 1 },
							{ string: 3, fret: 9, finger: 4 },
							{ string: 1, fret: 5, isRoot: true, finger: 1 },
							{ string: 1, fret: 8, finger: 4 }
						]
					},
					tab: `    Skip senar B!
e |---------5-8-5-----------|
B |-------------------------|
G |-5-9-5-----------9-5-----|
D |-------------------------|
A |-------------------------|
E |-------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 3, fret: 5, beat: 0, durationBeats: 0.45 },
						{ string: 3, fret: 9, beat: 0.5, durationBeats: 0.45, technique: 'legato' },
						{ string: 3, fret: 5, beat: 1, durationBeats: 0.45, technique: 'legato' },
						{ string: 1, fret: 5, beat: 1.5, durationBeats: 0.45 },
						{ string: 1, fret: 8, beat: 2, durationBeats: 0.45, technique: 'legato' },
						{ string: 1, fret: 5, beat: 2.5, durationBeats: 0.45, technique: 'legato' },
						{ string: 3, fret: 9, beat: 3, durationBeats: 0.45 },
						{ string: 3, fret: 5, beat: 3.5, durationBeats: 0.5, technique: 'legato' }
					]
				},
				{
					level: 2,
					title: 'Variasi: Am + Tap / Ekstensi Fret 12',
					startBpm: 76,
					targetBpm: 118,
					defaultSubdivision: '1/16',
					tip: 'Tambahkan nada E di fret 12 senar e untuk ekstensi triad klasik shred.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 4,
						maxFret: 13,
						caption: 'Am Arpeggio Ekstensi (e5 → e8 → e12)',
						markers: [
							{ string: 3, fret: 5, finger: 1 },
							{ string: 3, fret: 9, finger: 4 },
							{ string: 1, fret: 5, isRoot: true, finger: 1 },
							{ string: 1, fret: 8, finger: 2 },
							{ string: 1, fret: 12, finger: 4 }
						]
					},
					tab: `e |---------5h8h12p8p5---------|
B |----------------------------|
G |-5h9p5----------------9p5---|
D |----------------------------|
A |----------------------------|
E |----------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 3, fret: 5, beat: 0, durationBeats: 0.25 },
						{ string: 3, fret: 9, beat: 0.25, durationBeats: 0.25, technique: 'legato' },
						{ string: 3, fret: 5, beat: 0.5, durationBeats: 0.25, technique: 'legato' },
						{ string: 1, fret: 5, beat: 0.75, durationBeats: 0.25 },
						{ string: 1, fret: 8, beat: 1, durationBeats: 0.25, technique: 'legato' },
						{ string: 1, fret: 12, beat: 1.25, durationBeats: 0.35, technique: 'legato' },
						{ string: 1, fret: 8, beat: 1.65, durationBeats: 0.25, technique: 'legato' },
						{ string: 1, fret: 5, beat: 1.95, durationBeats: 0.25, technique: 'legato' },
						{ string: 3, fret: 9, beat: 2.3, durationBeats: 0.3 },
						{ string: 3, fret: 5, beat: 2.65, durationBeats: 0.35, technique: 'legato' },
						{ string: 1, fret: 5, beat: 3.1, durationBeats: 0.9 }
					]
				},
				{
					level: 3,
					title: 'Musikal: Progresi Skipping Am → G',
					startBpm: 82,
					targetBpm: 140,
					defaultSubdivision: '1/16',
					tip: 'Kunci perpindahan chord langsung dengan menggeser jari 1 & 4 sebagai satu blok.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 3,
						maxFret: 12,
						caption: 'String-Skipping Am (5-9 / 5-8) → G (4-7 / 3-7)',
						markers: [
							{ string: 3, fret: 5, finger: 1 },
							{ string: 3, fret: 9, finger: 4 },
							{ string: 1, fret: 5, isRoot: true, finger: 1 },
							{ string: 1, fret: 8, finger: 4 },
							{ string: 3, fret: 4, finger: 1 },
							{ string: 3, fret: 7, finger: 4 },
							{ string: 1, fret: 3, finger: 1 },
							{ string: 1, fret: 7, finger: 4 }
						]
					},
					tab: `    Am                  G
e |-----5-8-5---------------3-7-3-------|
B |-------------------------------------|
G |-5-9-------9-5-------4-7-------7-4---|
D |-------------------------------------|
A |-------------------------------------|
E |-------------------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 3, fret: 5, beat: 0, durationBeats: 0.22 },
						{ string: 3, fret: 9, beat: 0.25, durationBeats: 0.22, technique: 'legato' },
						{ string: 1, fret: 5, beat: 0.5, durationBeats: 0.22 },
						{ string: 1, fret: 8, beat: 0.75, durationBeats: 0.22, technique: 'legato' },
						{ string: 1, fret: 5, beat: 1, durationBeats: 0.22, technique: 'legato' },
						{ string: 3, fret: 9, beat: 1.25, durationBeats: 0.22 },
						{ string: 3, fret: 5, beat: 1.5, durationBeats: 0.25, technique: 'legato' },
						{ string: 3, fret: 4, beat: 2, durationBeats: 0.22 },
						{ string: 3, fret: 7, beat: 2.25, durationBeats: 0.22, technique: 'legato' },
						{ string: 1, fret: 3, beat: 2.5, durationBeats: 0.22 },
						{ string: 1, fret: 7, beat: 2.75, durationBeats: 0.22, technique: 'legato' },
						{ string: 1, fret: 3, beat: 3, durationBeats: 0.22, technique: 'legato' },
						{ string: 3, fret: 7, beat: 3.25, durationBeats: 0.22 },
						{ string: 3, fret: 4, beat: 3.5, durationBeats: 0.5, technique: 'legato' }
					]
				}
			]
		},
		{
			id: 'b10-sweep-picking-3-5',
			itemKey: 'drill:b10-sweep-picking-3-5',
			chapterSlug: 'bab-10-arpeggios-sweep-pinch-soloing',
			title: '3-String → 5-String Sweep Picking',
			sourceCredit: 'Ben Eller / John Petrucci',
			tuning: 'E Standard',
			timeSignature: '4/4',
			startBpm: 60,
			targetBpm: 135,
			defaultSubdivision: 'triplet',
			whyItMatters:
				'Teknik khas solo modern metal (Bat Country, BVB, PTV, Trivium) yang menghasilkan arpeggio cepat dan jernih dalam satu sapuan pick.',
			stepByStep: [
				'Sapukan pick jatuh mulus (Down–Down–Down) menyentuh satu senar per waktu, bukan menggenjreng cepat.',
				'Setiap kali nada berbunyi, segera angkat tekanan jari kiri tipis agar nada tidak menumpuk menjadi chord.',
				'Di puncak (senar e), lakukan hammer-on → pull-off lalu sapu balik ke atas (Up–Up).'
			],
			diagnostics: [
				{
					symptom: 'Bunyi terdengar berantakan seperti chord strum.',
					cause: 'Jari kiri terlambat diangkat.',
					fix: 'Turunkan ke 60 BPM dan latih Level 1 dengan aturan: hanya 1 nada boleh terdengar pada satu waktu.'
				}
			],
			levels: [
				{
					level: 1,
					title: 'Dasar: 3-String Sweep Am (Turun & Balik)',
					startBpm: 60,
					targetBpm: 96,
					defaultSubdivision: 'triplet',
					tip: 'Pick D-D-D menuju e8, pull-off/pick balik U-U ke G9.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 7,
						maxFret: 13,
						caption: 'A Minor 3-String Sweep (G9, B10, e8–12)',
						markers: [
							{ string: 3, fret: 9, finger: 2 },
							{ string: 2, fret: 10, isRoot: true, finger: 3 },
							{ string: 1, fret: 8, finger: 1 },
							{ string: 1, fret: 12, finger: 4 }
						]
					},
					tab: `    D  D  D  p  U  U
e |-----8h12p8-------|
B |---10------10-----|
G |-9------------9---|
D |------------------|
A |------------------|
E |------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 3, fret: 9, beat: 0, durationBeats: 0.3 },
						{ string: 2, fret: 10, beat: 0.33, durationBeats: 0.3 },
						{ string: 1, fret: 8, beat: 0.66, durationBeats: 0.3 },
						{ string: 1, fret: 12, beat: 1, durationBeats: 0.3, technique: 'legato' },
						{ string: 1, fret: 8, beat: 1.33, durationBeats: 0.3, technique: 'legato' },
						{ string: 2, fret: 10, beat: 1.66, durationBeats: 0.3 },
						{ string: 3, fret: 9, beat: 2, durationBeats: 0.8 }
					]
				},
				{
					level: 2,
					title: 'Variasi: Kontinu Am → G Mayor 3-String Sweep',
					startBpm: 68,
					targetBpm: 112,
					defaultSubdivision: 'triplet',
					tip: 'Pola mayor G memakai bentuk G7, B8, e7–10; rasakan bedanya warna minor vs mayor!',
					fretboard: {
						tuning: 'E Standard',
						minFret: 6,
						maxFret: 13,
						caption: 'Sweep Am (9-10-8/12) → G (7-8-7/10)',
						markers: [
							{ string: 3, fret: 9, finger: 2 },
							{ string: 2, fret: 10, isRoot: true, finger: 3 },
							{ string: 1, fret: 8, finger: 1 },
							{ string: 1, fret: 12, finger: 4 },
							{ string: 3, fret: 7, finger: 1 },
							{ string: 2, fret: 8, finger: 2 },
							{ string: 1, fret: 7, finger: 1 },
							{ string: 1, fret: 10, finger: 4 }
						]
					},
					tab: `    Am                  G
e |-----8h12p8--------------7h10p7-------|
B |---10------10----------8--------8-----|
G |-9------------9------7------------7---|
D |--------------------------------------|
A |--------------------------------------|
E |--------------------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 3, fret: 9, beat: 0, durationBeats: 0.25 },
						{ string: 2, fret: 10, beat: 0.28, durationBeats: 0.25 },
						{ string: 1, fret: 8, beat: 0.56, durationBeats: 0.25 },
						{ string: 1, fret: 12, beat: 0.84, durationBeats: 0.25, technique: 'legato' },
						{ string: 1, fret: 8, beat: 1.12, durationBeats: 0.25, technique: 'legato' },
						{ string: 2, fret: 10, beat: 1.4, durationBeats: 0.25 },
						{ string: 3, fret: 9, beat: 1.68, durationBeats: 0.25 },
						{ string: 3, fret: 7, beat: 2, durationBeats: 0.25 },
						{ string: 2, fret: 8, beat: 2.28, durationBeats: 0.25 },
						{ string: 1, fret: 7, beat: 2.56, durationBeats: 0.25 },
						{ string: 1, fret: 10, beat: 2.84, durationBeats: 0.25, technique: 'legato' },
						{ string: 1, fret: 7, beat: 3.12, durationBeats: 0.25, technique: 'legato' },
						{ string: 2, fret: 8, beat: 3.4, durationBeats: 0.25 },
						{ string: 3, fret: 7, beat: 3.68, durationBeats: 0.3 }
					]
				},
				{
					level: 3,
					title: 'Musikal: Pengenalan 5-String Am Sweep',
					startBpm: 72,
					targetBpm: 135,
					defaultSubdivision: 'triplet',
					tip: 'Pola puncak shred modern: sapu D-D-D-D-D dari A12 sampai e12 tanpa berhenti!',
					fretboard: {
						tuning: 'E Standard',
						minFret: 7,
						maxFret: 13,
						caption: 'A Minor 5-String Sweep Shape (A12, D10, G9, B10, e8–12)',
						markers: [
							{ string: 5, fret: 12, isRoot: true, finger: 4 },
							{ string: 4, fret: 10, finger: 3 },
							{ string: 3, fret: 9, finger: 2 },
							{ string: 2, fret: 10, isRoot: true, finger: 3 },
							{ string: 1, fret: 8, finger: 1 },
							{ string: 1, fret: 12, finger: 4 }
						]
					},
					tab: `    D  D  D  D  D  p  U  U  U  U
e |---------8h12p8---------------|
B |-------10------10-------------|
G |-----9------------9-----------|
D |---10---------------10--------|
A |-12--------------------12-----|
E |------------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 5, fret: 12, beat: 0, durationBeats: 0.3 },
						{ string: 4, fret: 10, beat: 0.33, durationBeats: 0.3 },
						{ string: 3, fret: 9, beat: 0.66, durationBeats: 0.3 },
						{ string: 2, fret: 10, beat: 1, durationBeats: 0.3 },
						{ string: 1, fret: 8, beat: 1.33, durationBeats: 0.3 },
						{ string: 1, fret: 12, beat: 1.66, durationBeats: 0.3, technique: 'legato' },
						{ string: 1, fret: 8, beat: 2, durationBeats: 0.3, technique: 'legato' },
						{ string: 2, fret: 10, beat: 2.33, durationBeats: 0.3 },
						{ string: 3, fret: 9, beat: 2.66, durationBeats: 0.3 },
						{ string: 4, fret: 10, beat: 3, durationBeats: 0.3 },
						{ string: 5, fret: 12, beat: 3.33, durationBeats: 0.65 }
					]
				}
			]
		},
		{
			id: 'b10-pinch-solo-arc',
			itemKey: 'drill:b10-pinch-solo-arc',
			chapterSlug: 'bab-10-arpeggios-sweep-pinch-soloing',
			title: 'Pinch Harmonics & Arsitektur Solo (Awal → Klimaks)',
			sourceCredit: 'Ben Eller / Troy Stetina',
			tuning: 'Drop D',
			timeSignature: '4/4',
			startBpm: 75,
			targetBpm: 130,
			defaultSubdivision: '1/8',
			whyItMatters:
				'Menutup perjalanan dari akustik ke jago lead: kamu tahu cara membuat nada menjerit di distorsi tinggi sekaligus menyusun solo yang bercerita utuh.',
			stepByStep: [
				'Pickup Bridge + Gain tinggi, lalu pegang pick pendek sampai hanya ujungnya tampak.',
				'Petik senar G fret 7 dan langsung senggol dengan sisi daging jempol untuk memicu harmonic squeal.',
				'Terapkan struktur solo: Pembuka tenang → Sequence naik → Klimaks Bend/Pinch Harmonic → Resolusi ke Root D.'
			],
			diagnostics: [
				{
					symptom: 'Suara harmonic hanya keluar kadang-kadang.',
					cause: 'Posisi tangan kanan berubah-ubah saat menyerang senar.',
					fix: 'Tandai titik node paling keras di antara dua pickup lalu latih memetik persis di sana 5× berturut-turut.'
				}
			],
			levels: [
				{
					level: 1,
					title: 'Dasar: Cari Sweet Spot Pinch Harmonic (G5 & G7)',
					startBpm: 75,
					targetBpm: 100,
					defaultSubdivision: '1/4',
					tip: 'Tambahkan sedikit wrist vibrato begitu nada harmonic menjerit agar sustainnya panjang.',
					fretboard: {
						tuning: 'Drop D',
						minFret: 4,
						maxFret: 9,
						caption: 'Titik Favorit Pinch Harmonic (Senar G: Fret 5 & 7)',
						markers: [
							{ string: 3, fret: 5, finger: 1 },
							{ string: 3, fret: 7, isRoot: true, finger: 3, label: 'PH' }
						]
					},
					tab: `    PH = Pinch Harmonic + Vibrato!
e |---------------------------------|
B |---------------------------------|
G |-5~~~~   7(PH)~~~   5~~~~  7(PH)-|
D |---------------------------------|
A |---------------------------------|
D |---------------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 3, fret: 5, beat: 0, durationBeats: 0.9 },
						{ string: 3, fret: 7, beat: 1, durationBeats: 0.95, technique: 'bend', bendSemitones: 1 },
						{ string: 3, fret: 5, beat: 2, durationBeats: 0.9 },
						{ string: 3, fret: 7, beat: 3, durationBeats: 0.95, technique: 'bend', bendSemitones: 2 }
					]
				},
				{
					level: 2,
					title: 'Variasi: Riff Drop D + Aksen Squeal',
					startBpm: 84,
					targetBpm: 118,
					defaultSubdivision: '1/8',
					tip: 'Riff berat di D low disambut teriakan harmonic di G7, khas groove/metal modern.',
					fretboard: {
						tuning: 'Drop D',
						minFret: 0,
						maxFret: 8,
						caption: 'Low D Open Chug + Pinch Harmonic G7',
						markers: [
							{ string: 6, fret: 0, isRoot: true },
							{ string: 3, fret: 5, finger: 1 },
							{ string: 3, fret: 7, isRoot: true, finger: 3, label: 'PH' }
						]
					},
					tab: `    P.M.--            P.M.--
e |---------------------------------|
B |---------------------------------|
G |---------7(PH)~~-----------5(PH)-|
D |---------------------------------|
A |---------------------------------|
D |-0-0-0-0-----------0-0-0-0-------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 6, fret: 0, beat: 0, durationBeats: 0.35, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 0.5, durationBeats: 0.35, technique: 'palm_mute' },
						{ string: 3, fret: 7, beat: 1, durationBeats: 0.9, technique: 'bend', bendSemitones: 1 },
						{ string: 6, fret: 0, beat: 2, durationBeats: 0.35, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 2.5, durationBeats: 0.35, technique: 'palm_mute' },
						{ string: 3, fret: 5, beat: 3, durationBeats: 0.9, technique: 'bend', bendSemitones: 2 }
					]
				},
				{
					level: 3,
					title: 'Musikal: Mini Solo 1 Bar Lengkap (Arc)',
					startBpm: 88,
					targetBpm: 130,
					defaultSubdivision: '1/16',
					tip: 'Awal tenang → Run naik → Bend klimaks → Pinch Harmonic resolusi di Root D!',
					fretboard: {
						tuning: 'Drop D',
						minFret: 5,
						maxFret: 14,
						caption: 'Mini Solo Arc D Minor (D7 → e10 → e13 Bend)',
						markers: [
							{ string: 3, fret: 7, isRoot: true, finger: 1 },
							{ string: 2, fret: 8, finger: 1 },
							{ string: 2, fret: 10, finger: 3 },
							{ string: 1, fret: 10, isRoot: true, finger: 1 },
							{ string: 1, fret: 13, finger: 3 }
						]
					},
					tab: `e |-------------10-13b(15)--10~~~-|
B |------8-10---------------------|
G |-7h9---------------------------|
D |-------------------------------|
A |-------------------------------|
D |-------------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 3, fret: 7, beat: 0, durationBeats: 0.35 },
						{ string: 3, fret: 9, beat: 0.35, durationBeats: 0.35, technique: 'legato' },
						{ string: 2, fret: 8, beat: 0.75, durationBeats: 0.35 },
						{ string: 2, fret: 10, beat: 1.15, durationBeats: 0.4 },
						{ string: 1, fret: 10, beat: 1.6, durationBeats: 0.4 },
						{ string: 1, fret: 13, beat: 2.05, durationBeats: 1.1, technique: 'bend', bendSemitones: 2 },
						{ string: 1, fret: 10, beat: 3.2, durationBeats: 0.8 }
					]
				}
			]
		}
	],
	songs: [
		{
			id: 'b10-bat-country',
			itemKey: 'song:b10-bat-country',
			chapterSlug: 'bab-10-arpeggios-sweep-pinch-soloing',
			title: 'Bat Country',
			artist: 'Avenged Sevenfold',
			tuning: 'Drop D',
			focusTag: 'Boss Final: Speed Runs, Dual Harmonies & Sweep Accents',
			youtubeId: 'IHS3qJdxefY',
			practiceStages: [
				{
					stage: 1,
					title: 'Main Riff & Gallop Chorus',
					tempoHint: '65–80%',
					focus: 'Kunci ritme cepat & transisi power chord Drop D.'
				},
				{
					stage: 2,
					title: 'Dual-Guitar Harmony & Sweep Section',
					tempoHint: '55–75%',
					focus: 'Latih sweep dan harmoni secara terpisah dengan micro-chunking.'
				},
				{
					stage: 3,
					title: 'Full Song + Solo Klimaks',
					tempoHint: '85–100%',
					focus: 'Gabungkan seluruh bagian sebagai target akhir perjalanan lead modern!'
				}
			]
		},
		{
			id: 'b10-sweet-child-bonus',
			itemKey: 'song:b10-sweet-child-bonus',
			chapterSlug: 'bab-10-arpeggios-sweep-pinch-soloing',
			title: "Sweet Child O' Mine",
			artist: "Guns N' Roses",
			tuning: 'Eb Standard',
			focusTag: 'Bonus Lead Klasik (Bentuk Jari = E Standard)',
			youtubeId: '1w7OgIMMRc4',
			isBonus: true,
			note: 'Tuning turun ½ nada dari E Standard (pola jari 100% identik). Untuk lagu band Drop C/C# (Saosin, Pierce The Veil, Black Veil Brides, Alesana, BMTH), gunakan halaman Custom untuk melacak BPM dan YouTube-nya.',
			practiceStages: [
				{
					stage: 1,
					title: 'Intro String-Skipping Riff',
					tempoHint: '65–85%',
					focus: 'Jaga artikulasi jernih antar senar D, G, B, e.'
				},
				{
					stage: 2,
					title: 'Solo Melodis Bagian Awal',
					tempoHint: '65–85%',
					focus: 'Perhatikan akurasi bend & vibrato Slash yang sangat vokal.'
				},
				{
					stage: 3,
					title: 'Solo Wah Klimaks (Bagian Cepat)',
					tempoHint: '60–100%',
					focus: 'Gunakan micro-chunking dan Rule of 5 per 2 bar.'
				}
			]
		}
	]
};
