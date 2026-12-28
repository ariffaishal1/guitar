<script lang="ts">
	import {
		CHAPTERS,
		computeOverallProgress,
		findLastPracticedItem,
		indexProgressByKey,
		mergeChapterProgress
	} from '$lib/curriculum';
	import { previewStore } from '$lib/stores/previewStorage.svelte';

	let { data } = $props();

	let progressMap = $derived(
		data.isPreviewMode ? previewStore.progress : indexProgressByKey(data.progressRows)
	);
	let customItems = $derived(data.isPreviewMode ? previewStore.customItems : data.customItems);
	let overall = $derived(computeOverallProgress(progressMap));
	let lastPracticed = $derived(findLastPracticedItem(progressMap, customItems));

	let phase1Cards = $derived(
		CHAPTERS.filter((c) => c.phase === 1).map((chapter) => ({
			chapter,
			stats: mergeChapterProgress(chapter, progressMap)
		}))
	);
	let phase2Cards = $derived(
		CHAPTERS.filter((c) => c.phase === 2).map((chapter) => ({
			chapter,
			stats: mergeChapterProgress(chapter, progressMap)
		}))
	);
	let phase2CoreCards = $derived(phase2Cards.slice(0, 4));
	let phase2Capstone = $derived(phase2Cards[4] ?? null);

	let recentCustomCards = $derived(
		customItems.slice(0, 3).map((item) => ({
			item,
			prog: progressMap[`custom:${item.id}`]
		}))
	);

	function padChannel(num: number): string {
		return String(num).padStart(2, '0');
	}
</script>

<svelte:head>
	<title>Roadmap 10 Bab | FretForge</title>
</svelte:head>

