<script lang="ts">
	import { MetronomeEngine } from '$lib/audio/metronomeEngine';
	import {
		calculateTapTempo,
		clampBpm,
		SUBDIVISION_OPTIONS,
		type Subdivision
	} from '$lib/audio/metronomeMath';
	import { onDestroy, onMount } from 'svelte';

	interface Props {
		bpm: number;
		subdivision: Subdivision;
		maxRampBpm?: number;
		saving?: boolean;
		onBpmChange: (bpm: number) => void;
		onSubdivisionChange: (sub: Subdivision) => void;
		onLogBpm: (bpm: number, durationSec: number) => void;
		onStart?: () => void;
	}

	let {
		bpm = $bindable(),
		subdivision = $bindable(),
		maxRampBpm = 220,
		saving = false,
		onBpmChange,
		onSubdivisionChange,
		onLogBpm,
		onStart
	}: Props = $props();

	let isRunning = $state(false);
	let activeBeat = $state(-1);
	let barCount = $state(0);
	let autoRamp = $state(false);
	let rampStep = $state(5);
	let rampEveryBars = $state(4);
	let tapTimestamps: number[] = [];

	let engine: MetronomeEngine | null = null;

	export function stop(): void {
		if (engine && isRunning) {
			engine.stop();
		}
		activeBeat = -1;
	}

	function syncEngine() {
		if (!engine) return;
		engine.setBpm(bpm);
		engine.setSubdivision(subdivision);
		engine.setAutoRamp({
			enabled: autoRamp,
			step: rampStep,
			everyBars: rampEveryBars,
			maxBpm: Math.max(bpm, maxRampBpm)
		});
	}

	$effect(() => {
		bpm;
		subdivision;
		autoRamp;
		rampStep;
		rampEveryBars;
		maxRampBpm;
		syncEngine();
	});

	async function togglePlay() {
		if (!engine) return;
		if (isRunning) {
			engine.stop();
			activeBeat = -1;
		} else {
			onStart?.();
			syncEngine();
			await engine.start();
		}
	}

	function adjustBpm(delta: number) {
		const next = clampBpm(bpm + delta);
		bpm = next;
		onBpmChange(next);
	}

	function selectSubdivision(next: Subdivision) {
		subdivision = next;
		onSubdivisionChange(next);
	}

	function cycleSubdivision() {
		const idx = SUBDIVISION_OPTIONS.findIndex((o) => o.id === subdivision);
		const next = SUBDIVISION_OPTIONS[(idx + 1) % SUBDIVISION_OPTIONS.length];
		selectSubdivision(next.id);
	}

	function handleTapTempo() {
		const now = performance.now();
		tapTimestamps = [...tapTimestamps.slice(-5), now];
		const computed = calculateTapTempo(tapTimestamps);
		if (computed !== null) {
			bpm = computed;
			onBpmChange(computed);
		}
	}

	function triggerLog() {
		const durationSec = engine?.getDurationSec() ?? 0;
		onLogBpm(bpm, durationSec);
		engine?.resetDuration();
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.code !== 'Space') return;
		const target = event.target as HTMLElement | null;
		const tag = target?.tagName?.toLowerCase();
		if (
			tag === 'input' ||
			tag === 'textarea' ||
			tag === 'select' ||
			tag === 'button' ||
			tag === 'a' ||
			target?.isContentEditable
		) {
			return;
		}
		event.preventDefault();
		void togglePlay();
	}

	function handleVisibilityChange() {
		if (document.hidden && isRunning) {
			engine?.stop();
			activeBeat = -1;
		}
	}

	onMount(() => {
		engine = new MetronomeEngine({
			onBeat: (beatIdx, currentBar) => {
				activeBeat = beatIdx;
				barCount = currentBar + 1;
			},
			onBpmChange: (nextBpm) => {
				bpm = nextBpm;
				onBpmChange(nextBpm);
			},
			onRunningChange: (running) => {
				isRunning = running;
				if (!running) activeBeat = -1;
			}
		});
		syncEngine();

		window.addEventListener('keydown', handleKeydown);
		document.addEventListener('visibilitychange', handleVisibilityChange);
	});

	onDestroy(() => {
		if (typeof window !== 'undefined') {
			window.removeEventListener('keydown', handleKeydown);
		}
		if (typeof document !== 'undefined') {
			document.removeEventListener('visibilitychange', handleVisibilityChange);
		}
		engine?.destroy();
		engine = null;
	});

	let activeSubLabel = $derived(
		SUBDIVISION_OPTIONS.find((opt) => opt.id === subdivision)?.label ?? subdivision
	);
</script>

