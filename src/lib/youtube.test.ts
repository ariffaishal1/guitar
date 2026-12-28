import { describe, expect, it } from 'vitest';
import {
	extractYouTubeId,
	getYouTubeEmbedUrl,
	getYouTubeThumbnailUrl,
	getYouTubeWatchUrl
} from './youtube';

describe('extractYouTubeId', () => {
	it('parses standard watch URLs with extra parameters', () => {
		expect(extractYouTubeId('https://www.youtube.com/watch?v=CD-E-LDc384&t=42s')).toBe('CD-E-LDc384');
		expect(extractYouTubeId('https://m.youtube.com/watch?list=PL123&v=XFkzRNyygfk')).toBe('XFkzRNyygfk');
	});

	it('parses youtu.be short URLs', () => {
		expect(extractYouTubeId('https://youtu.be/hTWKbfoikeg')).toBe('hTWKbfoikeg');
		expect(extractYouTubeId('youtu.be/IHS3qJdxefY?si=abc')).toBe('IHS3qJdxefY');
	});

	it('parses shorts, embed, and live URLs', () => {
		expect(extractYouTubeId('https://www.youtube.com/shorts/RRKJiM9Njr8')).toBe('RRKJiM9Njr8');
		expect(extractYouTubeId('https://www.youtube-nocookie.com/embed/dbB-mICjkQM?rel=0')).toBe('dbB-mICjkQM');
		expect(extractYouTubeId('https://www.youtube.com/live/94bGzWyHbu0')).toBe('94bGzWyHbu0');
	});

	it('accepts bare 11-character video IDs', () => {
		expect(extractYouTubeId('bzuuxp7dsxQ')).toBe('bzuuxp7dsxQ');
		expect(extractYouTubeId('  NZdjDUjzUiQ  ')).toBe('NZdjDUjzUiQ');
	});

	it('rejects invalid or non-YouTube URLs', () => {
		expect(extractYouTubeId('')).toBeNull();
		expect(extractYouTubeId(null)).toBeNull();
		expect(extractYouTubeId('https://vimeo.com/123456789')).toBeNull();
		expect(extractYouTubeId('https://youtube.com/watch?v=short')).toBeNull();
		expect(extractYouTubeId('bukan-url-youtube')).toBeNull();
	});
});

describe('YouTube URL builders', () => {
	it('builds privacy-enhanced embed, watch, and thumbnail URLs', () => {
		expect(getYouTubeEmbedUrl('CD-E-LDc384')).toBe(
			'https://www.youtube-nocookie.com/embed/CD-E-LDc384?autoplay=1&rel=0&modestbranding=1'
		);
		expect(getYouTubeWatchUrl('CD-E-LDc384')).toBe('https://www.youtube.com/watch?v=CD-E-LDc384');
		expect(getYouTubeThumbnailUrl('CD-E-LDc384')).toBe('https://i.ytimg.com/vi/CD-E-LDc384/hqdefault.jpg');
	});
});
