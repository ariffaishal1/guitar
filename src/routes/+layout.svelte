<script lang="ts">
	import '../app.css';
	import { page } from '$app/state';
	import TopNav from '$lib/components/TopNav.svelte';
	import { previewStore } from '$lib/stores/previewStorage.svelte';
	import { onMount } from 'svelte';

	let { data, children } = $props();

	let isPracticeRoute = $derived(page.url.pathname.startsWith('/latihan/'));

	onMount(() => {
		if (data.isPreviewMode) {
			previewStore.hydrate();
		}
	});
</script>

<a href="#main-content" class="skip-link">Lewati ke konten utama</a>

<div class="flex min-h-screen flex-col bg-[#11100E] text-[#F3EFE8]">
	<TopNav
		isPreviewMode={data.isPreviewMode}
		isSupabaseConfigured={data.isSupabaseConfigured}
		userEmail={data.userEmail}
	/>

	<main
		id="main-content"
		tabindex="-1"
		class="mx-auto w-full max-w-6xl flex-1 px-4 py-6 focus:outline-none sm:px-6 sm:py-8 lg:px-8"
	>
		{@render children()}
	</main>

	<footer
		class="border-t border-[#2D2924] bg-[#141210] {isPracticeRoute ? 'pb-24 lg:pb-6' : 'pb-6'} pt-6"
	>
		<div
			class="mx-auto flex max-w-6xl flex-col gap-3 px-4 text-xs text-[#A69D90] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8"
		>
			<div class="flex flex-wrap items-center gap-x-3 gap-y-1">
				<span class="font-display text-sm font-bold text-[#F3EFE8]">FretForge</span>
				<span class="text-[#786F64]" aria-hidden="true">|</span>
				<span>Kurikulum 10 Bab Gitar Elektrik (E Standard & Drop D)</span>
			</div>

			<div class="flex flex-wrap items-center gap-4">
				<a href="/" class="inline-flex min-h-[44px] items-center text-[#C2B9AC] hover:text-[#F0B23E]">
					Roadmap
				</a>
				<a
					href="/custom"
					class="inline-flex min-h-[44px] items-center text-[#C2B9AC] hover:text-[#F0B23E]"
				>
					Custom
				</a>
				<span class="font-mono text-[11px] text-[#A69D90]">
					{data.isPreviewMode ? 'Mode Preview Lokal' : 'Sinkron Supabase'}
				</span>
			</div>
		</div>
	</footer>
</div>
