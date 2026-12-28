import type { Subdivision } from '$lib/audio/metronomeMath';
import type { FretboardConfig, TuningId } from '$lib/guitar/fretboard';

export type ProgressStatus = 'todo' | 'in_progress' | 'mastered';
export type CustomTuning = TuningId | 'Other';
export type PhaseId = 1 | 2;
export type AudioTechnique = 'normal' | 'palm_mute' | 'dead_note' | 'bend' | 'legato';

export interface DemoVideo {
	id: string;
	title: string;
	channel: string;
	youtubeId: string;
	durationHint: string;
	whatToWatch: string;
	searchQuery: string;
}

export interface DiagnosticTip {
	symptom: string;
	cause: string;
	fix: string;
}

export interface ChapterHandbook {
	goal: string;
	toneTip?: string;
	coreConcepts: string[];
	mechanics: string[];
	commonMistakes: DiagnosticTip[];
	demoVideos: DemoVideo[];
}

export interface RoutineBlock {
	order: number;
	label: string;
	durationMin: number;
	focus: string;
	targetHref?: string;
	targetLabel?: string;
}

export interface GraduationGate {
	id: string;
	itemKey: string; // 'gate:<slug>-<no>'
	text: string;
}

export interface AudioPatternNote {
	string: 1 | 2 | 3 | 4 | 5 | 6;
	fret: number;
	beat: number;
	durationBeats: number;
	technique?: AudioTechnique;
	bendSemitones?: number;
}

export interface DrillLevel {
	level: 1 | 2 | 3;
	title: string;
	startBpm: number;
	targetBpm: number;
	defaultSubdivision: Subdivision;
	tab: string;
	fretboard: FretboardConfig;
	tip: string;
	audioNotes: AudioPatternNote[];
	loopBeats: number;
}

export interface DrillItem {
	id: string;
	itemKey: string; // 'drill:<id>'
	chapterSlug: string;
	title: string;
	sourceCredit: string;
	tuning: TuningId;
	timeSignature: string;
	whyItMatters: string;
	stepByStep: string[];
	diagnostics: DiagnosticTip[];
	levels: [DrillLevel, DrillLevel, DrillLevel];
	/** Convenience summary derived from level 1 startBpm & level 3 targetBpm */
	startBpm: number;
	targetBpm: number;
	defaultSubdivision: Subdivision;
}

export interface SongPracticeStage {
	stage: 1 | 2 | 3;
	title: string;
	tempoHint: string;
	focus: string;
}

export interface SongItem {
	id: string;
	itemKey: string; // 'song:<id>'
	chapterSlug: string;
	title: string;
	artist: string;
	tuning: string;
	focusTag: string;
	youtubeId: string;
	tabUrl?: string;
	chordUrl?: string;
	note?: string;
	isBonus?: boolean;
	practiceStages: [SongPracticeStage, SongPracticeStage, SongPracticeStage];
}

export interface Chapter {
	slug: string;
	number: number;
	phase: PhaseId;
	phaseLabel: string;
	title: string;
	shortTitle: string;
	toneStage: string;
	summary: string;
	tunings: string[];
	handbook: ChapterHandbook;
	routine: RoutineBlock[];
	graduationGates: GraduationGate[];
	drills: DrillItem[];
	songs: SongItem[];
}

export interface ItemProgressRecord {
	item_key: string;
	status: ProgressStatus;
	best_bpm: number | null;
	notes: string;
	last_practiced_at: string;
}

export interface PracticeLogRecord {
	id: string;
	item_key: string;
	bpm: number;
	duration_sec: number | null;
	created_at: string;
}

export interface CustomItemRecord {
	id: string;
	kind: 'drill' | 'song';
	chapter_slug: string | null;
	title: string;
	artist: string | null;
	tuning: CustomTuning;
	target_bpm: number | null;
	youtube_url: string | null;
	tab_text: string;
	created_at: string;
}

export interface ChapterProgressSummary {
	slug: string;
	drillsDone: number;
	drillsTotal: number;
	songsDone: number;
	songsTotal: number;
	gatesDone: number;
	gatesTotal: number;
	totalDone: number;
	totalItems: number;
	percent: number;
}

export interface OverallProgressSummary {
	phase1Done: number;
	phase1Total: number;
	phase1Percent: number;
	phase2Done: number;
	phase2Total: number;
	phase2Percent: number;
	gatesDone: number;
	gatesTotal: number;
	totalDone: number;
	totalItems: number;
	totalPercent: number;
}

export interface LastPracticedRef {
	itemKey: string;
	title: string;
	subtitle: string;
	href: string;
	tuning: string;
	bestBpm: number | null;
	lastPracticedAt: string;
}
