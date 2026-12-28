<script lang="ts">
	import {
		getNoteAtFret,
		getTuningStrings,
		STANDARD_INLAY_FRETS,
		type FretboardConfig
	} from '$lib/guitar/fretboard';

	interface Props {
		config: FretboardConfig;
	}

	let { config }: Props = $props();

	let showFingers = $state(true);

	let strings = $derived(getTuningStrings(config.tuning));
	let minFret = $derived(Math.max(0, config.minFret));
	let maxFret = $derived(Math.max(minFret + 4, config.maxFret));
	let fretCount = $derived(maxFret - minFret + 1);

	const padLeft = 42;
	const padRight = 24;
	const padTop = 26;
	const padBottom = 34;
	const stringGap = 28;
	const fretWidth = 64;

	let svgWidth = $derived(padLeft + padRight + fretCount * fretWidth);
	let svgHeight = $derived(padTop + padBottom + stringGap * 5);

	function getStringY(stringNumber: number): number {
		return padTop + (stringNumber - 1) * stringGap;
	}

	function getFretCenterX(fret: number): number {
		const index = fret - minFret;
		return padLeft + index * fretWidth + fretWidth / 2;
	}

	function getFretLineX(fretIndex: number): number {
		return padLeft + fretIndex * fretWidth;
	}

	let inlayPositions = $derived(
		STANDARD_INLAY_FRETS.filter((f) => f >= minFret && f <= maxFret && f > 0).map((fret) => ({
			fret,
			cx: getFretCenterX(fret),
			isDouble: fret === 12 || fret === 24
		}))
	);
	let visibleFrets = $derived(
		Array.from({ length: fretCount }, (_, i) => ({
			fret: minFret + i,
			lineX: getFretLineX(i + 1),
			centerX: getFretCenterX(minFret + i)
		}))
	);
	let stringLines = $derived(
		strings.map((label, idx) => ({
			label,
			idx,
			y: getStringY(idx + 1),
			strokeWidth: 1.1 + idx * 0.42
		}))
	);
	let renderedMarkers = $derived(
		config.markers
			.filter((marker) => marker.fret >= minFret && marker.fret <= maxFret)
			.map((marker, idx) => {
				const note = getNoteAtFret(config.tuning, marker.string, marker.fret);
				const isMuted = marker.label === 'x';
				const text = isMuted
					? '✕'
					: marker.label
						? marker.label
						: showFingers && marker.finger
							? String(marker.finger)
							: note;
				return {
					key: `${marker.string}-${marker.fret}-${idx}`,
					cx: getFretCenterX(marker.fret),
					cy: getStringY(marker.string),
					string: marker.string,
					fret: marker.fret,
					isRoot: Boolean(marker.isRoot),
					isMuted,
					note,
					finger: marker.finger,
					text
				};
			})
	);
</script>

