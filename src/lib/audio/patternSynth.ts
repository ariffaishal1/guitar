import { clampBpm } from '$lib/audio/metronomeMath';
import type { AudioPatternNote } from '$lib/curriculum/types';
import type { TuningId } from '$lib/guitar/fretboard';
import { getBendTargetFrequency, getFrequencyAtFret } from '$lib/guitar/pitch';

export interface PatternSynthCallbacks {
	onBeat?: (beatIndex: number) => void;
	onRunningChange?: (running: boolean) => void;
}

function createSoftClipCurve(amount = 14): Float32Array<ArrayBuffer> {
	const samples = 256;
	const buffer = new ArrayBuffer(samples * 4);
	const curve = new Float32Array(buffer);
	const deg = Math.PI / 180;
	for (let i = 0; i < samples; i++) {
		const x = (i * 2) / samples - 1;
		curve[i] = ((3 + amount) * x * 20 * deg) / (Math.PI + amount * Math.abs(x));
	}
	return curve;
}

/**
 * Lightweight zero-SoundFont Web Audio API pattern synthesizer for guitar tab previews.
 * Uses a lookahead scheduler so loops stay rhythmically tight across desktop and mobile.
 */
export class PatternSynthEngine {
	private audioCtx: AudioContext | null = null;
	private noiseBuffer: AudioBuffer | null = null;
	private driveCurve: Float32Array<ArrayBuffer> | null = null;
	private timerId: ReturnType<typeof setInterval> | null = null;
	private visualTimers: Array<ReturnType<typeof setTimeout>> = [];

	private readonly lookaheadMs = 25;
	private readonly scheduleAheadSec = 0.12;

	private isRunning = false;
	private bpm = 100;
	private tuning: TuningId = 'E Standard';
	private notes: AudioPatternNote[] = [];
	private loopBeats = 4;

	private nextLoopStartTime = 0;
	private callbacks: PatternSynthCallbacks;

	constructor(callbacks: PatternSynthCallbacks = {}) {
		this.callbacks = callbacks;
	}

	setPattern(tuning: TuningId, notes: AudioPatternNote[], loopBeats: number): void {
		this.tuning = tuning;
		this.notes = [...notes];
		this.loopBeats = Math.max(1, loopBeats);
	}

	setBpm(bpm: number): void {
		this.bpm = clampBpm(bpm);
	}

	getRunning(): boolean {
		return this.isRunning;
	}

