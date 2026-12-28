import { getChapterBySlug } from '$lib/curriculum';
import type { CustomItemRecord, ItemProgressRecord } from '$lib/curriculum/types';
import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, locals }) => {
	const chapter = getChapterBySlug(params.slug);
	if (!chapter) {
		error(404, 'Bab kurikulum tidak ditemukan.');
	}

	if (!locals.supabase || !locals.userId) {
		return {
			chapter,
			progressRows: [] as ItemProgressRecord[],
			linkedCustomItems: [] as CustomItemRecord[]
		};
	}

	const keys = [
		...chapter.drills.map((d) => d.itemKey),
		...chapter.songs.map((s) => s.itemKey),
		...chapter.graduationGates.map((g) => g.itemKey)
	];

	const [progressRes, customRes] = await Promise.all([
		locals.supabase
			.from('item_progress')
			.select('item_key, status, best_bpm, notes, last_practiced_at')
			.eq('user_id', locals.userId)
			.in('item_key', keys),
		locals.supabase
			.from('custom_items')
			.select(
				'id, kind, chapter_slug, title, artist, tuning, target_bpm, youtube_url, tab_text, created_at'
			)
			.eq('user_id', locals.userId)
			.eq('chapter_slug', chapter.slug)
			.order('created_at', { ascending: false })
	]);

	if (progressRes.error) {
		console.error(
			`[route /bab/${chapter.slug}] Gagal memuat item_progress:`,
			progressRes.error.message
		);
	}
	if (customRes.error) {
		console.error(
			`[route /bab/${chapter.slug}] Gagal memuat custom_items:`,
			customRes.error.message
		);
	}

	return {
		chapter,
		progressRows: (progressRes.data ?? []) as ItemProgressRecord[],
		linkedCustomItems: (customRes.data ?? []) as CustomItemRecord[]
	};
};
