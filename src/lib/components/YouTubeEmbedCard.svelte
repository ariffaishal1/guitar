<script lang="ts">
	import type { ProgressStatus, SongPracticeStage } from '$lib/curriculum/types';
	import { getStatusLabel } from '$lib/curriculum';
	import {
		getYouTubeEmbedUrl,
		getYouTubeThumbnailUrl,
		getYouTubeWatchUrl
	} from '$lib/youtube';

	interface Props {
		title: string;
		artist?: string | null;
		tuning: string;
		focusTag: string;
		youtubeId: string;
		tabUrl?: string | null;
		chordUrl?: string | null;
		studioHref?: string | null;
		status?: ProgressStatus;
		note?: string;
		isBonus?: boolean;
		whatToWatch?: string;
		practiceStages?: SongPracticeStage[];
		searchQuery?: string;
		onStatusChange?: (next: ProgressStatus) => void;
	}

	let {
		title,
		artist = null,
		tuning,
		focusTag,
		youtubeId,
		tabUrl = null,
		chordUrl = null,
		studioHref = null,
		status = 'todo',
		note,
		isBonus = false,
		whatToWatch,
		practiceStages,
		searchQuery,
		onStatusChange
	}: Props = $props();

	let loaded = $state(false);
	let showStages = $state(true);
	let thumbnailUrl = $derived(getYouTubeThumbnailUrl(youtubeId));
	let watchUrl = $derived(getYouTubeWatchUrl(youtubeId));
	let embedUrl = $derived(getYouTubeEmbedUrl(youtubeId));
	let searchUrl = $derived(
		searchQuery
			? `https://www.youtube.com/results?search_query=${encodeURIComponent(searchQuery)}`
			: null
	);
	let fullLabel = $derived(artist ? `${artist} - ${title}` : title);

	const STATUS_ORDER: ProgressStatus[] = ['todo', 'in_progress', 'mastered'];

	function cycleStatus() {
		if (!onStatusChange) return;
		const nextIdx = (STATUS_ORDER.indexOf(status) + 1) % STATUS_ORDER.length;
		onStatusChange(STATUS_ORDER[nextIdx]);
	}
</script>

