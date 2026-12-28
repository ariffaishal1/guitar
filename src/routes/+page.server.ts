import { indexProgressByKey } from '$lib/curriculum';
import type { CustomItemRecord, ItemProgressRecord } from '$lib/curriculum/types';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	if (!locals.supabase || !locals.userId) {
		return {
			progressRows: [] as ItemProgressRecord[],
			customItems: [] as CustomItemRecord[]
		};
	}

	const [progressRes, customRes] = await Promise.all([
		locals.supabase
			.from('item_progress')
			.select('item_key, status, best_bpm, notes, last_practiced_at')
			.eq('user_id', locals.userId),
		locals.supabase
			.from('custom_items')
			.select(
				'id, kind, chapter_slug, title, artist, tuning, target_bpm, youtube_url, tab_text, created_at'
			)
			.eq('user_id', locals.userId)
			.order('created_at', { ascending: false })
	]);

	if (progressRes.error) {
		console.error('[route /] Gagal memuat item_progress:', progressRes.error.message);
	}
	if (customRes.error) {
		console.error('[route /] Gagal memuat custom_items:', customRes.error.message);
	}

	return {
		progressRows: (progressRes.data ?? []) as ItemProgressRecord[],
		progressMap: indexProgressByKey((progressRes.data ?? []) as ItemProgressRecord[]),
		customItems: (customRes.data ?? []) as CustomItemRecord[]
	};
};
