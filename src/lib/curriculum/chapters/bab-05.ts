import type { Chapter } from '../types';

export const bab05: Chapter = {
	slug: 'bab-5-triads-bending-vibrato-reguler',
	number: 5,
	phase: 1,
	phaseLabel: 'FASE 1 · UJIAN MILESTONE REGULER',
	title: 'Triad 3-Senar (G-B-e), Harmoni Kunci & Fill Pertama',
	shortTitle: 'Triads, Bend & Vibrato',
	toneStage: 'Crunch → Lead Overdrive',
	summary:
		'Tutup Fase 1 dengan tiga senjata wajib pemain reguler: triad 3-senar agar tidak bentrok dengan bass, bending & vibrato bernyanyi, serta fill Minor Pentatonic Box 1–2.',
	tunings: ['E Standard'],
	handbook: {
		goal: 'Lulus bab ini berarti kamu resmi menjadi PEMAIN REGULER SOLID: bebas noise, ketat rhythm, menguasai peta neck dasar, tahu voicing chord atas, dan mampu mengisi solo/fill rock pertama dengan ekspresi.',
		toneTip:
			'Untuk bagian solo/fill, tambah sedikit Mids atau nyalakan overdrive boost/delay tipis (slapback ~300 ms, mix rendah) supaya nada bend dan vibrato terasa menyanyi.',
		coreConcepts: [
			'Triad 3-senar (G–B–e) berisi hanya Root (1), 3rd, dan 5th, memungkinkanmu mengisi ruang frekuensi atas band tanpa bertabrakan dengan bass atau gitaris rhythm kedua.',
			'Harmonisasi kunci dasar (I–IV–V–vi): dalam kunci C mayor, chord dasarnya adalah C–F–G–Am (semua memakai nada putih). Di gitar, seluruh progresi ini cukup digeser tanpa menghafal rumus rumit.',
			'Bending yang fals dan vibrato gugup langsung merusak solo, secepat apa pun jarimu. Akurasi nada target selalu nomor satu di atas kecepatan!'
		],
		mechanics: [
			'Bending: selalu dorong senar dengan BANTUAN 2–3 jari (manis + tengah + telunjuk). Gunakan putaran pergelangan tangan dengan pangkal telunjuk sebagai poros di sisi neck, bukan meluruskan jari.',
			'Wrist vibrato: ayunkan nada ke atas & kembali tepat ke pitch dasar mengikuti denyut metronom (1/8 atau triplet).',
			'Pentatonic Box 1 → Box 2: pakai jari manis untuk slide di senar G atau B agar kamu tidak terjebak bermain vertikal di satu kotak saja.'
		],
		commonMistakes: [
			{
				symptom: 'Bending selalu kurang tinggi (flat) atau kebablasan (sharp).',
				cause: 'Telinga tidak punya patokan nada tujuan sebelum mendorong senar.',
				fix: 'Petik nada target (misal fret 9), rekam di telinga, lalu bend dari fret 7 sampai frekuensi keduanya persis sama.'
			},
			{
				symptom: 'Vibrato terdengar bergetar cepat seperti panik.',
				cause: 'Menggoyangkan jari kaku tanpa kontrol ritme.',
				fix: 'Latih vibrato lambat mengikuti klik 65 BPM: 1 ayunan penuh per setengah ketukan (1/8) atau triplet.'
			},
			{
				symptom: 'Bentuk triad G–B–e selalu tertukar antara mayor dan minor.',
				cause: 'Tidak tahu di mana nada 3rd berada di tiap inversi.',
				fix: 'Ubah 1 jari saja dari mayor → minor (turunkan nada 3rd sebesar 1 fret) dan amati perubahan nuansanya.'
			}
		],
		demoVideos: [
			{
				id: 'demo-b5-vibrato',
				title: 'Your Vibrato Sucks (Mechanics & Rhythm)',
				channel: 'Ben Eller',
				youtubeId: 'L68rxhMq6Kw',
				durationHint: '~11 mnt',
				whatToWatch:
					'Perhatikan sudut poros pangkal telunjuk di sisi bawah neck dan bagaimana Ben mengontrol lebar ayunan vibrato agar tetap musikal.',
				searchQuery: 'Ben Eller Your Vibrato Sucks guitar lesson'
			},
			{
				id: 'demo-b5-bend-vib',
				title: 'Your Vibrato on Bends SUCKS!',
				channel: 'Ben Eller',
				youtubeId: 'LSbO1UgKiZE',
				durationHint: '~10 mnt',
				whatToWatch:
					'Fokus pada cara mengunci tinggi bend dulu baru melepas-tarik sedikit untuk menghasilkan vibrato menyanyi ala Gilmour/Slash.',
				searchQuery: 'Ben Eller vibrato on bends pitch accuracy'
			}
		]
	},
	routine: [
		{
			order: 1,
			label: 'Aktivasi Bending & Telinga',
			durationMin: 5,
			focus: 'Uji reference-pitch blind bending di senar G dan B (½ dan 1 nada).',
			targetHref: '/latihan/b5-bending-vibrato',
			targetLabel: 'Buka Bending & Vibrato'
		},
		{
			order: 2,
			label: 'Teknik Triad 3-Senar',
			durationMin: 15,
			focus: 'Latih 3 inversi triad Am & C di senar G–B–e beserta perpindahan progresi I–IV–V.',
			targetHref: '/latihan/b5-triads-top3',
			targetLabel: 'Buka Triad 3-Senar'
		},
		{
			order: 3,
			label: 'Fill Pentatonic Box 1 → 2',
			durationMin: 10,
			focus: 'Sambungkan kotak 1 ke kotak 2 memakai slide dan akhiri tiap kalimat dengan vibrato stabil.',
			targetHref: '/latihan/b5-pentatonic-box12',
			targetLabel: 'Buka Pentatonic Box 1→2'
		},
		{
			order: 4,
			label: 'Aplikasi Lagu (Ujian Reguler)',
			durationMin: 10,
			focus: 'Pelajari solo Don\'t Look Back in Anger, Live Forever, atau Welcome to the Black Parade.',
			targetHref: '/bab/bab-5-triads-bending-vibrato-reguler#lagu',
			targetLabel: 'Lihat Lagu Bab 5'
		}
	],
	graduationGates: [
		{
			id: 'g5-1',
			itemKey: 'gate:bab-5-triads-bending-vibrato-reguler-1',
			text: 'Mampu memainkan 3 inversi triad Am (dan mayor C/G) di senar G–B–e bersih di 100 BPM.'
		},
		{
			id: 'g5-2',
			itemKey: 'gate:bab-5-triads-bending-vibrato-reguler-2',
			text: 'Whole-step bend di senar G & B akurat (dicek pakai tuner/audio target) 5× berturut-turut.'
		},
		{
			id: 'g5-3',
			itemKey: 'gate:bab-5-triads-bending-vibrato-reguler-3',
			text: 'Mampu memainkan 1 solo reguler penuh (Don\'t Look Back in Anger atau Live Forever) dari awal sampai selesai.'
		}
	],
	drills: [
		{
			id: 'b5-triads-top3',
			itemKey: 'drill:b5-triads-top3',
			chapterSlug: 'bab-5-triads-bending-vibrato-reguler',
			title: 'Inversi Triad Mayor & Minor (Senar G–B–e)',
			sourceCredit: 'Guthrie Govan / Band Method',
			tuning: 'E Standard',
			timeSignature: '4/4',
			startBpm: 65,
			targetBpm: 110,
			defaultSubdivision: '1/8',
			whyItMatters:
				'Inilah jembatan antara rhythm dan lead! Mengetahui triad langsung memberimu chord bersih di panggung sekaligus nada target saat berimprovisasi.',
			stepByStep: [
				'Hafalkan 3 bentuk triad di senar G–B–e (A minor): bentuk D-minor (9-10-8), bentuk barre-kecil (5-5-5), dan bentuk atas (14-13-12).',
				'Pindahkan bentuk tersebut ke progresi band umum: Am → F → G.',
				'Uji geser 1 nada (3rd) naik 1 fret untuk mengubah triad minor menjadi mayor.'
			],
			diagnostics: [
				{
					symptom: 'Senar D/A ikut berdengung saat menggenjreng triad tinggi.',
					cause: 'Telapak kanan tidak menjaga senar bass.',
					fix: 'Sandarkan telapak kanan ringan pada senar 4–6 dan ayun pick hanya melewati 3 senar tipis.'
				}
			],
			levels: [
				{
					level: 1,
					title: 'Dasar: Triad Am (Fret 5) → G (Fret 3–4)',
					startBpm: 65,
					targetBpm: 92,
					defaultSubdivision: '1/4',
					tip: 'Am = (5-5-5) dengan 1 jari telunjuk datar; G = (4-3-3) bentuk F kecil.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 2,
						maxFret: 7,
						caption: 'Am Triad (G5-B5-e5) & G Triad (G4-B3-e3)',
						markers: [
							{ string: 3, fret: 5, finger: 1 },
							{ string: 2, fret: 5, finger: 1 },
							{ string: 1, fret: 5, isRoot: true, finger: 1 },
							{ string: 3, fret: 4, finger: 2 },
							{ string: 2, fret: 3, finger: 1 },
							{ string: 1, fret: 3, isRoot: true, finger: 1 }
						]
					},
					tab: `    Am      G       Am      G
e |-5-------3-------5-------3---|
B |-5-------3-------5-------3---|
G |-5-------4-------5-------4---|
D |-----------------------------|
A |-----------------------------|
E |-----------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 3, fret: 5, beat: 0, durationBeats: 0.9 },
						{ string: 2, fret: 5, beat: 0, durationBeats: 0.9 },
						{ string: 1, fret: 5, beat: 0, durationBeats: 0.9 },
						{ string: 3, fret: 4, beat: 1, durationBeats: 0.9 },
						{ string: 2, fret: 3, beat: 1, durationBeats: 0.9 },
						{ string: 1, fret: 3, beat: 1, durationBeats: 0.9 },
						{ string: 3, fret: 5, beat: 2, durationBeats: 0.9 },
						{ string: 2, fret: 5, beat: 2, durationBeats: 0.9 },
						{ string: 1, fret: 5, beat: 2, durationBeats: 0.9 },
						{ string: 3, fret: 4, beat: 3, durationBeats: 0.9 },
						{ string: 2, fret: 3, beat: 3, durationBeats: 0.9 },
						{ string: 1, fret: 3, beat: 3, durationBeats: 0.9 }
					]
				},
				{
					level: 2,
					title: 'Variasi: Inversi Dekat: Am → F → C → G',
					startBpm: 72,
					targetBpm: 100,
					defaultSubdivision: '1/8',
					tip: 'Seluruh 4 chord cukup dimainkan di area fret 3–6 tanpa melompat jauh. Suara langsung rapi di mix band!',
					fretboard: {
						tuning: 'E Standard',
						minFret: 2,
						maxFret: 7,
						caption: 'Voice-Leading Am (555) → F (565) → C (553) → G (433)',
						markers: [
							{ string: 3, fret: 5, finger: 1 },
							{ string: 2, fret: 5, finger: 1 },
							{ string: 1, fret: 5, isRoot: true, finger: 1 },
							{ string: 2, fret: 6, finger: 2 },
							{ string: 1, fret: 3, finger: 1 },
							{ string: 3, fret: 4, finger: 2 }
						]
					},
					tab: `    Am      F       C       G
e |-5-------5-------3-------3---|
B |-5-------6-------5-------3---|
G |-5-------5-------5-------4---|
D |-----------------------------|
A |-----------------------------|
E |-----------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 3, fret: 5, beat: 0, durationBeats: 0.9 },
						{ string: 2, fret: 5, beat: 0, durationBeats: 0.9 },
						{ string: 1, fret: 5, beat: 0, durationBeats: 0.9 },
						{ string: 3, fret: 5, beat: 1, durationBeats: 0.9 },
						{ string: 2, fret: 6, beat: 1, durationBeats: 0.9 },
						{ string: 1, fret: 5, beat: 1, durationBeats: 0.9 },
						{ string: 3, fret: 5, beat: 2, durationBeats: 0.9 },
						{ string: 2, fret: 5, beat: 2, durationBeats: 0.9 },
						{ string: 1, fret: 3, beat: 2, durationBeats: 0.9 },
						{ string: 3, fret: 4, beat: 3, durationBeats: 0.9 },
						{ string: 2, fret: 3, beat: 3, durationBeats: 0.9 },
						{ string: 1, fret: 3, beat: 3, durationBeats: 0.9 }
					]
				},
				{
					level: 3,
					title: 'Musikal: Arpeggiated Triad Fill',
					startBpm: 78,
					targetBpm: 110,
					defaultSubdivision: '1/8',
					tip: 'Pecah tiap triad jadi 2 nada berurutan, langsung terdengar seperti riff/fill ala Radiohead & MCR.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 4,
						maxFret: 11,
						caption: 'Dua Inversi Am: (5-5-5) & (9-10-8)',
						markers: [
							{ string: 3, fret: 5, finger: 1 },
							{ string: 2, fret: 5, finger: 1 },
							{ string: 1, fret: 5, isRoot: true, finger: 1 },
							{ string: 3, fret: 9, finger: 2 },
							{ string: 2, fret: 10, isRoot: true, finger: 3 },
							{ string: 1, fret: 8, finger: 1 }
						]
					},
					tab: `    Am (Pos 1)     Am (Pos 2: Bentuk Dm)
e |-------5-------------8-------|
B |-----5---5--------10---10----|
G |-5---------5----9---------9--|
D |-----------------------------|
A |-----------------------------|
E |-----------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 3, fret: 5, beat: 0, durationBeats: 0.5 },
						{ string: 2, fret: 5, beat: 0.5, durationBeats: 0.5 },
						{ string: 1, fret: 5, beat: 1, durationBeats: 0.5 },
						{ string: 2, fret: 5, beat: 1.5, durationBeats: 0.5 },
						{ string: 3, fret: 9, beat: 2, durationBeats: 0.5 },
						{ string: 2, fret: 10, beat: 2.5, durationBeats: 0.5 },
						{ string: 1, fret: 8, beat: 3, durationBeats: 0.5 },
						{ string: 2, fret: 10, beat: 3.5, durationBeats: 0.5 }
					]
				}
			]
		},
		{
			id: 'b5-bending-vibrato',
			itemKey: 'drill:b5-bending-vibrato',
			chapterSlug: 'bab-5-triads-bending-vibrato-reguler',
			title: 'Pitch-Accurate Bending & Wrist Vibrato',
			sourceCredit: 'Ben Eller / Troy Stetina',
			tuning: 'E Standard',
			timeSignature: '4/4',
			startBpm: 60,
			targetBpm: 105,
			defaultSubdivision: '1/4',
			whyItMatters:
				'Bending dan vibrato adalah "sidik jari" setiap gitaris besar (Slash, Gilmour, Synyster Gates, Ken). Satu nada bend yang tepat jauh lebih memukau daripada 20 nada cepat fals.',
			stepByStep: [
				'Petik dulu nada target (contoh fret 9 di senar G) agar telinga mengingat tingginya.',
				'Pasang jari 3 di fret 7 dibantu jari 2 (fret 6) dan jari 1 (fret 5) di belakangnya.',
				'Putar pergelangan mendorong ke atas hingga pitch persis sama dengan fret 9.',
				'Saat menahan di puncak bend (atau nada datar), goyangkan pergelangan teratur mengikuti metronom.'
			],
			diagnostics: [
				{
					symptom: 'Suara senar di atas ikut berdengung saat bend dilepas.',
					cause: 'Senar tetangga menyangkut di bawah kuku lalu lepas seperti dipetik.',
					fix: 'Biarkan telapak kanan menyentuh senar di atas titik yang sedang di-bend.'
				},
				{
					symptom: 'Bend terasa sangat berat & jari manis sakit.',
					cause: 'Hanya mendorong dengan 1 jari sendirian.',
					fix: 'Selalu tumpuk 2–3 jari di belakang nada bend dan putar pergelangan.'
				}
			],
			levels: [
				{
					level: 1,
					title: 'Dasar: Reference-Pitch Blind Bend (1 Nada)',
					startBpm: 60,
					targetBpm: 80,
					defaultSubdivision: '1/4',
					tip: 'Ketukan 1 = Nada target (fret 9). Ketukan 2 = Bend dari fret 7 menyamai fret 9!',
					fretboard: {
						tuning: 'E Standard',
						minFret: 5,
						maxFret: 11,
						caption: 'Senar G: Target Fret 9 ← Bend dari Fret 7',
						markers: [
							{ string: 3, fret: 5, finger: 1 },
							{ string: 3, fret: 6, finger: 2 },
							{ string: 3, fret: 7, isRoot: true, finger: 3 },
							{ string: 3, fret: 9, label: 'T' }
						]
					},
					tab: `    Target  Bend->T   Target  Bend->T
e |-------------------------------------|
B |-------------------------------------|
G |--9------7b(9)------9------7b(9)-----|
D |-------------------------------------|
A |-------------------------------------|
E |-------------------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 3, fret: 9, beat: 0, durationBeats: 0.9 },
						{ string: 3, fret: 7, beat: 1, durationBeats: 0.95, technique: 'bend', bendSemitones: 2 },
						{ string: 3, fret: 9, beat: 2, durationBeats: 0.9 },
						{ string: 3, fret: 7, beat: 3, durationBeats: 0.95, technique: 'bend', bendSemitones: 2 }
					]
				},
				{
					level: 2,
					title: 'Variasi: Half-Step Bend & Vibrato Senar B',
					startBpm: 65,
					targetBpm: 92,
					defaultSubdivision: 'triplet',
					tip: 'Fret 8 senar B → ½ nada (9) lalu 1 nada penuh (10) dengan vibrato rata di ujung.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 6,
						maxFret: 11,
						caption: 'Senar B: Fret 8 Bend ½ Nada (9) & 1 Nada (10)',
						markers: [
							{ string: 2, fret: 6, finger: 1 },
							{ string: 2, fret: 7, finger: 2 },
							{ string: 2, fret: 8, finger: 3 },
							{ string: 2, fret: 10, isRoot: true, label: 'T' }
						]
					},
					tab: `    1/2 bend    Full bend + vibrato
e |-----------------------------------|
B |-8b(9)~~~~---8b(10)~~~~~~~~--------|
G |-----------------------------------|
D |-----------------------------------|
A |-----------------------------------|
E |-----------------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 2, fret: 8, beat: 0, durationBeats: 1.5, technique: 'bend', bendSemitones: 1 },
						{ string: 2, fret: 8, beat: 2, durationBeats: 1.9, technique: 'bend', bendSemitones: 2 }
					]
				},
				{
					level: 3,
					title: 'Musikal: Classic Rock Lick (Unison + Release)',
					startBpm: 72,
					targetBpm: 105,
					defaultSubdivision: '1/8',
					tip: 'Kunci jari 1 di senar e fret 5 saat jari 3 mendorong senar B fret 8 untuk nuansa Oasis & Slash!',
					fretboard: {
						tuning: 'E Standard',
						minFret: 4,
						maxFret: 10,
						caption: 'Classic Rock Bend di A Minor Pentatonic',
						markers: [
							{ string: 1, fret: 5, isRoot: true, finger: 1 },
							{ string: 2, fret: 8, finger: 3 },
							{ string: 3, fret: 7, finger: 3 },
							{ string: 3, fret: 5, finger: 1 }
						]
					},
					tab: `    Gaya Oasis / Classic Rock
