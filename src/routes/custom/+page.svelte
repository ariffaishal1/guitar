<script lang="ts">
	import Toast, { type ToastItem } from '$lib/components/Toast.svelte';
	import YouTubeEmbedCard from '$lib/components/YouTubeEmbedCard.svelte';
	import { CHAPTERS, indexProgressByKey } from '$lib/curriculum';
	import type { CustomItemRecord, CustomTuning } from '$lib/curriculum/types';
	import { previewStore } from '$lib/stores/previewStorage.svelte';
	import { extractYouTubeId } from '$lib/youtube';

	let { data } = $props();

	let serverItems = $state<CustomItemRecord[] | null>(null);
	let items = $derived(
		data.isPreviewMode ? previewStore.customItems : (serverItems ?? data.items)
	);
	let progressMap = $derived(
		data.isPreviewMode ? previewStore.progress : indexProgressByKey(data.progressRows)
	);
	let customCards = $derived(
		items.map((item) => ({
			item,
			ytId: extractYouTubeId(item.youtube_url),
			prog: progressMap[`custom:${item.id}`]
		}))
	);

	let title = $state('');
	let artist = $state('');
	let kind = $state<'drill' | 'song'>('song');
	let chapterSlug = $state('');
	let tuning = $state<CustomTuning>('Drop D');
	let targetBpm = $state<string>('130');
	let youtubeUrl = $state('');
	let tabText = $state('');
	let submitting = $state(false);
	let formError = $state('');
	let toast = $state<ToastItem | null>(null);

	let ytPreviewId = $derived(youtubeUrl.trim() ? extractYouTubeId(youtubeUrl) : null);
	let ytInvalid = $derived(Boolean(youtubeUrl.trim()) && ytPreviewId === null);

	function showToast(item: Omit<ToastItem, 'id'>) {
		const id = crypto.randomUUID();
		toast = { id, ...item };
		if (item.tone !== 'error') {
			setTimeout(() => {
				if (toast?.id === id) toast = null;
			}, 2600);
		}
	}

	function resetForm() {
		title = '';
		artist = '';
		youtubeUrl = '';
		tabText = '';
		formError = '';
	}

	async function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		formError = '';

		const cleanTitle = title.trim();
		if (!cleanTitle) {
			formError = 'Judul wajib diisi.';
			document.getElementById('custom-title')?.focus();
			return;
		}
		if (ytInvalid) {
			formError = 'Format URL YouTube tidak valid (gunakan watch?v=, youtu.be/, atau shorts/).';
			document.getElementById('custom-yt')?.focus();
			return;
		}

		const parsedBpm = targetBpm.trim() ? Number(targetBpm.trim()) : null;
		if (parsedBpm !== null && (!Number.isFinite(parsedBpm) || parsedBpm < 40 || parsedBpm > 300)) {
			formError = 'Target BPM harus berada di rentang 40 sampai 300.';
			document.getElementById('custom-bpm')?.focus();
			return;
		}

		if (data.isPreviewMode) {
			previewStore.addCustomItem({
				kind,
				chapter_slug: chapterSlug || null,
				title: cleanTitle,
				artist: artist.trim() || null,
				tuning,
				target_bpm: parsedBpm !== null ? Math.round(parsedBpm) : null,
				youtube_url: youtubeUrl.trim() || null,
				tab_text: tabText
			});
			resetForm();
			showToast({ message: 'Item custom ditambahkan (lokal).', tone: 'success' });
			return;
		}

		submitting = true;
		try {
			const res = await fetch('/api/custom', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					kind,
					chapter_slug: chapterSlug || null,
					title: cleanTitle,
					artist: artist.trim() || null,
					tuning,
					target_bpm: parsedBpm,
					youtube_url: youtubeUrl.trim() || null,
					tab_text: tabText
				})
			});

			if (res.status === 401) {
				window.location.href = '/login?next=/custom';
				return;
			}
			const payload = (await res.json()) as { item?: CustomItemRecord; error?: string };
			if (!res.ok || !payload.item) {
				formError = payload.error ?? 'Gagal menyimpan item custom.';
				return;
			}
			serverItems = [payload.item, ...items];
			resetForm();
			showToast({ message: 'Item custom berhasil disimpan.', tone: 'success' });
		} catch {
			formError = 'Koneksi bermasalah. Coba simpan ulang.';
		} finally {
			submitting = false;
		}
	}

	async function handleDelete(id: string) {
		if (data.isPreviewMode) {
			previewStore.deleteCustomItem(id);
			showToast({ message: 'Item custom dihapus.', tone: 'info' });
			return;
		}

		const prev = items;
		serverItems = items.filter((item) => item.id !== id);

		try {
			const res = await fetch(`/api/custom/${id}`, { method: 'DELETE' });
			if (!res.ok) throw new Error('Gagal menghapus.');
			showToast({ message: 'Item custom dihapus.', tone: 'info' });
		} catch {
			serverItems = prev;
			showToast({ message: 'Gagal menghapus item. Coba lagi.', tone: 'error' });
		}
	}
</script>

<svelte:head>
	<title>Drill & Lagu Custom | FretForge</title>
