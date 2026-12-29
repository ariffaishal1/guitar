import type { Chapter } from '../types';

export const bab06: Chapter = {
	slug: 'bab-6-pentatonic-utuh-vocal-phrasing',
	number: 6,
	phase: 2,
	phaseLabel: 'FASE 2 · JAGO LEAD',
	title: '5 Posisi Pentatonic Utuh, Blues Scale & Vocal Phrasing',
	shortTitle: '5 Pentatonic & Phrasing',
	toneStage: 'Lead Overdrive',
	summary:
		'Keluar dari batas Box 1 dengan menghubungkan 5 posisi pentatonic sepanjang neck, lalu tambahkan Blues Scale (♭5) dan phrasing yang punya jeda napas.',
	tunings: ['E Standard'],
	handbook: {
		goal: 'Bergerak leluasa dari fret 0 sampai fret 17 dalam satu kunci sambil menyusun kalimat solo yang terstruktur dan punya ruang bernapas.',
		toneTip:
			'Gunakan pickup Neck untuk frase lambat yang hangat dan pindah ke Bridge saat masuk nada klimaks/rake agresif.',
		coreConcepts: [
			'5 posisi Minor Pentatonic sebenarnya saling bertumpuk seperti puzzle: nada kanan sebuah kotak selalu menjadi nada kiri kotak berikutnya.',
			'Blues Scale menambahkan 1 nada saja, ♭5 (blue note), yang memberi warna tegang/nakal ala rock & metal klasik (Metallica, GNR, MCR).',
			'Vocal Phrasing (Guthrie Govan): bayangkan kamu sedang menyanyi. Beri jeda napas di antara kalimat, ulangi motif pendek dengan variasi akhir, dan hindari menumpuk nada tanpa henti.'
		],
		mechanics: [
			'Hafalkan 5 posisi pentatonic lewat titik root masing-masing; jangan hafal 12 nada sekaligus. Sambungkan 2 kotak secara diagonal melintasi 3 senar.',
			'Pre-bend: dorong senar naik ke target lebih dulu sebelum dipetik, lalu turunkan perlahan untuk efek suara meratap.',
			'Rake: seret pick ringan melewati 2–3 senar atas yang teredam telapak kanan sebelum mendarat tegas pada 1 nada lead utama.'
		],
		commonMistakes: [
			{
				symptom: 'Solo terdengar bertele-tele dan bikin bosan dalam 10 detik.',
				cause: 'Mengisi setiap detik kosong dengan nada tanpa jeda dan tanpa pengulangan motif.',
				fix: 'Terapkan aturan 2 detik: setiap selesai 1 kalimat pendek, diam penuh 2 ketukan sebelum menjawab dengan kalimat kedua.'
			},
			{
				symptom: 'Hafal 5 kotak secara terpisah tapi macet saat berpindah di tengah solo.',
				cause: 'Hanya berlatih tiap kotak naik-turun vertikal.',
				fix: 'Latih Level 1–2 drill ini: melaju horizontal sepanjang senar G & B menyambung Kotak 1 → 2 → 3 → 4 → 5.'
			}
		],
		demoVideos: [
			{
				id: 'demo-b6-5pent',
				title: 'Minor Pentatonic Five Positions',
				channel: 'JustinGuitar',
				youtubeId: 'ZHBomQaAvQo',
				durationHint: '~14 mnt',
				whatToWatch:
					'Amati hubungan titik tumpu setiap posisi agar 5 kotak terlihat sebagai satu peta besar yang menyatu di sepanjang neck.',
				searchQuery: 'JustinGuitar minor pentatonic five positions'
			}
		]
	},
	routine: [
		{
			order: 1,
			label: 'Aktivasi 5 Posisi Pentatonic',
			durationMin: 5,
			focus: 'Susuri posisi pentatonik Am dari fret 5 sampai fret 17 secara pelan di 1 senar (G dan B).',
			targetHref: '/latihan/b6-five-pentatonic-boxes',
			targetLabel: 'Buka 5 Posisi Pentatonic'
		},
		{
			order: 2,
			label: 'Blues Note, Pre-Bend & Rake',
			durationMin: 15,
			focus: 'Latih ekspresi vokal rock/metal: pre-bend akurat, double-stops, dan rake bersih tanpa noise.',
			targetHref: '/latihan/b6-blues-prebend-rake',
			targetLabel: 'Buka Blues, Pre-Bend & Rake'
		},
		{
			order: 3,
			label: 'Vocal Phrasing & Ruang Diam',
			durationMin: 10,
			focus: 'Latih call-and-response 4 bar: ulangi motif sederhana, beri jeda 1–2 ketukan antar frase.',
			targetHref: '/latihan/b6-vocal-phrasing-space',
			targetLabel: 'Buka Vocal Phrasing'
		},
		{
			order: 4,
			label: 'Aplikasi Lagu',
			durationMin: 10,
			focus: 'Pelajari solo Metallica – Seek & Destroy atau L\'Arc~en~Ciel – Driver\'s High bertahap.',
			targetHref: '/bab/bab-6-pentatonic-utuh-vocal-phrasing#lagu',
			targetLabel: 'Lihat Lagu Bab 6'
		}
	],
	graduationGates: [
		{
			id: 'g6-1',
			itemKey: 'gate:bab-6-pentatonic-utuh-vocal-phrasing-1',
			text: 'Dapat menyambungkan seluruh 5 posisi A Minor Pentatonic naik-turun tanpa berhenti di 90 BPM (8th notes).'
		},
		{
			id: 'g6-2',
			itemKey: 'gate:bab-6-pentatonic-utuh-vocal-phrasing-2',
			text: 'Pre-bend & rake bersih 5× berturut-turut tanpa dengung senar liar di distorsi lead.'
		},
		{
			id: 'g6-3',
			itemKey: 'gate:bab-6-pentatonic-utuh-vocal-phrasing-3',
			text: 'Rekam improvisasi 1 menit di backing track rock dengan sengaja menyisakan jeda diam di antara tiap frase.'
		}
	],
	drills: [
		{
			id: 'b6-five-pentatonic-boxes',
			itemKey: 'drill:b6-five-pentatonic-boxes',
			chapterSlug: 'bab-6-pentatonic-utuh-vocal-phrasing',
			title: 'Koneksi 5 Posisi Pentatonic Lintas Neck',
			sourceCredit: 'Troy Stetina / JustinGuitar',
			tuning: 'E Standard',
			timeSignature: '4/4',
			startBpm: 70,
			targetBpm: 120,
			defaultSubdivision: '1/8',
			whyItMatters:
				'Menghubungkan 5 kotak secara horizontal membukamu dari seluruh batas fret, sehingga kamu bisa membangun solo mulai dari nada rendah hangat sampai puncak fret 17.',
			stepByStep: [
				'Mulai dari A Minor Pentatonic (Root A = fret 5 senar 6).',
				'Pindah horizontal melintasi Box 1 (5–8) → Box 2 (8–10) → Box 3 (10–12) → Box 4 (12–15) → Box 5 (15–17).',
				'Gunakan slide jari manis setiap berpindah kotak dan selalu hafal di mana letak Root A berikutnya.'
			],
			diagnostics: [
				{
					symptom: 'Selalu tersesat saat masuk Box 3 dan Box 4.',
					cause: 'Belum hafal pola oktaf Root A di senar 5 fret 12 dan senar 4 fret 7.',
					fix: 'Tandai titik Root A (oranye) terlebih dulu sebelum menjalankan melodi penghubungnya.'
				}
			],
			levels: [
				{
					level: 1,
					title: 'Dasar: Jalur Horizontal 1 Senar (Senar G)',
					startBpm: 70,
					targetBpm: 100,
					defaultSubdivision: '1/8',
					tip: 'Seluruh 5 posisi bertemu di senar G pada fret: 5 → 7 → 9 → 12 → 14 → 17.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 4,
						maxFret: 18,
						caption: 'Peta A Minor Pentatonic di Senar G (5 Kotak)',
						markers: [
							{ string: 3, fret: 5, finger: 1 },
							{ string: 3, fret: 7, finger: 3 },
							{ string: 3, fret: 9, finger: 3 },
							{ string: 3, fret: 12, finger: 1 },
							{ string: 3, fret: 14, isRoot: true, finger: 3 },
							{ string: 3, fret: 17, finger: 4 }
						]
					},
					tab: `    Menyambung Box 1 → 2 → 3 → 4 → 5
e |---------------------------------|
B |---------------------------------|
G |-5-7/9--9/12--12/14--14/17--14---|
D |---------------------------------|
A |---------------------------------|
E |---------------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 3, fret: 5, beat: 0, durationBeats: 0.45 },
						{ string: 3, fret: 7, beat: 0.5, durationBeats: 0.45 },
						{ string: 3, fret: 9, beat: 1, durationBeats: 0.45, technique: 'legato' },
						{ string: 3, fret: 12, beat: 1.5, durationBeats: 0.45, technique: 'legato' },
						{ string: 3, fret: 14, beat: 2, durationBeats: 0.9, technique: 'legato' },
						{ string: 3, fret: 17, beat: 3, durationBeats: 0.45, technique: 'legato' },
						{ string: 3, fret: 14, beat: 3.5, durationBeats: 0.48 }
					]
				},
				{
					level: 2,
					title: 'Variasi: Diagonal Box 2 → Box 3 → Box 4',
					startBpm: 76,
					targetBpm: 110,
					defaultSubdivision: '1/8',
					tip: 'Pola meluncur diagonal jauh lebih musikal daripada menghafal kotak kaku.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 7,
						maxFret: 16,
						caption: 'Diagonal Slide Box 2–4 (Root A di B10 & A12)',
						markers: [
							{ string: 4, fret: 7, isRoot: true, finger: 1 },
							{ string: 4, fret: 10, finger: 3 },
							{ string: 3, fret: 9, finger: 1 },
							{ string: 3, fret: 12, finger: 3 },
							{ string: 2, fret: 10, isRoot: true, finger: 1 },
							{ string: 2, fret: 13, finger: 3 },
							{ string: 1, fret: 12, finger: 1 },
							{ string: 1, fret: 15, finger: 4 }
						]
					},
					tab: `e |-----------------------12-15---|
B |---------------10-13-----------|
G |-------9-12--------------------|
D |-7-10--------------------------|
A |-------------------------------|
E |-------------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 4, fret: 7, beat: 0, durationBeats: 0.45 },
						{ string: 4, fret: 10, beat: 0.5, durationBeats: 0.45 },
						{ string: 3, fret: 9, beat: 1, durationBeats: 0.45 },
						{ string: 3, fret: 12, beat: 1.5, durationBeats: 0.45 },
						{ string: 2, fret: 10, beat: 2, durationBeats: 0.45 },
						{ string: 2, fret: 13, beat: 2.5, durationBeats: 0.45 },
						{ string: 1, fret: 12, beat: 3, durationBeats: 0.45 },
						{ string: 1, fret: 15, beat: 3.5, durationBeats: 0.5 }
					]
				},
				{
					level: 3,
					title: 'Musikal: Box 4 Klimaks + Resolve Root A (Fret 17)',
					startBpm: 82,
					targetBpm: 120,
					defaultSubdivision: '1/8',
					tip: 'Area fret 12–17 ini cocok untuk solo akhir lagu rock dan metal karena nadanya menembus mix band.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 11,
						maxFret: 18,
						caption: 'Box 4 → Box 5 (Klimaks A Minor Pentatonic)',
						markers: [
							{ string: 3, fret: 12, finger: 1 },
							{ string: 3, fret: 14, isRoot: true, finger: 3 },
							{ string: 2, fret: 13, finger: 2 },
							{ string: 2, fret: 15, finger: 3 },
							{ string: 1, fret: 12, finger: 1 },
							{ string: 1, fret: 15, finger: 3 },
							{ string: 1, fret: 17, isRoot: true, finger: 4 }
						]
					},
					tab: `e |-------------12-15b(17)--17~~~~-|
B |------13-15---------------------|
G |-12-14--------------------------|
D |--------------------------------|
A |--------------------------------|
E |--------------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 3, fret: 12, beat: 0, durationBeats: 0.45 },
						{ string: 3, fret: 14, beat: 0.5, durationBeats: 0.45 },
						{ string: 2, fret: 13, beat: 1, durationBeats: 0.45 },
						{ string: 2, fret: 15, beat: 1.5, durationBeats: 0.45 },
						{ string: 1, fret: 12, beat: 2, durationBeats: 0.45 },
						{ string: 1, fret: 15, beat: 2.5, durationBeats: 0.85, technique: 'bend', bendSemitones: 2 },
						{ string: 1, fret: 17, beat: 3.4, durationBeats: 0.6 }
					]
				}
			]
		},
		{
			id: 'b6-blues-prebend-rake',
			itemKey: 'drill:b6-blues-prebend-rake',
			chapterSlug: 'bab-6-pentatonic-utuh-vocal-phrasing',
			title: 'Blues Scale (♭5), Pre-Bend, Rake & Double-Stops',
			sourceCredit: 'Troy Stetina (Lead Vol. 1)',
			tuning: 'E Standard',
			timeSignature: '4/4',
			startBpm: 68,
			targetBpm: 115,
			defaultSubdivision: 'triplet',
			whyItMatters:
				'Solo rock terdengar datar kalau hanya menekan nada lurus. Rake, pre-bend, dan blue note memberi aksen khas Metallica, Slash, dan J-Rock.',
			stepByStep: [
				'Tambahkan nada ♭5 (fret 8 senar G pada A Blues Scale) sebagai nada lewat (passing note), bukan tempat berhenti lama.',
				'Pre-bend: dorong fret 7 G naik setara fret 9 terlebih dulu sebelum dipetik, lalu turunkan mulus kembali ke fret 7.',
				'Double-stop: petik senar G dan B bersamaan (fret 5) untuk suara tebal penuh energi.'
			],
			diagnostics: [
				{
					symptom: 'Nada ♭5 terdengar fals/aneh.',
					cause: 'Berhenti terlalu lama pada nada tersebut.',
					fix: 'Gunakan ♭5 hanya untuk meluncur cepat menuju fret 7 atau fret 5.'
				}
			],
			levels: [
				{
					level: 1,
					title: 'Dasar: Passing Blue Note (A Blues)',
					startBpm: 68,
					targetBpm: 96,
					defaultSubdivision: '1/8',
					tip: 'Fokus pada warna tegang fret 8 (Eb) di antara fret 7 (D) dan fret 9 (E), lalu langsung meluncur cepat ke nada tujuan.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 4,
						maxFret: 9,
						caption: 'A Blues Scale: Tambahan Fret 8 (♭5) di Senar G',
						markers: [
							{ string: 4, fret: 7, isRoot: true, finger: 3 },
							{ string: 3, fret: 5, finger: 1 },
							{ string: 3, fret: 7, finger: 2 },
							{ string: 3, fret: 8, finger: 3, label: 'b5' },
							{ string: 2, fret: 5, finger: 1 }
						]
					},
					tab: `e |-------------------------|
B |---------------------5~~-|
G |-----5-7-8-7-5-----------|
D |-7-5-----------7~~-------|
A |-------------------------|
E |-------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 4, fret: 7, beat: 0, durationBeats: 0.45 },
						{ string: 4, fret: 5, beat: 0.5, durationBeats: 0.45 },
						{ string: 3, fret: 5, beat: 1, durationBeats: 0.35 },
						{ string: 3, fret: 7, beat: 1.35, durationBeats: 0.3 },
						{ string: 3, fret: 8, beat: 1.65, durationBeats: 0.3 },
						{ string: 3, fret: 7, beat: 2, durationBeats: 0.4 },
						{ string: 3, fret: 5, beat: 2.45, durationBeats: 0.4 },
						{ string: 4, fret: 7, beat: 2.9, durationBeats: 0.55 },
						{ string: 2, fret: 5, beat: 3.5, durationBeats: 0.5 }
					]
				},
				{
					level: 2,
					title: 'Variasi: Pre-Bend & Slow Release',
					startBpm: 62,
					targetBpm: 88,
					defaultSubdivision: '1/4',
					tip: 'Dorong dulu ke atas tanpa suara, baru petik di puncak lalu biarkan turun seperti ratapan.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 5,
						maxFret: 10,
						caption: 'Pre-Bend di Senar G Fret 7 → Release → Pull-Off 5',
						markers: [
							{ string: 3, fret: 5, finger: 1 },
							{ string: 3, fret: 7, finger: 3 },
							{ string: 3, fret: 9, label: 'T' },
							{ string: 4, fret: 7, isRoot: true, finger: 3 }
						]
					},
					tab: `    Pre-bend! (dorong dulu -> petik -> turun)
e |-------------------------------------------|
B |-------------------------------------------|
G |--(9)pb7-----5---------7b(9)r7--5----------|
D |-----------------7~~--------------7~~~~----|
A |-------------------------------------------|
E |-------------------------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 3, fret: 9, beat: 0, durationBeats: 0.6 },
						{ string: 3, fret: 7, beat: 0.6, durationBeats: 0.5, technique: 'legato' },
						{ string: 3, fret: 5, beat: 1.15, durationBeats: 0.4 },
						{ string: 4, fret: 7, beat: 1.6, durationBeats: 0.45 },
						{ string: 3, fret: 7, beat: 2.1, durationBeats: 0.85, technique: 'bend', bendSemitones: 2 },
						{ string: 3, fret: 5, beat: 3, durationBeats: 0.4 },
						{ string: 4, fret: 7, beat: 3.45, durationBeats: 0.55 }
					]
				},
				{
					level: 3,
					title: 'Musikal: Double-Stops & Aggressive Rake',
					startBpm: 76,
					targetBpm: 115,
					defaultSubdivision: 'triplet',
					tip: 'Sabet senar D & G mati sesaat sebelum mendarat di nada B8 bend ala Kirk Hammett / Slash.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 4,
						maxFret: 9,
						caption: 'Double-Stop (G5+B5 & G7+B7) + Rake ke B8',
						markers: [
							{ string: 3, fret: 5, finger: 1 },
							{ string: 2, fret: 5, finger: 1 },
							{ string: 3, fret: 7, finger: 3 },
							{ string: 2, fret: 7, finger: 3 },
							{ string: 2, fret: 8, finger: 3 }
						]
					},
					tab: `e |--------------------------|
