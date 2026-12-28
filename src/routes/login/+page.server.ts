import { isServerSupabaseSecretKeyMisconfigured } from '$lib/server/supabaseConfig';
import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, url }) => {
	if (locals.userId) {
		redirect(303, '/');
	}

	return {
		setupMissing: url.searchParams.get('setup') === 'missing' || !locals.isSupabaseConfigured,
		secretKeyMisconfigured: isServerSupabaseSecretKeyMisconfigured(),
		next: url.searchParams.get('next') ?? '/'
	};
};

export const actions: Actions = {
	signin: async ({ request, locals, url }) => {
		if (!locals.supabase) {
			return fail(503, {
				error: 'Supabase belum dikonfigurasi. Lengkapi .env terlebih dahulu.',
				email: ''
			});
		}

		const formData = await request.formData();
		const email = String(formData.get('email') ?? '').trim();
		const password = String(formData.get('password') ?? '');
		const rawNext = String(formData.get('next') ?? url.searchParams.get('next') ?? '/');
		const safeNext = rawNext.startsWith('/') && !rawNext.startsWith('//') ? rawNext : '/';

		if (!email || !password) {
			return fail(400, { error: 'Email dan password wajib diisi.', email });
		}

		const { error } = await locals.supabase.auth.signInWithPassword({ email, password });

		if (error) {
			const isUnconfirmed =
				error.code === 'email_not_confirmed' ||
				error.message.toLowerCase().includes('not confirmed');
			return fail(401, {
				error: isUnconfirmed
					? 'Email akun belum terkonfirmasi. Buka Supabase Dashboard → Authentication → Users, konfirmasi email atau hapus lalu buat ulang dengan opsi "Auto Confirm User" dicentang.'
					: 'Email atau password tidak sesuai. Pastikan akun sudah dibuat di Supabase Auth.',
				email
			});
		}

		redirect(303, safeNext);
	},

	signout: async ({ locals }) => {
		if (locals.supabase) {
			await locals.supabase.auth.signOut();
		}
		redirect(303, '/login');
	}
};
