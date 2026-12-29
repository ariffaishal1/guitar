import type { Chapter } from '../types';

export const bab01: Chapter = {
	slug: 'bab-1-reset-akustik-muting',
	number: 1,
	phase: 1,
	phaseLabel: 'FASE 1 · PEMAIN REGULER',
	title: 'Reset Akustik, Grip Pick, 3-Point Muting & Dasar Tone Band',
	shortTitle: 'Reset & Muting Dasar',
	toneStage: 'Clean → Crunch',
	summary:
		'Lepas kebiasaan menekan senar terlalu keras dari gitar akustik dan biasakan redam dua tangan supaya suara tetap bersih di gain tinggi maupun setelan band.',
	tunings: ['E Standard'],
	handbook: {
		goal: 'Mengubah refleks tangan dari gitar akustik (tekan kuat + petik lebar) menjadi kontrol presisi gitar elektrik yang senyap saat diam dan bersih saat berbunyi di distorsi.',
		toneTip:
			'Saat latihan muting, jangan andalkan Noise Gate tinggi. Setel Gain cukup di posisi jam 12–1, jaga Middle di jam 1–2 agar suara menonjol di band (hindari scooped mids berlebihan), dan kurangi Bass bila low-E mulai muddy.',
		coreConcepts: [
			'Ampli memperbesar setiap getaran: senar yang tidak dipetik tetap bisa berdengung secara simpatetik jika tidak diredam.',
			'3-Point Muting membagi tugas redam: telapak kanan menjaga senar bass (6–4), telunjuk kiri meredam senar treble (3–1), dan ujung jari yang menekan menjaga senar tetangga.',
			'Power chord & dinamika pickup: posisi Bridge memberi gigitan tegas untuk rock/metal, Neck untuk clean/lead bulat, sementara knob Volume menurunkan gain ke clean tanpa menyentuh ampli.'
		],
		mechanics: [
			'Grip pick: jepit di antara ibu jari dan sisi telunjuk dengan hanya ~2 mm ujung pick menonjol keluar. Miringkan tipis ~15–25° (edge picking) agar licin memotong senar.',
			'Light touch tangan kiri: cari titik tepat di belakang kawat fret, tekan sampai nada jernih, lalu jangan tambah tenaga lebih dari itu. Tekanan berlebih membuat nada fals (sharp).',
			'Untuk berhenti (rest): lepaskan tekanan ke bawah tanpa mengangkat jari tegak lurus agar tidak memicu ghost pull-off dari senar open.'
		],
		commonMistakes: [
			{
				symptom: 'Muncul dengung rendah terus-menerus saat main di senar tipis (G/B/e).',
				cause: 'Tangan kanan melayang di udara (kebiasaan akustik) sehingga senar E, A, D tidak terjaga.',
				fix: 'Tambatkan sisi telapak kanan ringan di dekat bridge dan geser turun mengikuti senar yang sedang dimainkan.'
			},
			{
				symptom: 'Terdengar nada tinggi/squeal nyaring saat berhenti mendadak.',
				cause: 'Senar treble tidak tersentuh bantalan jari telunjuk kiri atau jari diangkat menyentak.',
				fix: 'Rebahkan telunjuk kiri tipis menyentuh senar 1–3 dan hentikan getaran dengan melepas tekanan, bukan menarik jari ke udara.'
			},
			{
				symptom: 'Chord terdengar fals/mendem meski gitar baru di-stem.',
				cause: 'Grip akustik menekan senar terlalu keras ke papan fret (terutama pada fret tinggi/jumbo).',
				fix: 'Latih Light-Touch Drill: tekan dari nol perlahan sampai suara berdengung hilang, itulah batas tenaga optimalmu.'
			}
		],
		demoVideos: [
			{
				id: 'demo-b1-muting',
				title: 'Your Muting SUCKS! (TIWYSAG Lesson 13)',
				channel: 'Ben Eller',
				youtubeId: 'xJIRmnpTFRc',
				durationHint: '~10 mnt',
				whatToWatch:
					'Perhatikan 3 zona redam yang diperagakan Ben pada gain tinggi: telapak kanan di senar atas, sisi bawah telunjuk kiri di senar bawah, serta cara mematikan senar tepat di belakang nada yang ditekan.',
				searchQuery: 'Ben Eller Your Muting Sucks high gain electric guitar'
			}
		]
	},
	routine: [
		{
			order: 1,
			label: 'Aktivasi & Light-Touch',
			durationMin: 5,
			focus: 'Peregangan ringan lalu mainkan kromatik perlahan dengan tenaga tekan seminimal mungkin.',
			targetHref: '/latihan/b1-light-touch-chromatic',
			targetLabel: 'Buka Light-Touch Chromatic'
		},
		{
			order: 2,
			label: 'Teknik & Micro-Chunking',
			durationMin: 15,
			focus: 'Silence Test di gain tinggi: fokus hentikan suara total pada ketukan istirahat (Rule of 5).',
			targetHref: '/latihan/b1-silence-test',
			targetLabel: 'Buka Silence Test'
		},
		{
			order: 3,
			label: 'Dinamika Pickup & Gain',
			durationMin: 10,
			focus: 'Latih peralihan clean ↔ crunch lewat kekuatan pick, pickup selector, dan knob volume gitar.',
			targetHref: '/latihan/b1-clean-crunch-dynamics',
			targetLabel: 'Buka Dinamika Clean ↔ Crunch'
		},
		{
			order: 4,
			label: 'Aplikasi Lagu',
			durationMin: 10,
			focus: 'Latih Creep (clean→crunch) atau Smells Like Teen Spirit (left-hand mute) di tempo 70–85% dulu.',
			targetHref: '/bab/bab-1-reset-akustik-muting#lagu',
			targetLabel: 'Lihat Lagu Bab 1'
		}
	],
	graduationGates: [
		{
			id: 'g1-1',
			itemKey: 'gate:bab-1-reset-akustik-muting-1',
			text: 'Lulus Silence Test: sabet semua 6 senar di gain tinggi dengan telunjuk rebah tanpa satu pun senar berdengung (Rule of 5).'
		},
		{
			id: 'g1-2',
			itemKey: 'gate:bab-1-reset-akustik-muting-2',
			text: 'Light-Touch Chromatic Lv 2 bersih di 100 BPM (8th notes) 5× berturut-turut tanpa tangan kiri kram atau nada sharp.'
		},
		{
			id: 'g1-3',
			itemKey: 'gate:bab-1-reset-akustik-muting-3',
			text: 'Dapat berganti suara clean ke crunch secara mulus lewat dinamika tangan/knob volume pada lagu Creep.'
		}
	],
	drills: [
		{
			id: 'b1-silence-test',
			itemKey: 'drill:b1-silence-test',
			chapterSlug: 'bab-1-reset-akustik-muting',
			title: 'Silence Test & 3-Point Muting',
			sourceCredit: 'Ben Eller',
			tuning: 'E Standard',
			timeSignature: '4/4',
			startBpm: 65,
			targetBpm: 115,
			defaultSubdivision: '1/4',
			whyItMatters:
				'Noise gate hanya menutupi gejala. Tanpa refleks redam dua tangan, distorsi akan mengubah setiap perpindahan chord jadi dinding suara kotor.',
			stepByStep: [
				'Setel gain ampli ke posisi overdrive/high-gain sedang dan matikan noise gate jika ada.',
				'Rebahkan telunjuk kiri ringan menyentuh semua 6 senar tanpa menekan ke kayu fretboard.',
				'Petik kuat ke bawah lalu ke atas: suara yang keluar harus kering seperti perkusi "chk-chk" tanpa nada ring.',
				'Baru masukkan power chord A5 di fret 5, lalu hentikan total di ketukan rest dengan melepas tekanan sambil jari tetap menempel.'
			],
			diagnostics: [
				{
					symptom: 'Senar E/A masih bergemuruh saat chord diputus.',
					cause: 'Sisi telapak kanan ikut terangkat menjauhi bridge.',
					fix: 'Turunkan kembali pangkal telapak kanan hingga selalu memeluk senar bass pada saat jeda.'
				},
				{
					symptom: 'Ada bunyi open string E/B saat berpindah fret.',
					cause: 'Jari kiri dilepas menyentak ke atas (ghost pull-off).',
					fix: 'Latih gerakan melepas tekanan tanpa mengangkat jari dari senar secara lambat sebelum naik BPM.'
				}
			],
			levels: [
				{
					level: 1,
					title: 'Dasar: Mute Total & A5',
					startBpm: 65,
					targetBpm: 90,
					defaultSubdivision: '1/4',
					tip: 'Pastikan ketukan 2 dan 4 benar-benar senyap. Rekam audio HP 15 detik untuk memeriksa dengung sisa.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 3,
						maxFret: 9,
						caption: 'A5 (Fret 5) + Posisi Redam Senar 1–3',
						markers: [
							{ string: 6, fret: 5, isRoot: true, finger: 1 },
							{ string: 5, fret: 7, finger: 3 },
							{ string: 4, fret: 7, finger: 4 },
							{ string: 3, fret: 5, label: 'x' },
							{ string: 2, fret: 5, label: 'x' },
							{ string: 1, fret: 5, label: 'x' }
						]
					},
					tab: `    Ketukan: 1   2   3   4   (x = dead mute senyap)
e |-------------------------|
B |-------------------------|
G |-------------------------|
D |----------7---x---7---x--|
A |----------7---x---7---x--|
E |----------5---x---5---x--|`
					,
					loopBeats: 4,
					audioNotes: [
						{ string: 6, fret: 5, beat: 0, durationBeats: 0.75, technique: 'normal' },
						{ string: 5, fret: 7, beat: 0, durationBeats: 0.75, technique: 'normal' },
						{ string: 6, fret: 5, beat: 1, durationBeats: 0.25, technique: 'dead_note' },
						{ string: 6, fret: 5, beat: 2, durationBeats: 0.75, technique: 'normal' },
						{ string: 5, fret: 7, beat: 2, durationBeats: 0.75, technique: 'normal' },
						{ string: 6, fret: 5, beat: 3, durationBeats: 0.25, technique: 'dead_note' }
					]
				},
				{
					level: 2,
					title: 'Variasi: Dua Dead Chug (Gaya Grunge)',
					startBpm: 80,
					targetBpm: 105,
					defaultSubdivision: '1/8',
					tip: 'Sabet senar dengan pergelangan rileks pada dead chug di ketukan 2 dan 2& tanpa mengangkat jari dari senar.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 0,
						maxFret: 8,
						caption: 'Perpindahan F5 (Fret 1) ke A5 (Fret 5)',
						markers: [
							{ string: 6, fret: 1, isRoot: true, finger: 1 },
							{ string: 5, fret: 3, finger: 3 },
							{ string: 6, fret: 5, isRoot: true, finger: 1 },
							{ string: 5, fret: 7, finger: 3 }
						]
					},
					tab: `    1   2 &  3   4 &
e |---------------------|
B |---------------------|
G |---------------------|
D |-3---x-x--7---x-x----|
A |-3---x-x--7---x-x----|
E |-1---x-x--5---x-x----|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 6, fret: 1, beat: 0, durationBeats: 0.75, technique: 'normal' },
						{ string: 5, fret: 3, beat: 0, durationBeats: 0.75, technique: 'normal' },
						{ string: 6, fret: 1, beat: 1, durationBeats: 0.25, technique: 'dead_note' },
						{ string: 6, fret: 1, beat: 1.5, durationBeats: 0.25, technique: 'dead_note' },
						{ string: 6, fret: 5, beat: 2, durationBeats: 0.75, technique: 'normal' },
						{ string: 5, fret: 7, beat: 2, durationBeats: 0.75, technique: 'normal' },
						{ string: 6, fret: 5, beat: 3, durationBeats: 0.25, technique: 'dead_note' },
						{ string: 6, fret: 5, beat: 3.5, durationBeats: 0.25, technique: 'dead_note' }
					]
				},
				{
					level: 3,
					title: 'Musikal: Riff Stop-Start Berenergi',
					startBpm: 95,
					targetBpm: 115,
					defaultSubdivision: '1/8',
					tip: 'Targetkan kontras tajam antara chord yang meledak dan chug dead-note pendek seperti gaya Nirvana & Green Day.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 0,
						maxFret: 8,
						caption: 'Progresi E5 → G5 → A5 dengan Muting Ketat',
						markers: [
							{ string: 6, fret: 0, isRoot: true },
							{ string: 5, fret: 2, finger: 1 },
							{ string: 6, fret: 3, finger: 1 },
							{ string: 5, fret: 5, finger: 3 },
							{ string: 6, fret: 5, finger: 1 },
							{ string: 5, fret: 7, finger: 3 }
						]
					},
					tab: `    1  &  2  &  3  &  4  &
e |-------------------------|
B |-------------------------|
G |-------------------------|
D |-2--2--x--x--5--5--x--7--|
A |-2--2--x--x--5--5--x--7--|
E |-0--0--x--x--3--3--x--5--|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 6, fret: 0, beat: 0, durationBeats: 0.45, technique: 'normal' },
						{ string: 5, fret: 2, beat: 0, durationBeats: 0.45, technique: 'normal' },
						{ string: 6, fret: 0, beat: 0.5, durationBeats: 0.45, technique: 'normal' },
						{ string: 5, fret: 2, beat: 0.5, durationBeats: 0.45, technique: 'normal' },
						{ string: 6, fret: 0, beat: 1, durationBeats: 0.25, technique: 'dead_note' },
						{ string: 6, fret: 0, beat: 1.5, durationBeats: 0.25, technique: 'dead_note' },
						{ string: 6, fret: 3, beat: 2, durationBeats: 0.45, technique: 'normal' },
						{ string: 5, fret: 5, beat: 2, durationBeats: 0.45, technique: 'normal' },
						{ string: 6, fret: 3, beat: 2.5, durationBeats: 0.45, technique: 'normal' },
						{ string: 5, fret: 5, beat: 2.5, durationBeats: 0.45, technique: 'normal' },
						{ string: 6, fret: 3, beat: 3, durationBeats: 0.25, technique: 'dead_note' },
						{ string: 6, fret: 5, beat: 3.5, durationBeats: 0.48, technique: 'normal' },
						{ string: 5, fret: 7, beat: 3.5, durationBeats: 0.48, technique: 'normal' }
					]
				}
			]
		},
		{
			id: 'b1-light-touch-chromatic',
			itemKey: 'drill:b1-light-touch-chromatic',
			chapterSlug: 'bab-1-reset-akustik-muting',
			title: 'Grip Pick & Light-Touch Chromatic',
			sourceCredit: 'John Petrucci / Bernth',
			tuning: 'E Standard',
			timeSignature: '4/4',
			startBpm: 70,
			targetBpm: 125,
			defaultSubdivision: '1/8',
			whyItMatters:
				'Jari yang terlalu kuat menekan atau melayang jauh dari fretboard akan menguras stamina dan menghambat semua teknik lead di fase berikutnya.',
			stepByStep: [
				'Cari titik paling ringan: letakkan jari 1 di senar E fret 5, petik sampai berdengung mati, lalu tambah tekanan 1 mm sampai bunyi jernih.',
				'Miringkan ujung pick tipis (~20°) agar tidak terasa nyangkut saat melewati senar.',
				'Pertahankan jari yang sudah selesai menekan tetap dekat (≤5 mm) di atas senar.',
				'Gunakan alternate picking ketat (Down-Up) dengan gerakan sekecil mungkin dari pergelangan.'
			],
			diagnostics: [
				{
					symptom: 'Jari kelingking melenting jauh keluar saat tidak dipakai.',
					cause: 'Ketegangan di telapak kiri dan posisi ibu jari terlalu tinggi mencengkeram neck.',
					fix: 'Turunkan ibu jari ke tengah belakang neck dan perlahankan 15 BPM sambil menjaga kelengkungan jari.'
				},
				{
					symptom: 'Suara senar berubah terlalu tajam/keras seperti di-bend.',
					cause: 'Kebiasaan tekanan akustik masih terbawa.',
					fix: 'Kurangi kekuatan jepitan sampai jari terasa ringan tepat di belakang fret wire.'
				}
			],
			levels: [
				{
					level: 1,
					title: 'Dasar: 1 Senar Presisi (Fret 5–8)',
					startBpm: 70,
					targetBpm: 100,
					defaultSubdivision: '1/8',
					tip: 'Fokus 100% pada konsistensi volume antar jari 1, 2, 3, dan kelingking (4).',
					fretboard: {
						tuning: 'E Standard',
						minFret: 4,
						maxFret: 9,
						caption: 'Kromatik Senar A (Fret 5–8)',
						markers: [
							{ string: 5, fret: 5, isRoot: true, finger: 1 },
							{ string: 5, fret: 6, finger: 2 },
							{ string: 5, fret: 7, finger: 3 },
							{ string: 5, fret: 8, finger: 4 }
						]
					},
					tab: `    D U D U D U D U
e |-----------------|
B |-----------------|
G |-----------------|
D |-----------------|
A |-5-6-7-8-8-7-6-5-|
E |-----------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 5, fret: 5, beat: 0, durationBeats: 0.48 },
						{ string: 5, fret: 6, beat: 0.5, durationBeats: 0.48 },
						{ string: 5, fret: 7, beat: 1, durationBeats: 0.48 },
						{ string: 5, fret: 8, beat: 1.5, durationBeats: 0.48 },
						{ string: 5, fret: 8, beat: 2, durationBeats: 0.48 },
						{ string: 5, fret: 7, beat: 2.5, durationBeats: 0.48 },
						{ string: 5, fret: 6, beat: 3, durationBeats: 0.48 },
						{ string: 5, fret: 5, beat: 3.5, durationBeats: 0.48 }
					]
				},
				{
					level: 2,
					title: 'Variasi: Pindah Senar E → A',
					startBpm: 80,
					targetBpm: 112,
					defaultSubdivision: '1/8',
					tip: 'Saat pindah ke senar A, biarkan pangkal telunjuk kiri ikut menyentuh ringan senar E di atasnya agar langsung teredam.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 4,
						maxFret: 9,
						caption: 'Kromatik Lintas Senar E → A',
						markers: [
							{ string: 6, fret: 5, isRoot: true, finger: 1 },
							{ string: 6, fret: 6, finger: 2 },
							{ string: 6, fret: 7, finger: 3 },
							{ string: 6, fret: 8, finger: 4 },
							{ string: 5, fret: 5, finger: 1 },
							{ string: 5, fret: 6, finger: 2 },
							{ string: 5, fret: 7, finger: 3 },
							{ string: 5, fret: 8, finger: 4 }
						]
					},
					tab: `    D U D U D U D U
e |-----------------|
B |-----------------|
G |-----------------|
D |-----------------|
A |---------5-6-7-8-|
E |-5-6-7-8---------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 6, fret: 5, beat: 0, durationBeats: 0.48 },
						{ string: 6, fret: 6, beat: 0.5, durationBeats: 0.48 },
						{ string: 6, fret: 7, beat: 1, durationBeats: 0.48 },
						{ string: 6, fret: 8, beat: 1.5, durationBeats: 0.48 },
						{ string: 5, fret: 5, beat: 2, durationBeats: 0.48 },
						{ string: 5, fret: 6, beat: 2.5, durationBeats: 0.48 },
						{ string: 5, fret: 7, beat: 3, durationBeats: 0.48 },
						{ string: 5, fret: 8, beat: 3.5, durationBeats: 0.48 }
					]
				},
				{
					level: 3,
					title: 'Musikal: Pola 1-3-2-4 (Koordinasi Jari)',
					startBpm: 85,
					targetBpm: 125,
					defaultSubdivision: '1/8',
					tip: 'Pola silang 1-3-2-4 memaksa otak memisahkan kendali jari manis dan kelingking tanpa ketegangan.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 4,
						maxFret: 9,
						caption: 'Pola 1-3-2-4 Lintas Senar D & G',
						markers: [
							{ string: 4, fret: 5, finger: 1 },
							{ string: 4, fret: 6, finger: 2 },
							{ string: 4, fret: 7, isRoot: true, finger: 3 },
							{ string: 4, fret: 8, finger: 4 },
							{ string: 3, fret: 5, finger: 1 },
							{ string: 3, fret: 6, finger: 2 },
							{ string: 3, fret: 7, finger: 3 },
							{ string: 3, fret: 8, finger: 4 }
						]
					},
					tab: `    D U D U D U D U
e |-----------------|
B |-----------------|
G |---------5-7-6-8-|
D |-5-7-6-8---------|
A |-----------------|
E |-----------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 4, fret: 5, beat: 0, durationBeats: 0.48 },
						{ string: 4, fret: 7, beat: 0.5, durationBeats: 0.48 },
						{ string: 4, fret: 6, beat: 1, durationBeats: 0.48 },
						{ string: 4, fret: 8, beat: 1.5, durationBeats: 0.48 },
						{ string: 3, fret: 5, beat: 2, durationBeats: 0.48 },
						{ string: 3, fret: 7, beat: 2.5, durationBeats: 0.48 },
						{ string: 3, fret: 6, beat: 3, durationBeats: 0.48 },
						{ string: 3, fret: 8, beat: 3.5, durationBeats: 0.48 }
					]
				}
			]
		},
		{
			id: 'b1-clean-crunch-dynamics',
			itemKey: 'drill:b1-clean-crunch-dynamics',
			chapterSlug: 'bab-1-reset-akustik-muting',
			title: 'Dinamika Clean ↔ Crunch & Kontrol Pickup',
			sourceCredit: 'Guthrie Govan / Troy Stetina',
			tuning: 'E Standard',
			timeSignature: '4/4',
			startBpm: 72,
			targetBpm: 108,
			defaultSubdivision: '1/8',
			whyItMatters:
				'Pemain reguler band sering membiarkan suara datar dari awal sampai akhir lagu. Kontrol pickup, volume, dan tenaga pick langsung menghidupkan lagu seperti Creep.',
			stepByStep: [
				'Gunakan pickup Neck/Middle dengan volume gitar ~6 untuk petikan arpeggio pelan agar terdengar hangat & bersih.',
				'Biarkan nada chord berdenging jernih satu per satu dengan ujung jari melengkung tegak.',
				'Saat masuk bar penuh, pindahkan pickup ke Bridge, putar volume ke 10, dan petik tegas dengan power chord.',
				'Latih perubahan kekuatan tangan kanan saja tanpa menyentuh knob sebagai latihan kontrol dinamika murni.'
			],
			diagnostics: [
				{
					symptom: 'Arpeggio terdengar seperti chord kabur/bertabrakan di overdrive.',
					cause: 'Gain terlalu tinggi atau volume gitar dibuka 10 sepanjang verse.',
					fix: 'Turunkan volume gitar ke 5–6 saat verse agar overdrive membersihkan diri secara alami.'
				},
				{
					symptom: 'Salah satu senar di tengah mati saat arpeggio clean.',
					cause: 'Bantalan jari sebelumnya rebah menyentuh senar tetangga.',
					fix: 'Tegakkan ruas ujung jari seperti memegang bola tenis kecil saat memainkan bagian arpeggio clean.'
				}
			],
			levels: [
				{
					level: 1,
					title: 'Dasar: Arpeggio Clean Em',
					startBpm: 72,
					targetBpm: 92,
					defaultSubdivision: '1/8',
					tip: 'Petik lembut dengan ujung pick; fokus agar tiap nada sama terangnya dan tidak saling membungkam.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 0,
						maxFret: 5,
						caption: 'Pola Arpeggio Em Open Position',
						markers: [
							{ string: 6, fret: 0, isRoot: true },
							{ string: 5, fret: 2, finger: 2 },
							{ string: 4, fret: 2, finger: 3 },
							{ string: 3, fret: 0 }
						]
					},
					tab: `    Pick pelan (Volume ~6, Neck/Mid)