e |-------5---------5---------------|
B |-8b(10)---8b(10)---8-5-----------|
G |-----------------------7b(9)~~~~-|
D |---------------------------------|
A |---------------------------------|
E |---------------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 2, fret: 8, beat: 0, durationBeats: 0.6, technique: 'bend', bendSemitones: 2 },
						{ string: 1, fret: 5, beat: 0.5, durationBeats: 0.45 },
						{ string: 2, fret: 8, beat: 1, durationBeats: 0.6, technique: 'bend', bendSemitones: 2 },
						{ string: 1, fret: 5, beat: 1.5, durationBeats: 0.45 },
						{ string: 2, fret: 8, beat: 2, durationBeats: 0.4 },
						{ string: 2, fret: 5, beat: 2.5, durationBeats: 0.4 },
						{ string: 3, fret: 7, beat: 3, durationBeats: 0.95, technique: 'bend', bendSemitones: 2 }
					]
				}
			]
		},
		{
			id: 'b5-pentatonic-box12',
			itemKey: 'drill:b5-pentatonic-box12',
			chapterSlug: 'bab-5-triads-bending-vibrato-reguler',
			title: 'Minor Pentatonic Box 1 → Box 2 & Fill Reguler',
			sourceCredit: 'Troy Stetina',
			tuning: 'E Standard',
			timeSignature: '4/4',
			startBpm: 72,
			targetBpm: 122,
			defaultSubdivision: '1/8',
			whyItMatters:
				'Sebagian besar gitaris terjebak di Box 1 seumur hidup. Menyambung Box 1 → Box 2 saja sudah langsung menggandakan area main fill & solo regulermu.',
			stepByStep: [
				'Hafalkan 3 posisi Root A (oranye) di area ini: senar 6 fret 5, senar 4 fret 7, dan senar 2 fret 10.',
				'Gunakan slide jari manis dari fret 7 ke fret 9 di senar G sebagai "jembatan" masuk Box 2.',
				'Akhiri setiap fill dengan mendarat di nada Root A disertai vibrato tenang.'
			],
			diagnostics: [
				{
					symptom: 'Permainan terdengar seperti latihan naik-turun tangga nada.',
					cause: 'Semua nada dimainkan rata tanpa jeda, slide, atau bend.',
					fix: 'Mainkan maksimal 4–5 nada per kalimat, lalu beri jeda 1 ketukan.'
				}
			],
			levels: [
				{
					level: 1,
					title: 'Dasar: Box 1 Naik & Pulang ke Root',
					startBpm: 72,
					targetBpm: 100,
					defaultSubdivision: '1/8',
					tip: 'Pastikan kamu selalu sadar di mana nada Root A (fret 5 E dan fret 7 D).',
					fretboard: {
						tuning: 'E Standard',
						minFret: 4,
						maxFret: 9,
						caption: 'A Minor Pentatonic Box 1',
						markers: [
							{ string: 6, fret: 5, isRoot: true, finger: 1 },
							{ string: 6, fret: 8, finger: 4 },
							{ string: 5, fret: 5, finger: 1 },
							{ string: 5, fret: 7, finger: 3 },
							{ string: 4, fret: 5, finger: 1 },
							{ string: 4, fret: 7, isRoot: true, finger: 3 },
							{ string: 3, fret: 5, finger: 1 },
							{ string: 3, fret: 7, finger: 3 }
						]
					},
					tab: `e |-------------------------|
B |-------------------------|
G |-------------5--7~~~~----|
D |-------5--7--------------|
A |-5--7--------------------|
E |-5--8--------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 6, fret: 5, beat: 0, durationBeats: 0.45 },
						{ string: 6, fret: 8, beat: 0.5, durationBeats: 0.45 },
						{ string: 5, fret: 5, beat: 1, durationBeats: 0.45 },
						{ string: 5, fret: 7, beat: 1.5, durationBeats: 0.45 },
						{ string: 4, fret: 5, beat: 2, durationBeats: 0.45 },
						{ string: 4, fret: 7, beat: 2.5, durationBeats: 0.45 },
						{ string: 3, fret: 5, beat: 3, durationBeats: 0.45 },
						{ string: 3, fret: 7, beat: 3.5, durationBeats: 0.5 }
					]
				},
				{
					level: 2,
					title: 'Variasi: Jembatan Slide Box 1 → Box 2',
					startBpm: 78,
					targetBpm: 112,
					defaultSubdivision: '1/8',
					tip: 'Slide jari manis G7/9 membuka seluruh Box 2 di senar B (8–10) & e (8–10).',
					fretboard: {
						tuning: 'E Standard',
						minFret: 4,
						maxFret: 11,
						caption: 'Diagonal Slide Box 1 → Box 2 (A Minor Pentatonic)',
						markers: [
							{ string: 4, fret: 5, finger: 1 },
							{ string: 4, fret: 7, isRoot: true, finger: 3 },
							{ string: 3, fret: 5, finger: 1 },
							{ string: 3, fret: 7, finger: 3 },
							{ string: 3, fret: 9, finger: 3 },
							{ string: 2, fret: 8, finger: 1 },
							{ string: 2, fret: 10, isRoot: true, finger: 3 },
							{ string: 1, fret: 8, finger: 1 },
							{ string: 1, fret: 10, finger: 3 }
						]
					},
					tab: `e |--------------------8----|
B |--------------8--10------|
G |-----5--7/9--------------|
D |-5--7--------------------|
A |-------------------------|
E |-------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 4, fret: 5, beat: 0, durationBeats: 0.45 },
						{ string: 4, fret: 7, beat: 0.5, durationBeats: 0.45 },
						{ string: 3, fret: 5, beat: 1, durationBeats: 0.45 },
						{ string: 3, fret: 7, beat: 1.5, durationBeats: 0.45 },
						{ string: 3, fret: 9, beat: 2, durationBeats: 0.45, technique: 'legato' },
						{ string: 2, fret: 8, beat: 2.5, durationBeats: 0.45 },
						{ string: 2, fret: 10, beat: 3, durationBeats: 0.45 },
						{ string: 1, fret: 8, beat: 3.5, durationBeats: 0.48 }
					]
				},
				{
					level: 3,
					title: 'Musikal: Fill Solo Reguler + Bend Klimaks',
					startBpm: 84,
					targetBpm: 122,
					defaultSubdivision: '1/8',
					tip: 'Selesaikan kalimat di B10 (nada A = Root!) agar langsung terasa tuntas dan profesional.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 5,
						maxFret: 12,
						caption: 'Solo Fill Box 1 → Box 2 Berakhir di Root A (B10)',
						markers: [
							{ string: 3, fret: 5, finger: 1 },
							{ string: 3, fret: 7, finger: 3 },
							{ string: 3, fret: 9, finger: 3 },
							{ string: 2, fret: 8, finger: 1 },
							{ string: 2, fret: 10, isRoot: true, finger: 3 },
							{ string: 1, fret: 8, finger: 1 },
							{ string: 1, fret: 10, finger: 3 }
						]
					},
					tab: `e |-------------8-10b(12)-------|
B |------8-10---------------10~~|
G |-7/9-------------------------|
D |-----------------------------|
A |-----------------------------|
E |-----------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 3, fret: 7, beat: 0, durationBeats: 0.45 },
						{ string: 3, fret: 9, beat: 0.5, durationBeats: 0.45, technique: 'legato' },
						{ string: 2, fret: 8, beat: 1, durationBeats: 0.45 },
						{ string: 2, fret: 10, beat: 1.5, durationBeats: 0.45 },
						{ string: 1, fret: 8, beat: 2, durationBeats: 0.45 },
						{ string: 1, fret: 10, beat: 2.5, durationBeats: 0.85, technique: 'bend', bendSemitones: 2 },
						{ string: 2, fret: 10, beat: 3.4, durationBeats: 0.6, technique: 'normal' }
					]
				}
			]
		}
	],
	songs: [
		{
			id: 'b5-live-forever',
			itemKey: 'song:b5-live-forever',
			chapterSlug: 'bab-5-triads-bending-vibrato-reguler',
			title: 'Live Forever',
			artist: 'Oasis',
			tuning: 'E Standard',
			focusTag: 'Solo Rock Pertama: Bending & Feel',
			youtubeId: 'TDe1DqxwJoc',
			practiceStages: [
				{
					stage: 1,
					title: 'Chord Progresi & Rhythm',
					tempoHint: '75–90%',
					focus: 'Jaga strumming/triad atas tetap bersih mengiringi vokal.'
				},
				{
					stage: 2,
					title: 'Solo Utama Lambat',
					tempoHint: '60–80%',
					focus: 'Fokus 100% pada akurasi pitch bend dan vibrato di tiap akhir kalimat.'
				},
				{
					stage: 3,
					title: 'Lagu Penuh + Solo',
					tempoHint: '100%',
					focus: 'Ujian kelulusan pemain reguler: mainkan utuh dari intro sampai akhir.'
				}
			]
		},
		{
			id: 'b5-dlbia',
			itemKey: 'song:b5-dlbia',
			chapterSlug: 'bab-5-triads-bending-vibrato-reguler',
			title: "Don't Look Back in Anger",
			artist: 'Oasis',
			tuning: 'E Standard',
			focusTag: 'Solo Pentatonik Melodis & Octave Feel',
			youtubeId: 'r8OipmKFDeM',
			practiceStages: [
				{
					stage: 1,
					title: 'Struktur Chord & Fill Antar Bait',
					tempoHint: '80–100%',
					focus: 'Perhatikan voicing triad tinggi yang memberi ruang bagi piano.'
				},
				{
					stage: 2,
					title: 'Frasa Solo Per Bar',
					tempoHint: '65–85%',
					focus: 'Pecah solo jadi 4 kalimat kecil dan pastikan jeda serta bend akurat.'
				},
				{
					stage: 3,
					title: 'Full Solo + Chorus Akhir',
					tempoHint: '100%',
					focus: 'Mainkan dengan rasa bernyanyi dan kontrol dinamika lembut ke klimaks.'
				}
			]
		},
		{
			id: 'b5-wtbp',
			itemKey: 'song:b5-wtbp',
			chapterSlug: 'bab-5-triads-bending-vibrato-reguler',
			title: 'Welcome to the Black Parade',
			artist: 'My Chemical Romance',
			tuning: 'E Standard',
			focusTag: 'Rock Anthem Lead: Bending, Vibrato & Harmony',
			youtubeId: 'RRKJiM9Njr8',
			practiceStages: [
				{
					stage: 1,
					title: 'Power Chord Build-Up & Riff Chorus',
					tempoHint: '75–90%',
					focus: 'Kontrol dinamika naik dari intro lembut hingga ledakan chorus.'
				},
				{
					stage: 2,
					title: 'Solo Utama (Pecah 2 Bagian)',
					tempoHint: '60–80%',
					focus: 'Latih akurasi bend klimaks dan perpindahan posisi cepat.'
				},
				{
					stage: 3,
					title: 'Play-Through Rock Anthem Penuh',
					tempoHint: '100%',
					focus: 'Tuntaskan seluruh perubahan tempo & emosi lagu dalam 1 take.'
				}
			]
		}
	]
};
