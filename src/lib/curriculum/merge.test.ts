import { describe, expect, it } from 'vitest';
import {
	ALL_DRILLS,
	ALL_GATES,
	ALL_SONGS,
	CHAPTERS,
	computeNextBestBpm,
	computeOverallProgress,
	findLastPracticedItem,
	mergeChapterProgress,
	resolvePostLogStatus
} from './index';
import type { CustomItemRecord, ItemProgressRecord } from './types';

describe('curriculum v2 structure', () => {
	it('contains 10 chapters across 2 phases with 30 drills, 22 songs, and 30 gates', () => {
		expect(CHAPTERS).toHaveLength(10);
		expect(CHAPTERS.filter((c) => c.phase === 1)).toHaveLength(5);
		expect(CHAPTERS.filter((c) => c.phase === 2)).toHaveLength(5);
		expect(ALL_DRILLS).toHaveLength(30);
		expect(ALL_SONGS).toHaveLength(22);
		expect(ALL_GATES).toHaveLength(30);
	});
});

describe('progress calculation & merge', () => {
	it('computes best BPM without ever lowering the personal record', () => {
		expect(computeNextBestBpm(null, 110)).toBe(110);
		expect(computeNextBestBpm(125, 115)).toBe(125);
		expect(computeNextBestBpm(125, 132)).toBe(132);
		expect(computeNextBestBpm(100, 999)).toBe(300);
	});

	it('auto-promotes todo items to in_progress on log save while preserving mastered', () => {
		expect(resolvePostLogStatus(undefined)).toBe('in_progress');
		expect(resolvePostLogStatus('todo')).toBe('in_progress');
		expect(resolvePostLogStatus('in_progress')).toBe('in_progress');
		expect(resolvePostLogStatus('mastered')).toBe('mastered');
		expect(resolvePostLogStatus('in_progress', 'mastered')).toBe('mastered');
	});

	it('merges drills, songs, and graduation gates while excluding bonus songs', () => {
		const progressMap: Record<string, ItemProgressRecord> = {
			'drill:b1-silence-test': {
				item_key: 'drill:b1-silence-test',
				status: 'mastered',
				best_bpm: 110,
				notes: '',
				last_practiced_at: '2026-12-28T08:00:00Z'
			},
			'song:b1-creep': {
				item_key: 'song:b1-creep',
				status: 'mastered',
				best_bpm: null,
				notes: '',
				last_practiced_at: '2026-12-28T09:00:00Z'
			},
			'gate:bab-1-reset-akustik-muting-1': {
				item_key: 'gate:bab-1-reset-akustik-muting-1',
				status: 'mastered',
				best_bpm: null,
				notes: '',
				last_practiced_at: '2026-12-28T09:15:00Z'
			},
			'song:b10-sweet-child-bonus': {
				item_key: 'song:b10-sweet-child-bonus',
				status: 'mastered',
				best_bpm: null,
				notes: '',
				last_practiced_at: '2026-12-28T09:30:00Z'
			}
		};

		const bab1 = mergeChapterProgress(CHAPTERS[0], progressMap);
		expect(bab1.drillsDone).toBe(1);
		expect(bab1.drillsTotal).toBe(3);
		expect(bab1.songsDone).toBe(1);
		expect(bab1.songsTotal).toBe(2);
		expect(bab1.gatesDone).toBe(1);
		expect(bab1.gatesTotal).toBe(3);
		expect(bab1.totalDone).toBe(3);
		expect(bab1.totalItems).toBe(8);
		expect(bab1.percent).toBe(38);

		const bab10 = mergeChapterProgress(CHAPTERS[9], progressMap);
		expect(bab10.songsTotal).toBe(1); // bonus song excluded from denominator
		expect(bab10.songsDone).toBe(0);

		const overall = computeOverallProgress(progressMap);
		expect(overall.phase1Done).toBe(3);
		expect(overall.phase2Done).toBe(0);
		expect(overall.gatesDone).toBe(1);
		expect(overall.gatesTotal).toBe(30);
		expect(overall.totalDone).toBe(3);
	});

	it('finds most recently practiced drill or custom item (ignoring gate items)', () => {
		const customItems: CustomItemRecord[] = [
			{
				id: 'abc-123',
				kind: 'song',
				chapter_slug: 'bab-4-drop-d-gallops-pedal-point',
				title: 'Seven Years',
				artist: 'Saosin',
				tuning: 'Other',
				target_bpm: 150,
				youtube_url: null,
				tab_text: '',
				created_at: '2026-12-27T10:00:00Z'
			}
		];

		const progressMap: Record<string, ItemProgressRecord> = {
			'drill:b4-metal-gallops': {
				item_key: 'drill:b4-metal-gallops',
				status: 'in_progress',
				best_bpm: 125,
				notes: '',
				last_practiced_at: '2026-12-28T10:00:00Z'
			},
			'custom:abc-123': {
				item_key: 'custom:abc-123',
				status: 'in_progress',
				best_bpm: 138,
				notes: '',
				last_practiced_at: '2026-12-28T11:30:00Z'
			},
			'gate:bab-1-reset-akustik-muting-1': {
				item_key: 'gate:bab-1-reset-akustik-muting-1',
				status: 'mastered',
				best_bpm: null,
				notes: '',
				last_practiced_at: '2026-12-28T12:00:00Z'
			}
		};

		const last = findLastPracticedItem(progressMap, customItems);
		expect(last?.itemKey).toBe('custom:abc-123');
		expect(last?.href).toBe('/latihan/custom-abc-123');
		expect(last?.title).toBe('Saosin - Seven Years');
	});
});