<div class="space-y-12 pb-12 sm:space-y-16">
	<!-- Section 1: Workbench Hero & Studio Meter Strip -->
	<section class="console-panel p-5 sm:p-7">
		<div class="grid gap-8 lg:grid-cols-[1.35fr_0.95fr] lg:items-center">
			<div>
				<h1
					class="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.12] font-extrabold tracking-tight text-[#F3EFE8]"
				>
					Roadmap 10 Bab Gitar Elektrik
				</h1>
				<p class="mt-3 max-w-xl text-sm leading-relaxed text-[#C2B9AC] sm:text-[15px]">
					Kurikulum bertahap dari transisi akustik hingga lead rock dan metal: panduan mekanika tangan, video demo, drill 3 level dengan audio preview, dan patokan lulus Rule of 5.
				</p>

				<!-- Hairline-divided Studio Meter Strip (no nested cards) -->
				<div
					class="mt-7 grid gap-5 border-t border-[#2D2924] pt-5 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-[#2D2924]"
				>
					<div class="sm:pr-5">
						<div class="flex items-baseline justify-between gap-2 text-xs">
							<span class="font-medium text-[#A69D90]">Total Progres</span>
							<span class="font-mono font-bold text-[#34D399] tabular-nums">
								{overall.totalPercent}%
							</span>
						</div>
						<p class="mt-1 font-mono text-xl font-bold text-[#F3EFE8] tabular-nums">
							{overall.totalDone}/{overall.totalItems}
						</p>
						<p class="mt-0.5 font-mono text-[11px] text-[#A69D90] tabular-nums">
							{overall.gatesDone}/{overall.gatesTotal} kriteria lulus
						</p>
						<div class="mt-2.5 h-1.5 overflow-hidden bg-[#2D2924]" aria-hidden="true">
							<div
								class="h-full bg-[#22C55E] transition-all duration-300"
								style="width: {overall.totalPercent}%"
							></div>
						</div>
					</div>

					<div class="sm:px-5">
						<div class="flex items-baseline justify-between gap-2 text-xs">
							<span class="font-medium text-[#A69D90]">Fase 1 (Bab 1-5)</span>
							<span class="font-mono font-bold text-[#F0B23E] tabular-nums">
								{overall.phase1Percent}%
							</span>
						</div>
						<p class="mt-1 font-mono text-xl font-bold text-[#F3EFE8] tabular-nums">
							{overall.phase1Done}/{overall.phase1Total}
						</p>
						<p class="mt-0.5 text-[11px] text-[#A69D90]">Reguler siap panggung</p>
						<div class="mt-2.5 h-1.5 overflow-hidden bg-[#2D2924]" aria-hidden="true">
							<div
								class="h-full bg-[#E5A024] transition-all duration-300"
								style="width: {overall.phase1Percent}%"
							></div>
						</div>
					</div>

					<div class="sm:pl-5">
						<div class="flex items-baseline justify-between gap-2 text-xs">
							<span class="font-medium text-[#A69D90]">Fase 2 (Bab 6-10)</span>
							<span class="font-mono font-bold text-[#C2B9AC] tabular-nums">
								{overall.phase2Percent}%
							</span>
						</div>
						<p class="mt-1 font-mono text-xl font-bold text-[#F3EFE8] tabular-nums">
							{overall.phase2Done}/{overall.phase2Total}
						</p>
						<p class="mt-0.5 text-[11px] text-[#A69D90]">Lead & struktur solo</p>
						<div class="mt-2.5 h-1.5 overflow-hidden bg-[#2D2924]" aria-hidden="true">
							<div
								class="h-full bg-[#C2B9AC] transition-all duration-300"
								style="width: {overall.phase2Percent}%"
							></div>
						</div>
					</div>
				</div>
			</div>

			<!-- Active Practice Deck -->
			<div class="console-well flex flex-col justify-between border-t-2 border-t-[#E5A024] p-5">
				{#if lastPracticed}
					<div>
						<p class="font-mono text-[11px] font-bold tracking-wider text-[#F0B23E] uppercase">
							Latihan Terakhir
						</p>
						<h2 class="mt-2 font-display text-xl font-bold text-[#F3EFE8]">
							{lastPracticed.title}
						</h2>
						<p class="mt-1 text-xs text-[#C2B9AC]">{lastPracticed.subtitle}</p>
						<div class="mt-4 flex flex-wrap items-center gap-2">
							<span
								class="tag-plate border border-[#786F64] bg-[#1A1815] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#C2B9AC]"
							>
								{lastPracticed.tuning}
							</span>
							{#if lastPracticed.bestBpm}
								<span
									class="tag-plate border border-[#22C55E] bg-[#11241C] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#6EE7B7] tabular-nums"
								>
									PB: {lastPracticed.bestBpm} BPM
								</span>
							{/if}
						</div>
					</div>
					<a
						href={lastPracticed.href}
						class="mt-6 inline-flex min-h-[46px] items-center justify-center rounded-[4px] bg-[#E5A024] px-5 text-sm font-bold text-[#14110C] transition-colors hover:bg-[#F0B23E] active:bg-[#D18F1B]"
					>
						Lanjutkan Latihan
					</a>
				{:else}
					<div>
						<p class="font-mono text-[11px] font-bold tracking-wider text-[#F0B23E] uppercase">
							Mulai dari Bab 1
						</p>
						<h2 class="mt-2 font-display text-xl font-bold text-[#F3EFE8]">
							Reset Akustik & 3-Point Muting
						</h2>
						<p class="mt-2 text-xs leading-relaxed text-[#C2B9AC]">
							Baca panduan singkat dan tonton video demo muting, lalu lanjutkan ke 3 drill bertingkat serta lagu Creep dan Smells Like Teen Spirit.
						</p>
					</div>
					<a
						href="/bab/bab-1-reset-akustik-muting"
						class="mt-6 inline-flex min-h-[46px] items-center justify-center rounded-[4px] bg-[#E5A024] px-5 text-sm font-bold text-[#14110C] transition-colors hover:bg-[#F0B23E] active:bg-[#D18F1B]"
					>
						Buka Bab 1
					</a>
				{/if}
			</div>
		</div>
	</section>

	<!-- Section 2: Fase 1 (Asymmetric Editorial Ledger) -->
	<section class="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:items-start lg:gap-8">
		<div class="lg:sticky lg:top-24">
			<span class="font-mono text-xs font-bold tracking-wider text-[#F0B23E]">FASE 01</span>
			<h2 class="mt-1.5 font-display text-2xl leading-tight font-bold text-[#F3EFE8]">
				Pemain Reguler Siap Panggung
			</h2>
			<p class="mt-2.5 text-sm leading-relaxed text-[#C2B9AC]">
				Transisi dari Clean ke Overdrive: kontrol muting, peta nada senar 6 dan 5, palm muting, Drop D, serta triad 3-senar dan fill pertama.
			</p>
			<div class="mt-4 border-t border-[#2D2924] pt-3 font-mono text-xs text-[#A69D90] tabular-nums">
				Bab 01-05 · {overall.phase1Done}/{overall.phase1Total} selesai ({overall.phase1Percent}%)
			</div>
		</div>

		<div class="console-panel divide-y divide-[#2D2924] overflow-hidden">
			{#each phase1Cards as { chapter, stats } (chapter.slug)}
				<a
					href="/bab/{chapter.slug}"
					class="group flex min-h-[88px] flex-col gap-4 px-4 py-4 transition-colors hover:bg-[#23201C] active:bg-[#2A2621] sm:flex-row sm:items-center sm:justify-between sm:px-5 sm:py-5"
				>
					<div class="flex min-w-0 items-start gap-4">
						<span
							class="shrink-0 pt-0.5 font-mono text-lg font-bold text-[#F0B23E] tabular-nums"
						>
							{padChannel(chapter.number)}
						</span>

						<div class="min-w-0">
							<div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
								<h3
									class="font-display text-base font-bold text-[#F3EFE8] transition-colors group-hover:text-[#F0B23E]"
								>
									{chapter.title}
								</h3>
								<span class="font-mono text-[11px] text-[#A69D90]">{chapter.toneStage}</span>
							</div>
							<p class="mt-1 text-xs leading-relaxed text-[#C2B9AC]">{chapter.summary}</p>
							<div class="mt-2.5 flex flex-wrap items-center gap-2">
								{#each chapter.tunings as tuning (tuning)}
									<span
										class="tag-plate border px-2 py-0.5 font-mono text-[10px] font-semibold {tuning ===
										'Drop D'
											? 'border-[#E5A024] bg-[#261E11] text-[#F5C463]'
											: 'border-[#2D2924] bg-[#141210] text-[#C2B9AC]'}"
									>
										{tuning}
									</span>
								{/each}
								<span class="font-mono text-[11px] text-[#A69D90] tabular-nums">
									{chapter.handbook.demoVideos.length} video demo
								</span>
							</div>
						</div>
					</div>

					<div class="shrink-0 pl-9 sm:w-44 sm:pl-0 sm:text-right">
						<div class="flex items-baseline justify-between gap-2 sm:justify-end">
							<span class="font-mono text-[11px] text-[#A69D90] tabular-nums">
								{stats.drillsDone}/{stats.drillsTotal}D · {stats.songsDone}/{stats.songsTotal}L · {stats.gatesDone}/{stats.gatesTotal}G
							</span>
							<span class="font-mono text-xs font-bold text-[#34D399] tabular-nums">
								{stats.percent}%
							</span>
						</div>
						<div class="mt-2 h-1.5 w-full overflow-hidden bg-[#2D2924]" aria-hidden="true">
							<div
								class="h-full transition-all duration-300 {stats.percent === 100
									? 'bg-[#22C55E]'
									: 'bg-[#E5A024]'}"
								style="width: {stats.percent}%"
							></div>
						</div>
					</div>
				</a>
			{/each}
		</div>
	</section>

	<!-- Section 3: Fase 2 (Modular Console Grid + Full-Width Capstone) -->
	<section>
		<div
			class="mb-5 flex flex-col gap-2 border-b border-[#2D2924] pb-4 sm:flex-row sm:items-end sm:justify-between"
		>
			<div>
				<span class="font-mono text-xs font-bold tracking-wider text-[#F0B23E]">FASE 02</span>
				<h2 class="mt-1 font-display text-2xl font-bold text-[#F3EFE8]">
					Jago Lead Modern Rock & Metal
				</h2>
			</div>
			<p class="text-xs text-[#C2B9AC]">
				5 posisi pentatonik, alternate picking, legato 3NPS, harmonic minor, dan struktur solo penuh
			</p>
		</div>

		<div class="grid gap-4 md:grid-cols-2">
			{#each phase2CoreCards as { chapter, stats } (chapter.slug)}
				<a
					href="/bab/{chapter.slug}"
					class="console-panel group flex flex-col justify-between p-5 transition-colors hover:border-[#786F64] hover:bg-[#23201C] active:bg-[#2A2621]"
				>
					<div>
						<div class="flex items-center justify-between gap-2 border-b border-[#2D2924] pb-3">
							<span class="font-mono text-sm font-bold text-[#F0B23E] tabular-nums">
								BAB {padChannel(chapter.number)}
							</span>
							<span class="font-mono text-[11px] text-[#A69D90]">{chapter.toneStage}</span>
						</div>

						<h3
							class="mt-3.5 font-display text-lg font-bold text-[#F3EFE8] transition-colors group-hover:text-[#F0B23E]"
						>
							{chapter.title}
						</h3>
						<p class="mt-1.5 text-xs leading-relaxed text-[#C2B9AC]">{chapter.summary}</p>

						<div class="mt-4 flex flex-wrap items-center gap-2">
							{#each chapter.tunings as tuning (tuning)}
								<span
									class="tag-plate border px-2 py-0.5 font-mono text-[10px] font-semibold {tuning ===
									'Drop D'
										? 'border-[#E5A024] bg-[#261E11] text-[#F5C463]'
										: 'border-[#2D2924] bg-[#141210] text-[#C2B9AC]'}"
								>
									{tuning}
								</span>
							{/each}
							<span class="font-mono text-[11px] text-[#A69D90] tabular-nums">
								{chapter.handbook.demoVideos.length} video demo
							</span>
						</div>
					</div>

					<div class="mt-5 border-t border-[#2D2924] pt-3.5">
						<div class="flex items-center justify-between gap-2 font-mono text-[11px] tabular-nums">
							<span class="text-[#A69D90]">
								{stats.drillsDone}/{stats.drillsTotal} Drill · {stats.songsDone}/{stats.songsTotal} Lagu · {stats.gatesDone}/{stats.gatesTotal} Lulus
							</span>
							<span class="font-bold text-[#34D399]">{stats.percent}%</span>
						</div>
						<div class="mt-2 h-1.5 overflow-hidden bg-[#2D2924]" aria-hidden="true">
							<div
								class="h-full transition-all duration-300 {stats.percent === 100
									? 'bg-[#22C55E]'
									: 'bg-[#C2B9AC]'}"
								style="width: {stats.percent}%"
							></div>
						</div>
					</div>
				</a>
			{/each}

			{#if phase2Capstone}
				<a
					href="/bab/{phase2Capstone.chapter.slug}"
					class="console-panel group grid gap-6 border-t-2 border-t-[#E5A024] p-5 transition-colors hover:border-[#786F64] hover:border-t-[#F0B23E] hover:bg-[#23201C] md:col-span-2 lg:grid-cols-[1.55fr_1fr] lg:items-center lg:p-6"
				>
					<div>
						<div class="flex flex-wrap items-center gap-3">
							<span class="font-mono text-sm font-bold text-[#F0B23E] tabular-nums">
								BAB {padChannel(phase2Capstone.chapter.number)}
							</span>
							<span
								class="tag-plate border border-[#E5A024] bg-[#261E11] px-2 py-0.5 font-mono text-[10px] font-bold text-[#F5C463]"
							>
								PENUTUP KURIKULUM
							</span>
							<span class="font-mono text-[11px] text-[#A69D90]">{phase2Capstone.chapter.toneStage}</span>
						</div>
						<h3
							class="mt-3 font-display text-xl font-bold text-[#F3EFE8] transition-colors group-hover:text-[#F0B23E]"
						>
							{phase2Capstone.chapter.title}
						</h3>
						<p class="mt-1.5 max-w-2xl text-xs leading-relaxed text-[#C2B9AC] sm:text-sm">
							{phase2Capstone.chapter.summary}
						</p>
						<div class="mt-4 flex flex-wrap items-center gap-2">
							{#each phase2Capstone.chapter.tunings as tuning (tuning)}
								<span
									class="tag-plate border px-2 py-0.5 font-mono text-[10px] font-semibold {tuning ===
									'Drop D'
										? 'border-[#E5A024] bg-[#261E11] text-[#F5C463]'
										: 'border-[#2D2924] bg-[#141210] text-[#C2B9AC]'}"
								>
									{tuning}
								</span>
							{/each}
							<span class="font-mono text-[11px] text-[#A69D90] tabular-nums">
								{phase2Capstone.chapter.handbook.demoVideos.length} video demo + bonus tuning turun
							</span>
						</div>
					</div>

					<div class="border-t border-[#2D2924] pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
						<div class="flex items-baseline justify-between gap-2 font-mono text-xs tabular-nums">
							<span class="text-[#A69D90]">Progres Bab 10</span>
							<span class="font-bold text-[#34D399]">{phase2Capstone.stats.percent}%</span>
						</div>
						<p class="mt-1 font-mono text-sm font-semibold text-[#F3EFE8] tabular-nums">
							{phase2Capstone.stats.drillsDone}/{phase2Capstone.stats.drillsTotal} Drill · {phase2Capstone.stats.songsDone}/{phase2Capstone.stats.songsTotal} Lagu · {phase2Capstone.stats.gatesDone}/{phase2Capstone.stats.gatesTotal} Lulus
						</p>
						<div class="mt-2.5 h-1.5 overflow-hidden bg-[#2D2924]" aria-hidden="true">
							<div
								class="h-full transition-all duration-300 {phase2Capstone.stats.percent === 100
									? 'bg-[#22C55E]'
									: 'bg-[#E5A024]'}"
								style="width: {phase2Capstone.stats.percent}%"
							></div>
						</div>
						<span class="mt-4 inline-block text-xs font-bold text-[#F0B23E]">
							Buka Bab 10
						</span>
					</div>
				</a>
			{/if}
		</div>
	</section>

	<!-- Section 4: Drill & Lagu Custom Strip -->
	<section class="console-panel p-5 sm:p-6">
		<div class="flex flex-wrap items-center justify-between gap-4">
			<div>
				<h2 class="font-display text-lg font-bold text-[#F3EFE8]">Drill & Lagu Custom</h2>
				<p class="mt-1 max-w-2xl text-xs leading-relaxed text-[#C2B9AC]">
					Simpan riff latihan pribadi atau lagu tuning turun (Saosin, Pierce The Veil, Black Veil Brides, Alesana, BMTH) lengkap dengan target BPM dan tautan YouTube.
				</p>
			</div>
			<a
				href="/custom"
				class="control-border inline-flex min-h-[44px] items-center bg-[#141210] px-4 text-xs font-semibold text-[#F3EFE8] transition-colors hover:bg-[#23201C] hover:text-[#F0B23E] active:bg-[#2A2621]"
			>
				Kelola Custom ({customItems.length})
			</a>
		</div>

		{#if recentCustomCards.length > 0}
			<div class="mt-5 divide-y divide-[#2D2924] border-t border-[#2D2924]">
				{#each recentCustomCards as { item, prog } (item.id)}
					<a
						href="/latihan/custom-{item.id}"
						class="flex min-h-[56px] flex-wrap items-center justify-between gap-3 py-3 transition-colors hover:bg-[#23201C] sm:px-3"
					>
						<div class="flex min-w-0 flex-wrap items-center gap-2.5">
							<span
								class="tag-plate border border-[#2D2924] bg-[#141210] px-2 py-0.5 font-mono text-[10px] font-bold text-[#F0B23E] uppercase"
							>
								{item.kind === 'song' ? 'Lagu' : 'Drill'}
							</span>
							<span class="truncate text-sm font-semibold text-[#F3EFE8]">
								{item.artist ? `${item.artist} - ` : ''}{item.title}
							</span>
						</div>

						<div class="flex shrink-0 items-center gap-3 font-mono text-xs tabular-nums">
							<span class="text-[#C2B9AC]">{item.tuning}</span>
							<span class="text-[#A69D90]">
								{prog?.best_bpm ? `PB: ${prog.best_bpm} BPM` : 'Belum dilatih'}
								{item.target_bpm ? ` / ${item.target_bpm}` : ''}
							</span>
						</div>
					</a>
				{/each}
			</div>
		{/if}
	</section>
</div>
