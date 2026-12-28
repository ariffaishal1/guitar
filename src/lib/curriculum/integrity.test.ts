import { describe, expect, it } from 'vitest';
import { CHAPTERS } from './index';

const YT_ID_REGEX = /^[A-Za-z0-9_-]{11}$/;

describe('v2 10-chapter curriculum integrity', () => {
	it('contains exactly 10 chapters (5 Phase 1 + 5 Phase 2) with unique slugs', () => {
		expect(CHAPTERS).toHaveLength(10);
		expect(CHAPTERS.filter((c) => c.phase === 1)).toHaveLength(5);
		expect(CHAPTERS.filter((c) => c.phase === 2)).toHaveLength(5);

		const slugs = new Set(CHAPTERS.map((c) => c.slug));
		expect(slugs.size).toBe(10);
		expect(CHAPTERS.map((c) => c.number)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
	});

	it('gives every chapter a complete handbook, verified demo videos, 4-block routine (30–45 min), and unique graduation gates', () => {
		const gateKeys = new Set<string>();

		for (const ch of CHAPTERS) {
			expect(ch.handbook.goal.length, `${ch.slug} goal`).toBeGreaterThan(20);
			expect(ch.handbook.coreConcepts.length, `${ch.slug} coreConcepts`).toBeGreaterThanOrEqual(2);
			expect(ch.handbook.mechanics.length, `${ch.slug} mechanics`).toBeGreaterThanOrEqual(2);
			expect(ch.handbook.commonMistakes.length, `${ch.slug} commonMistakes`).toBeGreaterThanOrEqual(2);
			expect(ch.handbook.demoVideos.length, `${ch.slug} demoVideos`).toBeGreaterThanOrEqual(1);

			for (const video of ch.handbook.demoVideos) {
				expect(video.youtubeId, `${ch.slug} demo ${video.id}`).toMatch(YT_ID_REGEX);
				expect(video.whatToWatch.length).toBeGreaterThan(15);
				expect(video.searchQuery.length).toBeGreaterThan(5);
			}

			expect(ch.routine, `${ch.slug} routine blocks`).toHaveLength(4);
			const totalMin = ch.routine.reduce((sum, block) => sum + block.durationMin, 0);
			expect(totalMin, `${ch.slug} routine total minutes`).toBeGreaterThanOrEqual(30);
			expect(totalMin, `${ch.slug} routine total minutes`).toBeLessThanOrEqual(45);

			expect(ch.graduationGates.length, `${ch.slug} gates`).toBeGreaterThanOrEqual(3);
			for (const gate of ch.graduationGates) {
				expect(gate.itemKey, `${ch.slug} gate prefix`).toMatch(/^gate:/);
				expect(gateKeys.has(gate.itemKey), `duplicate gate ${gate.itemKey}`).toBe(false);
				gateKeys.add(gate.itemKey);
			}
		}
	});

	it('gives every drill unique keys, step-by-step guide, diagnostics, and 3 valid progressive levels with audioNotes', () => {
		const drillIds = new Set<string>();
		const drillKeys = new Set<string>();

		for (const ch of CHAPTERS) {
			expect(ch.drills.length, `${ch.slug} drills count`).toBeGreaterThanOrEqual(2);

			for (const drill of ch.drills) {
				expect(drillIds.has(drill.id), `duplicate drill id ${drill.id}`).toBe(false);
				expect(drillKeys.has(drill.itemKey), `duplicate drill key ${drill.itemKey}`).toBe(false);
				drillIds.add(drill.id);
				drillKeys.add(drill.itemKey);

				expect(drill.chapterSlug).toBe(ch.slug);
				expect(drill.stepByStep.length, `${drill.id} steps`).toBeGreaterThanOrEqual(2);
				expect(drill.diagnostics.length, `${drill.id} diagnostics`).toBeGreaterThanOrEqual(1);
				expect(drill.levels, `${drill.id} levels`).toHaveLength(3);
				expect(drill.levels.map((l) => l.level)).toEqual([1, 2, 3]);

				for (const lvl of drill.levels) {
					expect(lvl.startBpm, `${drill.id} lv${lvl.level} start<=target`).toBeLessThanOrEqual(
						lvl.targetBpm
					);
					expect(lvl.tab.trim().length, `${drill.id} lv${lvl.level} tab`).toBeGreaterThan(20);
					expect(
						lvl.fretboard.markers.length,
						`${drill.id} lv${lvl.level} markers`
					).toBeGreaterThanOrEqual(1);
					expect(lvl.loopBeats, `${drill.id} lv${lvl.level} loopBeats`).toBeGreaterThan(0);
					expect(
						lvl.audioNotes.length,
						`${drill.id} lv${lvl.level} audioNotes`
					).toBeGreaterThanOrEqual(1);

					for (const note of lvl.audioNotes) {
						expect(note.string, `${drill.id} lv${lvl.level} string`).toBeGreaterThanOrEqual(1);
						expect(note.string, `${drill.id} lv${lvl.level} string`).toBeLessThanOrEqual(6);
						expect(note.fret, `${drill.id} lv${lvl.level} fret`).toBeGreaterThanOrEqual(0);
						expect(note.beat, `${drill.id} lv${lvl.level} beat`).toBeGreaterThanOrEqual(0);
						expect(note.beat, `${drill.id} lv${lvl.level} beat<loop`).toBeLessThan(lvl.loopBeats);
						expect(note.durationBeats, `${drill.id} lv${lvl.level} duration`).toBeGreaterThan(0);
					}
				}
			}
		}
	});

	it('gives every song unique keys, valid 11-char YouTube ID, and 3 practice stages', () => {
		const songKeys = new Set<string>();

		for (const ch of CHAPTERS) {
			const nonBonus = ch.songs.filter((s) => !s.isBonus);
			expect(nonBonus.length, `${ch.slug} non-bonus songs`).toBeGreaterThanOrEqual(1);

			for (const song of ch.songs) {
				expect(songKeys.has(song.itemKey), `duplicate song ${song.itemKey}`).toBe(false);
				songKeys.add(song.itemKey);
				expect(song.youtubeId, `${song.id} youtubeId`).toMatch(YT_ID_REGEX);
				if (song.tabUrl) {
					expect(song.tabUrl, `${song.id} tabUrl`).toMatch(/^https:\/\//);
				}
				if (song.chordUrl) {
					expect(song.chordUrl, `${song.id} chordUrl`).toMatch(/^https:\/\//);
				}
				expect(song.practiceStages, `${song.id} practiceStages`).toHaveLength(3);
				expect(song.practiceStages.map((s) => s.stage)).toEqual([1, 2, 3]);
			}
		}
	});
});
