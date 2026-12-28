<script lang="ts">
	import type { PracticeLogRecord } from '$lib/curriculum/types';

	interface Props {
		logs: PracticeLogRecord[];
		targetBpm?: number | null;
	}

	let { logs, targetBpm = null }: Props = $props();

	let ordered = $derived(
		[...logs]
			.sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime())
			.slice(-12)
	);

	const width = 280;
	const height = 80;
	const padX = 12;
	const padY = 12;

	let bounds = $derived.by(() => {
		const values = ordered.map((l) => l.bpm);
		if (values.length === 0) return { minVal: 0, maxVal: 100, span: 100 };
		const minVal = Math.min(...values, targetBpm ? Math.min(...values, targetBpm - 20) : values[0]);
		const maxVal = Math.max(...values, targetBpm ?? values[0]);
		return { minVal, maxVal, span: Math.max(10, maxVal - minVal) };
	});

	let points = $derived.by(() => {
		if (ordered.length === 0) return [];
		return ordered.map((item, idx) => {
			const x =
				ordered.length === 1
					? width / 2
					: padX + (idx / (ordered.length - 1)) * (width - padX * 2);
			const y = padY + (1 - (item.bpm - bounds.minVal) / bounds.span) * (height - padY * 2);
			return { x, y, bpm: item.bpm };
		});
	});

	let targetLineY = $derived.by(() => {
		if (!targetBpm || ordered.length === 0) return null;
		return padY + (1 - (targetBpm - bounds.minVal) / bounds.span) * (height - padY * 2);
	});

	let polyline = $derived(points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' '));
</script>

<div class="console-well p-3">
	<p class="mb-2 text-[11px] font-medium text-[#C2B9AC]">
		Riwayat Tempo (maks 12 log terakhir)
	</p>

	{#if ordered.length === 0}
		<p class="py-4 text-xs leading-relaxed text-[#A69D90]">
			Belum ada log BPM. Klik Simpan Log BPM setelah satu sesi bersih untuk melihat grafik kenaikan tempo.
		</p>
	{:else}
		<svg
			viewBox="0 0 {width} {height}"
			class="h-[80px] w-full overflow-visible"
			role="img"
			aria-label="Grafik riwayat BPM dari {ordered.length} sesi terakhir"
		>
			<line
				x1={padX}
				y1={height - 6}
				x2={width - padX}
				y2={height - 6}
				stroke="#2D2924"
				stroke-width="1"
			/>

			{#if targetLineY !== null}
				<line
					x1={padX}
					y1={targetLineY}
					x2={width - padX}
					y2={targetLineY}
					stroke="#F0B23E"
					stroke-width="1"
					stroke-dasharray="4 3"
				/>
			{/if}

			{#if points.length > 1}
				<polyline
					points={polyline}
					fill="none"
					stroke="#34D399"
					stroke-width="2"
					stroke-linecap="square"
					stroke-linejoin="miter"
				/>
			{/if}

			{#each points as point, i (i)}
				<circle
					cx={point.x}
					cy={point.y}
					r={i === points.length - 1 ? 4 : 3}
					fill={i === points.length - 1 ? '#6EE7B7' : '#34D399'}
					stroke="#141210"
					stroke-width="1.5"
				>
					<title>{point.bpm} BPM</title>
				</circle>
			{/each}
		</svg>
		<div class="mt-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#A69D90] tabular-nums">
			<span>{ordered.length} log · {Math.min(...ordered.map((l) => l.bpm))}-{Math.max(...ordered.map((l) => l.bpm))} BPM</span>
			{#if targetBpm}
				<span class="text-[#F0B23E]">Garis putus: {targetBpm}</span>
			{/if}
		</div>
	{/if}
</div>
