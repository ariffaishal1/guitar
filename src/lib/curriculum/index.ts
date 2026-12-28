import { ALL_DRILLS, ALL_GATES, ALL_SONGS, CHAPTERS } from './chapters';
import type {
	Chapter,
	ChapterProgressSummary,
	CustomItemRecord,
	DrillItem,
	ItemProgressRecord,
	LastPracticedRef,
	OverallProgressSummary,
	ProgressStatus,
	SongItem
} from './types';

export { ALL_DRILLS, ALL_GATES, ALL_SONGS, CHAPTERS };

export function getChapterBySlug(slug: string): Chapter | undefined {
	return CHAPTERS.find((chapter) => chapter.slug === slug);
}

export function getDrillById(id: string): DrillItem | undefined {
	return ALL_DRILLS.find((drill) => drill.id === id);
}

export function getSongByItemKey(itemKey: string): SongItem | undefined {
	return ALL_SONGS.find((song) => song.itemKey === itemKey);
}

export function indexProgressByKey(
	rows: ItemProgressRecord[]
): Record<string, ItemProgressRecord> {
	const map: Record<string, ItemProgressRecord> = {};
	for (const row of rows) {
		map[row.item_key] = row;
	}
	return map;
}

export function computeNextBestBpm(currentBest: number | null | undefined, newBpm: number): number {
	const safeNew = Math.max(40, Math.min(300, Math.round(newBpm)));
	if (currentBest === null || currentBest === undefined || !Number.isFinite(currentBest)) {
		return safeNew;
	}
	return Math.max(currentBest, safeNew);
}

export function resolvePostLogStatus(
	currentStatus: ProgressStatus | undefined,
	explicitStatus?: ProgressStatus
): ProgressStatus {
	if (explicitStatus) return explicitStatus;
	if (!currentStatus || currentStatus === 'todo') return 'in_progress';
	return currentStatus;
}

export function mergeChapterProgress(
	chapter: Chapter,
	progressMap: Record<string, ItemProgressRecord>
): ChapterProgressSummary {
	const countedSongs = chapter.songs.filter((s) => !s.isBonus);
	const drillsDone = chapter.drills.filter(
		(d) => progressMap[d.itemKey]?.status === 'mastered'
	).length;
	const songsDone = countedSongs.filter(
		(s) => progressMap[s.itemKey]?.status === 'mastered'
	).length;
	const gatesDone = chapter.graduationGates.filter(
		(g) => progressMap[g.itemKey]?.status === 'mastered'
	).length;

	const totalItems = chapter.drills.length + countedSongs.length + chapter.graduationGates.length;
	const totalDone = drillsDone + songsDone + gatesDone;
	const percent = totalItems > 0 ? Math.round((totalDone / totalItems) * 100) : 0;

	return {
		slug: chapter.slug,
		drillsDone,
		drillsTotal: chapter.drills.length,
		songsDone,
		songsTotal: countedSongs.length,
		gatesDone,
		gatesTotal: chapter.graduationGates.length,
		totalDone,
		totalItems,
		percent
	};
}

export function computeOverallProgress(
	progressMap: Record<string, ItemProgressRecord>
): OverallProgressSummary {
	let phase1Done = 0;
	let phase1Total = 0;
	let phase2Done = 0;
	let phase2Total = 0;
	let gatesDone = 0;
	let gatesTotal = 0;

	for (const chapter of CHAPTERS) {
		const summary = mergeChapterProgress(chapter, progressMap);
		gatesDone += summary.gatesDone;
		gatesTotal += summary.gatesTotal;

		if (chapter.phase === 1) {
			phase1Done += summary.totalDone;
			phase1Total += summary.totalItems;
		} else {
			phase2Done += summary.totalDone;
			phase2Total += summary.totalItems;
		}
	}

	const totalDone = phase1Done + phase2Done;
	const totalItems = phase1Total + phase2Total;

	return {
		phase1Done,
		phase1Total,
		phase1Percent: phase1Total > 0 ? Math.round((phase1Done / phase1Total) * 100) : 0,
		phase2Done,
		phase2Total,
		phase2Percent: phase2Total > 0 ? Math.round((phase2Done / phase2Total) * 100) : 0,
		gatesDone,
		gatesTotal,
		totalDone,
		totalItems,
		totalPercent: totalItems > 0 ? Math.round((totalDone / totalItems) * 100) : 0
	};
}

export function findLastPracticedItem(
	progressMap: Record<string, ItemProgressRecord>,
	customItems: CustomItemRecord[] = []
): LastPracticedRef | null {
	const entries = Object.values(progressMap).filter((row) => Boolean(row.last_practiced_at));
	if (entries.length === 0) return null;

	entries.sort(
		(a, b) => new Date(b.last_practiced_at).getTime() - new Date(a.last_practiced_at).getTime()
	);

	for (const entry of entries) {
		if (entry.item_key.startsWith('drill:')) {
			const drillId = entry.item_key.slice('drill:'.length);
			const drill = getDrillById(drillId);
			if (drill) {
				const chapter = getChapterBySlug(drill.chapterSlug);
				return {
					itemKey: entry.item_key,
					title: drill.title,
					subtitle: chapter ? `Bab ${chapter.number}: ${chapter.shortTitle}` : 'Latihan Inti',
					href: `/latihan/${drill.id}`,
					tuning: drill.tuning,
					bestBpm: entry.best_bpm,
					lastPracticedAt: entry.last_practiced_at
				};
			}
		} else if (entry.item_key.startsWith('song:')) {
			const song = getSongByItemKey(entry.item_key);
			if (song) {
				const chapter = getChapterBySlug(song.chapterSlug);
				return {
					itemKey: entry.item_key,
					title: `${song.artist} - ${song.title}`,
					subtitle: chapter ? `Lagu Bab ${chapter.number}` : 'Lagu Referensi',
					href: `/bab/${song.chapterSlug}#lagu`,
					tuning: song.tuning,
					bestBpm: entry.best_bpm,
					lastPracticedAt: entry.last_practiced_at
				};
			}
		} else if (entry.item_key.startsWith('custom:')) {
			const customId = entry.item_key.slice('custom:'.length);
			const custom = customItems.find((item) => item.id === customId);
			if (custom) {
				return {
					itemKey: entry.item_key,
					title: custom.artist ? `${custom.artist} - ${custom.title}` : custom.title,
					subtitle: custom.kind === 'song' ? 'Lagu Custom' : 'Drill Custom',
					href: `/latihan/custom-${custom.id}`,
					tuning: custom.tuning,
					bestBpm: entry.best_bpm,
					lastPracticedAt: entry.last_practiced_at
				};
			}
		}
	}

	return null;
}

export function getStatusLabel(status: ProgressStatus | undefined): string {
	switch (status) {
		case 'mastered':
			return 'Selesai';
		case 'in_progress':
			return 'Sedang Dilatih';
		default:
			return 'Belum';
	}
}
