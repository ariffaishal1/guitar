<script lang="ts">
	import Toast, { type ToastItem } from "$lib/components/Toast.svelte";
	import YouTubeEmbedCard from "$lib/components/YouTubeEmbedCard.svelte";
	import {
		CHAPTERS,
		getStatusLabel,
		indexProgressByKey,
		mergeChapterProgress,
	} from "$lib/curriculum";
	import type {
		ItemProgressRecord,
		ProgressStatus,
	} from "$lib/curriculum/types";
	import {
		getSongsterrTabUrl,
		getUltimateGuitarUrl,
	} from "$lib/guitar/tabLinks";
	import { previewStore } from "$lib/stores/previewStorage.svelte";
	import { extractYouTubeId } from "$lib/youtube";
	import { onMount } from "svelte";

	type ChapterTab = "guide" | "drills" | "routine" | "songs";
	const TAB_ORDER: ChapterTab[] = ["guide", "drills", "routine", "songs"];

	let { data } = $props();

	let activeTab = $state<ChapterTab>("guide");
	let serverOverrides = $state<Record<string, ItemProgressRecord>>({});
	let toast = $state<ToastItem | null>(null);
	let lastSlug = $state("");

	$effect(() => {
		const slug = data.chapter.slug;
		if (slug !== lastSlug) {
			lastSlug = slug;
			serverOverrides = {};
			if (
				typeof window !== "undefined" &&
				window.location.hash === "#lagu"
			) {
				activeTab = "songs";
			} else {
				activeTab = "guide";
			}
		}
	});

	onMount(() => {
		const syncHash = () => {
			if (window.location.hash === "#lagu") {
				activeTab = "songs";
			}
		};
		syncHash();
		window.addEventListener("hashchange", syncHash);
		return () => window.removeEventListener("hashchange", syncHash);
	});

	let progressMap = $derived.by(() => {
		if (data.isPreviewMode) return previewStore.progress;
		return {
			...indexProgressByKey(data.progressRows),
			...serverOverrides,
		};
	});

	let linkedCustomItems = $derived(
		data.isPreviewMode
			? previewStore.customItems.filter(
					(item) => item.chapter_slug === data.chapter.slug,
				)
			: data.linkedCustomItems,
	);

	let drillCards = $derived(
		data.chapter.drills.map((drill, idx) => {
			const prog = progressMap[drill.itemKey];
			return {
				drill,
				idx,
				prog,
				status: prog?.status ?? ("todo" as ProgressStatus),
			};
		}),
	);

	let gateCards = $derived(
		data.chapter.graduationGates.map((gate) => ({
			gate,
			checked: progressMap[gate.itemKey]?.status === "mastered",
		})),
	);

	let linkedCustomCards = $derived(
		linkedCustomItems.map((item) => ({
			item,
			ytId: extractYouTubeId(item.youtube_url),
		})),
	);

	let routineTotalMin = $derived(
		data.chapter.routine.reduce((sum, block) => sum + block.durationMin, 0),
	);

	let stats = $derived(mergeChapterProgress(data.chapter, progressMap));
	let chapterIndex = $derived(
		CHAPTERS.findIndex((c) => c.slug === data.chapter.slug),
	);
	let prevChapter = $derived(
		chapterIndex > 0 ? CHAPTERS[chapterIndex - 1] : null,
	);
	let nextChapter = $derived(
		chapterIndex >= 0 && chapterIndex < CHAPTERS.length - 1
			? CHAPTERS[chapterIndex + 1]
			: null,
	);

	let tabOptions = $derived<
		Array<{ id: ChapterTab; label: string; badge: string }>
	>([
		{
			id: "guide",
			label: "1. Panduan & Video",
			badge: `${data.chapter.handbook.demoVideos.length}`,
		},
		{
			id: "drills",
			label: "2. Drill & Lulus",
			badge: `${stats.drillsDone}/${stats.drillsTotal}`,
		},
		{
			id: "routine",
			label: `3. Rutinitas ${routineTotalMin} mnt`,
			badge: "4",
		},
		{
			id: "songs",
			label: "4. Lagu 3-Tahap",
			badge: `${stats.songsDone}/${stats.songsTotal}`,
		},
	]);

	function padIndex(num: number): string {
		return String(num).padStart(2, "0");
	}

	function handleTabKeydown(event: KeyboardEvent, current: ChapterTab) {
		const idx = TAB_ORDER.indexOf(current);
		let targetIdx = -1;
		if (event.key === "ArrowRight")
			targetIdx = (idx + 1) % TAB_ORDER.length;
		else if (event.key === "ArrowLeft")
			targetIdx = (idx - 1 + TAB_ORDER.length) % TAB_ORDER.length;
		else if (event.key === "Home") targetIdx = 0;
		else if (event.key === "End") targetIdx = TAB_ORDER.length - 1;
		if (targetIdx < 0) return;

		event.preventDefault();
		const nextId = TAB_ORDER[targetIdx];
		activeTab = nextId;
		queueMicrotask(() =>
			document.getElementById(`chapter-tab-${nextId}`)?.focus(),
		);
	}

	function showToast(item: Omit<ToastItem, "id">) {
		const id = crypto.randomUUID();
		toast = { id, ...item };
		if (item.tone !== "error") {
			setTimeout(() => {
				if (toast?.id === id) toast = null;
			}, 2600);
		}
	}

	async function updateItemStatus(
		itemKey: string,
		status: ProgressStatus,
		label?: string,
	) {
		if (data.isPreviewMode) {
			previewStore.upsertProgress({ item_key: itemKey, status });
			showToast({
				message:
					label ?? `Status diperbarui: ${getStatusLabel(status)}`,
				tone: "success",
			});
			return;
		}

		const prev = progressMap[itemKey];
		serverOverrides = {
			...serverOverrides,
			[itemKey]: {
				item_key: itemKey,
				status,
				best_bpm: prev?.best_bpm ?? null,
				notes: prev?.notes ?? "",
				last_practiced_at: new Date().toISOString(),
			},
		};

		try {
			const res = await fetch("/api/progress", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ item_key: itemKey, status }),
			});

			if (res.status === 401) {
				window.location.href = `/login?next=${encodeURIComponent(window.location.pathname)}`;
				return;
			}
			if (!res.ok) {
				throw new Error("Gagal menyimpan status.");
			}
			const payload = (await res.json()) as {
				progress: ItemProgressRecord;
			};
			serverOverrides = {
				...serverOverrides,
				[itemKey]: payload.progress,
			};
			showToast({
				message:
					label ?? `Status diperbarui: ${getStatusLabel(status)}`,
				tone: "success",
			});
		} catch {
			const reverted = { ...serverOverrides };
			if (prev) reverted[itemKey] = prev;
			else delete reverted[itemKey];
			serverOverrides = reverted;

			showToast({
				message: "Gagal menyimpan progres. Periksa koneksi internet.",
				tone: "error",
				retryLabel: "Coba Lagi",
				onRetry: () => {
					toast = null;
					void updateItemStatus(itemKey, status, label);
				},
			});
		}
	}

	function handleRoutineJump(href: string | undefined) {
		if (href && href.endsWith("#lagu")) {
			activeTab = "songs";
		}
	}
