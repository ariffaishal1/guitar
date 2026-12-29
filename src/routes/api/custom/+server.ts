import type { CustomTuning } from '$lib/curriculum/types';
import { extractYouTubeId } from '$lib/youtube';
import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

const VALID_TUNINGS = new Set<CustomTuning>(['E Standard', 'Drop D', 'Other']);

export const POST: RequestHandler = async ({ request, locals }) => {
	if (!locals.supabase || !locals.userId) {
		return json({ error: 'Sesi tidak valid. Silakan login terlebih dahulu.' }, { status: 401 });
	}

	let body: {
		kind?: unknown;
		chapter_slug?: unknown;
		title?: unknown;
		artist?: unknown;
		tuning?: unknown;
		target_bpm?: unknown;
		youtube_url?: unknown;
		tab_text?: unknown;
	};
	try {
		body = await request.json();
	} catch {
		return json({ error: 'Format payload tidak valid.' }, { status: 400 });
	}

	const title = typeof body.title === 'string' ? body.title.trim() : '';
	if (!title) {
		return json({ error: 'Judul latihan/lagu wajib diisi.' }, { status: 400 });
	}

	const kind = body.kind === 'song' ? 'song' : 'drill';
	const chapterSlug =
		typeof body.chapter_slug === 'string' && body.chapter_slug.trim()
			? body.chapter_slug.trim()
			: null;
	const artist =
		typeof body.artist === 'string' && body.artist.trim() ? body.artist.trim() : null;
	const tuning: CustomTuning =
		typeof body.tuning === 'string' && VALID_TUNINGS.has(body.tuning as CustomTuning)
			? (body.tuning as CustomTuning)
			: 'E Standard';

	let targetBpm: number | null = null;
	if (body.target_bpm !== null && body.target_bpm !== undefined && body.target_bpm !== '') {
		const parsed = Number(body.target_bpm);
		if (!Number.isFinite(parsed) || parsed < 40 || parsed > 300) {
			return json({ error: 'Target BPM harus di antara 40–300.' }, { status: 400 });
		}
		targetBpm = Math.round(parsed);
	}

	let youtubeUrl: string | null = null;
	if (typeof body.youtube_url === 'string' && body.youtube_url.trim()) {
		const ytId = extractYouTubeId(body.youtube_url.trim());
		if (!ytId) {
			return json(
				{ error: 'URL YouTube tidak valid. Gunakan format watch?v=, youtu.be/, atau shorts/.' },
				{ status: 400 }
			);
		}
		youtubeUrl = body.youtube_url.trim();
	}

	const tabText = typeof body.tab_text === 'string' ? body.tab_text : '';

	const { data, error } = await locals.supabase
		.from('custom_items')
		.insert({
			user_id: locals.userId,
			kind,
			chapter_slug: chapterSlug,
			title,
			artist,
			tuning,
			target_bpm: targetBpm,
			youtube_url: youtubeUrl,
			tab_text: tabText
		})
		.select(
			'id, kind, chapter_slug, title, artist, tuning, target_bpm, youtube_url, tab_text, created_at'
		)
		.single();

	if (error) {
		return json({ error: error.message }, { status: 500 });
	}

	return json({ item: data }, { status: 201 });
};

export const DELETE: RequestHandler = async ({ url, locals }) => {
	if (!locals.supabase || !locals.userId) {
		return json({ error: 'Sesi tidak valid. Silakan login terlebih dahulu.' }, { status: 401 });
	}

	const id = url.searchParams.get('id')?.trim();
	if (!id) {
		return json({ error: 'ID item wajib disertakan.' }, { status: 400 });
	}

	const { error } = await locals.supabase
		.from('custom_items')
		.delete()
		.eq('user_id', locals.userId)
		.eq('id', id);

	if (error) {
		return json({ error: error.message }, { status: 500 });
	}

	const itemKey = `custom:${id}`;
	const [progressDel, logsDel] = await Promise.all([
		locals.supabase
			.from('item_progress')
			.delete()
			.eq('user_id', locals.userId)
			.eq('item_key', itemKey),
		locals.supabase
			.from('practice_logs')
			.delete()
			.eq('user_id', locals.userId)
			.eq('item_key', itemKey)
	]);
	if (progressDel.error) {
		console.error('[api/custom DELETE] Gagal membersihkan item_progress:', progressDel.error.message);
	}
	if (logsDel.error) {
		console.error('[api/custom DELETE] Gagal membersihkan practice_logs:', logsDel.error.message);
	}

	return json({ ok: true });
};
