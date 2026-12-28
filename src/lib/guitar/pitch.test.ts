import { describe, expect, it } from 'vitest';
import {
	getBendTargetFrequency,
	getFrequencyAtFret,
	getMidiAtFret,
	midiToFrequency
} from './pitch';

describe('guitar pitch calculations', () => {
	it('computes accurate open-string MIDI values for E Standard and Drop D', () => {
		expect(getMidiAtFret('E Standard', 6, 0)).toBe(40); // E2
		expect(getMidiAtFret('E Standard', 1, 0)).toBe(64); // e4
		expect(getMidiAtFret('Drop D', 6, 0)).toBe(38); // D2
		expect(getMidiAtFret('Drop D', 5, 0)).toBe(45); // A2 unchanged
	});

	it('converts MIDI to accurate concert-pitch frequencies', () => {
		expect(midiToFrequency(69)).toBeCloseTo(440, 2);
		expect(getFrequencyAtFret('E Standard', 6, 0)).toBeCloseTo(82.41, 2); // E2
		expect(getFrequencyAtFret('Drop D', 6, 0)).toBeCloseTo(73.42, 2); // D2
		expect(getFrequencyAtFret('E Standard', 1, 5)).toBeCloseTo(440, 2); // A4
	});

	it('computes accurate bend target frequencies', () => {
		// G string fret 7 (D4, 293.66 Hz) bent up 2 semitones -> E4 (329.63 Hz)
		expect(getFrequencyAtFret('E Standard', 3, 7)).toBeCloseTo(293.66, 2);
		expect(getBendTargetFrequency('E Standard', 3, 7, 2)).toBeCloseTo(329.63, 2);
		// Half-step bend (+1 semitone) -> D#4 (311.13 Hz)
		expect(getBendTargetFrequency('E Standard', 3, 7, 1)).toBeCloseTo(311.13, 2);
	});
});
