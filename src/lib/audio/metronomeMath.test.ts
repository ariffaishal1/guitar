import { describe, expect, it } from 'vitest';
import {
	calculateTapTempo,
	clampBpm,
	computeNextRampBpm,
	getSubdivisionOffsets
} from './metronomeMath';

describe('getSubdivisionOffsets', () => {
	it('returns accurate beat offsets for all 5 subdivisions', () => {
		expect(getSubdivisionOffsets('1/4')).toEqual([0]);
		expect(getSubdivisionOffsets('1/8')).toEqual([0, 0.5]);
		expect(getSubdivisionOffsets('1/16')).toEqual([0, 0.25, 0.5, 0.75]);
		expect(getSubdivisionOffsets('gallop')).toEqual([0, 0.5, 0.75]);

		const triplets = getSubdivisionOffsets('triplet');
		expect(triplets).toHaveLength(3);
		expect(triplets[0]).toBeCloseTo(0);
		expect(triplets[1]).toBeCloseTo(1 / 3);
		expect(triplets[2]).toBeCloseTo(2 / 3);
	});
});

describe('clampBpm & auto-ramp', () => {
	it('clamps BPM between 40 and 240 and rounds decimals', () => {
		expect(clampBpm(20)).toBe(40);
		expect(clampBpm(300)).toBe(240);
		expect(clampBpm(124.6)).toBe(125);
		expect(clampBpm(Number.NaN)).toBe(100);
	});

	it('ramps BPM smoothly without exceeding ceiling', () => {
		expect(computeNextRampBpm(120, 5, 160)).toBe(125);
		expect(computeNextRampBpm(158, 5, 160)).toBe(160);
		expect(computeNextRampBpm(238, 5)).toBe(240);
	});
});

describe('calculateTapTempo', () => {
	it('returns null when fewer than 2 valid taps exist', () => {
		expect(calculateTapTempo([])).toBeNull();
		expect(calculateTapTempo([1000])).toBeNull();
		expect(calculateTapTempo([1000, 4000])).toBeNull();
	});

	it('computes accurate tempo from evenly spaced taps', () => {
		// 500ms interval = 120 BPM
		expect(calculateTapTempo([0, 500, 1000, 1500])).toBe(120);
		// Resets window after long pause (>2000ms), then uses 400ms = 150 BPM
		expect(calculateTapTempo([0, 500, 4000, 4400, 4800])).toBe(150);
	});
});