</script>

<svelte:head>
	<title
		>Bab {data.chapter.number}: {data.chapter.shortTitle} | FretForge</title
	>
</svelte:head>

<div class="space-y-6 pb-12">
	<!-- Chapter Header -->
	<section class="console-panel p-5 sm:p-6">
		<nav
			class="flex flex-wrap items-center gap-2 text-xs text-[#A69D90]"
			aria-label="Breadcrumb"
		>
			<a href="/" class="hover:text-[#F0B23E]">Roadmap</a>
			<span aria-hidden="true">/</span>
			<span class="font-mono text-[#F3EFE8]">
				Bab {padIndex(data.chapter.number)}
			</span>
		</nav>

		<div
			class="mt-4 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
		>
			<div class="max-w-2xl">
				<p class="font-mono text-xs font-semibold text-[#F0B23E]">
					{data.chapter.phaseLabel} · {data.chapter.toneStage}
				</p>
				<h1
					class="mt-1.5 font-display text-[clamp(1.6rem,2.8vw,2.2rem)] leading-tight font-extrabold tracking-tight text-[#F3EFE8]"
				>
					Bab {data.chapter.number}: {data.chapter.title}
				</h1>
				<p class="mt-2 text-sm leading-relaxed text-[#C2B9AC]">
					{data.chapter.summary}
				</p>
			</div>

			<div
				class="w-full max-w-xs border-t border-[#2D2924] pt-3 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-5"
			>
				<div
					class="flex items-baseline justify-between gap-2 font-mono text-xs tabular-nums"
				>
					<span class="text-[#C2B9AC]">
						{stats.drillsDone}/{stats.drillsTotal}D · {stats.songsDone}/{stats.songsTotal}L
						· {stats.gatesDone}/{stats.gatesTotal}G
					</span>
					<span class="font-bold text-[#34D399]">
						{stats.percent}%
					</span>
				</div>
				<div
					class="mt-2 h-1.5 overflow-hidden bg-[#2D2924]"
					aria-hidden="true"
				>
					<div
						class="h-full transition-all duration-300 {stats.percent ===
						100
							? 'bg-[#22C55E]'
							: 'bg-[#E5A024]'}"
						style="width: {stats.percent}%"
					></div>
				</div>
			</div>
		</div>

		<!-- 4-Tab Rail with full ARIA keyboard navigation -->
		<div
			class="console-well mt-6 flex gap-1.5 overflow-x-auto p-1"
			role="tablist"
			aria-label="Bagian materi bab"
		>
			{#each tabOptions as tab (tab.id)}
				<button
					type="button"
					role="tab"
					id="chapter-tab-{tab.id}"
					aria-selected={activeTab === tab.id}
					aria-controls="chapter-panel-{tab.id}"
					tabindex={activeTab === tab.id ? 0 : -1}
					onclick={() => (activeTab = tab.id)}
					onkeydown={(e) => handleTabKeydown(e, tab.id)}
					class="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-[4px] px-3.5 text-xs font-semibold transition-colors sm:flex-1 sm:text-sm {activeTab ===
					tab.id
						? 'bg-[#E5A024] font-bold text-[#14110C]'
						: 'text-[#C2B9AC] hover:bg-[#1A1815] hover:text-[#F3EFE8]'}"
				>
					<span>{tab.label}</span>
					<span
						class="tag-plate px-1.5 py-0.5 font-mono text-[10px] font-bold tabular-nums {activeTab ===
						tab.id
							? 'bg-[#14110C]/15 text-[#14110C]'
							: 'bg-[#1A1815] text-[#A69D90]'}"
					>
						{tab.badge}
					</span>
				</button>
			{/each}
		</div>
	</section>

	<!-- TAB 1: Panduan Inti (Mini-Handbook) & Video Demo Teknik -->
	{#if activeTab === "guide"}
		<div
			id="chapter-panel-guide"
			role="tabpanel"
			aria-labelledby="chapter-tab-guide"
			class="space-y-8"
		>
			<div class="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-start">
				<section class="console-panel p-5 sm:p-6">
					<h2 class="font-display text-lg font-bold text-[#F3EFE8]">
						Tujuan Bab
					</h2>
					<p class="mt-2 text-sm leading-relaxed text-[#C2B9AC]">
						{data.chapter.handbook.goal}
					</p>

					{#if data.chapter.handbook.toneTip}
						<div
							class="mt-4 rounded-[4px] bg-[#261E11] px-4 py-3 text-xs leading-relaxed text-[#F3EFE8]"
						>
							<span class="font-bold text-[#F5C463]">
								Tips Tone & Gear:
							</span>
							<span>{data.chapter.handbook.toneTip}</span>
						</div>
					{/if}

					<div class="mt-6 border-t border-[#2D2924] pt-5">
						<h3
							class="font-display text-sm font-bold text-[#F0B23E]"
						>
							Konsep Inti
						</h3>
						<ul
							class="mt-3 space-y-2.5 text-sm leading-relaxed text-[#C2B9AC]"
						>
							{#each data.chapter.handbook.coreConcepts as point, i (i)}
								<li class="flex items-start gap-3">
									<span
										class="mt-2 h-1.5 w-1.5 shrink-0 bg-[#E5A024]"
										aria-hidden="true"
									></span>
									<span>{point}</span>
								</li>
							{/each}
						</ul>
					</div>

					<div class="mt-6 border-t border-[#2D2924] pt-5">
						<h3
							class="font-display text-sm font-bold text-[#F3EFE8]"
						>
							Mekanika Fisik Tangan
						</h3>
						<ol
							class="mt-3 space-y-3 text-sm leading-relaxed text-[#C2B9AC]"
						>
							{#each data.chapter.handbook.mechanics as mech, i (i)}
								<li class="flex items-start gap-3">
									<span
										class="shrink-0 pt-0.5 font-mono text-xs font-bold text-[#F0B23E] tabular-nums"
									>
										{padIndex(i + 1)}
									</span>
									<span>{mech}</span>
								</li>
							{/each}
						</ol>
					</div>
				</section>

				<section class="console-panel p-5 sm:p-6">
					<h2 class="font-display text-lg font-bold text-[#F3EFE8]">
						Kesalahan Umum & Perbaikan
					</h2>
					<p class="mt-1 text-xs text-[#A69D90]">
						Rujuk diagnosa cepat ini bila permainan terasa kotor,
						tersangkut, atau fals.
					</p>

					<div
						class="mt-4 divide-y divide-[#2D2924] border-t border-[#2D2924]"
					>
						{#each data.chapter.handbook.commonMistakes as mistake, i (i)}
							<div class="py-4 last:pb-0 text-xs leading-relaxed">
								<p class="font-semibold text-[#FCA5A5]">
									Gejala: {mistake.symptom}
								</p>
								<p class="mt-1.5 text-[#C2B9AC]">
									<span class="font-semibold text-[#F3EFE8]">
										Penyebab:
									</span>
									{mistake.cause}
								</p>
								<p class="mt-1.5 text-[#34D399]">
									<span class="font-semibold">
										Perbaikan:
									</span>
									{mistake.fix}
								</p>
							</div>
						{/each}
					</div>
				</section>
			</div>

			<section>
				<div class="mb-4">
					<h2 class="font-display text-xl font-bold text-[#F3EFE8]">
						Video Demo Teknik
					</h2>
					<p class="mt-1 text-xs text-[#C2B9AC]">
						Video demo dari pengajar pilihan
					</p>
				</div>

				<div class="grid gap-4 md:grid-cols-2">
					{#each data.chapter.handbook.demoVideos as video (video.id)}
						<YouTubeEmbedCard
							title={video.title}
							artist={video.channel}
							tuning="Demo · {video.durationHint}"
							focusTag="Referensi gerak fisik dan mekanika tangan"
							youtubeId={video.youtubeId}
							whatToWatch={video.whatToWatch}
							searchQuery={video.searchQuery}
						/>
					{/each}
				</div>
			</section>

			<div class="flex justify-end">
				<button
					type="button"
					onclick={() => (activeTab = "drills")}
					class="inline-flex min-h-[46px] items-center rounded-[4px] bg-[#E5A024] px-5 text-sm font-bold text-[#14110C] transition-colors hover:bg-[#F0B23E] active:bg-[#D18F1B]"
				>
					Buka Drill & Checklist Lulus
				</button>
			</div>
		</div>
	{/if}

	<!-- TAB 2: Drill Inti (3-Level) & Checklist Kriteria Lulus Bab -->
	{#if activeTab === "drills"}
		<div
			id="chapter-panel-drills"
			role="tabpanel"
			aria-labelledby="chapter-tab-drills"
			class="space-y-8"
		>
			<section>
				<div
					class="mb-4 flex flex-wrap items-baseline justify-between gap-2"
				>
					<div>
						<h2
							class="font-display text-xl font-bold text-[#F3EFE8]"
						>
							Drill Inti (3 Level per Drill)
						</h2>
						<p class="mt-1 text-xs text-[#C2B9AC]">
							Mulai dari Level 1 (Dasar Lambat), lanjut Level 2
							(Variasi), lalu Level 3 (Musikal). Audio preview
							tersedia langsung di Practice Studio.
						</p>
					</div>
					<span class="font-mono text-xs text-[#A69D90] tabular-nums">
						{data.chapter.drills.length} drill
					</span>
				</div>

				<div
					class="console-panel divide-y divide-[#2D2924] overflow-hidden"
				>
					{#each drillCards as { drill, idx, prog, status } (drill.id)}
						<a
							href="/latihan/{drill.id}"
							class="group flex min-h-[84px] flex-col gap-4 px-4 py-4 transition-colors hover:bg-[#23201C] active:bg-[#2A2621] sm:flex-row sm:items-center sm:justify-between sm:px-5 sm:py-5"
						>
							<div class="flex min-w-0 items-start gap-4">
								<span
									class="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] border font-mono text-xs font-bold tabular-nums {status ===
									'mastered'
										? 'border-[#22C55E] bg-[#11241C] text-[#6EE7B7]'
										: status === 'in_progress'
											? 'border-[#E5A024] bg-[#261E11] text-[#F5C463]'
											: 'border-[#786F64] bg-[#141210] text-[#C2B9AC]'}"
								>
									{status === "mastered"
										? "✓"
										: padIndex(idx + 1)}
								</span>

								<div class="min-w-0">
									<div
										class="flex flex-wrap items-center gap-2"
									>
										<h3
											class="font-display text-base font-bold text-[#F3EFE8] transition-colors group-hover:text-[#F0B23E]"
										>
											{drill.title}
										</h3>
										<span
											class="tag-plate border px-2 py-0.5 font-mono text-[10px] font-semibold {drill.tuning ===
											'Drop D'
												? 'border-[#E5A024] bg-[#261E11] text-[#F5C463]'
												: 'border-[#2D2924] bg-[#141210] text-[#C2B9AC]'}"
										>
											{drill.tuning}
										</span>
									</div>
									<p class="mt-1 text-xs text-[#A69D90]">
										Sumber: {drill.sourceCredit} · Rentang {drill.startBpm}-{drill.targetBpm}
										BPM · 3 Level + Audio
									</p>
								</div>
							</div>

							<div
								class="flex shrink-0 flex-wrap items-center gap-3 pl-12 sm:justify-end sm:pl-0"
							>
								<div class="text-left sm:text-right">
									<span
										class="tag-plate inline-flex items-center border px-2 py-0.5 text-[11px] font-semibold {status ===
										'mastered'
											? 'border-[#22C55E] bg-[#11241C] text-[#6EE7B7]'
											: status === 'in_progress'
												? 'border-[#E5A024] bg-[#261E11] text-[#F5C463]'
												: 'border-[#786F64] bg-[#141210] text-[#C2B9AC]'}"
									>
										{getStatusLabel(status)}{status ===
										"mastered"
											? " ✓"
											: status === "in_progress"
												? " •"
												: ""}
									</span>
									{#if prog?.best_bpm}
										<p
											class="mt-1 font-mono text-[11px] text-[#34D399] tabular-nums"
										>
											PB: {prog.best_bpm}/{drill.targetBpm}
											BPM
										</p>
									{/if}
								</div>

								<span
									class="control-border inline-flex min-h-[44px] items-center bg-[#141210] px-3.5 text-xs font-bold text-[#F3EFE8] transition-colors group-hover:border-[#E5A024] group-hover:bg-[#E5A024] group-hover:text-[#14110C]"
								>
									Buka Studio
								</span>
							</div>
						</a>
					{/each}
				</div>
			</section>

			<!-- Graduation Gate Checklist -->
			<section class="console-panel p-5 sm:p-6">
				<div
					class="flex flex-wrap items-center justify-between gap-3 border-b border-[#2D2924] pb-4"
				>
					<div>
						<h2
							class="font-display text-lg font-bold text-[#F3EFE8]"
						>
							Checklist Kriteria Lulus Bab (Rule of 5)
						</h2>
						<p class="mt-1 text-xs text-[#C2B9AC]">
							Pindah ke bab berikutnya setelah semua patokan
							objektif ini terpenuhi secara konsisten.
						</p>
					</div>
					<span
						class="tag-plate border px-3 py-1 font-mono text-xs font-bold tabular-nums {stats.gatesDone ===
						stats.gatesTotal
							? 'border-[#22C55E] bg-[#11241C] text-[#6EE7B7]'
							: 'border-[#786F64] bg-[#141210] text-[#F3EFE8]'}"
					>
						{stats.gatesDone}/{stats.gatesTotal} Terpenuhi
					</span>
				</div>

				<div class="divide-y divide-[#2D2924]">
					{#each gateCards as { gate, checked } (gate.id)}
						<button
							type="button"
							role="checkbox"
							aria-checked={checked}
							onclick={() =>
								updateItemStatus(
									gate.itemKey,
									checked ? "todo" : "mastered",
									checked
										? "Tanda lulus dibatalkan."
										: "Kriteria lulus ditandai selesai.",
								)}
							class="flex min-h-[52px] w-full items-start gap-3.5 py-3.5 text-left text-sm transition-colors hover:bg-[#23201C] sm:px-3"
						>
							<span
								aria-hidden="true"
								class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[3px] border text-xs font-bold {checked
									? 'border-[#22C55E] bg-[#22C55E] text-[#052E16]'
									: 'border-[#786F64] bg-[#141210] text-transparent'}"
							>
								✓
							</span>
							<span
								class="leading-relaxed {checked
									? 'text-[#6EE7B7] line-through decoration-[#22C55E]/70'
									: 'text-[#F3EFE8]'}"
							>
								{gate.text}
							</span>
						</button>
					{/each}
				</div>
			</section>
		</div>
	{/if}

	<!-- TAB 3: Rutinitas Harian (4-Block Vertical Session Timeline) -->
	{#if activeTab === "routine"}
		<div
			id="chapter-panel-routine"
			role="tabpanel"
			aria-labelledby="chapter-tab-routine"
		>
			<section class="console-panel p-5 sm:p-6">
				<div
					class="flex flex-wrap items-center justify-between gap-3 border-b border-[#2D2924] pb-4"
				>
					<div>
						<h2
							class="font-display text-xl font-bold text-[#F3EFE8]"
						>
							Rutinitas Sesi Harian Bab {data.chapter.number}
						</h2>
						<p class="mt-1 text-xs text-[#C2B9AC]">
							Bagi satu sesi menjadi 4 blok berurutan: pemanasan,
							teknik inti, eksplorasi, dan aplikasi lagu.
						</p>
					</div>
					<span
						class="tag-plate border border-[#E5A024] bg-[#261E11] px-3 py-1 font-mono text-xs font-bold text-[#F5C463] tabular-nums"
					>
						Total {routineTotalMin} mnt / sesi
					</span>
				</div>

				<ol class="divide-y divide-[#2D2924]">
					{#each data.chapter.routine as block (block.order)}
						<li
							class="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between"
						>
							<div class="flex min-w-0 items-start gap-4">
								<span
									class="shrink-0 pt-0.5 font-mono text-base font-bold text-[#F0B23E] tabular-nums"
								>
									{padIndex(block.order)}
								</span>
								<div class="min-w-0">
									<div
										class="flex flex-wrap items-center gap-2.5"
									>
										<h3
											class="font-display text-base font-bold text-[#F3EFE8]"
										>
											{block.label}
										</h3>
										<span
											class="tag-plate border border-[#786F64] bg-[#141210] px-2 py-0.5 font-mono text-xs font-bold text-[#F3EFE8] tabular-nums"
										>
											{padIndex(block.durationMin)} mnt
										</span>
									</div>
									<p
										class="mt-1.5 text-sm leading-relaxed text-[#C2B9AC]"
									>
										{block.focus}
									</p>
								</div>
							</div>

							{#if block.targetHref}
								<div class="shrink-0 pl-8 sm:pl-0">
									{#if block.targetHref.endsWith("#lagu")}
										<button
											type="button"
											onclick={() =>
												handleRoutineJump(
													block.targetHref,
												)}
											class="control-border inline-flex min-h-[44px] items-center bg-[#141210] px-4 text-xs font-semibold text-[#F0B23E] transition-colors hover:bg-[#23201C]"
										>
											{block.targetLabel ?? "Buka Target"}
										</button>
									{:else}
										<a
											href={block.targetHref}
											class="control-border inline-flex min-h-[44px] items-center bg-[#141210] px-4 text-xs font-semibold text-[#F0B23E] transition-colors hover:bg-[#23201C]"
										>
											{block.targetLabel ?? "Buka Target"}
										</a>
									{/if}
								</div>
							{/if}
						</li>
					{/each}
				</ol>
			</section>
		</div>
	{/if}

	<!-- TAB 4: Lagu Populer Akhir Bab (Pecahan 3 Tahap) -->
	{#if activeTab === "songs"}
		<div
			id="chapter-panel-songs"
			role="tabpanel"
			aria-labelledby="chapter-tab-songs"
		>
			<section id="lagu" class="space-y-6">
				<div>
					<h2 class="font-display text-xl font-bold text-[#F3EFE8]">
						Lagu Populer Akhir Bab (Pecahan 3 Tahap)
					</h2>
					<p class="mt-1 text-xs text-[#C2B9AC]">
						Ikuti Tahap 1, 2, lalu 3 pada masing-masing kartu. Jika
						video resmi membatasi embed, gunakan tombol Buka
						YouTube.
					</p>
				</div>

				<div class="grid gap-4 md:grid-cols-2">
					{#each data.chapter.songs as song (song.id)}
						<YouTubeEmbedCard
							title={song.title}
							artist={song.artist}
							tuning={song.tuning}
							focusTag={song.focusTag}
							youtubeId={song.youtubeId}
							tabUrl={song.tabUrl ??
								getSongsterrTabUrl(song.title, song.artist)}
							chordUrl={song.chordUrl ??
								getUltimateGuitarUrl(song.title, song.artist)}
							note={song.note}
							isBonus={song.isBonus}
							practiceStages={song.practiceStages}
							status={progressMap[song.itemKey]?.status ?? "todo"}
							onStatusChange={(next) =>
								updateItemStatus(song.itemKey, next)}
						/>
					{/each}
				</div>

				{#if linkedCustomCards.length > 0}
					<div class="border-t border-[#2D2924] pt-6">
						<div
							class="mb-4 flex items-center justify-between gap-2"
						>
							<h3
								class="font-display text-lg font-bold text-[#F3EFE8]"
							>
								Drill / Lagu Custom Tertaut
							</h3>
							<a
								href="/custom"
								class="inline-flex min-h-[44px] items-center px-2 text-xs font-semibold text-[#F0B23E] hover:underline"
							>
								Kelola Custom
							</a>
						</div>
						<div class="grid gap-4 md:grid-cols-2">
							{#each linkedCustomCards as { item, ytId } (item.id)}
								{#if ytId}
									<YouTubeEmbedCard
										title={item.title}
										artist={item.artist}
										tuning={item.tuning}
										focusTag="{item.kind === 'song'
											? 'Lagu Custom'
											: 'Drill Custom'}{item.target_bpm
											? ` · Target ${item.target_bpm} BPM`
											: ''}"
										youtubeId={ytId}
										studioHref={item.tab_text.trim()
											? `/latihan/custom-${item.id}`
											: null}
										tabUrl={item.kind === "song"
											? getSongsterrTabUrl(
													item.title,
													item.artist,
												)
											: null}
										chordUrl={item.kind === "song"
											? getUltimateGuitarUrl(
													item.title,
													item.artist,
												)
											: null}
										status={progressMap[`custom:${item.id}`]
											?.status ?? "todo"}
										onStatusChange={(next) =>
											updateItemStatus(
												`custom:${item.id}`,
												next,
											)}
									/>
								{:else}
									<a
										href="/latihan/custom-{item.id}"
										class="console-panel flex min-h-[72px] items-center justify-between gap-3 p-4 transition-colors hover:border-[#786F64] hover:bg-[#23201C]"
									>
										<div>
											<p
												class="text-sm font-bold text-[#F3EFE8]"
											>
												{item.artist
													? `${item.artist} - `
													: ""}{item.title}
											</p>
											<p
												class="mt-0.5 font-mono text-xs text-[#A69D90]"
											>
												{item.tuning}
											</p>
										</div>
										<span
											class="text-xs font-bold text-[#F0B23E]"
										>
											Buka Studio
										</span>
									</a>
								{/if}
							{/each}
						</div>
					</div>
				{/if}
			</section>
		</div>
	{/if}

	<!-- Spatial Chapter Pagination (functional arrows kept per R-08) -->
	<nav
		aria-label="Navigasi antar bab"
		class="flex flex-wrap items-center justify-between gap-3 border-t border-[#2D2924] pt-6"
	>
		{#if prevChapter}
			<a
				href="/bab/{prevChapter.slug}"
				class="control-border inline-flex min-h-[44px] items-center bg-[#1A1815] px-4 text-xs font-semibold text-[#F3EFE8] transition-colors hover:bg-[#23201C]"
			>
				← Bab {prevChapter.number}: {prevChapter.shortTitle}
			</a>
		{:else}
			<div></div>
		{/if}

		{#if nextChapter}
			<a
				href="/bab/{nextChapter.slug}"
				class="inline-flex min-h-[44px] items-center rounded-[4px] bg-[#E5A024] px-4 text-xs font-bold text-[#14110C] transition-colors hover:bg-[#F0B23E] active:bg-[#D18F1B]"
			>
				Bab {nextChapter.number}: {nextChapter.shortTitle} →
			</a>
		{/if}
	</nav>
</div>

<Toast {toast} onDismiss={() => (toast = null)} />