<!-- Desktop Console Panel -->
<section class="console-panel hidden p-5 lg:block">
	<div class="mb-4 flex items-center justify-between gap-2">
		<h2 class="font-display text-sm font-bold text-[#F3EFE8]">Metronom Presisi</h2>
		{#if isRunning}
			<span class="font-mono text-xs font-semibold text-[#F0B23E] tabular-nums">Bar {barCount}</span>
		{:else}
			<span class="font-mono text-[11px] text-[#A69D90]">Web Audio</span>
		{/if}
	</div>

	<div class="console-well px-4 py-4 text-center">
		<div class="flex items-baseline justify-center gap-2">
			<span class="font-mono text-5xl font-bold tracking-tight text-[#F3EFE8] tabular-nums">
				{bpm}
			</span>
			<span class="font-mono text-sm font-semibold text-[#A69D90]">BPM</span>
		</div>

		<div class="mt-3.5 flex items-center justify-center gap-3" aria-label="Indikator ketukan">
			{#each [0, 1, 2, 3] as beat (beat)}
				<span
					class="h-3 w-3 rounded-full border transition-colors {isRunning && activeBeat === beat
						? beat === 0
							? 'border-[#F0B23E] bg-[#F0B23E]'
							: 'border-[#F3EFE8] bg-[#F3EFE8]'
						: 'border-[#3E3830] bg-[#1A1815]'}"
				></span>
			{/each}
		</div>
	</div>

	<button
		type="button"
		onclick={togglePlay}
		class="mt-4 flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-[4px] bg-[#E5A024] px-4 py-3 text-sm font-bold text-[#14110C] transition-colors hover:bg-[#F0B23E] active:bg-[#D18F1B]"
	>
		{#if isRunning}
			<svg class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
				<path d="M6 5h4v14H6V5Zm8 0h4v14h-4V5Z" />
			</svg>
			<span>Jeda</span>
		{:else}
			<svg class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
				<path d="M8 5.14v14l11-7-11-7Z" />
			</svg>
			<span>Putar</span>
		{/if}
		<kbd class="rounded-[3px] border border-[#14110C]/30 bg-[#14110C]/15 px-1.5 py-0.5 font-mono text-[11px] font-semibold">
			Space
		</kbd>
	</button>

	<!-- BPM step buttons + Tap Tempo -->
	<div class="mt-3 grid grid-cols-5 gap-1.5">
		{#each [-5, -1, 1, 5] as delta (delta)}
			<button
				type="button"
				onclick={() => adjustBpm(delta)}
				class="control-border min-h-[44px] bg-[#141210] font-mono text-xs font-semibold text-[#F3EFE8] tabular-nums transition-colors hover:bg-[#23201C] active:bg-[#2A2621]"
			>
				{delta > 0 ? `+${delta}` : delta}
			</button>
		{/each}
		<button
			type="button"
			onclick={handleTapTempo}
			class="control-border min-h-[44px] bg-[#141210] text-xs font-bold text-[#F0B23E] transition-colors hover:bg-[#23201C] active:bg-[#2A2621]"
		>
			Tap
		</button>
	</div>

	<!-- Subdivision control -->
	<div class="mt-3 grid grid-cols-5 gap-1" role="group" aria-label="Subdivisi ketukan">
		{#each SUBDIVISION_OPTIONS as opt (opt.id)}
			<button
				type="button"
				aria-pressed={subdivision === opt.id}
				onclick={() => selectSubdivision(opt.id)}
				title={opt.hint}
				class="min-h-[44px] rounded-[4px] border px-1 font-mono text-[11px] font-semibold transition-colors {subdivision ===
				opt.id
					? 'border-[#E5A024] bg-[#E5A024] text-[#14110C]'
					: 'border-[#786F64] bg-[#141210] text-[#C2B9AC] hover:border-[#9E9588] hover:text-[#F3EFE8]'}"
			>
				{opt.label}
			</button>
		{/each}
	</div>

	<!-- Auto-Ramp BPM -->
	<div class="mt-4 border-t border-[#2D2924] pt-4">
		<div class="flex items-center justify-between gap-3">
			<div>
				<p class="text-xs font-semibold text-[#F3EFE8]">Auto-Ramp BPM</p>
				<p class="text-[11px] text-[#A69D90] tabular-nums">
					+{rampStep} BPM tiap {rampEveryBars} bar (maks {Math.max(bpm, maxRampBpm)})
				</p>
			</div>
			<button
				type="button"
				role="switch"
				aria-checked={autoRamp}
				aria-label="Aktifkan Auto-Ramp BPM"
				onclick={() => (autoRamp = !autoRamp)}
				class="inline-flex min-h-[44px] min-w-[48px] shrink-0 items-center justify-end"
			>
				<span
					aria-hidden="true"
					class="inline-flex h-6 w-11 items-center rounded-[4px] border p-0.5 transition-colors {autoRamp
						? 'justify-end border-[#E5A024] bg-[#E5A024]'
						: 'justify-start border-[#786F64] bg-[#141210]'}"
				>
					<span
						class="h-4 w-4 rounded-[2px] {autoRamp ? 'bg-[#14110C]' : 'bg-[#C2B9AC]'}"
					></span>
				</span>
			</button>
		</div>

		{#if autoRamp}
			<div class="mt-3 grid grid-cols-2 gap-2.5">
				<div>
					<label for="ramp-step" class="mb-1 block text-[11px] font-medium text-[#C2B9AC]">
						Kenaikan
					</label>
					<select
						id="ramp-step"
						bind:value={rampStep}
						class="control-border min-h-[44px] w-full bg-[#141210] px-2.5 text-xs text-[#F3EFE8]"
					>
						<option value={2}>+2 BPM</option>
						<option value={5}>+5 BPM</option>
						<option value={10}>+10 BPM</option>
					</select>
				</div>
				<div>
					<label for="ramp-every" class="mb-1 block text-[11px] font-medium text-[#C2B9AC]">
						Tiap Bar
					</label>
					<select
						id="ramp-every"
						bind:value={rampEveryBars}
						class="control-border min-h-[44px] w-full bg-[#141210] px-2.5 text-xs text-[#F3EFE8]"
					>
						<option value={2}>2 bar</option>
						<option value={4}>4 bar</option>
						<option value={8}>8 bar</option>
					</select>
				</div>
			</div>
		{/if}
	</div>
</section>

<!-- Mobile Fixed Bottom Mini-Bar (solid matte surface, respects safe area) -->
<div
	class="fixed inset-x-0 bottom-0 z-40 border-t border-[#786F64] bg-[#1A1815] px-3 pt-2.5 lg:hidden"
	style="padding-bottom: max(0.625rem, env(safe-area-inset-bottom));"
>
	<div class="mx-auto flex max-w-xl items-center justify-between gap-2">
		<button
			type="button"
			onclick={togglePlay}
			aria-label={isRunning ? 'Jeda metronom' : 'Putar metronom'}
			class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E5A024] text-[#14110C] transition-colors hover:bg-[#F0B23E] active:bg-[#D18F1B]"
		>
			{#if isRunning}
				<svg class="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
					<path d="M6 5h4v14H6V5Zm8 0h4v14h-4V5Z" />
				</svg>
			{:else}
				<svg class="h-5 w-5 translate-x-0.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
					<path d="M8 5.14v14l11-7-11-7Z" />
				</svg>
			{/if}
		</button>

		<button
			type="button"
			onclick={() => adjustBpm(-5)}
			aria-label="Kurangi 5 BPM"
			class="control-border flex h-11 min-w-[44px] items-center justify-center bg-[#141210] font-mono text-xs font-bold text-[#F3EFE8] tabular-nums transition-colors hover:bg-[#23201C] active:bg-[#2A2621]"
		>
			-5
		</button>

		<button
			type="button"
			onclick={cycleSubdivision}
			aria-label="Tempo {bpm} BPM, ketuk untuk ganti subdivisi (saat ini {activeSubLabel})"
			class="flex min-h-[44px] min-w-[78px] flex-col items-center justify-center rounded-[4px] border border-[#2D2924] bg-[#141210] px-2 transition-colors hover:border-[#786F64]"
		>
			<span class="font-mono text-sm leading-tight font-bold text-[#F3EFE8] tabular-nums">
				{bpm} BPM
			</span>
			<span class="font-mono text-[10px] leading-tight font-semibold text-[#F0B23E]">
				{activeSubLabel}
			</span>
		</button>

		<button
			type="button"
			onclick={() => adjustBpm(5)}
			aria-label="Tambah 5 BPM"
			class="control-border flex h-11 min-w-[44px] items-center justify-center bg-[#141210] font-mono text-xs font-bold text-[#F3EFE8] tabular-nums transition-colors hover:bg-[#23201C] active:bg-[#2A2621]"
		>
			+5
		</button>

		<button
			type="button"
			disabled={saving}
			onclick={triggerLog}
			class="min-h-[44px] shrink-0 rounded-[4px] bg-[#22C55E] px-3 text-xs font-bold text-[#052E16] transition-colors hover:bg-[#34D399] active:bg-[#16A34A] disabled:opacity-60"
		>
			{saving ? 'Simpan...' : 'Log BPM'}
		</button>
	</div>
</div>