	async start(): Promise<void> {
		if (this.isRunning || this.notes.length === 0) return;
		if (typeof window === 'undefined') return;

		const AudioCtor =
			window.AudioContext ||
			(window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
		if (!AudioCtor) return;

		if (!this.audioCtx) {
			this.audioCtx = new AudioCtor();
			this.driveCurve = createSoftClipCurve(12);
			this.noiseBuffer = this.buildNoiseBuffer(this.audioCtx);
		}

		if (this.audioCtx.state === 'suspended') {
			await this.audioCtx.resume();
		}

		this.isRunning = true;
		this.nextLoopStartTime = this.audioCtx.currentTime + 0.05;
		this.callbacks.onRunningChange?.(true);

		this.scheduler();
		this.timerId = setInterval(() => this.scheduler(), this.lookaheadMs);
	}

	stop(): void {
		if (!this.isRunning) return;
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
		this.noiseBuffer = null;
		this.driveCurve = null;
	}

	private buildNoiseBuffer(ctx: AudioContext): AudioBuffer {
		const sampleCount = Math.floor(ctx.sampleRate * 0.06);
		const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
		const data = buffer.getChannelData(0);
		for (let i = 0; i < sampleCount; i++) {
			data[i] = (Math.random() * 2 - 1) * (1 - i / sampleCount);
		}
		return buffer;
	}

	private scheduler(): void {
		if (!this.audioCtx || !this.isRunning) return;

		const secondsPerBeat = 60.0 / this.bpm;
		while (this.nextLoopStartTime < this.audioCtx.currentTime + this.scheduleAheadSec) {
			const loopStart = this.nextLoopStartTime;
			this.scheduleLoop(loopStart, secondsPerBeat);
			this.nextLoopStartTime += this.loopBeats * secondsPerBeat;
		}
	}

	private scheduleLoop(loopStart: number, secondsPerBeat: number): void {
		if (!this.audioCtx) return;

		for (const note of this.notes) {
			const startTime = loopStart + note.beat * secondsPerBeat;
			const durationSec = Math.max(0.05, note.durationBeats * secondsPerBeat);
			this.triggerNote(note, startTime, durationSec);
		}

		const wholeBeats = Math.max(1, Math.ceil(this.loopBeats));
		for (let b = 0; b < wholeBeats; b++) {
			const beatTime = loopStart + b * secondsPerBeat;
			const delayMs = Math.max(0, (beatTime - this.audioCtx.currentTime) * 1000);
			const timer = setTimeout(() => {
				if (this.isRunning) {
					this.callbacks.onBeat?.(b);
				}
				this.visualTimers = this.visualTimers.filter((t) => t !== timer);
			}, delayMs);
			this.visualTimers.push(timer);
		}
	}

	private triggerNote(note: AudioPatternNote, startTime: number, durationSec: number): void {
		if (!this.audioCtx) return;
		const ctx = this.audioCtx;
		const technique = note.technique ?? 'normal';

		if (technique === 'dead_note') {
			if (!this.noiseBuffer) return;
			const src = ctx.createBufferSource();
			src.buffer = this.noiseBuffer;

			const filter = ctx.createBiquadFilter();
			filter.type = 'bandpass';
			filter.frequency.setValueAtTime(900, startTime);
			filter.Q.setValueAtTime(2.2, startTime);

			const gain = ctx.createGain();
			gain.gain.setValueAtTime(0.0001, startTime);
			gain.gain.linearRampToValueAtTime(0.22, startTime + 0.004);
			gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.048);

			src.connect(filter);
			filter.connect(gain);
			gain.connect(ctx.destination);

			src.start(startTime);
			src.stop(startTime + 0.055);
			return;
		}

		const freq = getFrequencyAtFret(this.tuning, note.string, note.fret);

		const oscMain = ctx.createOscillator();
		const oscSub = ctx.createOscillator();
		oscMain.type = 'sawtooth';
		oscSub.type = 'triangle';

		oscMain.frequency.setValueAtTime(freq, startTime);
		oscSub.frequency.setValueAtTime(freq, startTime);

		if (technique === 'bend') {
			const semitones = note.bendSemitones ?? 2;
			const targetFreq = getBendTargetFrequency(this.tuning, note.string, note.fret, semitones);
			const rampEnd = startTime + Math.max(0.06, durationSec * 0.38);
			oscMain.frequency.linearRampToValueAtTime(targetFreq, rampEnd);
			oscSub.frequency.linearRampToValueAtTime(targetFreq, rampEnd);
		}

		const shaper = ctx.createWaveShaper();
		if (this.driveCurve) {
			shaper.curve = this.driveCurve;
		}
		shaper.oversample = '2x';

		const filter = ctx.createBiquadFilter();
		filter.type = 'lowpass';
		filter.Q.setValueAtTime(technique === 'palm_mute' ? 1.8 : 1.1, startTime);

		const gain = ctx.createGain();
		const subGain = ctx.createGain();
		subGain.gain.setValueAtTime(0.35, startTime);

		const isPalmMute = technique === 'palm_mute';
		const isLegato = technique === 'legato';

		const envDuration = isPalmMute ? Math.min(0.13, durationSec) : Math.max(0.09, durationSec);
		const peakGain = isPalmMute ? 0.24 : isLegato ? 0.14 : 0.17;
		const attackSec = isLegato ? 0.018 : 0.004;

		filter.frequency.setValueAtTime(isPalmMute ? 620 : 2250, startTime);
		if (!isPalmMute) {
			filter.frequency.exponentialRampToValueAtTime(980, startTime + envDuration);
		}

		gain.gain.setValueAtTime(0.0001, startTime);
		gain.gain.linearRampToValueAtTime(peakGain, startTime + attackSec);
		gain.gain.exponentialRampToValueAtTime(0.0001, startTime + envDuration + 0.02);

		oscMain.connect(filter);
		oscSub.connect(subGain);
		subGain.connect(filter);
		filter.connect(shaper);
		shaper.connect(gain);
		gain.connect(ctx.destination);

		const stopAt = startTime + envDuration + 0.03;
		oscMain.start(startTime);
		oscSub.start(startTime);
		oscMain.stop(stopAt);
		oscSub.stop(stopAt);
	}
}
