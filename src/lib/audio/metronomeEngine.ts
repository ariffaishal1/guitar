import {
	clampBpm,
	computeNextRampBpm,
	getSubdivisionOffsets,
	type Subdivision
} from './metronomeMath';

export interface MetronomeCallbacks {
	onBeat?: (beatIndex: number, barCount: number) => void;
	onBpmChange?: (bpm: number) => void;
	onRunningChange?: (running: boolean) => void;
}

export interface AutoRampConfig {
	enabled: boolean;
	step: number;
	everyBars: number;
	maxBpm: number;
}

/**
 * High-precision Web Audio API lookahead scheduler (Chris Wilson pattern).
 * Avoids JS setInterval drift and handles iOS/Android autoplay unlock cleanly.
 */
export class MetronomeEngine {
	private audioCtx: AudioContext | null = null;
	private timerId: ReturnType<typeof setInterval> | null = null;
	private readonly lookaheadMs = 25;
	private readonly scheduleAheadSec = 0.1;
	private readonly beatsPerBar = 4;

	private isRunning = false;
	private bpm = 120;
	private subdivision: Subdivision = '1/4';
	private autoRamp: AutoRampConfig = {
		enabled: false,
		step: 5,
		everyBars: 4,
		maxBpm: 200
	};

	private currentBeat = 0;
	private barCount = 0;
	private nextNoteTime = 0;
	private sessionStartedAt: number | null = null;
	private accumulatedSec = 0;
	private visualTimers: Array<ReturnType<typeof setTimeout>> = [];
	private callbacks: MetronomeCallbacks;

	constructor(callbacks: MetronomeCallbacks = {}) {
		this.callbacks = callbacks;
	}

	setBpm(bpm: number): void {
		this.bpm = clampBpm(bpm);
	}

	getBpm(): number {
		return this.bpm;
	}

	setSubdivision(subdivision: Subdivision): void {
		this.subdivision = subdivision;
	}

	setAutoRamp(config: AutoRampConfig): void {
		this.autoRamp = { ...config };
	}

	getDurationSec(): number {
		const liveSec = this.sessionStartedAt ? (performance.now() - this.sessionStartedAt) / 1000 : 0;
		return Math.max(0, Math.round(this.accumulatedSec + liveSec));
	}

	resetDuration(): void {
		this.accumulatedSec = 0;
		if (this.isRunning) {
			this.sessionStartedAt = performance.now();
		} else {
			this.sessionStartedAt = null;
		}
	}

	async start(): Promise<void> {
		if (this.isRunning) return;

		if (typeof window === 'undefined') return;
		const AudioCtor =
			window.AudioContext ||
			(window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

		if (!AudioCtor) return;

		if (!this.audioCtx) {
			this.audioCtx = new AudioCtor();
		}

		if (this.audioCtx.state === 'suspended') {
			await this.audioCtx.resume();
		}

		this.isRunning = true;
		this.currentBeat = 0;
		this.barCount = 0;
		this.nextNoteTime = this.audioCtx.currentTime + 0.04;
		this.sessionStartedAt = performance.now();
		this.callbacks.onRunningChange?.(true);

		this.timerId = setInterval(() => this.scheduler(), this.lookaheadMs);
	}

	stop(): void {
		if (!this.isRunning) return;

		if (this.sessionStartedAt) {
			this.accumulatedSec += (performance.now() - this.sessionStartedAt) / 1000;
			this.sessionStartedAt = null;
		}

		this.isRunning = false;
		if (this.timerId !== null) {
			clearInterval(this.timerId);
			this.timerId = null;
		}

		for (const id of this.visualTimers) {
			clearTimeout(id);
		}
		this.visualTimers = [];
		this.callbacks.onRunningChange?.(false);
	}

	destroy(): void {
		this.stop();
		if (this.audioCtx) {
			void this.audioCtx.close().catch(() => {});
			this.audioCtx = null;
		}
	}

	private scheduler(): void {
		if (!this.audioCtx || !this.isRunning) return;

		while (this.nextNoteTime < this.audioCtx.currentTime + this.scheduleAheadSec) {
			this.scheduleBeat(this.currentBeat, this.nextNoteTime);
			this.advanceBeat();
		}
	}

	private scheduleBeat(beatIndex: number, beatTime: number): void {
		if (!this.audioCtx) return;

		const secondsPerBeat = 60.0 / this.bpm;
		const offsets = getSubdivisionOffsets(this.subdivision);

		offsets.forEach((offset, idx) => {
			const tickTime = beatTime + offset * secondsPerBeat;
			if (idx === 0) {
				const isAccent = beatIndex === 0;
				this.playClick(tickTime, isAccent ? 1200 : 880, isAccent ? 0.28 : 0.2, 0.032);
			} else {
				this.playClick(tickTime, 620, 0.12, 0.02);
			}
		});

		const delayMs = Math.max(0, (beatTime - this.audioCtx.currentTime) * 1000);
		const capturedBar = this.barCount;
		const timeoutId = setTimeout(() => {
			if (this.isRunning) {
				this.callbacks.onBeat?.(beatIndex, capturedBar);
			}
			this.visualTimers = this.visualTimers.filter((t) => t !== timeoutId);
		}, delayMs);
		this.visualTimers.push(timeoutId);
	}

	private advanceBeat(): void {
		const secondsPerBeat = 60.0 / this.bpm;
		this.nextNoteTime += secondsPerBeat;
		this.currentBeat += 1;

		if (this.currentBeat >= this.beatsPerBar) {
			this.currentBeat = 0;
			this.barCount += 1;

			if (
				this.autoRamp.enabled &&
				this.autoRamp.everyBars > 0 &&
				this.barCount % this.autoRamp.everyBars === 0 &&
				this.bpm < this.autoRamp.maxBpm
			) {
				const next = computeNextRampBpm(this.bpm, this.autoRamp.step, this.autoRamp.maxBpm);
				if (next !== this.bpm) {
					this.bpm = next;
					this.callbacks.onBpmChange?.(next);
				}
			}
		}
	}

	private playClick(time: number, frequency: number, peakGain: number, duration: number): void {
		if (!this.audioCtx) return;

		const osc = this.audioCtx.createOscillator();
		const gain = this.audioCtx.createGain();

		osc.type = 'triangle';
		osc.frequency.setValueAtTime(frequency, time);

		gain.gain.setValueAtTime(0.0001, time);
		gain.gain.linearRampToValueAtTime(peakGain, time + 0.002);
		gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

		osc.connect(gain);
		gain.connect(this.audioCtx.destination);

		osc.start(time);
		osc.stop(time + duration + 0.01);
	}
}
