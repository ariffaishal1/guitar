import type { Chapter } from '../types';

export const bab09: Chapter = {
	slug: 'bab-9-chord-tones-harmonic-minor-harmonies',
	number: 9,
	phase: 2,
	phaseLabel: 'FASE 2 · JAGO LEAD',
	title: 'Chord-Tone Targeting, Harmonic Minor / Dorian & Harmonies',
	shortTitle: 'Chord Tones & Harmonies',
	toneStage: 'Modern Metal Lead',
	summary:
		'Naikkan level improvisasi dari "main scale" menjadi "main musik": target nada chord saat progresi berubah, kuasai warna gelap Harmonic Minor/Dorian, dan buat harmoni gitar kembar (interval 3rd).',
	tunings: ['E Standard', 'Drop D'],
	handbook: {
		goal: 'Membuat setiap solo dan melodi terdengar langsung menyatu dengan lagu, seperti Avenged Sevenfold, My Chemical Romance, Muse, BVB, dan Pierce The Veil.',
		toneTip:
			'Untuk bagian harmoni gitar kembar, kurangi sedikit gain dan jaga delay minimal agar interval 3rd terdengar jernih dan tidak muddy.',
		coreConcepts: [
			'Chord-Tone Targeting (Troy Stetina & Guthrie Govan): nada scale apa pun boleh lewat, tetapi mendaratlah pada nada chord (1, 3, atau 5) tepat saat chord berpindah di ketukan 1.',
			'Harmonic Minor: ambil Natural Minor lalu naikkan nada ke-7 sebesar ½ nada (contoh di D Minor: C → C#). Hanya 1 nada berubah, langsung memberi rasa dramatis gotik/neoklasikal!',
			'Dual-Guitar Harmony (3rd diatonic): suara gitar kembar khas A7X/BVB/PTV dibuat dengan menumpuk nada ke-3 di atas melodi utama dalam tangga nada yang sama.'
		],
		mechanics: [
			'Trik mudah Harmonic Minor di gitar: kapan pun kamu melihat nada Root D, nada ½ fret di bawahnya (C#) adalah "tombol ajaib" yang menarik telinga kembali ke Root!',
			'Saat bermain harmoni 3rd di senar G & B: ingat jarak senar G ke B adalah Major 3rd, sehingga bentuk intervalnya sedikit bergeser dibanding pasangan senar lain.',
			'Latih target chord tone dengan bernyanyi pelan untuk merasakan ketegangan sebelum mendarat tepat di nada 3rd (karakter minor/mayor).'
		],
		commonMistakes: [
			{
				symptom: 'Solo terdengar "mengambang" meski seluruh nadanya sudah benar di scale.',
				cause: 'Mengabaikan perubahan chord di belakang solo.',
				fix: 'Berhenti sejenak di setiap ketukan 1 dan pastikan nada panjangmu termasuk dalam triad chord yang sedang berbunyi.'
			},
			{
				symptom: 'Harmoni gitar kembar terdengar sumbang di beberapa nada.',
				cause: 'Menggeser nada kedua dengan jarak fret konstan (bukan mengikuti tangga nada).',
				fix: 'Gunakan aturan diatonic: mayor 3rd = 4 fret untuk chord mayor, minor 3rd = 3 fret untuk chord minor.'
			}
		],
		demoVideos: [
			{
				id: 'demo-b9-harm-minor',
				title: 'Getting Started with Harmonic Minor: Leads & Jamming',
				channel: 'Signals Music Studio',
				youtubeId: 'UkGIfrdMgTA',
				durationHint: '~13 mnt',
				whatToWatch:
					'Lihat bagaimana Jake Lizzio menunjukkan 1 perubahan nada saja (#7) dan cara menggabungkannya dengan chord V7 untuk rasa gotik/metal instan.',
				searchQuery: 'Signals Music Studio harmonic minor leads jamming'
			}
		]
	},
	routine: [
		{
			order: 1,
			label: 'Aktivasi Chord Tone',
			durationMin: 5,
			focus: 'Mainkan nada 1–3–5 dari Am dan G di area fret 5–9 sambil menebak warna emosinya.',
			targetHref: '/latihan/b9-chord-tone-targeting',
			targetLabel: 'Buka Chord-Tone Targeting'
		},
		{
			order: 2,
			label: 'Harmonic Minor Runs (Drop D)',
			durationMin: 15,
			focus: 'Latih lompatan minor-3rd eksotis di D Harmonic Minor sampai mulus dan bersih.',
			targetHref: '/latihan/b9-harmonic-minor-flavor',
			targetLabel: 'Buka Harmonic Minor'
		},
		{
			order: 3,
			label: 'Dual-Guitar 3rd Harmony',
			durationMin: 10,
			focus: 'Pelajari suara lead 1 dan suara harmoni 3rd lalu coba rekam keduanya berlapis di HP/DAW.',
			targetHref: '/latihan/b9-dual-harmonies-3rd',
			targetLabel: 'Buka Dual Harmonies'
		},
		{
			order: 4,
			label: 'Aplikasi Lagu',
			durationMin: 10,
			focus: 'Bedah Nightmare (Drop D) atau Dead! (E Standard) secara bertahap.',
			targetHref: '/bab/bab-9-chord-tones-harmonic-minor-harmonies#lagu',
			targetLabel: 'Lihat Lagu Bab 9'
		}
	],
	graduationGates: [
		{
			id: 'g9-1',
			itemKey: 'gate:bab-9-chord-tones-harmonic-minor-harmonies-1',
			text: 'Chord-Tone Targeting Lv 3: mampu mendarat tepat di nada 3rd/root saat chord berubah dari Am → F → G → E7.'
		},
		{
			id: 'g9-2',
			itemKey: 'gate:bab-9-chord-tones-harmonic-minor-harmonies-2',
			text: 'Harmonic Minor Run Lv 3 lancar 5× berturut-turut di 120 BPM tanpa tersendat di lompatan 3 fret.'
		},
		{
			id: 'g9-3',
			itemKey: 'gate:bab-9-chord-tones-harmonic-minor-harmonies-3',
			text: 'Mampu memainkan melodi lead 1 dan garis harmoni 3rd-nya secara terpisah dengan tepat.'
		}
	],
	drills: [
		{
			id: 'b9-chord-tone-targeting',
			itemKey: 'drill:b9-chord-tone-targeting',
			chapterSlug: 'bab-9-chord-tones-harmonic-minor-harmonies',
			title: 'Chord-Tone Targeting di Progresi Minor',
			sourceCredit: 'Troy Stetina / Guthrie Govan',
			tuning: 'E Standard',
			timeSignature: '4/4',
			startBpm: 68,
			targetBpm: 112,
			defaultSubdivision: '1/8',
			whyItMatters:
				'Inilah rahasia mengapa solo Brian May, Marty Friedman, dan Synyster Gates terdengar jenius meski nadanya sering tidak terlalu cepat.',
			stepByStep: [
				'Progresi contoh: Am → F → C → E (semua 1 ketukan penuh di Level 1).',
				'Pada setiap pergantian chord, pastikan nada panjang jatuh di nada 3rd chord tersebut, misalnya C pada Am, A pada F, E pada C, dan G# pada E!',
				'Tambahkan nada lewat pentatonik di antara nada target pada Level 3.'
			],
			diagnostics: [
				{
					symptom: 'Bingung mencari nada G# saat masuk chord E mayor di kunci A minor.',
					cause: 'Belum terbiasa menaikkan G (fret 8 B) menjadi G# (fret 9 B).',
					fix: 'Hafalkan: pada kunci A minor, nada G# adalah "magnet" yang langsung menarik ke Root A.'
				}
			],
			levels: [
				{
					level: 1,
					title: 'Dasar: Nada Target 3rd (Am–F–C–E)',
					startBpm: 68,
					targetBpm: 92,
					defaultSubdivision: '1/4',
					tip: 'Dengarkan perubahan emosi dramatis saat masuk G# (fret 9 B) pada chord E!',
					fretboard: {
						tuning: 'E Standard',
						minFret: 4,
						maxFret: 11,
						caption: 'Nada Target di Senar G & B: G5(C) → G10(F) → B8? (C=G5, A=G7/B10, G#=B9)',
						markers: [
							{ string: 3, fret: 5, finger: 1, label: 'C' },
							{ string: 2, fret: 10, isRoot: true, finger: 4, label: 'A' },
							{ string: 2, fret: 5, finger: 1, label: 'E' },
							{ string: 2, fret: 9, finger: 3, label: 'G#' }
						]
					},
					tab: `    Am(C)  F(A)   C(E)   E(G#)
e |-----------------------------|
B |--------10-----5------9~~~~--|
G |-5---------------------------|
D |-----------------------------|
A |-----------------------------|
E |-----------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 3, fret: 5, beat: 0, durationBeats: 0.9 },
						{ string: 2, fret: 10, beat: 1, durationBeats: 0.9 },
						{ string: 2, fret: 5, beat: 2, durationBeats: 0.9 },
						{ string: 2, fret: 9, beat: 3, durationBeats: 0.95 }
					]
				},
				{
					level: 2,
					title: 'Variasi: Arpeggio Mini Menuju Target Note',
					startBpm: 72,
					targetBpm: 102,
					defaultSubdivision: '1/8',
					tip: 'Hubungkan antar nada target memakai 1 nada scale saja.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 4,
						maxFret: 11,
						caption: 'Am → F → E7 (Target G# → Resolve A)',
						markers: [
							{ string: 3, fret: 5, finger: 1 },
							{ string: 3, fret: 9, finger: 4 },
							{ string: 2, fret: 10, isRoot: true, finger: 4 },
							{ string: 2, fret: 6, finger: 1 },
							{ string: 2, fret: 9, finger: 3 },
							{ string: 1, fret: 5, isRoot: true, finger: 1 }
						]
					},
					tab: `    Am        F         E         Am
e |---------------------------------5~~|
B |-----------6--8--10--9~~~~----------|
G |-5--7--9----------------------------|
D |------------------------------------|
A |------------------------------------|
E |------------------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 3, fret: 5, beat: 0, durationBeats: 0.4 },
						{ string: 3, fret: 7, beat: 0.45, durationBeats: 0.4 },
						{ string: 3, fret: 9, beat: 0.9, durationBeats: 0.4 },
						{ string: 2, fret: 6, beat: 1.4, durationBeats: 0.4 },
						{ string: 2, fret: 8, beat: 1.85, durationBeats: 0.4 },
						{ string: 2, fret: 10, beat: 2.3, durationBeats: 0.4 },
						{ string: 2, fret: 9, beat: 2.75, durationBeats: 0.7 },
						{ string: 1, fret: 5, beat: 3.5, durationBeats: 0.5 }
					]
				},
				{
					level: 3,
					title: 'Musikal: Lead Phrase Melawan Chord E Mayor',
					startBpm: 78,
					targetBpm: 112,
					defaultSubdivision: '1/8',
					tip: 'Perhatikan bagaimana bend dari fret 9 B (G#) ke fret 10 B (A) menciptakan ketegangan klasik rock/metal.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 5,
						maxFret: 12,
						caption: 'Resolusi Dramatis G# → A di Kunci A Minor',
						markers: [
							{ string: 3, fret: 9, finger: 2 },
							{ string: 2, fret: 10, isRoot: true, finger: 3 },
							{ string: 2, fret: 9, finger: 2 },
							{ string: 1, fret: 8, finger: 1 },
							{ string: 1, fret: 12, finger: 4 }
						]
					},
					tab: `e |-------------8-12~~~~---------|
B |-10-9-10-9--------------------|
G |-----------9------------------|
D |------------------------------|
A |------------------------------|
E |------------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 2, fret: 10, beat: 0, durationBeats: 0.45 },
						{ string: 2, fret: 9, beat: 0.5, durationBeats: 0.45 },
						{ string: 2, fret: 10, beat: 1, durationBeats: 0.45 },
						{ string: 2, fret: 9, beat: 1.5, durationBeats: 0.45 },
						{ string: 3, fret: 9, beat: 2, durationBeats: 0.45 },
						{ string: 1, fret: 8, beat: 2.5, durationBeats: 0.45 },
						{ string: 1, fret: 12, beat: 3, durationBeats: 0.95 }
					]
				}
			]
		},
		{
			id: 'b9-harmonic-minor-flavor',
			itemKey: 'drill:b9-harmonic-minor-flavor',
			chapterSlug: 'bab-9-chord-tones-harmonic-minor-harmonies',
			title: 'Harmonic Minor & Dorian Exotic Runs (Drop D)',
			sourceCredit: 'Signals Music Studio / Troy Stetina',
			tuning: 'Drop D',
			timeSignature: '4/4',
			startBpm: 72,
			targetBpm: 140,
			defaultSubdivision: '1/8',
			whyItMatters:
				'Warna dramatis gelap khas Muse, Avenged Sevenfold (Nightmare/Bat Country), MCR, BVB, dan Alesana lahir langsung dari skala Harmonic Minor.',
			stepByStep: [
				'Di kunci D Minor, nada #7 adalah C# (fret 14 senar B atau fret 9 senar e).',
				'Rasakan lompatan 3 fret (Bb → C#) yang memberi aura gotik/neoklasikal instan.',
				'Latih mendatar di 1 senar dulu supaya pola lompatan itu menempel di telinga.'
			],
			diagnostics: [
				{
					symptom: 'Jari kelingking kesulitan menjangkau lompatan 3 fret.',
					cause: 'Telapak kiri menempel rata di belakang neck.',
					fix: 'Geser sedikit tangan dengan pivot ibu jari agar pergeseran ke fret 14 terasa ringan.'
				}
			],
			levels: [
				{
					level: 1,
					title: 'Dasar: D Harmonic Minor di 1 Senar (B)',
					startBpm: 72,
					targetBpm: 100,
					defaultSubdivision: '1/8',
					tip: 'Catat jarak lompatan Bb (fret 11) ke C# (fret 14) sebelum pulang ke D (e10).',
					fretboard: {
						tuning: 'Drop D',
						minFret: 5,
						maxFret: 15,
						caption: 'D Harmonic Minor: Senar B (Fret 6, 8, 10, 11, 14)',
						markers: [
							{ string: 2, fret: 6, finger: 1 },
							{ string: 2, fret: 8, finger: 2 },
							{ string: 2, fret: 10, finger: 1 },
							{ string: 2, fret: 11, finger: 2 },
							{ string: 2, fret: 14, finger: 4 },
							{ string: 1, fret: 10, isRoot: true, finger: 1 }
						]
					},
					tab: `    Harmonic Minor Flavor (Bb -> C# -> D!)
e |----------------------------------10~~-|
B |-6--8--10--11--14--15~~~~--------------|
G |---------------------------------------|
D |---------------------------------------|
A |---------------------------------------|
D |---------------------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 2, fret: 6, beat: 0, durationBeats: 0.45 },
						{ string: 2, fret: 8, beat: 0.5, durationBeats: 0.45 },
						{ string: 2, fret: 10, beat: 1, durationBeats: 0.45 },
						{ string: 2, fret: 11, beat: 1.5, durationBeats: 0.45 },
						{ string: 2, fret: 14, beat: 2, durationBeats: 0.65 },
						{ string: 2, fret: 15, beat: 2.75, durationBeats: 0.5 },
						{ string: 1, fret: 10, beat: 3.3, durationBeats: 0.7 }
					]
				},
				{
					level: 2,
					title: 'Variasi: Pola Lintas Senar (D → G → B)',
					startBpm: 78,
					targetBpm: 118,
					defaultSubdivision: 'triplet',
					tip: 'Gunakan nada C# (G6) untuk membuka intro dramatis di atas pedal low D.',
					fretboard: {
						tuning: 'Drop D',
						minFret: 5,
						maxFret: 11,
						caption: 'D Harmonic Minor Kotak Tengah (C# = G6)',
						markers: [
							{ string: 4, fret: 7, finger: 1 },
							{ string: 4, fret: 8, finger: 2 },
							{ string: 4, fret: 10, finger: 4 },
							{ string: 3, fret: 6, finger: 1, label: 'C#' },
							{ string: 3, fret: 7, isRoot: true, finger: 2 },
							{ string: 3, fret: 9, finger: 4 },
							{ string: 2, fret: 6, finger: 1 },
							{ string: 2, fret: 8, finger: 2 },
							{ string: 2, fret: 10, finger: 4 }
						]
					},
					tab: `e |-------------------------------|
B |-------------6-8-10--8-6-------|
G |-------6-7-9-------------7~~~~-|
D |-7-8-10------------------------|
A |-------------------------------|
D |-------------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 4, fret: 7, beat: 0, durationBeats: 0.3 },
						{ string: 4, fret: 8, beat: 0.33, durationBeats: 0.3 },
						{ string: 4, fret: 10, beat: 0.66, durationBeats: 0.3 },
						{ string: 3, fret: 6, beat: 1, durationBeats: 0.3 },
						{ string: 3, fret: 7, beat: 1.33, durationBeats: 0.3 },
						{ string: 3, fret: 9, beat: 1.66, durationBeats: 0.3 },
						{ string: 2, fret: 6, beat: 2, durationBeats: 0.3 },
						{ string: 2, fret: 8, beat: 2.33, durationBeats: 0.3 },
						{ string: 2, fret: 10, beat: 2.66, durationBeats: 0.3 },
						{ string: 2, fret: 8, beat: 3, durationBeats: 0.3 },
						{ string: 2, fret: 6, beat: 3.33, durationBeats: 0.3 },
						{ string: 3, fret: 7, beat: 3.66, durationBeats: 0.35 }
					]
				},
				{
					level: 3,
					title: 'Musikal: Neoclassical Metal Run (A7X Vibe)',
					startBpm: 88,
					targetBpm: 140,
					defaultSubdivision: '1/16',
					tip: 'Sangat cocok dimainkan dengan hammer-on cepat diikuti vibrato di puncak nada.',
					fretboard: {
						tuning: 'Drop D',
						minFret: 5,
						maxFret: 13,
						caption: 'Pola A7X/Neoclassical D Harmonic Minor',
						markers: [
							{ string: 2, fret: 6, finger: 1 },
							{ string: 2, fret: 8, finger: 2 },
							{ string: 2, fret: 10, finger: 4 },
							{ string: 1, fret: 9, finger: 1, label: 'C#' },
							{ string: 1, fret: 10, isRoot: true, finger: 2 },
							{ string: 1, fret: 12, finger: 4 }
						]
					},
					tab: `e |-9-10-12-10-9-------9-10~~~~-|
B |--------------11-10----------|
G |-----------------------------|
D |-----------------------------|
A |-----------------------------|
D |-----------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 1, fret: 9, beat: 0, durationBeats: 0.25 },
						{ string: 1, fret: 10, beat: 0.25, durationBeats: 0.25 },
						{ string: 1, fret: 12, beat: 0.5, durationBeats: 0.25 },
						{ string: 1, fret: 10, beat: 0.75, durationBeats: 0.25 },
						{ string: 1, fret: 9, beat: 1, durationBeats: 0.35 },
						{ string: 2, fret: 11, beat: 1.4, durationBeats: 0.4 },
						{ string: 2, fret: 10, beat: 1.85, durationBeats: 0.4 },
						{ string: 1, fret: 9, beat: 2.3, durationBeats: 0.5 },
						{ string: 1, fret: 10, beat: 2.9, durationBeats: 1.1 }
					]
				}
			]
		},
		{
			id: 'b9-dual-harmonies-3rd',
			itemKey: 'drill:b9-dual-harmonies-3rd',
			chapterSlug: 'bab-9-chord-tones-harmonic-minor-harmonies',
			title: 'Dual-Guitar Harmony Interval 3rd (Drop D)',
			sourceCredit: 'Avenged Sevenfold / Iron Maiden Style',
			tuning: 'Drop D',
			timeSignature: '4/4',
			startBpm: 72,
			targetBpm: 130,
			defaultSubdivision: '1/8',
			whyItMatters:
				'Inilah bunyi ikonik yang langsung mengangkat lagu metalcore, melodic metal, dan J-Rock (A7X, BVB, PTV, Iron Maiden) terdengar megah seperti orkestra gitar.',
			stepByStep: [
				'Pelajari melodi utama (Lead 1) di senar G dulu sampai lancar.',
				'Tambahkan garis harmoni 3rd diatonic (Lead 2) tepat di senar B.',
				'Saat merekam di HP/DAW atau main bareng teman: 1 gitar memainkan Lead 1, 1 gitar memainkan Lead 2!'
			],
			diagnostics: [
				{
					symptom: 'Kedua melodi terdengar tidak serasi pada nada tertentu.',
					cause: 'Menggunakan jarak fret tetap padahal harmoni harus diatonic mengikuti kunci D Minor.',
					fix: 'Gunakan hanya nada D–E–F–G–A–Bb–C/C#; tidak ada nada di luar tangga nada.'
				}
			],
			levels: [
				{
					level: 1,
					title: 'Dasar: Lead 1 Melodi Utama (Senar G)',
					startBpm: 72,
					targetBpm: 105,
					defaultSubdivision: '1/8',
					tip: 'Kunci ritme & intonasi Lead 1 di D Minor (fret 7, 9, 10, 12).',
					fretboard: {
						tuning: 'Drop D',
						minFret: 6,
						maxFret: 13,
						caption: 'Lead 1 (D Minor di Senar G: 7, 9, 10, 12)',
						markers: [
							{ string: 3, fret: 7, isRoot: true, finger: 1 },
							{ string: 3, fret: 9, finger: 3 },
							{ string: 3, fret: 10, finger: 4 },
							{ string: 3, fret: 12, finger: 4 }
						]
					},
					tab: `    Lead 1 (D – E – F – G – F – E – D)
e |-----------------------------------|
B |-----------------------------------|
G |-7--9--10--12--10--9--7~~~~--------|
D |-----------------------------------|
A |-----------------------------------|
D |-----------------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 3, fret: 7, beat: 0, durationBeats: 0.45 },
						{ string: 3, fret: 9, beat: 0.5, durationBeats: 0.45 },
						{ string: 3, fret: 10, beat: 1, durationBeats: 0.45 },
						{ string: 3, fret: 12, beat: 1.5, durationBeats: 0.65 },
						{ string: 3, fret: 10, beat: 2.25, durationBeats: 0.45 },
						{ string: 3, fret: 9, beat: 2.75, durationBeats: 0.45 },
						{ string: 3, fret: 7, beat: 3.25, durationBeats: 0.75 }
					]
				},
				{
					level: 2,
					title: 'Variasi: Lead 2 Harmoni 3rd (Senar B)',
					startBpm: 72,
					targetBpm: 105,
					defaultSubdivision: '1/8',
					tip: 'Setiap nada di Lead 1 dipasangkan nada 3rd di atasnya dalam kunci D minor (F, G, A, Bb).',
					fretboard: {
						tuning: 'Drop D',
						minFret: 5,
						maxFret: 12,
						caption: 'Lead 2 Harmony 3rd Diatonic (Senar B: 6, 8, 10, 11)',
						markers: [
							{ string: 2, fret: 6, finger: 1 },
							{ string: 2, fret: 8, finger: 2 },
							{ string: 2, fret: 10, isRoot: true, finger: 3 },
							{ string: 2, fret: 11, finger: 4 }
						]
					},
					tab: `    Lead 2 (F – G – A – Bb – A – G – F)
e |------------------------------------|
B |-6--8--10--11--10--8--6~~~~---------|
G |------------------------------------|
D |------------------------------------|
A |------------------------------------|
D |------------------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 2, fret: 6, beat: 0, durationBeats: 0.45 },
						{ string: 2, fret: 8, beat: 0.5, durationBeats: 0.45 },
						{ string: 2, fret: 10, beat: 1, durationBeats: 0.45 },
						{ string: 2, fret: 11, beat: 1.5, durationBeats: 0.65 },
						{ string: 2, fret: 10, beat: 2.25, durationBeats: 0.45 },
						{ string: 2, fret: 8, beat: 2.75, durationBeats: 0.45 },
						{ string: 2, fret: 6, beat: 3.25, durationBeats: 0.75 }
					]
				},
				{
					level: 3,
					title: 'Musikal: Double-Stop Twin Harmony (1 Gitar!)',
					startBpm: 76,
					targetBpm: 130,
					defaultSubdivision: '1/8',
					tip: 'Mainkan Lead 1 + Lead 2 bersamaan. Dengarkan langsung audio preview-nya untuk merasakan aura epik A7X!',
					fretboard: {
						tuning: 'Drop D',
						minFret: 5,
						maxFret: 13,
						caption: 'Pasangan Interval 3rd D Minor (G + B)',
						markers: [
							{ string: 3, fret: 7, isRoot: true, finger: 2 },
							{ string: 2, fret: 6, finger: 1 },
							{ string: 3, fret: 9, finger: 2 },
							{ string: 2, fret: 8, finger: 1 },
							{ string: 3, fret: 10, finger: 1 },
							{ string: 2, fret: 10, isRoot: true, finger: 2 },
							{ string: 3, fret: 12, finger: 3 },
							{ string: 2, fret: 11, finger: 2 }
						]
					},
					tab: `e |-----------------------------------|
B |-6--8--10--11--10--8--6~~~~--------|
G |-7--9--10--12--10--9--7~~~~--------|
D |-----------------------------------|
A |-----------------------------------|
D |-----------------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 3, fret: 7, beat: 0, durationBeats: 0.45 },
						{ string: 2, fret: 6, beat: 0, durationBeats: 0.45 },
						{ string: 3, fret: 9, beat: 0.5, durationBeats: 0.45 },
						{ string: 2, fret: 8, beat: 0.5, durationBeats: 0.45 },
						{ string: 3, fret: 10, beat: 1, durationBeats: 0.45 },
						{ string: 2, fret: 10, beat: 1, durationBeats: 0.45 },
						{ string: 3, fret: 12, beat: 1.5, durationBeats: 0.65 },
						{ string: 2, fret: 11, beat: 1.5, durationBeats: 0.65 },
						{ string: 3, fret: 10, beat: 2.25, durationBeats: 0.45 },
						{ string: 2, fret: 10, beat: 2.25, durationBeats: 0.45 },
						{ string: 3, fret: 9, beat: 2.75, durationBeats: 0.45 },
						{ string: 2, fret: 8, beat: 2.75, durationBeats: 0.45 },
						{ string: 3, fret: 7, beat: 3.25, durationBeats: 0.75 },
						{ string: 2, fret: 6, beat: 3.25, durationBeats: 0.75 }
					]
				}
			]
		}
	],
	songs: [
		{
			id: 'b9-nightmare',
			itemKey: 'song:b9-nightmare',
			chapterSlug: 'bab-9-chord-tones-harmonic-minor-harmonies',
			title: 'Nightmare',
			artist: 'Avenged Sevenfold',
			tuning: 'Drop D',
			focusTag: 'Harmonic Minor Vibe & Modern Metal Lead',
			youtubeId: '94bGzWyHbu0',
			practiceStages: [
				{
					stage: 1,
					title: 'Intro Melodi & Riff Berat Drop D',
					tempoHint: '65–80%',
					focus: 'Jaga kontras clean intro ke distorsi rapat verse.'
				},
				{
					stage: 2,
					title: 'Chorus Lead & Transisi Harmoni',
					tempoHint: '75–90%',
					focus: 'Amati bagaimana Synyster Gates memilih nada chord tone & #7.'
				},
				{
					stage: 3,
					title: 'Bagian Solo Lambat → Tempo Asli',
					tempoHint: '60–100%',
					focus: 'Pecah solo jadi micro-chunk 1 bar sebelum menggabungkannya.'
				}
			]
		},
		{
			id: 'b9-dead',
			itemKey: 'song:b9-dead',
			chapterSlug: 'bab-9-chord-tones-harmonic-minor-harmonies',
			title: 'Dead!',
			artist: 'My Chemical Romance',
			tuning: 'E Standard',
			focusTag: 'Hard Rock Solo Arpeggio & Target Notes',
			youtubeId: 'kU8j87fKB6g',
			practiceStages: [
				{
					stage: 1,
					title: 'Power Chord Energik & Stops',
					tempoHint: '75–90%',
					focus: 'Pastikan transisi cepat ke chorus tetap padat dan bebas dengung.'
				},
				{
					stage: 2,
					title: 'Solo Utama Ray Toro (Chunking)',
					tempoHint: '60–85%',
					focus: 'Perhatikan lonjakan arpeggio dan resolusi tepat ke nada chord.'
				},
				{
					stage: 3,
					title: 'Lagu Penuh + Solo',
					tempoHint: '100%',
					focus: 'Rekam 1 take utuh dari intro beep hingga akhir.'
				}
			]
		}
	]
};
