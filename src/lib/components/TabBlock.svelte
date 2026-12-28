<script lang="ts">
	import { clampBpm } from '$lib/audio/metronomeMath';
	import { PatternSynthEngine } from '$lib/audio/patternSynth';
	import type { AudioPatternNote } from '$lib/curriculum/types';
	import type { TuningId } from '$lib/guitar/fretboard';
	import { onDestroy, onMount } from 'svelte';

	interface Props {
		tab: string;
		timeSignature?: string;
		bpmLabel?: string;
		title?: string;
		tuning?: TuningId;
		audioNotes?: AudioPatternNote[];
		loopBeats?: number;
		baseBpm?: number;
		onAudioStart?: () => void;
	}

	let {
		tab,
		timeSignature = '4/4',
		bpmLabel = '',
		title = 'Tablatur',
		tuning = 'E Standard',
		audioNotes = [],
		loopBeats = 4,
		baseBpm = 100,
		onAudioStart
	}: Props = $props();

	let largeText = $state(false);
	let copied = $state(false);
	let isPlayingAudio = $state(false);
	let speedMultiplier = $state<0.6 | 0.8 | 1>(1);
	let activeBeat = $state(-1);

	let synth: PatternSynthEngine | null = null;

	const LEGEND = [
		{ code: 'PM', label: 'Palm Mute' },
		{ code: 'h', label: 'Hammer-on' },
		{ code: 'p', label: 'Pull-off' },
		{ code: 'b', label: 'Bend' },
		{ code: '/', label: 'Slide' },
		{ code: '~', label: 'Vibrato' },
		{ code: 'x', label: 'Mute' }
	];

	const SPEED_OPTIONS: Array<{ value: 0.6 | 0.8 | 1; label: string }> = [
		{ value: 0.6, label: '60%' },
		{ value: 0.8, label: '80%' },
		{ value: 1, label: '100%' }
	];

	let effectiveBpm = $derived(clampBpm(Math.round((baseBpm || 100) * speedMultiplier)));
	let hasAudio = $derived(audioNotes.length > 0);
	let beatSlots = $derived(Array.from({ length: Math.max(1, Math.ceil(loopBeats)) }, (_, i) => i));

	let tabLines = $derived(
		tab.split('\n').map((line, idx) => ({
			idx,
			text: line || ' ',
			className:
				line.includes('P.M.') || line.includes('P.H.')
					? 'text-[#F0B23E]'
					: /^\s*[eBGDAE]\s*\|/.test(line)
						? 'text-[#F3EFE8]'
						: 'text-[#A69D90]'
		}))
	);

	export function stopAudio(): void {
		if (synth && isPlayingAudio) {
			synth.stop();
		}
		activeBeat = -1;
	}

	$effect(() => {
		const t = tuning;
		const notes = audioNotes;
		const lb = loopBeats;
		if (synth) {
			synth.setPattern(t, notes, lb);
		}
	});

	$effect(() => {
		const bpm = effectiveBpm;
		if (synth) {
			synth.setBpm(bpm);
		}
	});

	async function toggleAudioPreview() {
		if (!synth || !hasAudio) return;
		if (isPlayingAudio) {
			synth.stop();
			activeBeat = -1;
		} else {
			onAudioStart?.();
			synth.setPattern(tuning, audioNotes, loopBeats);
			synth.setBpm(effectiveBpm);
			await synth.start();
		}
	}

	async function copyTab() {
		try {
			await navigator.clipboard.writeText(tab);
			copied = true;
			setTimeout(() => (copied = false), 1800);
		} catch {
			// Ignore clipboard permission errors
		}
	}

	function handleVisibilityChange() {
		if (document.hidden && isPlayingAudio) {
			synth?.stop();
			activeBeat = -1;
		}
	}

	onMount(() => {
		synth = new PatternSynthEngine({
			onBeat: (beatIdx) => {
				activeBeat = beatIdx;
			},
			onRunningChange: (running) => {
				isPlayingAudio = running;
				if (!running) activeBeat = -1;
			}
		});
		synth.setPattern(tuning, audioNotes, loopBeats);
		synth.setBpm(effectiveBpm);
		document.addEventListener('visibilitychange', handleVisibilityChange);
	});

	onDestroy(() => {
		if (typeof document !== 'undefined') {
			document.removeEventListener('visibilitychange', handleVisibilityChange);
		}
		synth?.destroy();
		synth = null;
	});
</script>