<article class="console-panel flex flex-col p-4 sm:p-5">
	<div class="mb-3 flex items-start justify-between gap-3">
		<div class="min-w-0">
			<div class="flex flex-wrap items-center gap-2">
				{#if artist}
					<span class="text-xs font-medium text-[#A69D90]">{artist}</span>
				{/if}
				{#if isBonus}
					<span
						class="tag-plate border border-[#786F64] bg-[#141210] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#F0B23E]"
					>
						BONUS
					</span>
				{/if}
			</div>
			<h3 class="mt-0.5 font-display text-base font-bold text-[#F3EFE8]">{title}</h3>
			<p class="mt-0.5 text-xs text-[#C2B9AC]">{focusTag}</p>
		</div>

		<span
			class="tag-plate shrink-0 border px-2 py-0.5 font-mono text-[11px] font-semibold {tuning ===
			'Drop D'
				? 'border-[#E5A024] bg-[#261E11] text-[#F5C463]'
				: 'border-[#786F64] bg-[#141210] text-[#C2B9AC]'}"
		>
			{tuning}
		</span>
	</div>

	<!-- Click-to-load YouTube embed facade with reserved 16:9 dimensions -->
	<div class="relative aspect-video w-full overflow-hidden rounded-[4px] border border-[#2D2924] bg-[#141210]">
		{#if loaded}
			<iframe
				src={embedUrl}
				title={fullLabel}
				width="640"
				height="360"
				class="h-full w-full"
				allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
				allowfullscreen
				loading="lazy"
			></iframe>
		{:else}
			<button
				type="button"
				onclick={() => (loaded = true)}
				class="group relative block h-full w-full text-left"
				aria-label="Putar {fullLabel} di YouTube embed"
			>
				<img
					src={thumbnailUrl}
					alt="Thumbnail video {fullLabel}"
					width="640"
					height="360"
					class="h-full w-full object-cover opacity-85 transition-opacity group-hover:opacity-100"
					loading="lazy"
				/>
				<div
					class="absolute inset-0 bg-gradient-to-t from-[#11100E]/85 via-[#11100E]/25 to-transparent"
					aria-hidden="true"
				></div>
				<div class="absolute inset-0 flex items-center justify-center">
					<span
						class="flex h-12 w-16 items-center justify-center rounded-[4px] border border-[#F3EFE8] bg-[#141210]/90 text-[#F3EFE8] transition-colors group-hover:border-[#E5A024] group-hover:bg-[#E5A024] group-hover:text-[#14110C]"
					>
						<svg class="h-6 w-6 translate-x-0.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
							<path d="M8 5.14v14l11-7-11-7Z" />
						</svg>
					</span>
				</div>
				<span
					class="tag-plate absolute bottom-2.5 left-2.5 bg-[#11100E]/90 px-2.5 py-1 text-[11px] font-medium text-[#F3EFE8]"
				>
					Klik untuk muat video
				</span>
			</button>
		{/if}
	</div>

	{#if whatToWatch}
		<div class="mt-3 rounded-[4px] bg-[#261E11] px-3 py-2.5 text-xs leading-relaxed text-[#F3EFE8]">
			<span class="font-bold text-[#F5C463]">Fokus Tonton: </span>
			<span>{whatToWatch}</span>
		</div>
	{/if}

	{#if note}
		<p class="mt-2.5 text-xs leading-relaxed text-[#C2B9AC]">{note}</p>
	{/if}

	{#if practiceStages && practiceStages.length > 0}
		<div class="console-well mt-3 p-3">
			<div class="flex items-center justify-between gap-2">
				<span class="font-mono text-[11px] font-semibold text-[#C2B9AC]">
					Pecahan 3 Tahap Latihan
				</span>
				<button
					type="button"
					aria-expanded={showStages}
					onclick={() => (showStages = !showStages)}
					class="inline-flex min-h-[44px] items-center rounded-[4px] px-2 text-xs font-semibold text-[#F0B23E] hover:bg-[#23201C]"
				>
					{showStages ? 'Sembunyikan' : 'Tampilkan'}
				</button>
			</div>

			{#if showStages}
				<ol class="mt-1 divide-y divide-[#2D2924]">
					{#each practiceStages as st (st.stage)}
						<li class="flex items-start justify-between gap-3 py-2.5 first:pt-1 last:pb-0.5 text-xs">
							<div class="min-w-0">
								<span class="font-semibold text-[#F3EFE8]">{st.stage}. {st.title}</span>
								<p class="mt-0.5 text-[11px] leading-relaxed text-[#A69D90]">{st.focus}</p>
							</div>
							<span
								class="tag-plate shrink-0 border border-[#2D2924] bg-[#1A1815] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#F0B23E] tabular-nums"
							>
								{st.tempoHint}
							</span>
						</li>
					{/each}
				</ol>
			{/if}
		</div>
	{/if}

	<div class="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#2D2924] pt-3">
		<div class="flex flex-wrap items-center gap-2">
			{#if studioHref}
				<a
					href={studioHref}
					class="inline-flex min-h-[44px] items-center rounded-[4px] bg-[#E5A024] px-3.5 text-xs font-bold text-[#14110C] transition-colors hover:bg-[#F0B23E] active:bg-[#D18F1B]"
				>
					Buka Studio
				</a>
			{/if}

			<a
				href={watchUrl}
				target="_blank"
				rel="noopener noreferrer"
				class="control-border inline-flex min-h-[44px] items-center bg-[#141210] px-3 text-xs font-semibold text-[#F3EFE8] transition-colors hover:bg-[#23201C] active:bg-[#2A2621]"
			>
				Buka YouTube
			</a>

			{#if tabUrl}
				<a
					href={tabUrl}
					target="_blank"
					rel="noopener noreferrer"
					title="Cari tab gitar interaktif di Songsterr"
					class="control-border inline-flex min-h-[44px] items-center bg-[#141210] px-3 text-xs font-semibold text-[#C2B9AC] transition-colors hover:bg-[#23201C] hover:text-[#F3EFE8]"
				>
					Songsterr
				</a>
			{/if}

			{#if chordUrl}
				<a
					href={chordUrl}
					target="_blank"
					rel="noopener noreferrer"
					title="Cari chord dan tab di Ultimate Guitar"
					class="control-border inline-flex min-h-[44px] items-center bg-[#141210] px-3 text-xs font-semibold text-[#C2B9AC] transition-colors hover:bg-[#23201C] hover:text-[#F3EFE8]"
				>
					Ultimate Guitar
				</a>
			{/if}

			{#if searchUrl}
				<a
					href={searchUrl}
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex min-h-[44px] items-center rounded-[4px] px-2.5 text-xs font-medium text-[#A69D90] transition-colors hover:bg-[#23201C] hover:text-[#F0B23E]"
				>
					Cari Serupa
				</a>
			{/if}
		</div>

		{#if onStatusChange}
			<button
				type="button"
				onclick={cycleStatus}
				title="Klik untuk ubah status latihan lagu"
				class="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border px-3 text-xs font-semibold transition-colors {status ===
				'mastered'
					? 'border-[#22C55E] bg-[#11241C] text-[#6EE7B7] hover:bg-[#173126]'
					: status === 'in_progress'
						? 'border-[#E5A024] bg-[#261E11] text-[#F5C463] hover:bg-[#332716]'
						: 'border-[#786F64] bg-[#141210] text-[#C2B9AC] hover:border-[#9E9588] hover:text-[#F3EFE8]'}"
			>
				<span>{getStatusLabel(status)}{status === 'mastered' ? ' ✓' : status === 'in_progress' ? ' •' : ''}</span>
			</button>
		{/if}
	</div>
</article>
