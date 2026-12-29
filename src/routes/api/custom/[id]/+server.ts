import type { CustomTuning } from '$lib/curriculum/types';
import { extractYouTubeId } from '$lib/youtube';
import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

const VALID_TUNINGS = new Set<CustomTuning>(['E Standard', 'Drop D', 'Other']);

export const PATCH: RequestHandler = async ({ params, request, locals }) => {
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

	const updates: Record<string, unknown> = {};

	if (typeof body.title === 'string') {
		const trimmed = body.title.trim();
		if (!trimmed) return json({ error: 'Judul tidak boleh kosong.' }, { status: 400 });
		updates.title = trimmed;
	}
	if (body.kind === 'drill' || body.kind === 'song') {
		updates.kind = body.kind;
	}
	if (body.chapter_slug !== undefined) {
		updates.chapter_slug =
			typeof body.chapter_slug === 'string' && body.chapter_slug.trim()
				? body.chapter_slug.trim()
				: null;
	}
	if (body.artist !== undefined) {
		updates.artist =
			typeof body.artist === 'string' && body.artist.trim() ? body.artist.trim() : null;
	}
	if (typeof body.tuning === 'string' && VALID_TUNINGS.has(body.tuning as CustomTuning)) {
		updates.tuning = body.tuning;
	}
	if (body.target_bpm !== undefined) {
		if (body.target_bpm === null || body.target_bpm === '') {
			updates.target_bpm = null;
		} else {
			const parsed = Number(body.target_bpm);
			if (!Number.isFinite(parsed) || parsed < 40 || parsed > 300) {
				return json({ error: 'Target BPM harus di antara 40–300.' }, { status: 400 });
			}
			updates.target_bpm = Math.round(parsed);
		}
	}
	if (body.youtube_url !== undefined) {
		if (body.youtube_url === null || body.youtube_url === '') {
			updates.youtube_url = null;
		} else if (typeof body.youtube_url === 'string') {
			const ytId = extractYouTubeId(body.youtube_url.trim());
			if (!ytId) {
				return json({ error: 'URL YouTube tidak valid.' }, { status: 400 });
			}
			updates.youtube_url = body.youtube_url.trim();
		}
	}
	if (typeof body.tab_text === 'string') {
		updates.tab_text = body.tab_text;
	}

	const { data, error } = await locals.supabase
		.from('custom_items')
		.update(updates)
		.eq('user_id', locals.userId)
		.eq('id', params.id)
		.select(
			'id, kind, chapter_slug, title, artist, tuning, target_bpm, youtube_url, tab_text, created_at'
		)
		.single();

	if (error) {
		return json({ error: error.message }, { status: 500 });
	}

	return json({ item: data });
};

export const DELETE: RequestHandler = async ({ params, locals }) => {
	if (!locals.supabase || !locals.userId) {
		return json({ error: 'Sesi tidak valid. Silakan login terlebih dahulu.' }, { status: 401 });
	}

	const { error } = await locals.supabase
		.from('custom_items')
		.delete()
		.eq('user_id', locals.userId)
		.eq('id', params.id);

	if (error) {
		return json({ error: error.message }, { status: 500 });
	}

	const itemKey = `custom:${params.id}`;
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
		console.error(
			'[api/custom/[id] DELETE] Gagal membersihkan item_progress:',
			progressDel.error.message
		);
	}
	if (logsDel.error) {
		console.error(
			'[api/custom/[id] DELETE] Gagal membersihkan practice_logs:',
			logsDel.error.message
		);
	}

	return json({ ok: true });
};