<section class="console-panel min-w-0 p-4 sm:p-5">
	<div class="mb-3 flex flex-wrap items-center justify-between gap-2.5">
		<div class="flex flex-wrap items-center gap-2.5">
			<h2 class="font-display text-sm font-bold text-[#F3EFE8]">{title}</h2>
			<span
				class="tag-plate border border-[#2D2924] bg-[#141210] px-2 py-0.5 font-mono text-[11px] font-medium text-[#C2B9AC] tabular-nums"
			>
				{timeSignature}{bpmLabel ? ` · ${bpmLabel}` : ''}
			</span>
		</div>

		<div class="flex items-center gap-2">
			<button
				type="button"
				onclick={() => (largeText = !largeText)}
				aria-pressed={largeText}
				class="control-border inline-flex min-h-[44px] items-center bg-[#141210] px-3 text-xs font-semibold text-[#F3EFE8] transition-colors hover:bg-[#23201C] active:bg-[#2A2621]"
			>
				{largeText ? 'Teks: Besar' : 'Teks: Normal'}
			</button>
			<button
				type="button"
				onclick={copyTab}
				class="control-border inline-flex min-h-[44px] items-center bg-[#141210] px-3 text-xs font-semibold transition-colors hover:bg-[#23201C] active:bg-[#2A2621] {copied
					? 'border-[#22C55E] text-[#34D399]'
					: 'text-[#F3EFE8]'}"
			>
				{copied ? 'Disalin ✓' : 'Salin'}
			</button>
		</div>
	</div>

	{#if hasAudio}
		<div class="console-well mb-3 flex flex-wrap items-center justify-between gap-3 px-3 py-2.5">
			<div class="flex flex-wrap items-center gap-2">
				<button
					type="button"
					onclick={toggleAudioPreview}
					class="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border px-3.5 text-xs font-bold transition-colors {isPlayingAudio
						? 'border-[#E5A024] bg-[#E5A024] text-[#14110C] hover:bg-[#F0B23E]'
						: 'border-[#786F64] bg-[#1A1815] text-[#F3EFE8] hover:border-[#9E9588] hover:bg-[#23201C]'}"
				>
					{#if isPlayingAudio}
						<svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
							<path d="M6 6h12v12H6V6Z" />
						</svg>
						<span>Stop Contoh</span>
					{:else}
						<svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
							<path d="M8 5.14v14l11-7-11-7Z" />
						</svg>
						<span>Dengar Contoh</span>
					{/if}
				</button>

				<div
					class="inline-flex items-center gap-1"
					role="group"
					aria-label="Kecepatan audio preview"
				>
					{#each SPEED_OPTIONS as opt (opt.value)}
						<button
							type="button"
							aria-pressed={speedMultiplier === opt.value}
							onclick={() => (speedMultiplier = opt.value)}
							class="inline-flex min-h-[44px] min-w-[48px] items-center justify-center rounded-[4px] border px-2 font-mono text-xs font-semibold tabular-nums transition-colors {speedMultiplier ===
							opt.value
								? 'border-[#E5A024] bg-[#E5A024] text-[#14110C]'
								: 'border-[#786F64] bg-[#1A1815] text-[#C2B9AC] hover:border-[#9E9588] hover:text-[#F3EFE8]'}"
						>
							{opt.label}
						</button>
					{/each}
				</div>

				<span class="font-mono text-xs font-medium text-[#A69D90] tabular-nums">
					{effectiveBpm} BPM
				</span>
			</div>

			<div class="flex items-center gap-2" aria-label="Ketukan audio preview">
				{#each beatSlots as slot (slot)}
					<span
						class="h-2.5 w-2.5 rounded-full transition-colors {isPlayingAudio &&
						activeBeat === slot
							? slot === 0
								? 'bg-[#F0B23E]'
								: 'bg-[#F3EFE8]'
							: 'bg-[#2D2924]'}"
					></span>
				{/each}
			</div>
		</div>
	{/if}

	<div class="console-well overflow-x-auto px-4 py-3.5">
		<pre
			class="font-mono leading-relaxed whitespace-pre {largeText
				? 'text-[14px] sm:text-[15px]'
				: 'text-[12px] sm:text-[13px]'}"
		>{#each tabLines as line (line.idx)}<span class="block {line.className}">{line.text}</span>{/each}</pre>
	</div>

	<div class="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-[#2D2924] pt-3 text-xs text-[#C2B9AC]">
		{#each LEGEND as item (item.code)}
			<span class="inline-flex items-center gap-1.5">
				<span class="font-mono font-semibold text-[#F0B23E]">{item.code}</span>
				<span class="text-[#A69D90]">=</span>
				<span>{item.label}</span>
			</span>
		{/each}
	</div>
</section>
