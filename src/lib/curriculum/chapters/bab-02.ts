import type { Chapter } from '../types';

export const bab02: Chapter = {
	slug: 'bab-2-peta-fretboard-power-octave',
	number: 2,
	phase: 1,
	phaseLabel: 'FASE 1 · PEMAIN REGULER',
	title: 'Peta Fretboard Wajib (Senar 6 & 5 + Oktaf), Power & Octave Chords',
	shortTitle: 'Fretboard & Octaves',
	toneStage: 'Crunch',
	summary:
		'Hafalkan posisi nada di senar 6 dan 5 dengan pola oktaf agar tidak lagi menebak fret dari tab saat memainkan power chord dan octave chord.',
	tunings: ['E Standard'],
	handbook: {
		goal: 'Membuatmu langsung tahu lokasi setiap root chord dan scale di neck gitar dalam hitungan detik, syarat mutlak jadi pemain band reguler yang mandiri.',
		toneTip:
			'Untuk pop-punk/emo (Green Day, MCR), gunakan tone Crunch menengah (Gain jam 12–1) di pickup Bridge. Terlalu banyak gain membuat octave chord dan slide cepat terdengar kabur.',
		coreConcepts: [
			'Jarak antar nada alami adalah 2 fret (1 nada), kecuali E–F dan B–C yang hanya berjarak 1 fret (½ nada).',
			'Pola Oktaf (jembatan instan): dari nada mana pun di senar 6 atau 5, geser 2 senar ke bawah + 2 fret ke kanan untuk mendapatkan nada yang sama 1 oktaf lebih tinggi.',
			'Fret 12 adalah cermin dari senar open (0 = 12), sehingga menguasai fret 0–11 berarti menguasai seluruh pola nada di neck gitar.'
		],
		mechanics: [
			'Latihan hafal nada: sebutkan nama nada dengan suara lantang saat menekan fret (E → F → G → A → B → C → D) tanpa melihat tab.',
			'Power chord Root-6 & Root-5: pastikan ujung telunjuk menyentuh tipis senar di atas (bila main di senar 5) dan bantalan jari meredam senar bawah yang tak terpakai.',
			'Octave chord: gunakan jari 1 + jari 3 (atau 4) sambil membengkokkan telunjuk sedikit agar senar tengah (senar D atau G) mati total.'
		],
		commonMistakes: [
			{
				symptom: 'Masih harus menghitung fret 1-2-3 dari nut setiap kali diminta main chord B atau Eb.',
				cause: 'Hanya mengandalkan tab angka tanpa pernah mengaitkan titik inlay (3, 5, 7, 9, 12) dengan nama nada.',
				fix: 'Gunakan inlay sebagai jangkar: di senar 6, fret 3=G, 5=A, 7=B, 9=C#, 12=E. Di senar 5, fret 3=C, 5=D, 7=E, 9=F#, 12=A.'
			},
			{
				symptom: 'Octave chord terdengar sumbang/kotor saat digenjreng penuh.',
				cause: 'Senar tengah di antara dua nada oktaf ikut berbunyi open.',
				fix: 'Uji petik 1 per 1 dari senar 6 sampai 1: pastikan hanya dua senar oktaf berbunyi nyaring dan senar lainnya bunyi "tk" mati.'
			},
			{
				symptom: 'Pergeseran octave chord meleset 1 fret saat tempo cepat.',
				cause: 'Mata masih memandang jari saat digeser, bukan titik tujuan.',
				fix: 'Terapkan "Look Ahead": arahkan pandangan ke fret target 1 ketukan sebelum tangan bergeser.'
			}
		],
		demoVideos: [
			{
				id: 'demo-b2-fretboard-1',
				title: 'How To MEMORIZE Your Guitar FRETBOARD',
				channel: 'Fretboard Method',
				youtubeId: 'PJddQ6Q0UDo',
				durationHint: '~10 mnt',
				whatToWatch:
					'Ikuti metode mencari 1 nama nada di seluruh senar mengikuti metronom pelan, jangan dihafal berurutan dari fret 0 ke 12.',
				searchQuery: 'memorize guitar fretboard no nonsense exercise'
			},
			{
				id: 'demo-b2-fretboard-2',
				title: 'Find Any Note On The Neck: Fretboard Memorization',
				channel: 'Guitar Reference',
				youtubeId: 'OmLHy-RZ-30',
				durationHint: '~8 mnt',
				whatToWatch:
					'Fokus pada penggunaan pola oktaf untuk langsung menemukan nada yang sama di senar 4, 3, dan 2 tanpa menghitung ulang.',
				searchQuery: 'find any note on guitar neck octave shapes'
			}
		]
	},
	routine: [
		{
			order: 1,
			label: 'Aktivasi & Cari Nada Acak',
			durationMin: 5,
			focus: 'Pilih 3 nada acak (misal G, B, F) lalu temukan di senar 6, 5, dan oktafnya mengikuti klik 60 BPM.',
			targetHref: '/latihan/b2-fretboard-e-a-map',
			targetLabel: 'Buka Peta Senar 6 & 5'
		},
		{
			order: 2,
			label: 'Teknik Power Chord Shifting',
			durationMin: 15,
			focus: 'Latih lompatan cepat Root-6 ↔ Root-5 tanpa dengung senar E saat pindah ke senar A.',
			targetHref: '/latihan/b2-power-chord-shifting',
			targetLabel: 'Buka Power Chord Shifting'
		},
		{
			order: 3,
			label: 'Octave Chord Precision',
			durationMin: 10,
			focus: 'Latih slide octave bersih dengan fokus mata ke fret tujuan (Look Ahead).',
			targetHref: '/latihan/b2-octave-chords-clean',
			targetLabel: 'Buka Octave Chords'
		},
		{
			order: 4,
			label: 'Aplikasi Lagu',
			durationMin: 10,
			focus: 'Mainkan American Idiot (power chord cepat) atau Teenagers (rock n roll crunch) mulai 75% tempo.',
			targetHref: '/bab/bab-2-peta-fretboard-power-octave#lagu',
			targetLabel: 'Lihat Lagu Bab 2'
		}
	],
	graduationGates: [
		{
			id: 'g2-1',
			itemKey: 'gate:bab-2-peta-fretboard-power-octave-1',
			text: 'Dapat menunjuk nada alami (A–G) di senar 6 & 5 dalam waktu <2 detik per nada mengikuti metronom 60 BPM.'
		},
		{
			id: 'g2-2',
			itemKey: 'gate:bab-2-peta-fretboard-power-octave-2',
			text: 'Power Chord Shifting Lv 3 bersih 5× berturut-turut di 135 BPM tanpa senar E open bocor.'
		},
		{
			id: 'g2-3',
			itemKey: 'gate:bab-2-peta-fretboard-power-octave-3',
			text: 'Octave Chords Lv 3 lolos uji petik 6 senar (hanya 2 nada oktav yang berbunyi) di 130 BPM.'
		}
	],
	drills: [
		{
			id: 'b2-fretboard-e-a-map',
			itemKey: 'drill:b2-fretboard-e-a-map',
			chapterSlug: 'bab-2-peta-fretboard-power-octave',
			title: 'Hafal Nada Senar 6 & 5 + Pola Oktaf',
			sourceCredit: 'Troy Stetina',
			tuning: 'E Standard',
			timeSignature: '4/4',
			startBpm: 55,
			targetBpm: 90,
			defaultSubdivision: '1/4',
			whyItMatters:
				'Semua bentuk power chord, barre chord, pentatonik, dan 3NPS di kurikulum ini berakar pada nada di senar 6 dan 5.',
			stepByStep: [
				'Jadikan inlay sebagai patokan di senar 6: 0=E, 3=G, 5=A, 7=B, 9=C#, 12=E.',
				'Ucapkan nama nada dengan suara saat memetik, karena otak jauh lebih cepat menghafal kombinasi suara + posisi.',
				'Dari tiap nada di senar 6, langsung lompat ke oktafnya (senar 4, +2 fret).',
				'Ulangi sistem yang sama untuk senar 5 (3=C, 5=D, 7=E, 9=F#, 12=A) beserta oktafnya di senar 3.'
			],
			diagnostics: [
				{
					symptom: 'Bingung membedakan fret 7–8 di senar 6 dan fret 2–3 di senar 5.',
					cause: 'Lupa bahwa jarak B–C dan E–F hanya 1 fret (bukan 2).',
					fix: 'Ingat mantra "B–C dan E–F nempel 1 fret" lalu latih lompatan 1 fret tersebut secara khusus.'
				},
				{
					symptom: 'Hanya hafal secara urut ke kanan, tapi bingung kalau nada disebut acak.',
					cause: 'Menghafal sebagai lagu urutan, bukan peta koordinat.',
					fix: 'Pakai level 3 (pola lompat G–A–C–D–E) atau sebut nama nada secara acak.'
				}
			],
			levels: [
				{
					level: 1,
					title: 'Dasar: Jangkar Inlay Senar 6 (E–G–A–B)',
					startBpm: 55,
					targetBpm: 78,
					defaultSubdivision: '1/4',
					tip: 'Ucapkan "E... G... A... B..." lantang tepat saat memetik masing-masing nada.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 0,
						maxFret: 12,
						caption: 'Nada Alami Utama Senar 6 (0=E, 3=G, 5=A, 7=B, 12=E)',
						markers: [
							{ string: 6, fret: 0, isRoot: true, label: 'E' },
							{ string: 6, fret: 3, label: 'G' },
							{ string: 6, fret: 5, label: 'A' },
							{ string: 6, fret: 7, label: 'B' },
							{ string: 6, fret: 12, isRoot: true, label: 'E' }
						]
					},
					tab: `    E   G   A   B   (Ucapkan nama nada!)
e |-----------------|
B |-----------------|
G |-----------------|
D |-----------------|
A |-----------------|
E |-0---3---5---7---|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 6, fret: 0, beat: 0, durationBeats: 0.9 },
						{ string: 6, fret: 3, beat: 1, durationBeats: 0.9 },
						{ string: 6, fret: 5, beat: 2, durationBeats: 0.9 },
						{ string: 6, fret: 7, beat: 3, durationBeats: 0.9 }
					]
				},
				{
					level: 2,
					title: 'Variasi: Jangkar Inlay Senar 5 (C–D–E–G)',
					startBpm: 60,
					targetBpm: 84,
					defaultSubdivision: '1/4',
					tip: 'Perhatikan jarak 1 fret B(2)–C(3) dan E(7)–F(8) di senar A.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 0,
						maxFret: 12,
						caption: 'Nada Alami Utama Senar 5 (3=C, 5=D, 7=E, 10=G, 12=A)',
						markers: [
							{ string: 5, fret: 3, label: 'C' },
							{ string: 5, fret: 5, label: 'D' },
							{ string: 5, fret: 7, label: 'E' },
							{ string: 5, fret: 10, label: 'G' },
							{ string: 5, fret: 12, isRoot: true, label: 'A' }
						]
					},
					tab: `    C   D   E   G
e |-----------------|
B |-----------------|
G |-----------------|
D |-----------------|
A |-3---5---7---10--|
E |-----------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 5, fret: 3, beat: 0, durationBeats: 0.9 },
						{ string: 5, fret: 5, beat: 1, durationBeats: 0.9 },
						{ string: 5, fret: 7, beat: 2, durationBeats: 0.9 },
						{ string: 5, fret: 10, beat: 3, durationBeats: 0.9 }
					]
				},
				{
					level: 3,
					title: 'Musikal: Uji Oktaf Cepat (G, A, C, D)',
					startBpm: 65,
					targetBpm: 90,
					defaultSubdivision: '1/8',
					tip: 'Setiap nada dasar langsung dijawab oleh oktafnya 2 senar di bawah (+2 fret).',
					fretboard: {
						tuning: 'E Standard',
						minFret: 2,
						maxFret: 10,
						caption: 'Pasangan Oktaf G (E3/D5) → A (E5/D7) → C (A3/G5) → D (A5/G7)',
						markers: [
							{ string: 6, fret: 3, isRoot: true, finger: 1 },
							{ string: 4, fret: 5, isRoot: true, finger: 3 },
							{ string: 6, fret: 5, finger: 1 },
							{ string: 4, fret: 7, finger: 3 },
							{ string: 5, fret: 3, finger: 1 },
							{ string: 3, fret: 5, finger: 3 },
							{ string: 5, fret: 5, finger: 1 },
							{ string: 3, fret: 7, finger: 3 }
						]
					},
					tab: `    G     A     C     D
e |-------------------------|
B |-------------------------|
G |-------------5-----7-----|
D |---5-----7---------------|
A |-----------3-----5-------|
E |-3-----5-----------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 6, fret: 3, beat: 0, durationBeats: 0.45 },
						{ string: 4, fret: 5, beat: 0.5, durationBeats: 0.45 },
						{ string: 6, fret: 5, beat: 1, durationBeats: 0.45 },
						{ string: 4, fret: 7, beat: 1.5, durationBeats: 0.45 },
						{ string: 5, fret: 3, beat: 2, durationBeats: 0.45 },
						{ string: 3, fret: 5, beat: 2.5, durationBeats: 0.45 },
						{ string: 5, fret: 5, beat: 3, durationBeats: 0.45 },
						{ string: 3, fret: 7, beat: 3.5, durationBeats: 0.45 }
					]
				}
			]
		},
		{
			id: 'b2-power-chord-shifting',
			itemKey: 'drill:b2-power-chord-shifting',
			chapterSlug: 'bab-2-peta-fretboard-power-octave',
			title: 'Root-6 & Root-5 Power Chord Shifting',
			sourceCredit: 'Troy Stetina',
			tuning: 'E Standard',
			timeSignature: '4/4',
			startBpm: 80,
			targetBpm: 145,
			defaultSubdivision: '1/8',
			whyItMatters:
				'Banyak lagu Green Day, MCR, Nirvana, dan rock modern menuntut perpindahan power chord vertikal (E↔A) dan horizontal yang cepat tanpa dengung.',
			stepByStep: [
				'Bentuk power chord 2 atau 3 jari (root + 5th + oktaf) dengan posisi jari tetap mengunci jarak 2 fret.',
				'Saat berpindah ke root senar 5 (A), tempelkan ujung telunjuk kiri sedikit menyentuh senar 6 (low E) agar tidak bocor.',
				'Geser seluruh bentuk tangan sebagai satu unit, jangan membongkar-pasang jari satu per satu.'
			],
			diagnostics: [
				{
					symptom: 'Senar low E ikut berdengung ketika main chord di senar A (misal C5 atau D5).',
					cause: 'Ujung telunjuk kiri terlalu turun sehingga tidak menyentuh sisi senar 6.',
					fix: 'Naikkan ujung telunjuk ~1 mm hingga sekadar memeluk sisi bawah senar 6.'
				},
				{
					symptom: 'Jari terasa lambat & kaku saat pindah horizontal.',
					cause: 'Ibu jari belakang neck menempel terlalu erat sehingga tertinggal saat tangan bergeser.',
					fix: 'Ringankan tekanan ibu jari agar seluruh lengan kiri meluncur mulus bersama bentuk chord.'
				}
			],
			levels: [
				{
					level: 1,
					title: 'Dasar: Horizontal G5 → A5 → B5',
					startBpm: 80,
					targetBpm: 115,
					defaultSubdivision: '1/4',
					tip: 'Kunci jarak jari 1 dan 3 tetap kaku; geser sebagai satu balok padat.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 2,
						maxFret: 10,
						caption: 'G5 (3) → A5 (5) → B5 (7) → C5 (8) di Senar 6',
						markers: [
							{ string: 6, fret: 3, isRoot: true, finger: 1 },
							{ string: 5, fret: 5, finger: 3 },
							{ string: 6, fret: 5, finger: 1 },
							{ string: 5, fret: 7, finger: 3 },
							{ string: 6, fret: 7, finger: 1 },
							{ string: 5, fret: 9, finger: 3 }
						]
					},
					tab: `    G5  A5  B5  C5
e |-----------------|
B |-----------------|
G |-----------------|
D |-5---7---9---10--|
A |-5---7---9---10--|
E |-3---5---7---8---|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 6, fret: 3, beat: 0, durationBeats: 0.9 },
						{ string: 5, fret: 5, beat: 0, durationBeats: 0.9 },
						{ string: 6, fret: 5, beat: 1, durationBeats: 0.9 },
						{ string: 5, fret: 7, beat: 1, durationBeats: 0.9 },
						{ string: 6, fret: 7, beat: 2, durationBeats: 0.9 },
						{ string: 5, fret: 9, beat: 2, durationBeats: 0.9 },
						{ string: 6, fret: 8, beat: 3, durationBeats: 0.9 },
						{ string: 5, fret: 10, beat: 3, durationBeats: 0.9 }
					]
				},
				{
					level: 2,
					title: 'Variasi: Lompat Vertikal G5 → C5 → D5',
					startBpm: 90,
					targetBpm: 128,
					defaultSubdivision: '1/8',
					tip: 'Redam senar 6 pakai ujung telunjuk saat masuk ke C5 dan D5 di senar 5.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 2,
						maxFret: 8,
						caption: 'Progresi I–IV–V (G5–C5–D5)',
						markers: [
							{ string: 6, fret: 3, isRoot: true, finger: 1 },
							{ string: 5, fret: 5, finger: 3 },
							{ string: 5, fret: 3, finger: 1 },
							{ string: 4, fret: 5, finger: 3 },
							{ string: 5, fret: 5, finger: 1 },
							{ string: 4, fret: 7, finger: 3 }
						]
					},
					tab: `    G5    C5    D5    C5
e |-------------------------|
B |-------------------------|
G |-------5--5--7--7--5--5--|
D |-5--5--5--5--7--7--5--5--|
A |-5--5--3--3--5--5--3--3--|
E |-3--3--x--x--x--x--x--x--|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 6, fret: 3, beat: 0, durationBeats: 0.45 },
						{ string: 5, fret: 5, beat: 0, durationBeats: 0.45 },
						{ string: 6, fret: 3, beat: 0.5, durationBeats: 0.45 },
						{ string: 5, fret: 5, beat: 0.5, durationBeats: 0.45 },
						{ string: 5, fret: 3, beat: 1, durationBeats: 0.45 },
						{ string: 4, fret: 5, beat: 1, durationBeats: 0.45 },
						{ string: 5, fret: 3, beat: 1.5, durationBeats: 0.45 },
						{ string: 4, fret: 5, beat: 1.5, durationBeats: 0.45 },
						{ string: 5, fret: 5, beat: 2, durationBeats: 0.45 },
						{ string: 4, fret: 7, beat: 2, durationBeats: 0.45 },
						{ string: 5, fret: 5, beat: 2.5, durationBeats: 0.45 },
						{ string: 4, fret: 7, beat: 2.5, durationBeats: 0.45 },
						{ string: 5, fret: 3, beat: 3, durationBeats: 0.45 },
						{ string: 4, fret: 5, beat: 3, durationBeats: 0.45 },
						{ string: 5, fret: 3, beat: 3.5, durationBeats: 0.45 },
						{ string: 4, fret: 5, beat: 3.5, durationBeats: 0.45 }
					]
				},
				{
					level: 3,
					title: 'Musikal: Punk-Rock Shift (Gaya American Idiot)',
					startBpm: 105,
					targetBpm: 145,
					defaultSubdivision: '1/8',
					tip: 'Mainkan dengan downstroke tajam di setiap chord dan pastikan perpindahan bersih tanpa suara jeda bolong.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 0,
						maxFret: 8,
						caption: 'Progresi Pop-Punk Ab5–Db5–Gb5–Db5 (Bentuk Fret 1–4)',
						markers: [
							{ string: 6, fret: 4, isRoot: true, finger: 1 },
							{ string: 5, fret: 6, finger: 3 },
							{ string: 5, fret: 4, finger: 1 },
							{ string: 4, fret: 6, finger: 3 },
							{ string: 6, fret: 2, finger: 1 },
							{ string: 5, fret: 4, finger: 3 }
						]
					},
					tab: `    D  D  D  D  D  D  D  D
