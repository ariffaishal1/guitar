<script lang="ts">
	import type { Subdivision } from '$lib/audio/metronomeMath';
	import BpmSparkline from '$lib/components/BpmSparkline.svelte';
	import FretboardSVG from '$lib/components/FretboardSVG.svelte';
	import PrecisionMetronome from '$lib/components/PrecisionMetronome.svelte';
	import TabBlock from '$lib/components/TabBlock.svelte';
	import Toast, { type ToastItem } from '$lib/components/Toast.svelte';
	import YouTubeEmbedCard from '$lib/components/YouTubeEmbedCard.svelte';
	import { computeNextBestBpm, getChapterBySlug, resolvePostLogStatus } from '$lib/curriculum';
	import type {
		CustomItemRecord,
		DrillLevel,
		ItemProgressRecord,
		PracticeLogRecord,
		ProgressStatus
	} from '$lib/curriculum/types';
	import { previewStore } from '$lib/stores/previewStorage.svelte';
	import {
		clearPracticeDraft,
		loadPracticeDraft,
		savePracticeDraft
	} from '$lib/utils/draftStorage';
	import { extractYouTubeId } from '$lib/youtube';
	import { untrack } from 'svelte';

	let { data } = $props();

	let customItem = $derived<CustomItemRecord | null>(
		data.mode === 'custom'
			? data.isPreviewMode && data.customId
				? (previewStore.getCustomItemById(data.customId) ?? null)
				: data.customItem
			: null
	);

	let itemKey = $derived(
		data.mode === 'drill' && data.drill
			? data.drill.itemKey
			: customItem
				? `custom:${customItem.id}`
				: ''
	);

	let linkedChapter = $derived(
		data.chapter ??
			(customItem?.chapter_slug ? (getChapterBySlug(customItem.chapter_slug) ?? null) : null)
	);

	let pageTitle = $derived(
		data.drill
			? data.drill.title
			: customItem
				? `${customItem.artist ? `${customItem.artist} - ` : ''}${customItem.title}`
				: 'Item Custom Tidak Ditemukan'
	);

	let tuning = $derived(data.drill?.tuning ?? customItem?.tuning ?? 'E Standard');
	let audioTuning = $derived<'E Standard' | 'Drop D'>(
		tuning === 'Drop D' ? 'Drop D' : 'E Standard'
	);

	let activeLevelNum = $state<1 | 2 | 3>(1);
	let guideTab = $state<'steps' | 'diag'>('steps');
	let ruleOfFive = $state(0);

	let activeLevel = $derived<DrillLevel | null>(
		data.drill ? (data.drill.levels[activeLevelNum - 1] ?? data.drill.levels[0]) : null
	);

	let targetBpm = $derived(
		activeLevel?.targetBpm ?? data.drill?.targetBpm ?? customItem?.target_bpm ?? null
	);
	let initialStartBpm = $derived(
		data.progress?.best_bpm ??
			activeLevel?.startBpm ??
			data.drill?.startBpm ??
			(customItem?.target_bpm ? Math.max(40, customItem.target_bpm - 20) : 100)
	);

	let bpm = $state(100);
	let subdivision = $state<Subdivision>('1/4');
	let serverProgress = $state<ItemProgressRecord | null>(null);
	let serverLogs = $state<PracticeLogRecord[]>([]);
	let notes = $state('');
	let draftRestored = $state(false);
	let savingLog = $state(false);
	let savingNotes = $state(false);
	let savingStatus = $state(false);
	let toast = $state<ToastItem | null>(null);

	let metronomeRef = $state<{ stop: () => void } | undefined>(undefined);
	let tabBlockRef = $state<{ stopAudio: () => void } | undefined>(undefined);

	let hydratedKey = $state('');

	$effect(() => {
		const key = itemKey;
		const ready = !data.isPreviewMode || previewStore.hydrated;
		if (!key || !ready || key === hydratedKey) return;

		untrack(() => {
			hydratedKey = key;
			activeLevelNum = 1;
			guideTab = 'steps';
			ruleOfFive = 0;

			const sourceProgress = data.isPreviewMode ? (previewStore.progress[key] ?? null) : data.progress;
			const sourceLogs = data.isPreviewMode ? previewStore.getLogsForItem(key) : data.logs;

			serverProgress = sourceProgress;
			serverLogs = sourceLogs;
			bpm = sourceProgress?.best_bpm ?? initialStartBpm;
			subdivision = data.drill?.levels[0].defaultSubdivision ?? '1/4';
			notes = sourceProgress?.notes ?? '';

			const draft = loadPracticeDraft(key);
			if (draft) {
				notes = draft.notes;
				bpm = draft.bpm;
				draftRestored = true;
			} else {
				draftRestored = false;
			}
		});
	});

	let activeProgress = $derived<ItemProgressRecord | null>(
		data.isPreviewMode && itemKey ? (previewStore.progress[itemKey] ?? null) : serverProgress
	);

	let activeLogs = $derived<PracticeLogRecord[]>(
		data.isPreviewMode && itemKey ? previewStore.getLogsForItem(itemKey) : serverLogs
	);

	let status = $derived<ProgressStatus>(activeProgress?.status ?? 'todo');
	let bestBpm = $derived<number | null>(activeProgress?.best_bpm ?? null);
	let customYtId = $derived(extractYouTubeId(customItem?.youtube_url));

	let pbPercent = $derived.by(() => {
		if (!bestBpm || !targetBpm) return 0;
		return Math.min(100, Math.round((bestBpm / targetBpm) * 100));
	});

	function selectLevel(levelNum: 1 | 2 | 3) {
		if (!data.drill || levelNum === activeLevelNum) return;
		metronomeRef?.stop();
		tabBlockRef?.stopAudio();

		activeLevelNum = levelNum;
		ruleOfFive = 0;
		const nextLevel = data.drill.levels[levelNum - 1];
		bpm = nextLevel.startBpm;
		subdivision = nextLevel.defaultSubdivision;
	}

	function handleLevelKeydown(event: KeyboardEvent, current: 1 | 2 | 3) {
		const order: Array<1 | 2 | 3> = [1, 2, 3];
		const idx = order.indexOf(current);
		let nextIdx = -1;
		if (event.key === 'ArrowRight') nextIdx = (idx + 1) % order.length;
		else if (event.key === 'ArrowLeft') nextIdx = (idx - 1 + order.length) % order.length;
		else if (event.key === 'Home') nextIdx = 0;
		else if (event.key === 'End') nextIdx = order.length - 1;
		if (nextIdx < 0) return;

		event.preventDefault();
		const nextLvl = order[nextIdx];
		selectLevel(nextLvl);
		queueMicrotask(() => document.getElementById(`level-tab-${nextLvl}`)?.focus());
	}

	function handleGuideTabKeydown(event: KeyboardEvent, current: 'steps' | 'diag') {
		if (event.key === 'ArrowRight' || event.key === 'ArrowLeft' || event.key === 'Home' || event.key === 'End') {
			event.preventDefault();
			const next =
				event.key === 'Home' ? 'steps' : event.key === 'End' ? 'diag' : current === 'steps' ? 'diag' : 'steps';
			guideTab = next;
			queueMicrotask(() => document.getElementById(`guide-tab-${next}`)?.focus());
		}
	}

	function toggleRuleRep(repNum: number) {
		ruleOfFive = ruleOfFive === repNum ? repNum - 1 : repNum;
	}

	function showToast(item: Omit<ToastItem, 'id'>) {
		const id = crypto.randomUUID();
		toast = { id, ...item };
		if (item.tone !== 'error') {
			setTimeout(() => {
				if (toast?.id === id) toast = null;
			}, 2800);
		}
	}

	async function handleStatusChange(next: ProgressStatus) {
		if (!itemKey) return;

		if (data.isPreviewMode) {
			previewStore.upsertProgress({ item_key: itemKey, status: next });
			showToast({ message: 'Status latihan disimpan (lokal).', tone: 'success' });
			return;
		}

		const prev = serverProgress;
		savingStatus = true;
		serverProgress = {
			item_key: itemKey,
			status: next,
			best_bpm: prev?.best_bpm ?? null,
			notes,
			last_practiced_at: new Date().toISOString()
		};

		try {
			const res = await fetch('/api/progress', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ item_key: itemKey, status: next })
			});

			if (res.status === 401) {
				savePracticeDraft(itemKey, { notes, bpm });
				window.location.href = `/login?next=${encodeURIComponent(window.location.pathname)}`;
				return;
			}
			if (!res.ok) throw new Error('Gagal memperbarui status.');

			const payload = (await res.json()) as { progress: ItemProgressRecord };
			serverProgress = payload.progress;
			showToast({ message: 'Status latihan diperbarui.', tone: 'success' });
		} catch {
			serverProgress = prev;
			showToast({
				message: 'Gagal memperbarui status. Cek koneksi internet.',
				tone: 'error',
				retryLabel: 'Coba Lagi',
				onRetry: () => {
					toast = null;
					void handleStatusChange(next);
				}
			});
		} finally {
			savingStatus = false;
		}
	}

	async function handleSaveNotes() {
		if (!itemKey) return;

		if (data.isPreviewMode) {
			previewStore.upsertProgress({ item_key: itemKey, notes });
			clearPracticeDraft(itemKey);
			draftRestored = false;
			showToast({ message: 'Catatan pribadi disimpan (lokal).', tone: 'success' });
			return;
		}

		const prev = serverProgress;
		savingNotes = true;

		try {
			const res = await fetch('/api/progress', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ item_key: itemKey, notes })
			});

			if (res.status === 401) {
				savePracticeDraft(itemKey, { notes, bpm });
				showToast({
					message: 'Sesi habis. Draft catatan diamankan, mengalihkan ke login...',
					tone: 'info'
				});
				setTimeout(() => {
					window.location.href = `/login?next=${encodeURIComponent(window.location.pathname)}`;
				}, 900);
				return;
			}

			if (!res.ok) throw new Error('Gagal menyimpan catatan.');

			const payload = (await res.json()) as { progress: ItemProgressRecord };
			serverProgress = payload.progress;
			clearPracticeDraft(itemKey);
			draftRestored = false;
			showToast({ message: 'Catatan pribadi tersimpan.', tone: 'success' });
		} catch {
			serverProgress = prev;
			savePracticeDraft(itemKey, { notes, bpm });
			showToast({
				message: 'Gagal menyimpan catatan. Teks tetap aman di layar.',
				tone: 'error',
				retryLabel: 'Coba Lagi',
				onRetry: () => {
					toast = null;
					void handleSaveNotes();
				}
			});
		} finally {
			savingNotes = false;
		}
	}

	async function handleLogBpm(logBpm: number, durationSec: number) {
		if (!itemKey) return;

		if (data.isPreviewMode) {
			const prevBest = bestBpm ?? 0;
			const res = previewStore.addLog({
				item_key: itemKey,
				bpm: logBpm,
				duration_sec: durationSec
			});
			clearPracticeDraft(itemKey);
			draftRestored = false;
			showToast({
				message:
					res.progress.best_bpm === logBpm && logBpm > prevBest
						? `Rekor baru! ${logBpm} BPM tersimpan (lokal).`
						: `Log ${logBpm} BPM tersimpan (lokal).`,
				tone: 'success'
			});
			return;
		}

		const prevProgress = serverProgress;
		const prevLogs = serverLogs;
		const wasHigher = logBpm > (prevProgress?.best_bpm ?? 0);

		savingLog = true;
		const optimisticProgress: ItemProgressRecord = {
			item_key: itemKey,
			status: resolvePostLogStatus(prevProgress?.status),
			best_bpm: computeNextBestBpm(prevProgress?.best_bpm, logBpm),
			notes,
			last_practiced_at: new Date().toISOString()
		};
		serverProgress = optimisticProgress;

		try {
			const res = await fetch('/api/logs', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					item_key: itemKey,
					bpm: logBpm,
					duration_sec: durationSec
				})
			});

			if (res.status === 401) {
				savePracticeDraft(itemKey, { notes, bpm: logBpm });
				window.location.href = `/login?next=${encodeURIComponent(window.location.pathname)}`;
				return;
			}
			if (!res.ok) throw new Error('Gagal menyimpan log BPM.');

			const payload = (await res.json()) as {
				log: PracticeLogRecord;
				progress: ItemProgressRecord;
			};
			serverProgress = payload.progress;
			serverLogs = [payload.log, ...prevLogs].slice(0, 16);
			clearPracticeDraft(itemKey);
			draftRestored = false;
			showToast({
				message: wasHigher
					? `Rekor baru! ${logBpm} BPM tersimpan.`
					: `Log ${logBpm} BPM tersimpan.`,
				tone: 'success'
			});
		} catch {
			serverProgress = prevProgress;
			serverLogs = prevLogs;
			showToast({
				message: 'Gagal menyimpan log BPM. Periksa koneksi internet.',
				tone: 'error',
				retryLabel: 'Coba Lagi',
				onRetry: () => {
					toast = null;
					void handleLogBpm(logBpm, durationSec);
				}
			});
		} finally {
			savingLog = false;
		}
	}
