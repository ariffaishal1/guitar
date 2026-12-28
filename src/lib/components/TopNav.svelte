<script lang="ts">
	import { page } from '$app/state';

	interface Props {
		isPreviewMode: boolean;
		isSupabaseConfigured: boolean;
		userEmail: string | null;
	}

	let { isPreviewMode, isSupabaseConfigured, userEmail }: Props = $props();

	let pathname = $derived(page.url.pathname);
	let mobileMenuOpen = $state(false);
	let menuButtonEl = $state<HTMLButtonElement | undefined>(undefined);

	let isRoadmapActive = $derived(
		pathname === '/' || pathname.startsWith('/bab/') || pathname.startsWith('/latihan/')
	);
	let isCustomActive = $derived(pathname.startsWith('/custom'));

	$effect(() => {
		pathname;
		mobileMenuOpen = false;
	});

	function closeMenu(returnFocus = false) {
		mobileMenuOpen = false;
		if (returnFocus) {
			queueMicrotask(() => menuButtonEl?.focus());
		}
	}

	function handleWindowKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape' && mobileMenuOpen) {
			event.preventDefault();
			closeMenu(true);
		}
	}
</script>

<svelte:window onkeydown={handleWindowKeydown} />

<header class="sticky top-0 z-40 border-b border-[#2D2924] bg-[#11100E]">
	<div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
		<div class="flex items-center gap-6">
			<a
				href="/"
				class="flex min-h-[44px] items-center gap-2.5 text-[#F3EFE8] transition-colors hover:text-[#F0B23E]"
			>
				<svg
					class="h-6 w-6 shrink-0"
					viewBox="0 0 24 24"
					fill="none"
					aria-hidden="true"
				>
					<rect
						x="1.5"
						y="1.5"
						width="21"
						height="21"
						rx="3"
						fill="#1A1815"
						stroke="#786F64"
						stroke-width="1.2"
					/>
					<line x1="4" y1="7.5" x2="20" y2="7.5" stroke="#A69D90" stroke-width="1" />
					<line x1="4" y1="12" x2="20" y2="12" stroke="#A69D90" stroke-width="1.3" />
					<line x1="4" y1="16.5" x2="20" y2="16.5" stroke="#C2B9AC" stroke-width="1.6" />
					<line x1="12" y1="4" x2="12" y2="20" stroke="#E5A024" stroke-width="2.4" />
				</svg>
				<span class="font-display text-base font-extrabold tracking-tight">FretForge</span>
			</a>

			<nav class="hidden items-center gap-1 md:flex" aria-label="Navigasi utama">
				<a
					href="/"
					aria-current={isRoadmapActive ? 'page' : undefined}
					class="relative flex min-h-[44px] items-center rounded-[4px] px-3.5 text-sm transition-colors {isRoadmapActive
						? 'bg-[#1A1815] font-bold text-[#F3EFE8]'
						: 'font-medium text-[#C2B9AC] hover:bg-[#1A1815] hover:text-[#F3EFE8]'}"
				>
					<span>Roadmap</span>
					{#if isRoadmapActive}
						<span
							class="pointer-events-none absolute inset-x-3 bottom-1 h-0.5 bg-[#E5A024]"
							aria-hidden="true"
						></span>
					{/if}
				</a>
				<a
					href="/custom"
					aria-current={isCustomActive ? 'page' : undefined}
					class="relative flex min-h-[44px] items-center rounded-[4px] px-3.5 text-sm transition-colors {isCustomActive
						? 'bg-[#1A1815] font-bold text-[#F3EFE8]'
						: 'font-medium text-[#C2B9AC] hover:bg-[#1A1815] hover:text-[#F3EFE8]'}"
				>
					<span>Custom</span>
					{#if isCustomActive}
						<span
							class="pointer-events-none absolute inset-x-3 bottom-1 h-0.5 bg-[#E5A024]"
							aria-hidden="true"
						></span>
					{/if}
				</a>
			</nav>
		</div>

		<div class="flex items-center gap-2.5">
			{#if isPreviewMode}
				<span
					class="tag-plate inline-flex min-h-[30px] items-center border border-[#786F64] bg-[#1A1815] px-2.5 font-mono text-[11px] font-semibold text-[#F0B23E]"
					title="Supabase belum diisi di .env. Data tersimpan lokal di browser ini selama mode development."
				>
					Mode Lokal
				</span>
			{:else if isSupabaseConfigured && userEmail}
				<span class="hidden max-w-[200px] truncate text-xs text-[#A69D90] lg:inline">
					{userEmail}
				</span>
				<form method="POST" action="/login?/signout" class="hidden md:block">
					<button
						type="submit"
						class="control-border inline-flex min-h-[44px] items-center bg-[#1A1815] px-3.5 text-xs font-semibold text-[#F3EFE8] transition-colors hover:bg-[#23201C] active:bg-[#2A2621]"
					>
						Keluar
					</button>
				</form>
			{/if}

			<button
				bind:this={menuButtonEl}
				type="button"
				onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
				aria-expanded={mobileMenuOpen}
				aria-controls="mobile-nav-drawer"
				class="control-border inline-flex min-h-[44px] items-center gap-2 bg-[#1A1815] px-3 text-xs font-semibold text-[#F3EFE8] transition-colors hover:bg-[#23201C] active:bg-[#2A2621] md:hidden"
			>
				<svg
					class="h-4 w-4 text-[#F3EFE8]"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					aria-hidden="true"
				>
					{#if mobileMenuOpen}
						<path stroke-linecap="square" d="M6 6l12 12M18 6L6 18" />
					{:else}
						<path stroke-linecap="square" d="M4 8h16M4 16h16" />
					{/if}
				</svg>
				<span>Menu</span>
			</button>
		</div>
	</div>

	{#if mobileMenuOpen}
		<nav
			id="mobile-nav-drawer"
			aria-label="Navigasi mobile"
			class="border-t border-[#2D2924] bg-[#141210] px-4 py-3 md:hidden"
		>
			<div class="flex flex-col gap-1.5">
				<a
					href="/"
					aria-current={isRoadmapActive ? 'page' : undefined}
					onclick={() => closeMenu(false)}
					class="flex min-h-[48px] items-center rounded-[4px] border-l-2 px-3.5 text-sm transition-colors {isRoadmapActive
						? 'border-[#E5A024] bg-[#23201C] font-bold text-[#F3EFE8]'
						: 'border-transparent font-medium text-[#C2B9AC] hover:bg-[#1A1815] hover:text-[#F3EFE8]'}"
				>
					Roadmap
				</a>
				<a
					href="/custom"
					aria-current={isCustomActive ? 'page' : undefined}
					onclick={() => closeMenu(false)}
					class="flex min-h-[48px] items-center rounded-[4px] border-l-2 px-3.5 text-sm transition-colors {isCustomActive
						? 'border-[#E5A024] bg-[#23201C] font-bold text-[#F3EFE8]'
						: 'border-transparent font-medium text-[#C2B9AC] hover:bg-[#1A1815] hover:text-[#F3EFE8]'}"
				>
					Custom
				</a>

				{#if isSupabaseConfigured && userEmail}
					<div class="mt-2 border-t border-[#2D2924] pt-2.5">
						<p class="truncate px-3.5 pb-2 text-xs text-[#A69D90]">{userEmail}</p>
						<form method="POST" action="/login?/signout">
							<button
								type="submit"
								class="control-border flex min-h-[48px] w-full items-center justify-center bg-[#1A1815] px-4 text-sm font-semibold text-[#F3EFE8] transition-colors hover:bg-[#23201C] active:bg-[#2A2621]"
							>
								Keluar
							</button>
						</form>
					</div>
				{/if}
			</div>
		</nav>
	{/if}
</header>
