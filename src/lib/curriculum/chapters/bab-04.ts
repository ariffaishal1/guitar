import type { Chapter } from '../types';

export const bab04: Chapter = {
	slug: 'bab-4-drop-d-gallops-pedal-point',
	number: 4,
	phase: 1,
	phaseLabel: 'FASE 1 · PEMAIN REGULER',
	title: 'Drop D, Metal Gallops, Pedal-Point Riff & Dinamika Modern',
	shortTitle: 'Drop D & Gallops',
	toneStage: 'Overdrive → High-Gain',
	summary:
		'Turunkan senar 6 ke D untuk suara berat instan, kuasai pola metal gallop (D-U-D), dan bongkar DNA riff modern metalcore/post-hardcore seperti A7X, Saosin, PTV, BVB, dan Alesana.',
	tunings: ['E Standard', 'Drop D'],
	handbook: {
		goal: 'Menguasai seluruh pola rhythm gitar elektrik modern (dari gallop klasik hingga pedal-point riff cepat), sekaligus membuka pintu ke tuning turun lainnya karena polanya 100% identik.',
		toneTip:
			'Di Drop D, senar low D lebih kendor dan menghasilkan lebih banyak bass. Turunkan knob Bass sedikit (jam 10–11) dan pakai overdrive ringan (Tube Screamer style: Drive 0, Tone jam 1, Level tinggi) di depan amp high-gain untuk merapatkan low-end.',
		coreConcepts: [
			'Drop D (D–A–D–G–B–E) mengubah power chord senar 6–4 menjadi satu jari mendatar (barre), memudahkan lompatan riff cepat di atas pedal open low D.',
			'Metal gallop terdiri dari 1 nada 1/8 + 2 nada 1/16 ("DUM-da-da"), hampir selalu dimainkan dengan picking Down–Up–Down (D-U-D).',
			'Pedal-point riff (ciri khas Unholy Confessions, Saosin, PTV, BVB, Alesana) menyelipkan nada open low D di antara melodi hammer-on/pull-off di senar A dan D.'
		],
		mechanics: [
			'Saat berpindah dari E Standard ke Drop D, cukup turunkan senar 6 satu nada penuh hingga cocok oktafnya dengan senar 4 (D open). Senar 1–5 TIDAK berubah.',
			'Untuk gallop: istirahatkan pergelangan kanan dengan ritme memantul teratur. Pastikan nada ke-2 (Up) dan ke-3 (Down) sama panjangnya.',
			'Pada pedal-point: pukul hammer-on di senar A dengan tegas agar volumenya seimbang dengan chug open D.'
		],
		commonMistakes: [
			{
				symptom: 'Gallop terdengar seperti triplet rata ("dum-da-da dum-da-da") alih-alih pacuan tajam.',
				cause: 'Tidak menahan nada pertama sedikit lebih lama dibanding dua nada 16th berikutnya.',
				fix: 'Aktifkan subdivisi "Gallop" pada metronom di Practice Studio dan dengarkan contoh audio sintetik di tempo 60%.'
			},
			{
				symptom: 'One-finger Drop D chord terdengar sumbang saat dipetik.',
				cause: 'Jari telunjuk terlalu miring sehingga menekan senar G/B atau terlalu kencang sehingga senar D kendor meleset sharp.',
				fix: 'Gunakan sisi datar telunjuk tepat di atas fret wire dan kurangi tenaga jepitan.'
			},
			{
				symptom: 'Melodi di senar A hilang tenggelam di bawah suara open D.',
				cause: 'Hammer-on terlalu pelan dan open D tidak diredam dengan rapat.',
				fix: 'Rapatkan palm mute senar low D dan jatuhkan jari hammer-on lebih tegas.'
			}
		],
		demoVideos: [
			{
				id: 'demo-b4-gallop',
				title: 'Metal Gallop Technique Breakdown',
				channel: 'Metal Rhythm Guide',
				youtubeId: 'GgjW5BBKYsg',
				durationHint: '~8 mnt',
				whatToWatch:
					'Amati ayunan D–U–D dan cara menjaga pergelangan tetap rileks saat berpindah dari single-note gallop ke power chord.',
				searchQuery: 'metal gallop picking technique down up down tutorial'
			}
		]
	},
	routine: [
		{
			order: 1,
			label: 'Aktivasi Drop D Chug',
			durationMin: 5,
			focus: 'Stem senar 6 ke D, cek oktaf dengan senar 4, lalu lakukan chug ringan 1-jari di fret 0–3–5–7.',
			targetHref: '/latihan/b4-dropd-power-grooves',
			targetLabel: 'Buka Drop D Power Grooves'
		},
		{
			order: 2,
			label: 'Gallop D-U-D Endurance',
			durationMin: 15,
			focus: 'Latih gallop di subdivisi Gallop metronom; mulai 85 BPM pakai Rule of 5 sebelum naik.',
			targetHref: '/latihan/b4-metal-gallops',
			targetLabel: 'Buka Metal Gallops'
		},
		{
			order: 3,
			label: 'Pedal-Point Metalcore',
			durationMin: 10,
			focus: 'Micro-chunking riff pedal-point (pola Unholy Confessions) dengan hammer-on tegas.',
			targetHref: '/latihan/b4-pedal-point-metalcore',
			targetLabel: 'Buka Pedal-Point Metalcore'
		},
		{
			order: 4,
			label: 'Aplikasi Lagu',
			durationMin: 10,
			focus: 'Latih Unholy Confessions (Drop D) atau Can You Feel My Heart (E Standard) secara bertahap.',
			targetHref: '/bab/bab-4-drop-d-gallops-pedal-point#lagu',
			targetLabel: 'Lihat Lagu Bab 4'
		}
	],
	graduationGates: [
		{
			id: 'g4-1',
			itemKey: 'gate:bab-4-drop-d-gallops-pedal-point-1',
			text: 'Drop D Power Grooves Lv 3 bersih 5× berturut-turut di 135 BPM tanpa suara dengung sisa.'
		},
		{
			id: 'g4-2',
			itemKey: 'gate:bab-4-drop-d-gallops-pedal-point-2',
			text: 'Metal Gallops (D-U-D) Lv 2 konsisten & tidak berubah menjadi triplet selama 1 menit penuh di 120 BPM.'
		},
		{
			id: 'g4-3',
			itemKey: 'gate:bab-4-drop-d-gallops-pedal-point-3',
			text: 'Pedal-Point Metalcore Lv 3 mulus di 145 BPM dengan hammer-on jelas setara volume chug open D.'
		}
	],
	drills: [
		{
			id: 'b4-dropd-power-grooves',
			itemKey: 'drill:b4-dropd-power-grooves',
			chapterSlug: 'bab-4-drop-d-gallops-pedal-point',
			title: 'One-Finger Drop D Power Chords & Chugs',
			sourceCredit: 'Troy Stetina',
			tuning: 'Drop D',
			timeSignature: '4/4',
			startBpm: 80,
			targetBpm: 140,
			defaultSubdivision: '1/8',
			whyItMatters:
				'Drop D membuka perpindahan riff super cepat menggunakan satu jari sambil mempertahankan tebalnya bunyi tiga senar sekaligus.',
			stepByStep: [
				'Gunakan jari telunjuk rata untuk menekan senar 6, 5, dan 4 bersamaan.',
				'Biarkan bagian bawah telunjuk menyentuh senar 3, 2, dan 1 agar tidak pernah ikut berbunyi.',
				'Padukan chug open D palm-muted dengan hentakan chord satu jari di fret 3, 5, 7, dan 8.'
			],
			diagnostics: [
				{
					symptom: 'Chord Drop D terasa fals ketika ditekan satu jari.',
					cause: 'Senar low D lebih tebal & kendor sehingga mudah tertarik sharp jika ditekan keras.',
					fix: 'Gunakan sentuhan lebih ringan dari biasanya dan pastikan jari tepat di samping fret wire.'
				}
			],
			levels: [
				{
					level: 1,
					title: 'Dasar: D5 → F5 → G5 → A5 (1-Jari)',
					startBpm: 80,
					targetBpm: 112,
					defaultSubdivision: '1/4',
					tip: 'Pindahkan balok jari telunjuk meluncur mulus antar fret 0, 3, 5, dan 7.',
					fretboard: {
						tuning: 'Drop D',
						minFret: 0,
						maxFret: 9,
						caption: 'One-Finger Drop D Chords (D–F–G–A)',
						markers: [
							{ string: 6, fret: 0, isRoot: true },
							{ string: 5, fret: 0 },
							{ string: 4, fret: 0, isRoot: true },
							{ string: 6, fret: 3, finger: 1 },
							{ string: 5, fret: 3, finger: 1 },
							{ string: 4, fret: 3, finger: 1 },
							{ string: 6, fret: 5, finger: 1 },
							{ string: 5, fret: 5, finger: 1 },
							{ string: 4, fret: 5, finger: 1 },
							{ string: 6, fret: 7, finger: 1 },
							{ string: 5, fret: 7, finger: 1 },
							{ string: 4, fret: 7, finger: 1 }
						]
					},
					tab: `    D5  F5  G5  A5  (1 jari rata!)
e |-----------------|
B |-----------------|
G |-----------------|
D |-0---3---5---7---|
A |-0---3---5---7---|
D |-0---3---5---7---|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 6, fret: 0, beat: 0, durationBeats: 0.9 },
						{ string: 5, fret: 0, beat: 0, durationBeats: 0.9 },
						{ string: 6, fret: 3, beat: 1, durationBeats: 0.9 },
						{ string: 5, fret: 3, beat: 1, durationBeats: 0.9 },
						{ string: 6, fret: 5, beat: 2, durationBeats: 0.9 },
						{ string: 5, fret: 5, beat: 2, durationBeats: 0.9 },
						{ string: 6, fret: 7, beat: 3, durationBeats: 0.9 },
						{ string: 5, fret: 7, beat: 3, durationBeats: 0.9 }
					]
				},
				{
					level: 2,
					title: 'Variasi: Chug Open D + Chord Aksen',
					startBpm: 92,
					targetBpm: 126,
					defaultSubdivision: '1/8',
					tip: 'Selipkan chug low D rapat di sela-sela perpindahan chord.',
					fretboard: {
						tuning: 'Drop D',
						minFret: 0,
						maxFret: 10,
						caption: 'D5 Chug → Bb5 (8) → G5 (5) → A5 (7)',
						markers: [
							{ string: 6, fret: 0, isRoot: true },
							{ string: 6, fret: 8, finger: 1 },
							{ string: 6, fret: 5, finger: 1 },
							{ string: 6, fret: 7, finger: 1 }
						]
					},
					tab: `    P.M.---     P.M.---
e |-------------------------|
B |-------------------------|
G |-------------------------|
D |---------8-----------5-7-|
A |---------8-----------5-7-|
D |-0-0-0-0-8---0-0-0-0-5-7-|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 6, fret: 0, beat: 0, durationBeats: 0.35, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 0.5, durationBeats: 0.35, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 1, durationBeats: 0.35, technique: 'palm_mute' },
						{ string: 6, fret: 8, beat: 1.5, durationBeats: 0.48, technique: 'normal' },
						{ string: 5, fret: 8, beat: 1.5, durationBeats: 0.48, technique: 'normal' },
						{ string: 6, fret: 0, beat: 2, durationBeats: 0.35, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 2.5, durationBeats: 0.35, technique: 'palm_mute' },
						{ string: 6, fret: 5, beat: 3, durationBeats: 0.45, technique: 'normal' },
						{ string: 5, fret: 5, beat: 3, durationBeats: 0.45, technique: 'normal' },
						{ string: 6, fret: 7, beat: 3.5, durationBeats: 0.48, technique: 'normal' },
						{ string: 5, fret: 7, beat: 3.5, durationBeats: 0.48, technique: 'normal' }
					]
				},
				{
					level: 3,
					title: 'Musikal: Breakdown Modern Staccato',
					startBpm: 95,
					targetBpm: 140,
					defaultSubdivision: '1/16',
					tip: 'Potong setiap aksen chord dengan rapat agar terdengar sebesar band metal modern.',
					fretboard: {
						tuning: 'Drop D',
						minFret: 0,
						maxFret: 9,
						caption: 'Breakdown D Minor (0, 1, 3, 5, 8)',
						markers: [
							{ string: 6, fret: 0, isRoot: true },
							{ string: 6, fret: 1, finger: 1 },
							{ string: 6, fret: 3, finger: 1 },
							{ string: 6, fret: 5, finger: 1 },
							{ string: 6, fret: 8, finger: 4 }
						]
					},
					tab: `    P.M.---     x      P.M.--
e |-------------------------------|
B |-------------------------------|
G |-------------------------------|
D |---------3-5-x-0-0-------8-7-5-|
A |---------3-5-x-0-0-------8-7-5-|
D |-0-0-0-0-3-5-x-0-0--0-0--8-7-5-|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 6, fret: 0, beat: 0, durationBeats: 0.2, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 0.25, durationBeats: 0.2, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 0.5, durationBeats: 0.2, technique: 'palm_mute' },
						{ string: 6, fret: 3, beat: 0.75, durationBeats: 0.35, technique: 'normal' },
						{ string: 6, fret: 5, beat: 1.25, durationBeats: 0.35, technique: 'normal' },
						{ string: 6, fret: 0, beat: 1.75, durationBeats: 0.15, technique: 'dead_note' },
						{ string: 6, fret: 0, beat: 2, durationBeats: 0.2, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 2.25, durationBeats: 0.2, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 2.75, durationBeats: 0.2, technique: 'palm_mute' },
						{ string: 6, fret: 8, beat: 3, durationBeats: 0.35, technique: 'normal' },
						{ string: 6, fret: 7, beat: 3.35, durationBeats: 0.3, technique: 'normal' },
						{ string: 6, fret: 5, beat: 3.65, durationBeats: 0.35, technique: 'normal' }
					]
				}
			]
		},
		{
			id: 'b4-metal-gallops',
			itemKey: 'drill:b4-metal-gallops',
			chapterSlug: 'bab-4-drop-d-gallops-pedal-point',
			title: 'Metal Gallop (D-U-D) Endurance',
			sourceCredit: 'Troy Stetina / Ben Eller',
			tuning: 'Drop D',
			timeSignature: '4/4',
			startBpm: 80,
			targetBpm: 145,
			defaultSubdivision: 'gallop',
			whyItMatters:
				'Gallop dipakai mulai dari Iron Maiden hingga Avenged Sevenfold & Metallica. Mengunci ritme 1/8 + 1/16 + 1/16 secara bersih adalah tanda tangan gitaris metal.',
			stepByStep: [
				'Aktifkan subdivisi Gallop pada metronom.',
				'Ucapkan "DUM-da-da DUM-da-da" dengan picking Down–Up–Down (D-U-D).',
				'Pastikan nada kedua (Up) tidak lebih pelan dari nada Down; ratakan dinamika ketiganya.',
				'Saat sudah otomatis, tambahkan aksen fret (5–7–8) tepat di nada ke-4 tiap bar.'
			],
			diagnostics: [
				{
					symptom: 'Gallop terdengar pincang atau meluncur menjadi triplet.',
					cause: 'Tidak memberi ruang istirahat kecil setelah nada pertama (8th note).',
					fix: 'Putar Audio Preview 60% dan tiru persis panjang nada pertama vs dua nada cepat.'
				}
			],
			levels: [
				{
					level: 1,
					title: 'Dasar: Gallop Low D Open (D-U-D)',
					startBpm: 80,
					targetBpm: 112,
					defaultSubdivision: 'gallop',
					tip: 'Seluruh 4 ketukan berisi pola identik: 0 (D) - jeda 16th - 0 (U) 0 (D).',
					fretboard: {
						tuning: 'Drop D',
						minFret: 0,
						maxFret: 5,
						caption: 'Anchor Open Low D (Palm Mute)',
						markers: [{ string: 6, fret: 0, isRoot: true }]
					},
					tab: `    P.M.--------------------------------
e |-------------------------------------|
B |-------------------------------------|
G |-------------------------------------|
D |-------------------------------------|
A |-------------------------------------|
D |-0--0-0--0--0-0--0--0-0--0--0-0------|
    D  U D  D  U D  D  U D  D  U D`,
					loopBeats: 4,
					audioNotes: [
						{ string: 6, fret: 0, beat: 0, durationBeats: 0.35, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 0.5, durationBeats: 0.2, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 0.75, durationBeats: 0.2, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 1, durationBeats: 0.35, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 1.5, durationBeats: 0.2, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 1.75, durationBeats: 0.2, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 2, durationBeats: 0.35, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 2.5, durationBeats: 0.2, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 2.75, durationBeats: 0.2, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 3, durationBeats: 0.35, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 3.5, durationBeats: 0.2, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 3.75, durationBeats: 0.2, technique: 'palm_mute' }
					]
				},
				{
					level: 2,
					title: 'Variasi: Gallop + Pergantian Nada Fret 5–7–8',
					startBpm: 90,
					targetBpm: 126,
					defaultSubdivision: 'gallop',
					tip: 'Pastikan tangan kanan tetap di sweet spot saat jari kiri menekan fret 5, 7, dan 8.',
					fretboard: {
						tuning: 'Drop D',
						minFret: 0,
						maxFret: 10,
						caption: 'Pola Pedal D Minor di Senar 6 (Fret 0, 5, 7, 8)',
						markers: [
							{ string: 6, fret: 0, isRoot: true },
							{ string: 6, fret: 5, finger: 1 },
							{ string: 6, fret: 7, finger: 3 },
							{ string: 6, fret: 8, finger: 4 }
						]
					},
					tab: `    P.M.-------  P.M.-------  P.M.-------
e |---------------------------------------|
B |---------------------------------------|
G |---------------------------------------|
D |---------------------------------------|
A |---------------------------------------|
D |-0-0-0--5-----0-0-0--7-----0-0-0--8-7--|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 6, fret: 0, beat: 0, durationBeats: 0.35, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 0.5, durationBeats: 0.2, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 0.75, durationBeats: 0.2, technique: 'palm_mute' },
						{ string: 6, fret: 5, beat: 1, durationBeats: 0.45, technique: 'normal' },
						{ string: 6, fret: 0, beat: 1.5, durationBeats: 0.2, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 1.75, durationBeats: 0.2, technique: 'palm_mute' },
						{ string: 6, fret: 7, beat: 2, durationBeats: 0.45, technique: 'normal' },
						{ string: 6, fret: 0, beat: 2.5, durationBeats: 0.2, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 2.75, durationBeats: 0.2, technique: 'palm_mute' },
						{ string: 6, fret: 8, beat: 3, durationBeats: 0.45, technique: 'normal' },
						{ string: 6, fret: 7, beat: 3.5, durationBeats: 0.45, technique: 'normal' }
					]
				},
				{
					level: 3,
					title: 'Musikal: Thrash Gallop + Power Chord Stab',
					startBpm: 105,
					targetBpm: 145,
					defaultSubdivision: 'gallop',
					tip: 'Buka palm mute hanya di power chord 8 dan 5 agar meledak kontras dengan gallop rapat.',
					fretboard: {
						tuning: 'Drop D',
						minFret: 0,
						maxFret: 10,
						caption: 'D Open Gallop + Bb5 (8) → G5 (5) → A5 (7)',
						markers: [
							{ string: 6, fret: 0, isRoot: true },
							{ string: 6, fret: 8, finger: 1 },
							{ string: 5, fret: 8, finger: 1 },
							{ string: 6, fret: 5, finger: 1 },
							{ string: 5, fret: 5, finger: 1 },
							{ string: 6, fret: 7, finger: 1 },
							{ string: 5, fret: 7, finger: 1 }
						]
					},
					tab: `    P.M.----     P.M.----     P.M.----
e |---------------------------------------|
B |---------------------------------------|
G |---------------------------------------|
D |-----------8------------5------------7-|
A |-----------8------------5------------7-|
D |-0--0-0----8--0--0-0----5--0--0-0----7-|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 6, fret: 0, beat: 0, durationBeats: 0.3, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 0.5, durationBeats: 0.18, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 0.75, durationBeats: 0.18, technique: 'palm_mute' },
						{ string: 6, fret: 8, beat: 1, durationBeats: 0.45, technique: 'normal' },
						{ string: 5, fret: 8, beat: 1, durationBeats: 0.45, technique: 'normal' },
						{ string: 6, fret: 0, beat: 1.5, durationBeats: 0.2, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 1.75, durationBeats: 0.2, technique: 'palm_mute' },
						{ string: 6, fret: 5, beat: 2, durationBeats: 0.45, technique: 'normal' },
						{ string: 5, fret: 5, beat: 2, durationBeats: 0.45, technique: 'normal' },
						{ string: 6, fret: 0, beat: 2.5, durationBeats: 0.2, technique: 'palm_mute' },
						{ string: 6, fret: 0, beat: 2.75, durationBeats: 0.2, technique: 'palm_mute' },
						{ string: 6, fret: 7, beat: 3, durationBeats: 0.9, technique: 'normal' },
						{ string: 5, fret: 7, beat: 3, durationBeats: 0.9, technique: 'normal' }
					]
				}
			]
		},
		{
			id: 'b4-pedal-point-metalcore',
			itemKey: 'drill:b4-pedal-point-metalcore',
			chapterSlug: 'bab-4-drop-d-gallops-pedal-point',
			title: 'Pedal-Point Riff & Hammer-On Modern Metalcore',
			sourceCredit: 'Bernth / Avenged Sevenfold Style',
			tuning: 'Drop D',
			timeSignature: '4/4',
			startBpm: 90,
			targetBpm: 165,
			defaultSubdivision: '1/16',
			whyItMatters:
				'Inilah pola riff yang membuka pintu langsung ke Avenged Sevenfold, Saosin, Pierce The Veil, Black Veil Brides, dan Alesana, baik di Drop D maupun tuning turun.',
			stepByStep: [
				'Petik open low D dengan downstroke palm-mute yang rapat.',
				'Pindah cepat ke senar A dengan upstroke atau downstroke + hammer-on tegas.',
				'Bentuk jari di senar A tetap membungkam senar tinggi (G, B, e) supaya tidak terdengar bunyi bocor.'
			],
			diagnostics: [
				{
					symptom: 'Senar low D masih terdengar menyatu dengan nada melodi di senar A.',
					cause: 'Palm mute kurang rapat saat pick melompat turun ke senar A.',
					fix: 'Pertahankan ujung telapak tetap menyentuh ringan senar low D bahkan saat jari memetik senar A.'
				},
				{
					symptom: 'Hammer-on terdengar lemah / putus-putus.',
					cause: 'Jari jatuh terlalu pelan dari jarak terlalu tinggi.',
					fix: 'Latih gerakan cepat seperti menjatuhkan palu kecil dari jarak 1 cm tepat di samping kawat fret.'
				}
			],
			levels: [
				{
					level: 1,
					title: 'Dasar: Pedal D Open + Satu Nada (5, 7, 8)',
					startBpm: 90,
					targetBpm: 125,
					defaultSubdivision: '1/8',
					tip: 'Kuasai dulu koordinasi senar D open → senar A fret 5/7/8 tanpa hammer-on.',
					fretboard: {
						tuning: 'Drop D',
						minFret: 0,
						maxFret: 10,
						caption: 'D Pedal Open → Nada D Minor di Senar A',
						markers: [
							{ string: 6, fret: 0, isRoot: true },
							{ string: 5, fret: 5, isRoot: true, finger: 1 },
							{ string: 5, fret: 7, finger: 3 },
							{ string: 5, fret: 8, finger: 4 }
						]
					},
					tab: `    P.M.  P.M.  P.M.  P.M.
e |-------------------------|
B |-------------------------|
G |-------------------------|
D |-------------------------|
A |---5-----7-----8-----7---|
D |-0-----0-----0-----0-----|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 6, fret: 0, beat: 0, durationBeats: 0.4, technique: 'palm_mute' },
						{ string: 5, fret: 5, beat: 0.5, durationBeats: 0.45, technique: 'normal' },
						{ string: 6, fret: 0, beat: 1, durationBeats: 0.4, technique: 'palm_mute' },
						{ string: 5, fret: 7, beat: 1.5, durationBeats: 0.45, technique: 'normal' },
						{ string: 6, fret: 0, beat: 2, durationBeats: 0.4, technique: 'palm_mute' },
						{ string: 5, fret: 8, beat: 2.5, durationBeats: 0.45, technique: 'normal' },
						{ string: 6, fret: 0, beat: 3, durationBeats: 0.4, technique: 'palm_mute' },
						{ string: 5, fret: 7, beat: 3.5, durationBeats: 0.45, technique: 'normal' }
					]
				},
				{
					level: 2,
					title: 'Variasi: Pedal D + Hammer-On (5h7, 5h8)',
					startBpm: 95,
					targetBpm: 140,
					defaultSubdivision: '1/16',
					tip: 'Sentuh senar A sekali saja lalu hantam hammer-on agar aliran riff terdengar licin dan modern.',
					fretboard: {
						tuning: 'Drop D',
						minFret: 0,
						maxFret: 10,
						caption: 'D Pedal + Hammer-On Senar A (5h7, 5h8, 7h8)',
						markers: [
							{ string: 6, fret: 0, isRoot: true },
							{ string: 5, fret: 5, isRoot: true, finger: 1 },
							{ string: 5, fret: 7, finger: 3 },
							{ string: 5, fret: 8, finger: 4 }
						]
					},
					tab: `    P.M.     P.M.     P.M.     P.M.
e |-----------------------------------|
B |-----------------------------------|
G |-----------------------------------|
D |-----------------------------------|
A |---5h7------5h8------7h8------5----|
D |-0--------0--------0--------0------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 6, fret: 0, beat: 0, durationBeats: 0.25, technique: 'palm_mute' },
						{ string: 5, fret: 5, beat: 0.35, durationBeats: 0.25, technique: 'normal' },
						{ string: 5, fret: 7, beat: 0.65, durationBeats: 0.3, technique: 'legato' },
						{ string: 6, fret: 0, beat: 1, durationBeats: 0.25, technique: 'palm_mute' },
						{ string: 5, fret: 5, beat: 1.35, durationBeats: 0.25, technique: 'normal' },
						{ string: 5, fret: 8, beat: 1.65, durationBeats: 0.3, technique: 'legato' },
						{ string: 6, fret: 0, beat: 2, durationBeats: 0.25, technique: 'palm_mute' },
						{ string: 5, fret: 7, beat: 2.35, durationBeats: 0.25, technique: 'normal' },
						{ string: 5, fret: 8, beat: 2.65, durationBeats: 0.3, technique: 'legato' },
						{ string: 6, fret: 0, beat: 3, durationBeats: 0.35, technique: 'palm_mute' },
						{ string: 5, fret: 5, beat: 3.5, durationBeats: 0.48, technique: 'normal' }
					]
				},
				{
					level: 3,
					title: 'Musikal: Full Metalcore Riff (Unholy Vibe)',
					startBpm: 105,
					targetBpm: 165,
					defaultSubdivision: '1/16',
					tip: 'Pola yang sama 100% bisa dipindahkan ke Drop C / C# saat kamu memainkan PTV, BVB, Alesana, atau BMTH.',
					fretboard: {
						tuning: 'Drop D',
						minFret: 0,
						maxFret: 10,
						caption: 'Pedal-Point D Minor + Lompatan Senar D (Fret 7)',
						markers: [
							{ string: 6, fret: 0, isRoot: true },
							{ string: 5, fret: 5, isRoot: true, finger: 1 },
							{ string: 5, fret: 7, finger: 3 },
							{ string: 5, fret: 8, finger: 4 },
							{ string: 4, fret: 7, finger: 3 }
						]
					},
					tab: `    P.M.   P.M.   P.M.     P.M.   P.M.
e |---------------------------------------|
B |---------------------------------------|
G |---------------------------------------|
D |---------------------7-----------------|
A |---5h7----5h8----5--------8p7----5-----|
D |-0-----0------0----0----0-----0----0-0-|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 6, fret: 0, beat: 0, durationBeats: 0.2, technique: 'palm_mute' },
						{ string: 5, fret: 5, beat: 0.25, durationBeats: 0.2, technique: 'normal' },
						{ string: 5, fret: 7, beat: 0.5, durationBeats: 0.2, technique: 'legato' },
						{ string: 6, fret: 0, beat: 0.75, durationBeats: 0.2, technique: 'palm_mute' },
						{ string: 5, fret: 5, beat: 1, durationBeats: 0.2, technique: 'normal' },
						{ string: 5, fret: 8, beat: 1.25, durationBeats: 0.2, technique: 'legato' },
						{ string: 6, fret: 0, beat: 1.5, durationBeats: 0.2, technique: 'palm_mute' },
						{ string: 5, fret: 5, beat: 1.75, durationBeats: 0.2, technique: 'normal' },
						{ string: 4, fret: 7, beat: 2, durationBeats: 0.45, technique: 'normal' },
						{ string: 6, fret: 0, beat: 2.5, durationBeats: 0.2, technique: 'palm_mute' },
						{ string: 5, fret: 8, beat: 2.75, durationBeats: 0.2, technique: 'normal' },
						{ string: 5, fret: 7, beat: 3, durationBeats: 0.2, technique: 'legato' },
						{ string: 6, fret: 0, beat: 3.25, durationBeats: 0.2, technique: 'palm_mute' },
						{ string: 5, fret: 5, beat: 3.5, durationBeats: 0.2, technique: 'normal' },
						{ string: 6, fret: 0, beat: 3.75, durationBeats: 0.2, technique: 'palm_mute' }
					]
				}
			]
		}
	],
	songs: [
		{
			id: 'b4-cyfmh',
			itemKey: 'song:b4-cyfmh',
			chapterSlug: 'bab-4-drop-d-gallops-pedal-point',
			title: 'Can You Feel My Heart',
			artist: 'Bring Me The Horizon',
			tuning: 'E Standard',
			focusTag: 'Alt-Metal Dynamics (E Standard)',
			youtubeId: 'QJJYpsA5tv8',
			practiceStages: [
				{
					stage: 1,
					title: 'Riff Power Chord & Dinamika Intro',
					tempoHint: '70–85%',
					focus: 'Bentuk kontras kuat saat gitar masuk setelah bagian elektronik.'
				},
				{
					stage: 2,
					title: 'Chorus Berat & Jeda Ketat',
					tempoHint: '90–100%',
					focus: 'Fokus ke pukulan rapat bersama kick drum tanpa dengung di jeda.'
				},
				{
					stage: 3,
					title: 'Play-Through Penuh',
					tempoHint: '100%',
					focus: 'Mainkan penuh bersama lagu asli sambil mempertahankan tone padat.'
				}
			]
		},
		{
			id: 'b4-unholy-confessions',
			itemKey: 'song:b4-unholy-confessions',
			chapterSlug: 'bab-4-drop-d-gallops-pedal-point',
			title: 'Unholy Confessions',
			artist: 'Avenged Sevenfold',
			tuning: 'Drop D',
			focusTag: 'Pedal-Point Riff (DNA Metalcore/PHC)',
			youtubeId: 'vJHqF8v5mPg',
			note: 'Menguasai riff ini membuka akses langsung ke pola gitar Saosin, Pierce The Veil, Black Veil Brides & Alesana (yang memakai tuning turun identik).',
			practiceStages: [
				{
					stage: 1,
					title: 'Main Riff 5-7-8 Lambat',
					tempoHint: '60–75%',
					focus: 'Pecah menjadi micro-chunk 4 nada; pastikan hammer-on nyaring & low D mute rapat.'
				},
				{
					stage: 2,
					title: 'Verse Chugs & Breakdown Drop D',
					tempoHint: '80–95%',
					focus: 'Latih ketepatan gallop & staccato breakdown sebelum masuk chorus.'
				},
				{
					stage: 3,
					title: 'Struktur Penuh 100%',
					tempoHint: '100%',
					focus: 'Rekam video singkat tangan kanan untuk mengecek bebas ketegangan bahu.'
				}
			]
		}
	]
};