</script>

<svelte:head>
	<title>{pageTitle} | FretForge</title>
</svelte:head>

{#if data.mode === 'custom' && !customItem}
	<div class="console-panel mx-auto max-w-lg p-8 text-center">
		<h1 class="font-display text-lg font-bold text-[#F3EFE8]">Item Custom Tidak Ditemukan</h1>
		<p class="mt-2 text-sm text-[#C2B9AC]">
			Latihan atau lagu ini tidak ditemukan atau sudah dihapus dari browser dan akunmu.
		</p>
		<a
			href="/custom"
			class="mt-5 inline-flex min-h-[44px] items-center rounded-[4px] bg-[#E5A024] px-5 text-sm font-bold text-[#14110C] transition-colors hover:bg-[#F0B23E]"
		>
			Kembali ke Daftar Custom
		</a>
	</div>
{:else}
	<div class="space-y-5 pb-28 lg:pb-12">
		<!-- Top Header Strip -->
		<div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
			<div class="min-w-0">
				<nav class="flex flex-wrap items-center gap-1.5 text-xs text-[#A69D90]" aria-label="Breadcrumb">
					<a href="/" class="hover:text-[#F0B23E]">Roadmap</a>
					<span aria-hidden="true">/</span>
					{#if linkedChapter}
						<a href="/bab/{linkedChapter.slug}" class="hover:text-[#F0B23E]">
							Bab {linkedChapter.number}: {linkedChapter.shortTitle}
						</a>
						<span aria-hidden="true">/</span>
					{:else if data.mode === 'custom'}
						<a href="/custom" class="hover:text-[#F0B23E]">Custom</a>
						<span aria-hidden="true">/</span>
					{/if}
					<span class="truncate font-medium text-[#F3EFE8]">{pageTitle}</span>
				</nav>
				<h1
					class="mt-1.5 font-display text-[clamp(1.4rem,2.4vw,1.9rem)] leading-tight font-extrabold tracking-tight text-[#F3EFE8]"
				>
					{pageTitle}
				</h1>
				{#if data.drill && activeLevel}
					<p class="mt-1 text-xs text-[#A69D90]">
						Sumber: {data.drill.sourceCredit} · Level {activeLevel.level}: {activeLevel.startBpm}-{activeLevel.targetBpm} BPM
					</p>
				{/if}
			</div>

			<div class="flex shrink-0 flex-wrap items-center gap-2.5">
				<span
					class="tag-plate inline-flex min-h-[44px] items-center border px-3 font-mono text-xs font-semibold {tuning ===
					'Drop D'
						? 'border-[#E5A024] bg-[#261E11] text-[#F5C463]'
						: 'border-[#786F64] bg-[#1A1815] text-[#C2B9AC]'}"
				>
					{tuning === 'Drop D' ? 'Drop D (D A D G B E)' : tuning === 'E Standard' ? 'E Standard' : tuning}
				</span>

				<div
					class="console-well inline-flex max-w-full flex-wrap items-center gap-1 p-1"
					role="group"
					aria-label="Status latihan"
				>
					{#each [
						{ value: 'todo', label: 'Belum' },
						{ value: 'in_progress', label: 'Sedang Dilatih' },
						{ value: 'mastered', label: 'Selesai' }
					] as opt (opt.value)}
						<button
							type="button"
							disabled={savingStatus}
							aria-pressed={status === opt.value}
							onclick={() => handleStatusChange(opt.value as ProgressStatus)}
							class="inline-flex min-h-[44px] items-center rounded-[4px] border px-3 text-xs font-semibold transition-colors disabled:opacity-60 {status ===
							opt.value
								? opt.value === 'mastered'
									? 'border-[#22C55E] bg-[#22C55E] font-bold text-[#052E16]'
									: opt.value === 'in_progress'
										? 'border-[#E5A024] bg-[#E5A024] font-bold text-[#14110C]'
										: 'border-[#786F64] bg-[#23201C] font-bold text-[#F3EFE8]'
								: 'border-transparent bg-transparent text-[#C2B9AC] hover:bg-[#1A1815] hover:text-[#F3EFE8]'}"
						>
							{opt.label}{status === opt.value && opt.value === 'mastered' ? ' ✓' : ''}
						</button>
					{/each}
				</div>
			</div>
		</div>

		<!-- 3-Level Switch Rail -->
		{#if data.drill}
			<div
				class="grid gap-2 sm:grid-cols-3"
				role="tablist"
				aria-label="Pilih level progresi drill"
			>
				{#each data.drill.levels as lvl (lvl.level)}
					<button
						type="button"
						role="tab"
						id="level-tab-{lvl.level}"
						aria-selected={activeLevelNum === lvl.level}
						tabindex={activeLevelNum === lvl.level ? 0 : -1}
						onclick={() => selectLevel(lvl.level)}
						onkeydown={(e) => handleLevelKeydown(e, lvl.level)}
						class="flex min-h-[56px] flex-col items-start justify-center rounded-[4px] border px-3.5 py-2.5 text-left transition-colors {activeLevelNum ===
						lvl.level
							? 'border-[#E5A024] border-t-2 bg-[#23201C] text-[#F3EFE8]'
							: 'border-[#786F64] bg-[#1A1815] text-[#C2B9AC] hover:bg-[#23201C] hover:text-[#F3EFE8]'}"
					>
						<div class="flex w-full items-center justify-between gap-2 font-mono text-[11px]">
							<span class="font-bold {activeLevelNum === lvl.level ? 'text-[#F0B23E]' : 'text-[#A69D90]'}">
								LV 0{lvl.level}
							</span>
							<span class="text-[#A69D90] tabular-nums">
								{lvl.startBpm}-{lvl.targetBpm} BPM
							</span>
						</div>
						<span class="mt-0.5 line-clamp-1 text-xs font-semibold text-[#F3EFE8]">
							{lvl.title}
						</span>
					</button>
				{/each}
			</div>
		{/if}

		{#if draftRestored}
			<div class="rounded-[4px] border border-[#E5A024] bg-[#261E11] px-4 py-2.5 text-xs text-[#F3EFE8]">
				<span class="font-bold text-[#F5C463]">Draft dipulihkan: </span>
				Catatan dan BPM sebelumnya tersedia kembali. Klik Simpan Catatan atau Simpan Log BPM untuk menyimpan.
			</div>
		{/if}

		<!-- Instrument-First Split Workbench -->
		<div class="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
			<!-- Left Main Column -->
			<div class="min-w-0 space-y-5">
				{#if data.drill && activeLevel}
					<FretboardSVG config={activeLevel.fretboard} />

					<TabBlock
						bind:this={tabBlockRef}
						tab={activeLevel.tab}
						timeSignature={data.drill.timeSignature}
						bpmLabel="{bpm} BPM"
						title="Tablatur · Level {activeLevel.level}"
						tuning={data.drill.tuning}
						audioNotes={activeLevel.audioNotes}
						loopBeats={activeLevel.loopBeats}
						baseBpm={bpm}
						onAudioStart={() => metronomeRef?.stop()}
					/>

					<!-- 2-Tab Guide & Diagnostics Card -->
					<section class="console-panel p-4 sm:p-5">
						<div
							class="console-well mb-4 grid grid-cols-2 gap-1 p-1"
							role="tablist"
							aria-label="Panduan dan diagnosa drill"
						>
							<button
								type="button"
								role="tab"
								id="guide-tab-steps"
								aria-selected={guideTab === 'steps'}
								aria-controls="guide-panel-steps"
								tabindex={guideTab === 'steps' ? 0 : -1}
								onclick={() => (guideTab = 'steps')}
								onkeydown={(e) => handleGuideTabKeydown(e, 'steps')}
								class="min-h-[44px] rounded-[4px] px-3 text-xs font-semibold transition-colors {guideTab ===
								'steps'
									? 'bg-[#23201C] font-bold text-[#F0B23E]'
									: 'text-[#C2B9AC] hover:text-[#F3EFE8]'}"
							>
								Cara Main
							</button>
							<button
								type="button"
								role="tab"
								id="guide-tab-diag"
								aria-selected={guideTab === 'diag'}
								aria-controls="guide-panel-diag"
								tabindex={guideTab === 'diag' ? 0 : -1}
								onclick={() => (guideTab = 'diag')}
								onkeydown={(e) => handleGuideTabKeydown(e, 'diag')}
								class="min-h-[44px] rounded-[4px] px-3 text-xs font-semibold transition-colors {guideTab ===
								'diag'
									? 'bg-[#23201C] font-bold text-[#FCA5A5]'
									: 'text-[#C2B9AC] hover:text-[#F3EFE8]'}"
							>
								Diagnosa ({data.drill.diagnostics.length})
							</button>
						</div>

						{#if guideTab === 'steps'}
							<div id="guide-panel-steps" role="tabpanel" aria-labelledby="guide-tab-steps">
								<p class="text-xs leading-relaxed text-[#C2B9AC]">{data.drill.whyItMatters}</p>
								<ol class="mt-3.5 space-y-2.5 text-sm leading-relaxed text-[#F3EFE8]">
									{#each data.drill.stepByStep as step, i (i)}
										<li class="flex items-start gap-3">
											<span class="shrink-0 pt-0.5 font-mono text-xs font-bold text-[#F0B23E] tabular-nums">
												0{i + 1}
											</span>
											<span>{step}</span>
										</li>
									{/each}
								</ol>
								<div class="mt-4 rounded-[4px] bg-[#261E11] px-3.5 py-2.5 text-xs leading-relaxed text-[#F3EFE8]">
									<span class="font-bold text-[#F5C463]">Tip Level {activeLevel.level}: </span>
									<span>{activeLevel.tip}</span>
								</div>
							</div>
						{:else}
							<div
								id="guide-panel-diag"
								role="tabpanel"
								aria-labelledby="guide-tab-diag"
								class="divide-y divide-[#2D2924]"
							>
								{#each data.drill.diagnostics as diag, i (i)}
									<div class="py-3.5 first:pt-1 last:pb-0 text-xs leading-relaxed">
										<p class="font-semibold text-[#FCA5A5]">Gejala: {diag.symptom}</p>
										<p class="mt-1 text-[#C2B9AC]">
											<span class="font-semibold text-[#F3EFE8]">Penyebab:</span>
											{diag.cause}
										</p>
										<p class="mt-1 text-[#34D399]">
											<span class="font-semibold">Perbaikan:</span>
											{diag.fix}
										</p>
									</div>
								{/each}
							</div>
						{/if}
					</section>
				{:else if customItem}
					{#if customYtId}
						<YouTubeEmbedCard
							title={customItem.title}
							artist={customItem.artist}
							tuning={customItem.tuning}
							focusTag={customItem.kind === 'song'
								? 'Video Referensi Lagu Custom'
								: 'Video Referensi Drill Custom'}
							youtubeId={customYtId}
						/>
					{/if}

					{#if customItem.tab_text.trim()}
						<TabBlock
							bind:this={tabBlockRef}
							tab={customItem.tab_text}
							timeSignature="4/4"
							bpmLabel="{bpm} BPM"
							title="Catatan Tablatur"
							tuning={audioTuning}
						/>
					{:else}
						<section class="console-panel p-5 text-sm leading-relaxed text-[#C2B9AC]">
							Belum ada tab yang ditempelkan. Kamu tetap bisa memakai metronom, mencatat target BPM, dan menyimpan catatan pribadi di panel bawah.
						</section>
					{/if}
				{/if}

				<!-- Mobile Rule of 5 & Sparkline -->
				<section class="console-panel space-y-5 p-4 lg:hidden">
					<div>
						<div class="mb-2.5 flex items-center justify-between gap-2">
							<h2 class="font-display text-sm font-bold text-[#F3EFE8]">
								Rule of 5 Repetisi Bersih
							</h2>
							<button
								type="button"
								onclick={() => (ruleOfFive = 0)}
								class="control-border min-h-[44px] bg-[#141210] px-3 text-xs font-semibold text-[#C2B9AC] hover:text-[#F3EFE8]"
							>
								Reset
							</button>
						</div>
						<div class="grid grid-cols-5 gap-2">
							{#each [1, 2, 3, 4, 5] as rep (rep)}
								<button
									type="button"
									aria-label="Repetisi bersih ke-{rep}"
									aria-pressed={ruleOfFive >= rep}
									onclick={() => toggleRuleRep(rep)}
									class="min-h-[44px] rounded-[4px] border font-mono text-sm font-bold tabular-nums transition-colors {ruleOfFive >=
									rep
										? 'border-[#22C55E] bg-[#22C55E] text-[#052E16]'
										: 'border-[#786F64] bg-[#141210] text-[#F3EFE8] hover:bg-[#23201C]'}"
								>
									{rep}
								</button>
							{/each}
						</div>
						{#if ruleOfFive === 5}
							<p class="mt-2.5 rounded-[4px] border border-[#22C55E] bg-[#11241C] px-3 py-2 text-xs font-semibold text-[#6EE7B7]">
								5/5 bersih. Siap naik +5 BPM, pindah level, atau simpan log sekarang.
							</p>
						{/if}
					</div>

					<div class="border-t border-[#2D2924] pt-4">
						<div class="mb-2 flex items-center justify-between gap-2 text-xs">
							<span class="font-semibold text-[#F3EFE8]">Target & Log BPM</span>
							<span class="font-mono font-semibold text-[#34D399] tabular-nums">
								PB: {bestBpm ?? '-'}{targetBpm ? ` / ${targetBpm} BPM` : ' BPM'}
							</span>
						</div>
						{#if targetBpm}
							<div class="mb-3 h-1.5 overflow-hidden bg-[#2D2924]" aria-hidden="true">
								<div
									class="h-full bg-[#22C55E] transition-all duration-300"
									style="width: {pbPercent}%"
								></div>
							</div>
						{/if}
						<BpmSparkline logs={activeLogs} {targetBpm} />
					</div>
				</section>

				<!-- Personal Notes -->
				<section class="console-panel p-4 sm:p-5">
					<div class="mb-2.5 flex flex-wrap items-center justify-between gap-2">
						<label for="practice-notes" class="font-display text-sm font-bold text-[#F3EFE8]">
							Catatan Pribadi
						</label>
						<button
							type="button"
							disabled={savingNotes}
							onclick={handleSaveNotes}
							class="control-border inline-flex min-h-[44px] items-center bg-[#141210] px-3.5 text-xs font-semibold text-[#F0B23E] transition-colors hover:bg-[#23201C] disabled:opacity-60"
						>
							{savingNotes ? 'Menyimpan...' : 'Simpan Catatan'}
						</button>
					</div>
					<textarea
						id="practice-notes"
						bind:value={notes}
						rows="3"
						placeholder="Contoh: Pastikan pergelangan tangan rileks di 125 BPM sebelum naik ke 130 BPM."
						class="control-border w-full resize-y bg-[#141210] p-3 text-sm text-[#F3EFE8] placeholder-[#A69D90]"
					></textarea>
				</section>
			</div>

			<!-- Right Sticky Column (Desktop) -->
			<aside class="min-w-0 space-y-4 lg:sticky lg:top-20">
				<PrecisionMetronome
					bind:this={metronomeRef}
					bind:bpm
					bind:subdivision
					maxRampBpm={targetBpm ? Math.max(targetBpm + 20, 200) : 220}
					saving={savingLog}
					onBpmChange={(next) => (bpm = next)}
					onSubdivisionChange={(next) => (subdivision = next)}
					onLogBpm={handleLogBpm}
					onStart={() => tabBlockRef?.stopAudio()}
				/>

				<!-- Desktop Rule of 5 Counter -->
				<section class="console-panel hidden p-5 lg:block">
					<div class="mb-3 flex items-center justify-between gap-2">
						<div>
							<h2 class="font-display text-sm font-bold text-[#F3EFE8]">Rule of 5</h2>
							<p class="text-[11px] text-[#A69D90]">5 repetisi bersih berturut-turut</p>
						</div>
						<button
							type="button"
							onclick={() => (ruleOfFive = 0)}
							class="control-border min-h-[44px] bg-[#141210] px-3 text-xs font-semibold text-[#C2B9AC] transition-colors hover:bg-[#23201C] hover:text-[#F3EFE8]"
						>
							Reset
						</button>
					</div>

					<div class="grid grid-cols-5 gap-1.5">
						{#each [1, 2, 3, 4, 5] as rep (rep)}
							<button
								type="button"
								onclick={() => toggleRuleRep(rep)}
								aria-label="Repetisi bersih ke-{rep}"
								aria-pressed={ruleOfFive >= rep}
								class="min-h-[44px] rounded-[4px] border font-mono text-sm font-bold tabular-nums transition-colors {ruleOfFive >=
								rep
									? 'border-[#22C55E] bg-[#22C55E] text-[#052E16]'
									: 'border-[#786F64] bg-[#141210] text-[#F3EFE8] hover:bg-[#23201C]'}"
							>
								{rep}
							</button>
						{/each}
					</div>

					{#if ruleOfFive === 5}
						<p class="mt-3 rounded-[4px] border border-[#22C55E] bg-[#11241C] px-3 py-2 text-center text-xs font-semibold text-[#6EE7B7]">
							Lulus 5/5. Siap naik tempo atau ke Level berikutnya.
						</p>
					{/if}
				</section>

				<!-- Desktop Target & Log BPM -->
				<section class="console-panel hidden p-5 lg:block">
					<h2 class="font-display text-sm font-bold text-[#F3EFE8]">Target & Log BPM</h2>

					<div class="mt-3 flex items-baseline justify-between gap-2 text-xs tabular-nums">
						<span class="text-[#C2B9AC]">
							Personal Best:
							<strong class="font-mono text-[#F3EFE8]">
								{bestBpm ? `${bestBpm} BPM` : '-'}
							</strong>
						</span>
						{#if targetBpm}
							<span class="text-[#C2B9AC]">
								Target: <strong class="font-mono text-[#F0B23E]">{targetBpm} BPM</strong>
							</span>
						{/if}
					</div>

					{#if targetBpm}
						<div class="mt-2 h-1.5 overflow-hidden bg-[#2D2924]" aria-hidden="true">
							<div
								class="h-full bg-[#22C55E] transition-all duration-300"
								style="width: {pbPercent}%"
							></div>
						</div>
					{/if}

					<div class="mt-4">
						<BpmSparkline logs={activeLogs} {targetBpm} />
					</div>

					<button
						type="button"
						disabled={savingLog}
						onclick={() => handleLogBpm(bpm, 0)}
						class="mt-4 flex min-h-[46px] w-full items-center justify-center rounded-[4px] bg-[#22C55E] px-4 text-sm font-bold text-[#052E16] transition-colors hover:bg-[#34D399] active:bg-[#16A34A] disabled:opacity-60"
					>
						{savingLog ? 'Menyimpan...' : `Simpan Log ${bpm} BPM`}
					</button>
				</section>
			</aside>
		</div>
	</div>
{/if}

<Toast {toast} onDismiss={() => (toast = null)} />
