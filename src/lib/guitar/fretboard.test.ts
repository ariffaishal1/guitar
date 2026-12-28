import { describe, expect, it } from 'vitest';
import { getNoteAtFret, getTuningStrings } from './fretboard';

describe('fretboard tuning mapping', () => {
	it('returns E Standard and Drop D strings ordered high-to-low', () => {
		expect(getTuningStrings('E Standard')).toEqual(['e', 'B', 'G', 'D', 'A', 'E']);
		expect(getTuningStrings('Drop D')).toEqual(['e', 'B', 'G', 'D', 'A', 'D']);
	});

	it('maps chromatic notes accurately on E Standard', () => {
		expect(getNoteAtFret('E Standard', 6, 0)).toBe('E');
		expect(getNoteAtFret('E Standard', 6, 5)).toBe('A');
		expect(getNoteAtFret('E Standard', 6, 12)).toBe('E');
		expect(getNoteAtFret('E Standard', 5, 3)).toBe('C');
		expect(getNoteAtFret('E Standard', 1, 8)).toBe('C');
	});

	it('maps chromatic notes accurately on Drop D (only string 6 lowers a whole step)', () => {
		expect(getNoteAtFret('Drop D', 6, 0)).toBe('D');
		expect(getNoteAtFret('Drop D', 6, 2)).toBe('E');
		expect(getNoteAtFret('Drop D', 6, 5)).toBe('G');
		expect(getNoteAtFret('Drop D', 6, 7)).toBe('A');
		expect(getNoteAtFret('Drop D', 6, 8)).toBe('A#');
		// Strings 1..5 remain unchanged
		expect(getNoteAtFret('Drop D', 5, 5)).toBe('D');
		expect(getNoteAtFret('Drop D', 3, 2)).toBe('A');
	});
});
