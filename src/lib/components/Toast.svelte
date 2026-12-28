<script lang="ts">
	export interface ToastItem {
		id: string;
		message: string;
		tone: 'success' | 'error' | 'info';
		retryLabel?: string;
		onRetry?: () => void;
	}

	interface Props {
		toast: ToastItem | null;
		onDismiss: () => void;
	}

	let { toast, onDismiss }: Props = $props();

	function handleWindowKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape' && toast) {
			onDismiss();
		}
	}

	let toneLabel = $derived(
		toast?.tone === 'error' ? 'Gagal' : toast?.tone === 'success' ? 'Berhasil' : 'Info'
	);
</script>

<svelte:window onkeydown={handleWindowKeydown} />

{#if toast}
	<div
		class="fixed bottom-24 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 lg:bottom-6"
		role={toast.tone === 'error' ? 'alert' : 'status'}
		aria-live={toast.tone === 'error' ? 'assertive' : 'polite'}
	>
		<div
			class="flex items-center justify-between gap-3 rounded-[6px] border px-4 py-3 text-sm shadow-xl {toast.tone ===
			'error'
				? 'border-[#FCA5A5] bg-[#2A1517] text-[#FECACA]'
				: toast.tone === 'success'
					? 'border-[#22C55E] bg-[#11241C] text-[#F3EFE8]'
					: 'border-[#E5A024] bg-[#261E11] text-[#F3EFE8]'}"
		>
			<div class="min-w-0">
				<span
					class="mr-2 font-mono text-[11px] font-bold uppercase {toast.tone === 'error'
						? 'text-[#FCA5A5]'
						: toast.tone === 'success'
							? 'text-[#6EE7B7]'
							: 'text-[#F5C463]'}"
				>
					{toneLabel}:
				</span>
				<span>{toast.message}</span>
			</div>

			<div class="flex shrink-0 items-center gap-1.5">
				{#if toast.onRetry}
					<button
						type="button"
						onclick={() => {
							toast?.onRetry?.();
						}}
						class="control-border min-h-[44px] bg-[#1A1815] px-3 text-xs font-semibold text-[#F3EFE8] transition-colors hover:bg-[#23201C]"
					>
						{toast.retryLabel ?? 'Coba Lagi'}
					</button>
				{/if}
				<button
					type="button"
					onclick={onDismiss}
					class="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-transparent text-[#F3EFE8] transition-colors hover:border-[#786F64] hover:bg-[#1A1815]"
					aria-label="Tutup notifikasi"
				>
					<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
						<path stroke-linecap="square" d="M6 6l12 12M18 6L6 18" />
					</svg>
				</button>
			</div>
		</div>
	</div>
{/if}
