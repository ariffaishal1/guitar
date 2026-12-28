import { computeNextBestBpm, resolvePostLogStatus } from '$lib/curriculum';
import type {
	CustomItemRecord,
	CustomTuning,
	ItemProgressRecord,
	PracticeLogRecord,
	ProgressStatus
} from '$lib/curriculum/types';

const STORAGE_KEY = 'fretforge_preview_v1';

interface PreviewState {
	progress: Record<string, ItemProgressRecord>;
	logs: PracticeLogRecord[];
	customItems: CustomItemRecord[];
}

function emptyState(): PreviewState {
	return {
		progress: {},
		logs: [],
		customItems: []
	};
}

function readRaw(): PreviewState {
	if (typeof window === 'undefined') return emptyState();
	try {
		const raw = window.localStorage.getItem(STORAGE_KEY);
		if (!raw) return emptyState();
		const parsed = JSON.parse(raw) as Partial<PreviewState>;
		return {
			progress: parsed.progress && typeof parsed.progress === 'object' ? parsed.progress : {},
			logs: Array.isArray(parsed.logs) ? parsed.logs : [],
			customItems: Array.isArray(parsed.customItems) ? parsed.customItems : []
		};
	} catch {
		return emptyState();
	}
}

function writeRaw(state: PreviewState): void {
	if (typeof window === 'undefined') return;
	try {
		window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
	} catch {
		// Ignore quota errors
	}
}

class PreviewStore {
	progress = $state<Record<string, ItemProgressRecord>>({});
	logs = $state<PracticeLogRecord[]>([]);
	customItems = $state<CustomItemRecord[]>([]);
	hydrated = $state(false);

	hydrate(): void {
		if (typeof window === 'undefined') return;
		const data = readRaw();
		this.progress = data.progress;
		this.logs = data.logs;
		this.customItems = data.customItems;
		this.hydrated = true;
	}

	private persist(): void {
		writeRaw({
			progress: this.progress,
			logs: this.logs,
			customItems: this.customItems
		});
	}

	upsertProgress(input: {
		item_key: string;
		status?: ProgressStatus;
		notes?: string;
		best_bpm?: number | null;
	}): ItemProgressRecord {
		if (!this.hydrated) this.hydrate();
		const existing = this.progress[input.item_key];
		const updated: ItemProgressRecord = {
			item_key: input.item_key,
			status: input.status ?? existing?.status ?? 'todo',
			best_bpm:
				input.best_bpm !== undefined ? input.best_bpm : (existing?.best_bpm ?? null),
			notes: input.notes !== undefined ? input.notes : (existing?.notes ?? ''),
			last_practiced_at: new Date().toISOString()
		};
		this.progress = { ...this.progress, [input.item_key]: updated };
		this.persist();
		return updated;
	}

	addLog(input: {
		item_key: string;
		bpm: number;
		duration_sec?: number | null;
		status?: ProgressStatus;
	}): { log: PracticeLogRecord; progress: ItemProgressRecord } {
		if (!this.hydrated) this.hydrate();
		const now = new Date().toISOString();
		const log: PracticeLogRecord = {
			id: crypto.randomUUID(),
			item_key: input.item_key,
			bpm: Math.max(40, Math.min(300, Math.round(input.bpm))),
			duration_sec: input.duration_sec ?? null,
			created_at: now
		};

		const existing = this.progress[input.item_key];
		const updatedProgress: ItemProgressRecord = {
			item_key: input.item_key,
			status: resolvePostLogStatus(existing?.status, input.status),
			best_bpm: computeNextBestBpm(existing?.best_bpm, log.bpm),
			notes: existing?.notes ?? '',
			last_practiced_at: now
		};

		this.logs = [log, ...this.logs].slice(0, 500);
		this.progress = { ...this.progress, [input.item_key]: updatedProgress };
		this.persist();
		return { log, progress: updatedProgress };
	}

	getLogsForItem(itemKey: string, limit = 16): PracticeLogRecord[] {
		return this.logs.filter((l) => l.item_key === itemKey).slice(0, limit);
	}

	addCustomItem(input: {
		kind: 'drill' | 'song';
		chapter_slug: string | null;
		title: string;
		artist: string | null;
		tuning: CustomTuning;
		target_bpm: number | null;
		youtube_url: string | null;
		tab_text: string;
	}): CustomItemRecord {
		if (!this.hydrated) this.hydrate();
		const item: CustomItemRecord = {
			id: crypto.randomUUID(),
			kind: input.kind,
			chapter_slug: input.chapter_slug,
			title: input.title,
			artist: input.artist,
			tuning: input.tuning,
			target_bpm: input.target_bpm,
			youtube_url: input.youtube_url,
			tab_text: input.tab_text,
			created_at: new Date().toISOString()
		};
		this.customItems = [item, ...this.customItems];
		this.persist();
		return item;
	}

	deleteCustomItem(id: string): void {
		if (!this.hydrated) this.hydrate();
		this.customItems = this.customItems.filter((item) => item.id !== id);
		const key = `custom:${id}`;
		const nextProgress = { ...this.progress };
		delete nextProgress[key];
		this.progress = nextProgress;
		this.logs = this.logs.filter((l) => l.item_key !== key);
		this.persist();
	}

	getCustomItemById(id: string): CustomItemRecord | undefined {
		return this.customItems.find((item) => item.id === id);
	}
}

export const previewStore = new PreviewStore();