</svelte:head>

<div class="grid gap-6 pb-12 lg:grid-cols-[400px_minmax(0,1fr)] lg:items-start">
	<!-- Add Form Console Panel -->
	<section class="console-panel p-5 sm:p-6 lg:sticky lg:top-20">
		<h1 class="font-display text-xl font-extrabold text-[#F3EFE8]">
			Tambah Drill / Lagu Custom
		</h1>
		<p class="mt-1.5 text-xs leading-relaxed text-[#C2B9AC]">
			Cocok untuk riff pribadi atau lagu tuning turun seperti Saosin, Pierce The Veil, Black Veil Brides, Alesana, dan BMTH.
		</p>

		{#if formError}
			<div
				role="alert"
				class="mt-4 rounded-[4px] border border-[#FCA5A5] bg-[#2A1517] px-3.5 py-2.5 text-xs font-medium text-[#FECACA]"
			>
				{formError}
			</div>
		{/if}

		<form onsubmit={handleSubmit} novalidate class="mt-4 space-y-4">
			<div class="console-well grid grid-cols-2 gap-1.5 p-1" role="group" aria-label="Jenis item">
				<button
					type="button"
					aria-pressed={kind === 'song'}
					onclick={() => (kind = 'song')}
					class="min-h-[44px] rounded-[4px] text-xs font-bold transition-colors {kind === 'song'
						? 'bg-[#E5A024] text-[#14110C]'
						: 'text-[#C2B9AC] hover:text-[#F3EFE8]'}"
				>
					Lagu
				</button>
				<button
					type="button"
					aria-pressed={kind === 'drill'}
					onclick={() => (kind = 'drill')}
					class="min-h-[44px] rounded-[4px] text-xs font-bold transition-colors {kind === 'drill'
						? 'bg-[#E5A024] text-[#14110C]'
						: 'text-[#C2B9AC] hover:text-[#F3EFE8]'}"
				>
					Drill
				</button>
			</div>

			<div>
				<label for="custom-title" class="mb-1.5 block text-xs font-semibold text-[#F3EFE8]">
					Judul (wajib)
				</label>
				<input
					id="custom-title"
					bind:value={title}
					required
					aria-invalid={Boolean(formError && !title.trim())}
					placeholder="Contoh: Seven Years"
					class="control-border min-h-[44px] w-full bg-[#141210] px-3 text-sm text-[#F3EFE8] placeholder-[#A69D90]"
				/>
			</div>

			<div>
				<label for="custom-artist" class="mb-1.5 block text-xs font-semibold text-[#F3EFE8]">
					Band / Sumber (opsional)
				</label>
				<input
					id="custom-artist"
					bind:value={artist}
					placeholder="Contoh: Saosin"
					class="control-border min-h-[44px] w-full bg-[#141210] px-3 text-sm text-[#F3EFE8] placeholder-[#A69D90]"
				/>
			</div>

			<div class="grid grid-cols-2 gap-3">
				<div>
					<label for="custom-tuning" class="mb-1.5 block text-xs font-semibold text-[#F3EFE8]">
						Tuning
					</label>
					<select
						id="custom-tuning"
						bind:value={tuning}
						class="control-border min-h-[44px] w-full bg-[#141210] px-3 text-sm text-[#F3EFE8]"
					>
						<option value="E Standard">E Standard</option>
						<option value="Drop D">Drop D</option>
						<option value="Other">Lainnya (Drop C/D Std)</option>
					</select>
				</div>

				<div>
					<label for="custom-bpm" class="mb-1.5 block text-xs font-semibold text-[#F3EFE8]">
						Target BPM
					</label>
					<input
						id="custom-bpm"
						type="number"
						min="40"
						max="300"
						bind:value={targetBpm}
						placeholder="140"
						class="control-border min-h-[44px] w-full bg-[#141210] px-3 font-mono text-sm text-[#F3EFE8] placeholder-[#A69D90] tabular-nums"
					/>
				</div>
			</div>

			<div>
				<label for="custom-chapter" class="mb-1.5 block text-xs font-semibold text-[#F3EFE8]">
					Tautkan ke Bab (opsional)
				</label>
				<select
					id="custom-chapter"
					bind:value={chapterSlug}
					class="control-border min-h-[44px] w-full bg-[#141210] px-3 text-sm text-[#F3EFE8]"
				>
					<option value="">Tidak ditautkan</option>
					{#each CHAPTERS as ch (ch.slug)}
						<option value={ch.slug}>Bab {ch.number}: {ch.shortTitle}</option>
					{/each}
				</select>
			</div>

			<div>
				<label for="custom-yt" class="mb-1.5 block text-xs font-semibold text-[#F3EFE8]">
					URL YouTube (opsional)
				</label>
				<input
					id="custom-yt"
					bind:value={youtubeUrl}
					aria-invalid={ytInvalid}
					aria-describedby="custom-yt-hint"
					placeholder="https://youtube.com/watch?v=..."
					class="min-h-[44px] w-full rounded-[4px] border bg-[#141210] px-3 text-sm text-[#F3EFE8] placeholder-[#A69D90] {ytInvalid
						? 'border-[#FCA5A5]'
						: 'border-[#786F64] hover:border-[#9E9588]'}"
				/>
				<p
					id="custom-yt-hint"
					class="mt-1.5 text-[11px] {ytInvalid
						? 'font-medium text-[#FCA5A5]'
						: ytPreviewId
							? 'font-medium text-[#34D399]'
							: 'text-[#A69D90]'}"
				>
					{#if ytInvalid}
						URL belum dikenali. Gunakan format youtube.com/watch?v=, youtu.be/, atau shorts/.
					{:else if ytPreviewId}
						Video ID valid: {ytPreviewId}
					{:else}
						Mendukung watch?v=, youtu.be/, atau shorts/.
					{/if}
				</p>
			</div>

			<div>
				<label for="custom-tab" class="mb-1.5 block text-xs font-semibold text-[#F3EFE8]">
					Catatan Tab Singkat (opsional)
				</label>
				<textarea
					id="custom-tab"
					bind:value={tabText}
					rows="4"
					placeholder={"e |-----------------|\nB |-----------------|\nG |-----------------|\nD |-----------------|\nA |-----5h7-----5h8-|\nD |-0-0-----0-0-----|"}
					class="control-border w-full resize-y bg-[#141210] p-3 font-mono text-xs text-[#F3EFE8] placeholder-[#A69D90]"
				></textarea>
			</div>

			<button
				type="submit"
				disabled={submitting}
				class="min-h-[46px] w-full rounded-[4px] bg-[#E5A024] px-4 text-sm font-bold text-[#14110C] transition-colors hover:bg-[#F0B23E] active:bg-[#D18F1B] disabled:opacity-60"
			>
				{submitting ? 'Menyimpan...' : 'Simpan Item Custom'}
			</button>
		</form>
	</section>

	<!-- Custom Items Ledger -->
	<section class="space-y-4">
		<div class="flex items-baseline justify-between gap-2 border-b border-[#2D2924] pb-3">
			<h2 class="font-display text-xl font-bold text-[#F3EFE8]">Daftar Latihan & Lagu Custom</h2>
			<span class="font-mono text-xs text-[#A69D90] tabular-nums">{items.length} item</span>
		</div>

		{#if items.length === 0}
			<div class="console-panel p-8 text-center">
				<p class="font-display text-base font-bold text-[#F3EFE8]">
					Belum ada drill atau lagu custom
				</p>
				<p class="mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#C2B9AC]">
					Daftar ini masih kosong karena belum ada item tambahan. Isi form Tambah Drill / Lagu Custom untuk melacak target BPM dan menyimpan referensi YouTube.
				</p>
			</div>
		{:else}
			<div class="space-y-4">
				{#each customCards as { item, ytId, prog } (item.id)}
					<div class="console-panel p-4 sm:p-5">
						<div class="flex flex-wrap items-start justify-between gap-4">
							<div class="min-w-0">
								<div class="flex flex-wrap items-center gap-2">
									<span
										class="tag-plate border border-[#E5A024] bg-[#261E11] px-2 py-0.5 font-mono text-[10px] font-bold text-[#F5C463] uppercase"
									>
										{item.kind === 'song' ? 'Lagu' : 'Drill'}
									</span>
									<span
										class="tag-plate border border-[#786F64] bg-[#141210] px-2 py-0.5 font-mono text-[11px] font-medium text-[#C2B9AC]"
									>
										{item.tuning}
									</span>
									{#if item.target_bpm}
										<span class="font-mono text-[11px] text-[#A69D90] tabular-nums">
											Target {item.target_bpm} BPM
										</span>
									{/if}
									{#if prog?.best_bpm}
										<span class="font-mono text-[11px] font-semibold text-[#34D399] tabular-nums">
											PB: {prog.best_bpm} BPM
										</span>
									{/if}
								</div>
								<h3 class="mt-2 font-display text-base font-bold text-[#F3EFE8]">
									{item.artist ? `${item.artist} - ` : ''}{item.title}
								</h3>
							</div>

							<div class="flex shrink-0 items-center gap-2">
								<a
									href="/latihan/custom-{item.id}"
									class="inline-flex min-h-[44px] items-center rounded-[4px] bg-[#E5A024] px-4 text-xs font-bold text-[#14110C] transition-colors hover:bg-[#F0B23E] active:bg-[#D18F1B]"
								>
									Buka Studio
								</a>
								<button
									type="button"
									onclick={() => handleDelete(item.id)}
									class="control-border inline-flex min-h-[44px] items-center bg-[#141210] px-3.5 text-xs font-semibold text-[#FCA5A5] transition-colors hover:border-[#FCA5A5] hover:bg-[#2A1517]"
								>
									Hapus
								</button>
							</div>
						</div>

						{#if ytId}
							<div class="mt-4 max-w-md">
								<YouTubeEmbedCard
									title={item.title}
									artist={item.artist}
									tuning={item.tuning}
									focusTag="Preview Video Custom"
									youtubeId={ytId}
								/>
							</div>
						{/if}
					</div>
				{/each}
			</div>
		{/if}
	</section>
</div>

<Toast {toast} onDismiss={() => (toast = null)} />
