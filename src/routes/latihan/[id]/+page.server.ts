import { getChapterBySlug, getDrillById } from '$lib/curriculum';
import type {
	CustomItemRecord,
	ItemProgressRecord,
	PracticeLogRecord
} from '$lib/curriculum/types';
import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, locals }) => {
	const rawId = params.id;
	const isCustom = rawId.startsWith('custom-');

	if (isCustom) {
		const customId = rawId.slice('custom-'.length);

		if (locals.isPreviewMode) {
			return {
				mode: 'custom' as const,
				customId,
				drill: null,
				chapter: null,
				customItem: null as CustomItemRecord | null,
				progress: null as ItemProgressRecord | null,
				logs: [] as PracticeLogRecord[]
			};
		}

		if (!locals.supabase || !locals.userId) {
			error(401, 'Silakan login terlebih dahulu.');
		}

		const itemKey = `custom:${customId}`;
		const [customRes, progressRes, logsRes] = await Promise.all([
			locals.supabase
				.from('custom_items')
				.select(
					'id, kind, chapter_slug, title, artist, tuning, target_bpm, youtube_url, tab_text, created_at'
				)
				.eq('user_id', locals.userId)
				.eq('id', customId)
				.maybeSingle(),
			locals.supabase
				.from('item_progress')
				.select('item_key, status, best_bpm, notes, last_practiced_at')
				.eq('user_id', locals.userId)
				.eq('item_key', itemKey)
				.maybeSingle(),
			locals.supabase
				.from('practice_logs')
				.select('id, item_key, bpm, duration_sec, created_at')
				.eq('user_id', locals.userId)
				.eq('item_key', itemKey)
				.order('created_at', { ascending: false })
				.limit(16)
		]);

		if (customRes.error) {
			console.error(
				`[route /latihan/${rawId}] Gagal memuat custom_items:`,
				customRes.error.message
			);
		}
		if (progressRes.error) {
			console.error(
				`[route /latihan/${rawId}] Gagal memuat item_progress:`,
				progressRes.error.message
			);
		}
		if (logsRes.error) {
			console.error(
				`[route /latihan/${rawId}] Gagal memuat practice_logs:`,
				logsRes.error.message
			);
		}

		if (!customRes.data) {
			error(404, 'Drill atau lagu custom tidak ditemukan.');
		}

		const chapter = customRes.data.chapter_slug
			? (getChapterBySlug(customRes.data.chapter_slug) ?? null)
			: null;

		return {
			mode: 'custom' as const,
			customId,
			drill: null,
			chapter,
			customItem: customRes.data as CustomItemRecord,
			progress: (progressRes.data ?? null) as ItemProgressRecord | null,
			logs: (logsRes.data ?? []) as PracticeLogRecord[]
		};
	}

	const drill = getDrillById(rawId);
	if (!drill) {
		error(404, 'Materi latihan tidak ditemukan.');
	}

	const chapter = getChapterBySlug(drill.chapterSlug) ?? null;

	if (!locals.supabase || !locals.userId) {
		return {
			mode: 'drill' as const,
			customId: null,
			drill,
			chapter,
			customItem: null as CustomItemRecord | null,
			progress: null as ItemProgressRecord | null,
			logs: [] as PracticeLogRecord[]
		};
	}

	const [progressRes, logsRes] = await Promise.all([
		locals.supabase
			.from('item_progress')
			.select('item_key, status, best_bpm, notes, last_practiced_at')
			.eq('user_id', locals.userId)
			.eq('item_key', drill.itemKey)
			.maybeSingle(),
		locals.supabase
			.from('practice_logs')
			.select('id, item_key, bpm, duration_sec, created_at')
			.eq('user_id', locals.userId)
			.eq('item_key', drill.itemKey)
			.order('created_at', { ascending: false })
			.limit(16)
	]);

	if (progressRes.error) {
		console.error(
			`[route /latihan/${rawId}] Gagal memuat item_progress:`,
			progressRes.error.message
		);
	}
	if (logsRes.error) {
		console.error(`[route /latihan/${rawId}] Gagal memuat practice_logs:`, logsRes.error.message);
	}

	return {
		mode: 'drill' as const,
		customId: null,
		drill,
		chapter,
		customItem: null as CustomItemRecord | null,
		progress: (progressRes.data ?? null) as ItemProgressRecord | null,
		logs: (logsRes.data ?? []) as PracticeLogRecord[]
	};
};