e |-------------------------|
B |-------------------------|
G |-------0-----------0-----|
D |-----2---2-------2---2---|
A |---2-------2---2-------2-|
E |-0-----------0-----------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 6, fret: 0, beat: 0, durationBeats: 1.5, technique: 'legato' },
						{ string: 5, fret: 2, beat: 0.5, durationBeats: 1.0, technique: 'legato' },
						{ string: 4, fret: 2, beat: 1, durationBeats: 0.8, technique: 'legato' },
						{ string: 3, fret: 0, beat: 1.5, durationBeats: 0.8, technique: 'legato' },
						{ string: 6, fret: 0, beat: 2, durationBeats: 1.5, technique: 'legato' },
						{ string: 5, fret: 2, beat: 2.5, durationBeats: 1.0, technique: 'legato' },
						{ string: 4, fret: 2, beat: 3, durationBeats: 0.8, technique: 'legato' },
						{ string: 3, fret: 0, beat: 3.5, durationBeats: 0.5, technique: 'legato' }
					]
				},
				{
					level: 2,
					title: 'Variasi: Arpeggio G → C',
					startBpm: 76,
					targetBpm: 98,
					defaultSubdivision: '1/8',
					tip: 'Pindah jari dengan gerak minimal sebelum ketukan 3 dimulai agar ritme tidak putus.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 0,
						maxFret: 5,
						caption: 'Pola Arpeggio G → C (Nuansa Radiohead / Oasis)',
						markers: [
							{ string: 6, fret: 3, isRoot: true, finger: 2 },
							{ string: 5, fret: 2, finger: 1 },
							{ string: 4, fret: 0 },
							{ string: 5, fret: 3, isRoot: true, finger: 3 },
							{ string: 4, fret: 2, finger: 2 },
							{ string: 3, fret: 0 }
						]
					},
					tab: `    G                 C
e |-------------------------|
B |-------------------------|
G |-------0-----------0-----|
D |-----0---0-------2---2---|
A |---2-------2---3-------3-|
E |-3-----------------------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 6, fret: 3, beat: 0, durationBeats: 1.2, technique: 'legato' },
						{ string: 5, fret: 2, beat: 0.5, durationBeats: 0.9, technique: 'legato' },
						{ string: 4, fret: 0, beat: 1, durationBeats: 0.7, technique: 'legato' },
						{ string: 3, fret: 0, beat: 1.5, durationBeats: 0.5, technique: 'legato' },
						{ string: 5, fret: 3, beat: 2, durationBeats: 1.2, technique: 'legato' },
						{ string: 4, fret: 2, beat: 2.5, durationBeats: 0.9, technique: 'legato' },
						{ string: 3, fret: 0, beat: 3, durationBeats: 0.7, technique: 'legato' },
						{ string: 4, fret: 2, beat: 3.5, durationBeats: 0.5, technique: 'legato' }
					]
				},
				{
					level: 3,
					title: 'Musikal: Soft Arpeggio → Crunch Burst',
					startBpm: 82,
					targetBpm: 108,
					defaultSubdivision: '1/8',
					tip: 'Pada ketukan 3, hantam G5 penuh dengan dinamika tegas (Bridge pickup / volume 10) untuk melatih ledakan chorus ala alt-rock.',
					fretboard: {
						tuning: 'E Standard',
						minFret: 0,
						maxFret: 6,
						caption: 'Transisi Clean G Arpeggio → G5 Crunch',
						markers: [
							{ string: 6, fret: 3, isRoot: true, finger: 1 },
							{ string: 5, fret: 5, finger: 3 },
							{ string: 4, fret: 5, finger: 4 },
							{ string: 4, fret: 0 },
							{ string: 3, fret: 0 }
						]
					},
					tab: `    Clean (Pelan)     x-x  CRUNCH (Kuat!)
