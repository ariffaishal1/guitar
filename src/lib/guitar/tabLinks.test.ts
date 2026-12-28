import { ALL_SONGS } from '$lib/curriculum';
import { describe, expect, it } from 'vitest';
import {
	getSongsterrTabUrl,
	getUltimateGuitarUrl,
	normalizeTabSearchQuery
} from './tabLinks';

describe('normalizeTabSearchQuery', () => {
	it('combines artist and title for standard songs', () => {
		expect(normalizeTabSearchQuery('Creep', 'Radiohead')).toBe('Radiohead Creep');
	});

	it('strips parenthetical annotations from song titles', () => {
		expect(normalizeTabSearchQuery('Fade to Black (Outro Solo)', 'Metallica')).toBe(
			'Metallica Fade to Black'
		);
	});

	it('replaces tildes with hyphens for band names', () => {
		expect(normalizeTabSearchQuery("Driver's High", "L'Arc~en~Ciel")).toBe(
			"L'Arc-en-Ciel Driver's High"
		);
	});

	it('handles missing or empty artist cleanly', () => {
		expect(normalizeTabSearchQuery('  Creep  ', null)).toBe('Creep');
		expect(normalizeTabSearchQuery('Creep (Acoustic)', '')).toBe('Creep');
	});

	it('preserves special characters for proper URL encoding', () => {
		expect(normalizeTabSearchQuery('Seek & Destroy', 'Metallica')).toBe(
			'Metallica Seek & Destroy'
		);
		expect(normalizeTabSearchQuery("Sweet Child O' Mine", "Guns N' Roses")).toBe(
			"Guns N' Roses Sweet Child O' Mine"
		);
		expect(normalizeTabSearchQuery('Dead!', 'My Chemical Romance')).toBe(
			'My Chemical Romance Dead!'
		);
	});
});

describe('tab and chord URL builders', () => {
	it('builds encoded Songsterr and Ultimate Guitar search URLs', () => {
		expect(getSongsterrTabUrl('Seek & Destroy', 'Metallica')).toBe(
			'https://www.songsterr.com/?pattern=Metallica%20Seek%20%26%20Destroy'
		);
		expect(getUltimateGuitarUrl('Seek & Destroy', 'Metallica')).toBe(
			'https://www.ultimate-guitar.com/search.php?search_type=title&value=Metallica%20Seek%20%26%20Destroy'
		);
		expect(getSongsterrTabUrl('   ', null)).toBe('https://www.songsterr.com/');
		expect(getUltimateGuitarUrl('   ', '')).toBe('https://www.ultimate-guitar.com/');
	});

	it('generates valid non-empty URLs for all 22 curriculum songs', () => {
		expect(ALL_SONGS).toHaveLength(22);

		for (const song of ALL_SONGS) {
			const songsterrUrl = new URL(getSongsterrTabUrl(song.title, song.artist));
			expect(songsterrUrl.origin).toBe('https://www.songsterr.com');
			expect(songsterrUrl.pathname).toBe('/');
			expect(songsterrUrl.searchParams.get('pattern')?.trim().length).toBeGreaterThan(0);

			const ugUrl = new URL(getUltimateGuitarUrl(song.title, song.artist));
			expect(ugUrl.origin).toBe('https://www.ultimate-guitar.com');
			expect(ugUrl.pathname).toBe('/search.php');
			expect(ugUrl.searchParams.get('search_type')).toBe('title');
			expect(ugUrl.searchParams.get('value')?.trim().length).toBeGreaterThan(0);
		}
	});
});
