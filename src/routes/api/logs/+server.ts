import { computeNextBestBpm, resolvePostLogStatus } from '$lib/curriculum';
import type { ProgressStatus } from '$lib/curriculum/types';
import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

const VALID_STATUSES = new Set<ProgressStatus>(['todo', 'in_progress', 'mastered']);

export const POST: RequestHandler = async ({ request, locals }) => {
	if (!locals.supabase || !locals.userId) {
		return json({ error: 'Sesi tidak valid. Silakan login terlebih dahulu.' }, { status: 401 });
	}

	let body: { item_key?: unknown; bpm?: unknown; duration_sec?: unknown; status?: unknown };
	try {
		body = await request.json();
	} catch {
		return json({ error: 'Format payload tidak valid.' }, { status: 400 });
	}

	const itemKey = typeof body.item_key === 'string' ? body.item_key.trim() : '';
	const bpmNum = Number(body.bpm);
	const durationNum =
		body.duration_sec === null || body.duration_sec === undefined
			? null
			: Math.max(0, Math.round(Number(body.duration_sec)));

	if (!itemKey || !Number.isFinite(bpmNum) || bpmNum < 40 || bpmNum > 300) {
		return json({ error: 'Data BPM tidak valid (rentang 40–300).' }, { status: 400 });
	}

	const safeBpm = Math.round(bpmNum);
	const now = new Date().toISOString();

	const { data: log, error: logError } = await locals.supabase
		.from('practice_logs')
		.insert({
			user_id: locals.userId,
			item_key: itemKey,
			bpm: safeBpm,
			duration_sec: durationNum !== null && Number.isFinite(durationNum) ? durationNum : null,
			created_at: now
		})
		.select('id, item_key, bpm, duration_sec, created_at')
		.single();

	if (logError) {
		return json({ error: logError.message }, { status: 500 });
	}

	const { data: existing } = await locals.supabase
		.from('item_progress')
		.select('status, best_bpm, notes')
		.eq('user_id', locals.userId)
		.eq('item_key', itemKey)
		.maybeSingle();

	const explicitStatus =
		typeof body.status === 'string' && VALID_STATUSES.has(body.status as ProgressStatus)
			? (body.status as ProgressStatus)
			: undefined;

	const nextStatus = resolvePostLogStatus(
		existing?.status as ProgressStatus | undefined,
		explicitStatus
	);
	const nextBest = computeNextBestBpm(existing?.best_bpm as number | null | undefined, safeBpm);

	const { data: progress, error: progressError } = await locals.supabase
		.from('item_progress')
		.upsert(
			{
				user_id: locals.userId,
				item_key: itemKey,
				status: nextStatus,
				best_bpm: nextBest,
				notes: (existing?.notes as string | undefined) ?? '',
				last_practiced_at: now
			},
			{ onConflict: 'user_id,item_key' }
		)
		.select('item_key, status, best_bpm, notes, last_practiced_at')
		.single();

	if (progressError) {
		return json({ error: progressError.message }, { status: 500 });
	}

	return json({ log, progress }, { status: 201 });
};