B |----5--7--x--8b(10)~~~~---|
G |----5--7--x---------------|
D |-x--------x---------------|
A |--------------------------|
E |--------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 4, fret: 5, beat: 0, durationBeats: 0.15, technique: 'dead_note' },
						{ string: 3, fret: 5, beat: 0.25, durationBeats: 0.55 },
						{ string: 2, fret: 5, beat: 0.25, durationBeats: 0.55 },
						{ string: 3, fret: 7, beat: 1, durationBeats: 0.6 },
						{ string: 2, fret: 7, beat: 1, durationBeats: 0.6 },
						{ string: 3, fret: 7, beat: 1.75, durationBeats: 0.15, technique: 'dead_note' },
						{ string: 2, fret: 8, beat: 2, durationBeats: 1.9, technique: 'bend', bendSemitones: 2 }
					]
				}
			]
		},
		{
			id: 'b6-vocal-phrasing-space',
			itemKey: 'drill:b6-vocal-phrasing-space',
			chapterSlug: 'bab-6-pentatonic-utuh-vocal-phrasing',
			title: 'Vocal Phrasing: Jeda Napas & Motif',
			sourceCredit: 'Guthrie Govan',
			tuning: 'E Standard',
			timeSignature: '4/4',
			startBpm: 72,
			targetBpm: 112,
			defaultSubdivision: '1/8',
			whyItMatters:
				'Pendengar lebih mudah mengingat melodi sederhana yang diulang dan dikembangkan daripada rentetan nada cepat tanpa arah.',
			stepByStep: [
				'Buat frasa tanya 3 nada yang berhenti bukan di Root, lalu beri jeda diam 1–2 ketukan.',
				'Ulangi ritme yang sama untuk frasa jawab dan akhiri di Root A agar terasa pulang.',
				'Mainkan kalimat pertama pelan dan kalimat kedua lebih kuat (dinamika).'
			],
			diagnostics: [
				{
					symptom: 'Sulit berhenti di tengah backing track.',
					cause: 'Rasa takut terlihat kosong saat tidak bermain.',
					fix: 'Sengaja angkat tangan kanan menjauh dari senar saat jeda 1–2 ketukan.'
				}
			],
			levels: [
				{
					level: 1,
					title: 'Dasar: Tanya (3 Nada) + Jeda + Jawab',
					startBpm: 72,
					targetBpm: 95,
					defaultSubdivision: '1/4',
					tip: 'Hormati ruang hening di ketukan 2 dan 4.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 4,
						maxFret: 10,
						caption: 'Motif Tanya-Jawab di A Minor',
						markers: [
							{ string: 3, fret: 5, finger: 1 },
							{ string: 3, fret: 7, finger: 3 },
							{ string: 2, fret: 8, finger: 4 },
							{ string: 4, fret: 7, isRoot: true, finger: 3 }
						]
					},
					tab: `    Tanya...    (diam)  Jawab! (pulang ke A)
e |-----------------------------------------|
B |---------8~~-----------------------------|
G |-5--7----------------7--5----------------|
D |-----------------------------7~~~~-------|
A |-----------------------------------------|
E |-----------------------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 3, fret: 5, beat: 0, durationBeats: 0.45 },
						{ string: 3, fret: 7, beat: 0.5, durationBeats: 0.45 },
						{ string: 2, fret: 8, beat: 1, durationBeats: 0.65 },
						{ string: 3, fret: 7, beat: 2.5, durationBeats: 0.4 },
						{ string: 3, fret: 5, beat: 3, durationBeats: 0.4 },
						{ string: 4, fret: 7, beat: 3.45, durationBeats: 0.55 }
					]
				},
				{
					level: 2,
					title: 'Variasi: Kembangkan Motif Naik 1 Oktaf',
					startBpm: 76,
					targetBpm: 104,
					defaultSubdivision: '1/8',
					tip: 'Pertahankan ritme kalimat yang sama, cukup naikkan nadanya ke area tinggi untuk membangun emosi.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 5,
						maxFret: 11,
						caption: 'Motif Naik ke B8–B10–e8',
						markers: [
							{ string: 3, fret: 5, finger: 1 },
							{ string: 3, fret: 7, finger: 3 },
							{ string: 2, fret: 8, finger: 1 },
							{ string: 2, fret: 10, isRoot: true, finger: 3 },
							{ string: 1, fret: 8, finger: 1 }
						]
					},
					tab: `    Motif Rendah       Motif Tinggi
e |----------------------------8~~~~-|
B |--------------------8--10---------|
G |-5--7--7~~~~----------------------|
D |----------------------------------|
A |----------------------------------|
E |----------------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 3, fret: 5, beat: 0, durationBeats: 0.4 },
						{ string: 3, fret: 7, beat: 0.5, durationBeats: 0.4 },
						{ string: 3, fret: 7, beat: 1, durationBeats: 0.7 },
						{ string: 2, fret: 8, beat: 2.5, durationBeats: 0.4 },
						{ string: 2, fret: 10, beat: 3, durationBeats: 0.4 },
						{ string: 1, fret: 8, beat: 3.45, durationBeats: 0.55 }
					]
				},
				{
					level: 3,
					title: 'Musikal: Call & Response dengan Bend Klimaks',
					startBpm: 80,
					targetBpm: 112,
					defaultSubdivision: '1/8',
					tip: 'Coba tiru phrasing ini lalu buat 2 kalimat reaksimu sendiri di atas backing track A minor.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 5,
						maxFret: 11,
						caption: 'Phrasing Klimaks A Minor',
						markers: [
							{ string: 3, fret: 7, finger: 3 },
							{ string: 3, fret: 9, finger: 3 },
							{ string: 2, fret: 8, finger: 1 },
							{ string: 2, fret: 10, isRoot: true, finger: 3 },
							{ string: 1, fret: 8, finger: 1 },
							{ string: 1, fret: 10, finger: 3 }
						]
					},
					tab: `e |--------------------8-10b(12)--8~~-|
B |-----8-10~~----(diam)--------------|
G |-7/9-------------------------------|
D |-----------------------------------|
A |-----------------------------------|
E |-----------------------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 3, fret: 7, beat: 0, durationBeats: 0.35 },
						{ string: 3, fret: 9, beat: 0.35, durationBeats: 0.35, technique: 'legato' },
						{ string: 2, fret: 8, beat: 0.7, durationBeats: 0.35 },
						{ string: 2, fret: 10, beat: 1.05, durationBeats: 0.7 },
						{ string: 1, fret: 8, beat: 2.25, durationBeats: 0.35 },
						{ string: 1, fret: 10, beat: 2.6, durationBeats: 0.85, technique: 'bend', bendSemitones: 2 },
						{ string: 1, fret: 8, beat: 3.5, durationBeats: 0.5 }
					]
				}
			]
		}
	],
	songs: [
		{
			id: 'b6-drivers-high',
			itemKey: 'song:b6-drivers-high',
			chapterSlug: 'bab-6-pentatonic-utuh-vocal-phrasing',
			title: "Driver's High",
			artist: "L'Arc~en~Ciel",
			tuning: 'E Standard',
			focusTag: 'Riff J-Rock upbeat dan solo lead vokal',
			youtubeId: 'bzuuxp7dsxQ',
			practiceStages: [
				{
					stage: 1,
					title: 'Main Riff & Verse Energik',
					tempoHint: '65–80%',
					focus: 'Pastikan transisi octave dan chord cepat tetap rapat.'
				},
				{
					stage: 2,
					title: 'Solo Utama Per Kalimat',
					tempoHint: '60–85%',
					focus: 'Latih phrasing melodis Ken (bend akurat + slide diagonal).'
				},
				{
					stage: 3,
					title: 'Full Take 100%',
					tempoHint: '100%',
					focus: 'Rekam penuh dan perhatikan dinamika riff ke solo.'
				}
			]
		},
		{
			id: 'b6-seek-destroy',
			itemKey: 'song:b6-seek-destroy',
			chapterSlug: 'bab-6-pentatonic-utuh-vocal-phrasing',
			title: 'Seek & Destroy',
			artist: 'Metallica',
			tuning: 'E Standard',
			focusTag: 'Solo metal klasik berbasis blues dan pentatonik',
			youtubeId: 'VQ6ZD8v2DCU',
			practiceStages: [
				{
					stage: 1,
					title: 'Riff Utama A Open & Transisi Verse',
					tempoHint: '70–85%',
					focus: 'Kunci ketepatan hammer-on dan palm mute di riff pembuka.'
				},
				{
					stage: 2,
					title: 'Solo Kirk Hammett (Chunk 4 Bar)',
					tempoHint: '60–80%',
					focus: 'Gunakan micro-chunking di bagian lick cepat sebelum menyambungnya.'
				},
				{
					stage: 3,
					title: 'Main Penuh + Solo',
					tempoHint: '100%',
					focus: 'Tuntaskan seluruh perubahan bagian tanpa kram tangan.'
				}
			]
		}
	]
};