e |-------------------------|
B |-------------------------|
G |-------6--6--------------|
D |-6--6--6--6--4--4--6--6--|
A |-6--6--4--4--4--4--6--6--|
E |-4--4--x--x--2--2--4--4--|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 6, fret: 4, beat: 0, durationBeats: 0.45 },
						{ string: 5, fret: 6, beat: 0, durationBeats: 0.45 },
						{ string: 6, fret: 4, beat: 0.5, durationBeats: 0.45 },
						{ string: 5, fret: 6, beat: 0.5, durationBeats: 0.45 },
						{ string: 5, fret: 4, beat: 1, durationBeats: 0.45 },
						{ string: 4, fret: 6, beat: 1, durationBeats: 0.45 },
						{ string: 5, fret: 4, beat: 1.5, durationBeats: 0.45 },
						{ string: 4, fret: 6, beat: 1.5, durationBeats: 0.45 },
						{ string: 6, fret: 2, beat: 2, durationBeats: 0.45 },
						{ string: 5, fret: 4, beat: 2, durationBeats: 0.45 },
						{ string: 6, fret: 2, beat: 2.5, durationBeats: 0.45 },
						{ string: 5, fret: 4, beat: 2.5, durationBeats: 0.45 },
						{ string: 6, fret: 4, beat: 3, durationBeats: 0.45 },
						{ string: 5, fret: 6, beat: 3, durationBeats: 0.45 },
						{ string: 6, fret: 4, beat: 3.5, durationBeats: 0.45 },
						{ string: 5, fret: 6, beat: 3.5, durationBeats: 0.45 }
					]
				}
			]
		},
		{
			id: 'b2-octave-chords-clean',
			itemKey: 'drill:b2-octave-chords-clean',
			chapterSlug: 'bab-2-peta-fretboard-power-octave',
			title: 'Octave Chords & Slide Emo / Post-Hardcore',
			sourceCredit: 'Troy Stetina',
			tuning: 'E Standard',
			timeSignature: '4/4',
			startBpm: 80,
			targetBpm: 150,
			defaultSubdivision: '1/8',
			whyItMatters:
				'Octave chord adalah DNA utama chorus My Chemical Romance, Saosin, dan pop-punk modern karena terdengar lebih lebar dan menembus vokal/bass tanpa muddy.',
			stepByStep: [
				'Pasang jari 1 di senar A dan jari 3 (atau 4) 2 fret di kanan pada senar G.',
				'Rebahkan bagian daging telunjuk kiri tipis agar senar D (tengah), E atas, dan B/e bawah semua mati.',
				'Uji strum 6 senar penuh: hanya dua nada oktaf yang boleh berdering.',
				'Saat berpindah posisi (slide), ringankan tekanan sebentar lalu tahan lagi di fret target.'
			],
			diagnostics: [
				{
					symptom: 'Terdengar nada D fals yang mencampur di tengah oktaf.',
					cause: 'Senar D tidak cukup teredam oleh bantalan bawah jari telunjuk.',
					fix: 'Jangan menegakkan jari telunjuk terlalu tinggi seperti chord klasik; miringkan sedikit datar ke permukaan senar.'
				},
				{
					symptom: 'Slide berbunyi screech kasar dari senar wound.',
					cause: 'Jari menekan terlalu dalam saat berpindah antar fret.',
					fix: 'Kurangi 50% tekanan selama sepersekian detik perpindahan.'
				}
			],
			levels: [
				{
					level: 1,
					title: 'Dasar: Uji Bersih 1 Posisi Octave',
					startBpm: 80,
					targetBpm: 110,
					defaultSubdivision: '1/4',
					tip: 'Pastikan hanya 2 nada oktav yang terdengar meski sabetan pick mengenai 4–5 senar sekaligus.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 3,
						maxFret: 10,
						caption: 'D Octave (A5 & G7) dengan Senar Lain Teredam',
						markers: [
							{ string: 6, fret: 5, label: 'x' },
							{ string: 5, fret: 5, isRoot: true, finger: 1 },
							{ string: 4, fret: 5, label: 'x' },
							{ string: 3, fret: 7, isRoot: true, finger: 3 },
							{ string: 2, fret: 5, label: 'x' },
							{ string: 1, fret: 5, label: 'x' }
						]
					},
					tab: `    Strum penuh: hanya A & G yang berbunyi!
e |-----------------|
B |-----------------|
G |-7---7---7---7---|
D |-x---x---x---x---|
A |-5---5---5---5---|
E |-----------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 5, fret: 5, beat: 0, durationBeats: 0.85 },
						{ string: 3, fret: 7, beat: 0, durationBeats: 0.85 },
						{ string: 5, fret: 5, beat: 1, durationBeats: 0.85 },
						{ string: 3, fret: 7, beat: 1, durationBeats: 0.85 },
						{ string: 5, fret: 5, beat: 2, durationBeats: 0.85 },
						{ string: 3, fret: 7, beat: 2, durationBeats: 0.85 },
						{ string: 5, fret: 5, beat: 3, durationBeats: 0.85 },
						{ string: 3, fret: 7, beat: 3, durationBeats: 0.85 }
					]
				},
				{
					level: 2,
					title: 'Variasi: Octave Progression E–D–C',
					startBpm: 90,
					targetBpm: 128,
					defaultSubdivision: '1/8',
					tip: 'Fokuskan mata pada fret 5 sebelum bergeser dari fret 7.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 2,
						maxFret: 10,
						caption: 'Jalur Octave E (7/9) → D (5/7) → C (3/5)',
						markers: [
							{ string: 5, fret: 7, isRoot: true, finger: 1 },
							{ string: 3, fret: 9, isRoot: true, finger: 3 },
							{ string: 5, fret: 5, finger: 1 },
							{ string: 3, fret: 7, finger: 3 },
							{ string: 5, fret: 3, finger: 1 },
							{ string: 3, fret: 5, finger: 3 }
						]
					},
					tab: `    E         D         C
e |-------------------------|
B |-------------------------|
G |-9--9--9---7--7--7---5-5-|
D |-x--x--x---x--x--x---x-x-|
A |-7--7--7---5--5--5---3-3-|
E |-------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 5, fret: 7, beat: 0, durationBeats: 0.45 },
						{ string: 3, fret: 9, beat: 0, durationBeats: 0.45 },
						{ string: 5, fret: 7, beat: 0.5, durationBeats: 0.45 },
						{ string: 3, fret: 9, beat: 0.5, durationBeats: 0.45 },
						{ string: 5, fret: 7, beat: 1, durationBeats: 0.45 },
						{ string: 3, fret: 9, beat: 1, durationBeats: 0.45 },
						{ string: 5, fret: 5, beat: 1.5, durationBeats: 0.45 },
						{ string: 3, fret: 7, beat: 1.5, durationBeats: 0.45 },
						{ string: 5, fret: 5, beat: 2, durationBeats: 0.45 },
						{ string: 3, fret: 7, beat: 2, durationBeats: 0.45 },
						{ string: 5, fret: 5, beat: 2.5, durationBeats: 0.45 },
						{ string: 3, fret: 7, beat: 2.5, durationBeats: 0.45 },
						{ string: 5, fret: 3, beat: 3, durationBeats: 0.45 },
						{ string: 3, fret: 5, beat: 3, durationBeats: 0.45 },
						{ string: 5, fret: 3, beat: 3.5, durationBeats: 0.45 },
						{ string: 3, fret: 5, beat: 3.5, durationBeats: 0.45 }
					]
				},
				{
					level: 3,
					title: 'Musikal: Melodic Octave Slide (Gaya MCR)',
					startBpm: 100,
					targetBpm: 150,
					defaultSubdivision: '1/8',
					tip: 'Biarkan tiap slide mengalir cepat dan dramatis seperti melodi intro Helena.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 2,
						maxFret: 13,
						caption: 'Octave Lead E → G → A → G → E',
						markers: [
							{ string: 5, fret: 7, isRoot: true, finger: 1 },
							{ string: 3, fret: 9, isRoot: true, finger: 3 },
							{ string: 5, fret: 10, finger: 1 },
							{ string: 3, fret: 12, finger: 3 },
							{ string: 5, fret: 12, finger: 1 },
							{ string: 3, fret: 14, finger: 3 }
						]
					},
					tab: `e |-------------------------------|
B |-------------------------------|
G |-9-9/12-12/14--12\\9--7/9--9-9--|
D |-x-x--x--x--x---x-x--x-x--x-x--|
A |-7-7/10-10/12--10\\7--5/7--7-7--|
E |-------------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 5, fret: 7, beat: 0, durationBeats: 0.45 },
						{ string: 3, fret: 9, beat: 0, durationBeats: 0.45 },
						{ string: 5, fret: 10, beat: 0.5, durationBeats: 0.45 },
						{ string: 3, fret: 12, beat: 0.5, durationBeats: 0.45 },
						{ string: 5, fret: 12, beat: 1, durationBeats: 0.9, technique: 'legato' },
						{ string: 3, fret: 14, beat: 1, durationBeats: 0.9, technique: 'legato' },
						{ string: 5, fret: 10, beat: 2, durationBeats: 0.45 },
						{ string: 3, fret: 12, beat: 2, durationBeats: 0.45 },
						{ string: 5, fret: 7, beat: 2.5, durationBeats: 0.45 },
						{ string: 3, fret: 9, beat: 2.5, durationBeats: 0.45 },
						{ string: 5, fret: 5, beat: 3, durationBeats: 0.45 },
						{ string: 3, fret: 7, beat: 3, durationBeats: 0.45 },
						{ string: 5, fret: 7, beat: 3.5, durationBeats: 0.48 },
						{ string: 3, fret: 9, beat: 3.5, durationBeats: 0.48 }
					]
				}
			]
		}
	],
	songs: [
		{
			id: 'b2-american-idiot',
			itemKey: 'song:b2-american-idiot',
			chapterSlug: 'bab-2-peta-fretboard-power-octave',
			title: 'American Idiot',
			artist: 'Green Day',
			tuning: 'E Standard',
			focusTag: 'Perpindahan power chord cepat dan hentian rapat',
			youtubeId: 'Ee_uEDKJWSI',
			practiceStages: [
				{
					stage: 1,
					title: 'Main Riff Ab5–Db5–Gb5',
					tempoHint: '65–80%',
					focus: 'Pastikan transisi vertikal antar senar 6 dan 5 bersih tanpa senar open bocor.'
				},
				{
					stage: 2,
					title: 'Chorus & Break Staccato',
					tempoHint: '85–100%',
					focus: 'Kunci jeda diam tepat bersama snare drum.'
				},
				{
					stage: 3,
					title: 'Full Song + Solo Ringkas',
					tempoHint: '100%',
					focus: 'Mainkan penuh di tempo asli tanpa lengan kanan kaku.'
				}
			]
		},
		{
			id: 'b2-teenagers',
			itemKey: 'song:b2-teenagers',
			chapterSlug: 'bab-2-peta-fretboard-power-octave',
			title: 'Teenagers',
			artist: 'My Chemical Romance',
			tuning: 'E Standard',
			focusTag: 'Groove root-6/5 dan shuffle power chord',
			youtubeId: 'k6EQAOmJrbw',
			practiceStages: [
				{
					stage: 1,
					title: 'Riff Utama Shuffle E5–G5–A5',
					tempoHint: '70–85%',
					focus: 'Rasakan ayunan groove blues-rock agar tidak terdengar kaku.'
				},
				{
					stage: 2,
					title: 'Chorus & Transisi Stop',
					tempoHint: '90–100%',
					focus: 'Jaga artikulasi bersih saat seluruh instrumen berhenti serempak.'
				},
				{
					stage: 3,
					title: 'Main Penuh + Lick Akhir',
					tempoHint: '100%',
					focus: 'Fokus pada energi konsisten dan akurasi fret tanpa melihat neck terus-menerus.'
				}
			]
		}
	]
};
