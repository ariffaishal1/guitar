import type { ProgressStatus } from '$lib/curriculum/types';
import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

const VALID_STATUSES = new Set<ProgressStatus>(['todo', 'in_progress', 'mastered']);

export const POST: RequestHandler = async ({ request, locals }) => {
	if (!locals.supabase || !locals.userId) {
		return json({ error: 'Sesi tidak valid. Silakan login terlebih dahulu.' }, { status: 401 });
	}

	let body: { item_key?: unknown; status?: unknown; notes?: unknown };
	try {
		body = await request.json();
	} catch {
		return json({ error: 'Format payload tidak valid.' }, { status: 400 });
	}

	const itemKey = typeof body.item_key === 'string' ? body.item_key.trim() : '';
	if (!itemKey) {
		return json({ error: 'item_key wajib diisi.' }, { status: 400 });
	}

	const { data: existing } = await locals.supabase
		.from('item_progress')
		.select('status, best_bpm, notes')
		.eq('user_id', locals.userId)
		.eq('item_key', itemKey)
		.maybeSingle();

	const statusInput =
		typeof body.status === 'string' && VALID_STATUSES.has(body.status as ProgressStatus)
			? (body.status as ProgressStatus)
			: (existing?.status as ProgressStatus | undefined) ?? 'todo';

	const notesInput =
		typeof body.notes === 'string' ? body.notes : ((existing?.notes as string | undefined) ?? '');

	const payload = {
		user_id: locals.userId,
		item_key: itemKey,
		status: statusInput,
		best_bpm: existing?.best_bpm ?? null,
		notes: notesInput,
		last_practiced_at: new Date().toISOString()
	};

	const { data, error } = await locals.supabase
		.from('item_progress')
		.upsert(payload, { onConflict: 'user_id,item_key' })
		.select('item_key, status, best_bpm, notes, last_practiced_at')
		.single();

	if (error) {
		return json({ error: error.message }, { status: 500 });
	}

	return json({ progress: data });
};
