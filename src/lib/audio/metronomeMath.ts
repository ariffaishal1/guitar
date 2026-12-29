export type Subdivision = '1/4' | '1/8' | 'triplet' | '1/16' | 'gallop';

export const MIN_BPM = 40;
export const MAX_BPM = 240;

export const SUBDIVISION_OPTIONS: Array<{ id: Subdivision; label: string; hint: string }> = [
	{ id: '1/4', label: '1/4', hint: 'Not seperempat (quarter notes)' },
	{ id: '1/8', label: '1/8', hint: 'Not seperdelapan (eighth notes)' },
	{ id: 'triplet', label: 'Triplet', hint: 'Triplet seperdelapan' },
	{ id: '1/16', label: '1/16', hint: 'Not seperenam belas (sixteenth notes)' },
	{ id: 'gallop', label: 'Gallop', hint: 'Pola gallop: satu not 1/8 diikuti dua not 1/16 (D-U-D)' }
];

/**
 * Returns fractional offsets inside a single quarter-note beat `[0, 1)`.
 * - `gallop` = `[0, 0.5, 0.75]` (classic metal gallop: 8th note + two 16th notes)
 */
export function getSubdivisionOffsets(subdivision: Subdivision): number[] {
	switch (subdivision) {
		case '1/4':
			return [0];
		case '1/8':
			return [0, 0.5];
		case 'triplet':
			return [0, 1 / 3, 2 / 3];
		case '1/16':
			return [0, 0.25, 0.5, 0.75];
		case 'gallop':
			return [0, 0.5, 0.75];
	}
}

export function clampBpm(bpm: number): number {
	if (!Number.isFinite(bpm)) return 100;
	return Math.min(MAX_BPM, Math.max(MIN_BPM, Math.round(bpm)));
}

export function computeNextRampBpm(
	currentBpm: number,
	step: number,
	maxBpm: number = MAX_BPM
): number {
	const safeMax = Math.min(MAX_BPM, Math.max(MIN_BPM, Math.round(maxBpm)));
	const safeStep = Math.max(1, Math.round(step));
	return Math.min(safeMax, clampBpm(currentBpm) + safeStep);
}

/**
 * Computes BPM from recent tap timestamps (ms). Uses up to the last 6 taps
 * and ignores intervals separated by more than 2000ms.
 */
export function calculateTapTempo(timestampsMs: number[]): number | null {
	if (timestampsMs.length < 2) return null;
	const recent = timestampsMs.slice(-6);
	const intervals: number[] = [];

	for (let i = 1; i < recent.length; i++) {
		const diff = recent[i] - recent[i - 1];
		if (diff > 150 && diff <= 2000) {
			intervals.push(diff);
		} else if (diff > 2000) {
			intervals.length = 0;
		}
	}

	if (intervals.length === 0) return null;
	const avgMs = intervals.reduce((sum, val) => sum + val, 0) / intervals.length;
	return clampBpm(60000 / avgMs);
}
