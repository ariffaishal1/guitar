import type { TuningId } from './fretboard';

/** Open-string MIDI note numbers ordered high-to-low (string 1..6). */
const OPEN_STRING_MIDI: Record<TuningId, [number, number, number, number, number, number]> = {
	'E Standard': [64, 59, 55, 50, 45, 40], // e4, B3, G3, D3, A2, E2
	'Drop D': [64, 59, 55, 50, 45, 38] // e4, B3, G3, D3, A2, D2
};

export function getMidiAtFret(tuning: TuningId, stringNumber: number, fret: number): number {
	const index = Math.min(Math.max(Math.round(stringNumber) - 1, 0), 5);
	const safeFret = Math.max(0, Math.round(fret));
	return OPEN_STRING_MIDI[tuning][index] + safeFret;
}

export function midiToFrequency(midi: number): number {
	return 440 * Math.pow(2, (midi - 69) / 12);
}

export function getFrequencyAtFret(tuning: TuningId, stringNumber: number, fret: number): number {
	return midiToFrequency(getMidiAtFret(tuning, stringNumber, fret));
}

export function getBendTargetFrequency(
	tuning: TuningId,
	stringNumber: number,
	fret: number,
	bendSemitones: number
): number {
	const startMidi = getMidiAtFret(tuning, stringNumber, fret);
	return midiToFrequency(startMidi + bendSemitones);
}