<section class="console-panel min-w-0 p-4 sm:p-5">
	<div class="mb-3 flex flex-wrap items-center justify-between gap-3">
		<div class="min-w-0">
			<h2 class="font-display text-sm font-bold text-[#F3EFE8]">Fretboard Interaktif</h2>
			{#if config.caption}
				<p class="mt-0.5 text-xs text-[#C2B9AC]">{config.caption}</p>
			{/if}
		</div>

		<button
			type="button"
			role="switch"
			aria-checked={showFingers}
			onclick={() => (showFingers = !showFingers)}
			class="control-border inline-flex min-h-[44px] items-center gap-2.5 bg-[#141210] px-3 text-xs font-semibold text-[#F3EFE8] transition-colors hover:bg-[#23201C] active:bg-[#2A2621]"
		>
			<span>Nomor Jari: {showFingers ? 'ON' : 'OFF'}</span>
			<span
				aria-hidden="true"
				class="inline-flex h-5 w-9 items-center rounded-[3px] border p-0.5 transition-colors {showFingers
					? 'justify-end border-[#E5A024] bg-[#E5A024]'
					: 'justify-start border-[#786F64] bg-[#23201C]'}"
			>
				<span
					class="h-3.5 w-3.5 rounded-[2px] {showFingers ? 'bg-[#14110C]' : 'bg-[#C2B9AC]'}"
				></span>
			</span>
		</button>
	</div>

	<div class="console-well overflow-x-auto p-2.5">
		<svg
			viewBox="0 0 {svgWidth} {svgHeight}"
			class="h-auto w-full min-w-[540px]"
			role="img"
			aria-label="Diagram fretboard {config.tuning}"
		>
			<!-- Warm ebony fingerboard -->
			<rect
				x={padLeft}
				y={padTop - 10}
				width={fretCount * fretWidth}
				height={stringGap * 5 + 20}
				rx="2"
				fill="#171411"
			/>

			<!-- Bone nut when fret 0 is visible -->
			{#if minFret === 0}
				<rect
					x={padLeft + fretWidth - 3}
					y={padTop - 10}
					width="6"
					height={stringGap * 5 + 20}
					fill="#D6CFC2"
				/>
			{/if}

			<!-- Brass fret wires -->
			{#each visibleFrets as item (item.fret)}
				<line
					x1={item.lineX}
					y1={padTop - 10}
					x2={item.lineX}
					y2={padTop + stringGap * 5 + 10}
					stroke="#5E5446"
					stroke-width="1.6"
				/>
				<text
					x={item.centerX}
					y={svgHeight - 8}
					text-anchor="middle"
					fill="#A69D90"
					font-size="11"
					font-weight="500"
					font-family="IBM Plex Mono, monospace"
				>
					{item.fret}
				</text>
			{/each}

			<!-- Subtle pearl inlays -->
			{#each inlayPositions as inlay (inlay.fret)}
				{#if inlay.isDouble}
					<circle cx={inlay.cx} cy={padTop + stringGap * 1.5} r="4.5" fill="#38322B" />
					<circle cx={inlay.cx} cy={padTop + stringGap * 3.5} r="4.5" fill="#38322B" />
				{:else}
					<circle cx={inlay.cx} cy={padTop + stringGap * 2.5} r="4.5" fill="#38322B" />
				{/if}
			{/each}

			<!-- Strings (1 = thin high e, 6 = thick low E/D) -->
			{#each stringLines as s (s.idx)}
				<line
					x1={padLeft}
					y1={s.y}
					x2={padLeft + fretCount * fretWidth}
					y2={s.y}
					stroke="#6B6257"
					stroke-width={s.strokeWidth}
				/>
				<text
					x={padLeft - 14}
					y={s.y + 4}
					text-anchor="end"
					fill={s.idx === 5 && config.tuning === 'Drop D' ? '#F0B23E' : '#C2B9AC'}
					font-size="12"
					font-weight="600"
					font-family="IBM Plex Mono, monospace"
				>
					{s.label}
				</text>
			{/each}

			<!-- Fret markers (physical circular dots) -->
			{#each renderedMarkers as marker (marker.key)}
				<g>
					<title>
						{marker.isMuted
							? `Senar ${marker.string}: Redam (Mute)`
							: `Senar ${marker.string}, Fret ${marker.fret}: Nada ${marker.note}${marker.finger ? ` (Jari ${marker.finger})` : ''}`}
					</title>
					{#if marker.isMuted}
						<circle
							cx={marker.cx}
							cy={marker.cy}
							r="10"
							fill="#23201C"
							stroke="#A69D90"
							stroke-width="1.3"
						/>
						<text
							x={marker.cx}
							y={marker.cy + 3.5}
							text-anchor="middle"
							fill="#F3EFE8"
							font-size="10"
							font-weight="700"
						>
							✕
						</text>
					{:else if marker.isRoot}
						<circle
							cx={marker.cx}
							cy={marker.cy}
							r="11"
							fill="#E5A024"
							stroke="#F3EFE8"
							stroke-width="1.3"
						/>
						<text
							x={marker.cx}
							y={marker.cy + 3.8}
							text-anchor="middle"
							fill="#14110C"
							font-size="10.5"
							font-weight="700"
							font-family="IBM Plex Mono, monospace"
						>
							{marker.text}
						</text>
					{:else}
						<circle
							cx={marker.cx}
							cy={marker.cy}
							r="10.5"
							fill="#56C2F5"
							stroke="#141210"
							stroke-width="1"
						/>
						<text
							x={marker.cx}
							y={marker.cy + 3.8}
							text-anchor="middle"
							fill="#071824"
							font-size="10.5"
							font-weight="700"
							font-family="IBM Plex Mono, monospace"
						>
							{marker.text}
						</text>
					{/if}
				</g>
			{/each}
		</svg>
	</div>

	<div class="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#C2B9AC]">
		<span class="inline-flex items-center gap-2">
			<span class="h-3 w-3 rounded-full bg-[#E5A024] ring-1 ring-[#F3EFE8]" aria-hidden="true"></span>
			<span>Nada Root</span>
		</span>
		<span class="inline-flex items-center gap-2">
			<span class="h-3 w-3 rounded-full bg-[#56C2F5]" aria-hidden="true"></span>
			<span>Nada Pola / Scale</span>
		</span>
		<span class="inline-flex items-center gap-2">
			<span
				class="inline-flex h-4 w-4 items-center justify-center rounded-full border border-[#A69D90] bg-[#23201C] text-[9px] text-[#F3EFE8]"
				aria-hidden="true"
			>
				✕
			</span>
			<span>Senar Diredam</span>
		</span>
		<span class="ml-auto font-mono text-[11px] font-medium text-[#A69D90]">{config.tuning}</span>
	</div>
</section>
