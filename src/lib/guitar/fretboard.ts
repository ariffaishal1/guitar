export type TuningId = 'E Standard' | 'Drop D';

export interface FretMarker {
	/** 1 = high e (paling tipis), 6 = low E/D (paling tebal) */
	string: 1 | 2 | 3 | 4 | 5 | 6;
	fret: number;
	isRoot?: boolean;
	finger?: 1 | 2 | 3 | 4;
	label?: string;
}

export interface FretboardConfig {
	tuning: TuningId;
	minFret: number;
	maxFret: number;
	markers: FretMarker[];
	caption?: string;
}

const CHROMATIC_NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'] as const;

const TUNING_DISPLAY_STRINGS: Record<TuningId, [string, string, string, string, string, string]> = {
	'E Standard': ['e', 'B', 'G', 'D', 'A', 'E'],
	'Drop D': ['e', 'B', 'G', 'D', 'A', 'D']
};

/** Semitone index in CHROMATIC_NOTES ordered high-to-low (string 1..6) */
const TUNING_OPEN_OFFSETS: Record<TuningId, [number, number, number, number, number, number]> = {
	'E Standard': [4, 11, 7, 2, 9, 4],
	'Drop D': [4, 11, 7, 2, 9, 2]
};

/**
 * Returns the 6 open string labels ordered high-to-low (string 1 to string 6).
 */
export function getTuningStrings(tuning: TuningId): string[] {
	return [...TUNING_DISPLAY_STRINGS[tuning]];
}

/**
 * Returns the chromatic note name at the given fret.
 * `stringNumber` is 1-indexed (1 = high e, 6 = low E / D).
 */
export function getNoteAtFret(tuning: TuningId, stringNumber: number, fret: number): string {
	const index = Math.min(Math.max(Math.round(stringNumber) - 1, 0), 5);
	const safeFret = Math.max(0, Math.round(fret));
	const openOffset = TUNING_OPEN_OFFSETS[tuning][index];
	return CHROMATIC_NOTES[(openOffset + safeFret) % 12];
}

export const STANDARD_INLAY_FRETS = [3, 5, 7, 9, 12, 15, 17, 19, 21, 24] as const;
