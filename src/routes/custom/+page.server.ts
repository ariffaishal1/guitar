import type { CustomItemRecord, ItemProgressRecord } from '$lib/curriculum/types';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	if (!locals.supabase || !locals.userId) {
		return {
			items: [] as CustomItemRecord[],
			progressRows: [] as ItemProgressRecord[]
		};
	}

	const [itemsRes, progressRes] = await Promise.all([
		locals.supabase
			.from('custom_items')
			.select(
				'id, kind, chapter_slug, title, artist, tuning, target_bpm, youtube_url, tab_text, created_at'
			)
			.eq('user_id', locals.userId)
			.order('created_at', { ascending: false }),
		locals.supabase
			.from('item_progress')
			.select('item_key, status, best_bpm, notes, last_practiced_at')
			.eq('user_id', locals.userId)
			.like('item_key', 'custom:%')
	]);

	if (itemsRes.error) {
		console.error('[route /custom] Gagal memuat custom_items:', itemsRes.error.message);
	}
	if (progressRes.error) {
		console.error('[route /custom] Gagal memuat item_progress:', progressRes.error.message);
	}

	return {
		items: (itemsRes.data ?? []) as CustomItemRecord[],
		progressRows: (progressRes.data ?? []) as ItemProgressRecord[]
	};
};
