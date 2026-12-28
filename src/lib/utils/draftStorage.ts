export interface PracticeDraft {
	notes: string;
	bpm: number;
	savedAt: string;
}

const DRAFT_PREFIX = 'fretforge_draft_';

export function savePracticeDraft(itemKey: string, draft: Omit<PracticeDraft, 'savedAt'>): void {
	if (typeof window === 'undefined') return;
	try {
		const payload: PracticeDraft = {
			notes: draft.notes,
			bpm: draft.bpm,
			savedAt: new Date().toISOString()
		};
		window.sessionStorage.setItem(`${DRAFT_PREFIX}${itemKey}`, JSON.stringify(payload));
	} catch {
		// Ignore quota or privacy mode errors
	}
}

export function loadPracticeDraft(itemKey: string): PracticeDraft | null {
	if (typeof window === 'undefined') return null;
	try {
		const raw = window.sessionStorage.getItem(`${DRAFT_PREFIX}${itemKey}`);
		if (!raw) return null;
		const parsed = JSON.parse(raw) as Partial<PracticeDraft>;
		if (typeof parsed.notes !== 'string' || typeof parsed.bpm !== 'number') return null;
		return {
			notes: parsed.notes,
			bpm: parsed.bpm,
			savedAt: typeof parsed.savedAt === 'string' ? parsed.savedAt : new Date().toISOString()
		};
	} catch {
		return null;
	}
}

export function clearPracticeDraft(itemKey: string): void {
	if (typeof window === 'undefined') return;
	try {
		window.sessionStorage.removeItem(`${DRAFT_PREFIX}${itemKey}`);
	} catch {
		// Ignore storage errors
	}
}