e |-----------------------------------------|
B |-----------------------------------------|
G |-------0---------------------------------|
D |-----0---0--------------5--5--5--5-------|
A |---2-------2-------x-x--5--5--5--5-------|
E |-3-----------------x-x--3--3--3--3-------|`,
					loopBeats: 4,
					audioNotes: [
						{ string: 6, fret: 3, beat: 0, durationBeats: 0.9, technique: 'legato' },
						{ string: 5, fret: 2, beat: 0.5, durationBeats: 0.7, technique: 'legato' },
						{ string: 4, fret: 0, beat: 1, durationBeats: 0.5, technique: 'legato' },
						{ string: 3, fret: 0, beat: 1.5, durationBeats: 0.3, technique: 'legato' },
						{ string: 6, fret: 3, beat: 2, durationBeats: 0.2, technique: 'dead_note' },
						{ string: 6, fret: 3, beat: 2.25, durationBeats: 0.2, technique: 'dead_note' },
						{ string: 6, fret: 3, beat: 2.5, durationBeats: 0.45, technique: 'normal' },
						{ string: 5, fret: 5, beat: 2.5, durationBeats: 0.45, technique: 'normal' },
						{ string: 6, fret: 3, beat: 3, durationBeats: 0.45, technique: 'normal' },
						{ string: 5, fret: 5, beat: 3, durationBeats: 0.45, technique: 'normal' },
						{ string: 6, fret: 3, beat: 3.5, durationBeats: 0.48, technique: 'normal' },
						{ string: 5, fret: 5, beat: 3.5, durationBeats: 0.48, technique: 'normal' }
					]
				}
			]
		}
	],
	songs: [
		{
			id: 'b1-creep',
			itemKey: 'song:b1-creep',
			chapterSlug: 'bab-1-reset-akustik-muting',
			title: 'Creep',
			artist: 'Radiohead',
			tuning: 'E Standard',
			focusTag: 'Clean arpeggio ke crunch dan dead chug',
			youtubeId: 'XFkzRNyygfk',
			practiceStages: [
				{
					stage: 1,
					title: 'Arpeggio Verse G–B–C–Cm',
					tempoHint: '70–85%',
					focus: 'Jaga semua nada berdengung bersih dengan jari melengkung & dinamika lembut.'
				},
				{
					stage: 2,
					title: 'Transisi Dead-Note ke Chorus',
					tempoHint: '85–100%',
					focus: 'Latih hentakan "chk-chk" Jonny Greenwood tepat sebelum masuk distorsi chorus.'
				},
				{
					stage: 3,
					title: 'Struktur Penuh & Fill Chorus',
					tempoHint: '100%',
					focus: 'Rekam 1 take penuh dari intro sampai akhir, pastikan volume verse vs chorus kontras.'
				}
			]
		},
		{
			id: 'b1-slts',
			itemKey: 'song:b1-slts',
			chapterSlug: 'bab-1-reset-akustik-muting',
			title: 'Smells Like Teen Spirit',
			artist: 'Nirvana',
			tuning: 'E Standard',
			focusTag: 'Power chord dan left-hand muting',
			youtubeId: 'hTWKbfoikeg',
			practiceStages: [
				{
					stage: 1,
					title: 'Pola Utama F5–Bb5–Ab5–Db5',
					tempoHint: '70–80%',
					focus: 'Fokus dead-note muting antar chord agar kering & tajam, tidak bercampur noise.'
				},
				{
					stage: 2,
					title: 'Transisi Verse Clean ↔ Chorus Distorsi',
					tempoHint: '90–100%',
					focus: 'Pindah pickup/distorsi tepat pada ketukan 1 tanpa memutus groove.'
				},
				{
					stage: 3,
					title: 'Lagu Penuh + Riff Interlude',
					tempoHint: '100%',
					focus: 'Mainkan penuh bersama video dan pertahankan tenaga tangan tetap santai.'
				}
			]
		}
	]
};
