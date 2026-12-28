<script lang="ts">
	let { data, form } = $props();
</script>

<svelte:head>
	<title>Masuk | FretForge</title>
</svelte:head>

<div class="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center">
	<div class="console-panel border-t-2 border-t-[#E5A024] p-6 sm:p-8">
		<div class="mb-6 flex items-center gap-3">
			<svg
				class="h-8 w-8 shrink-0"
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
					fill="#141210"
					stroke="#786F64"
					stroke-width="1.2"
				/>
				<line x1="4" y1="7.5" x2="20" y2="7.5" stroke="#A69D90" stroke-width="1" />
				<line x1="4" y1="12" x2="20" y2="12" stroke="#A69D90" stroke-width="1.3" />
				<line x1="4" y1="16.5" x2="20" y2="16.5" stroke="#C2B9AC" stroke-width="1.6" />
				<line x1="12" y1="4" x2="12" y2="20" stroke="#E5A024" stroke-width="2.4" />
			</svg>
			<div>
				<h1 class="font-display text-xl font-extrabold tracking-tight text-[#F3EFE8]">
					FretForge
				</h1>
				<p class="text-xs text-[#A69D90]">Studio Latihan Gitar Elektrik Pribadi</p>
			</div>
		</div>

		{#if data.isPreviewMode}
			<div class="rounded-[4px] border border-[#E5A024] bg-[#261E11] p-4 text-xs leading-relaxed text-[#F3EFE8]">
				<p class="font-bold text-[#F5C463]">Mode Preview Lokal aktif</p>
				<p class="mt-1.5 text-[#C2B9AC]">
					Variabel <code class="rounded-[3px] bg-[#141210] px-1 py-0.5 text-[#F3EFE8]">.env</code> Supabase belum diisi. Kamu bisa langsung berlatih dan data tersimpan di browser ini.
				</p>
				<a
					href="/"
					class="mt-4 inline-flex min-h-[44px] items-center rounded-[4px] bg-[#E5A024] px-4 text-xs font-bold text-[#14110C] transition-colors hover:bg-[#F0B23E]"
				>
					Masuk ke Roadmap
				</a>
			</div>
		{:else if data.secretKeyMisconfigured}
			<div
				role="alert"
				class="rounded-[4px] border border-[#FCA5A5] bg-[#2A1517] p-4 text-xs leading-relaxed text-[#FECACA]"
			>
				<p class="font-bold text-[#FCA5A5]">Konfigurasi Key Supabase Tidak Aman</p>
				<p class="mt-1.5">
					Terdeteksi <code class="rounded-[3px] bg-[#141210] px-1 py-0.5 text-[#F3EFE8]">sb_secret_...</code> pada variabel key publik. Segera ganti dengan
					<strong>Publishable Key</strong> (<code class="rounded-[3px] bg-[#141210] px-1 py-0.5 text-[#F3EFE8]">sb_publishable_...</code>) atau
					<strong>Anon Key</strong> di <code class="rounded-[3px] bg-[#141210] px-1 py-0.5 text-[#F3EFE8]">.env</code> / Vercel Environment Variables, lalu redeploy.
				</p>
			</div>
		{:else if data.setupMissing}
			<div class="rounded-[4px] border border-[#E5A024] bg-[#261E11] p-4 text-xs leading-relaxed text-[#F3EFE8]">
				<p class="font-bold text-[#F5C463]">Supabase Belum Dikonfigurasi</p>
				<p class="mt-1.5 text-[#C2B9AC]">
					Tambahkan <code class="rounded-[3px] bg-[#141210] px-1 py-0.5 text-[#F3EFE8]">PUBLIC_SUPABASE_URL</code> dan
					<code class="rounded-[3px] bg-[#141210] px-1 py-0.5 text-[#F3EFE8]">PUBLIC_SUPABASE_PUBLISHABLE_KEY</code> pada environment deployment (atau hubungkan
					integrasi otomatis Vercel–Supabase yang menyediakan <code class="rounded-[3px] bg-[#141210] px-1 py-0.5 text-[#F3EFE8]">SUPABASE_URL</code> &amp;
					<code class="rounded-[3px] bg-[#141210] px-1 py-0.5 text-[#F3EFE8]">SUPABASE_PUBLISHABLE_KEY</code>), lalu jalankan
					<code class="rounded-[3px] bg-[#141210] px-1 py-0.5 text-[#F3EFE8]">supabase/schema.sql</code>.
				</p>
			</div>
		{:else}
			{#if form?.error}
				<div
					role="alert"
					class="mb-4 rounded-[4px] border border-[#FCA5A5] bg-[#2A1517] px-3.5 py-2.5 text-xs font-medium text-[#FECACA]"
				>
					{form.error}
				</div>
			{/if}

			<form method="POST" action="?/signin" class="space-y-4">
				<input type="hidden" name="next" value={data.next} />

				<div>
					<label for="email" class="mb-1.5 block text-xs font-semibold text-[#F3EFE8]">
						Email Pemilik
					</label>
					<input
						id="email"
						name="email"
						type="email"
						required
						autocomplete="email"
						value={form?.email ?? ''}
						placeholder="email@example.com"
						class="control-border min-h-[44px] w-full bg-[#141210] px-3.5 text-sm text-[#F3EFE8] placeholder-[#A69D90]"
					/>
				</div>

				<div>
					<label for="password" class="mb-1.5 block text-xs font-semibold text-[#F3EFE8]">
						Password
					</label>
					<input
						id="password"
						name="password"
						type="password"
						required
						autocomplete="current-password"
						placeholder="Masukkan password"
						class="control-border min-h-[44px] w-full bg-[#141210] px-3.5 text-sm text-[#F3EFE8] placeholder-[#A69D90]"
					/>
				</div>

				<button
					type="submit"
					class="min-h-[46px] w-full rounded-[4px] bg-[#E5A024] px-4 text-sm font-bold text-[#14110C] transition-colors hover:bg-[#F0B23E] active:bg-[#D18F1B]"
				>
					Masuk ke Studio
				</button>
			</form>

			<p class="mt-5 text-center text-xs text-[#A69D90]">
				Akses privat. Pendaftaran publik dinonaktifkan di Supabase Auth.
			</p>
		{/if}
	</div>
</div>
