/**
 * Normalizes a song title and optional artist name into a clean search query
 * suitable for external guitar tab and chord platforms (Songsterr, Ultimate Guitar).
 */
export function normalizeTabSearchQuery(title: string, artist?: string | null): string {
	const cleanArtist = (artist ?? '')
		.replace(/~/g, '-')
		.replace(/\s+/g, ' ')
		.trim();
	const cleanTitle = title
		.replace(/\s*\([^)]*\)/g, '')
		.replace(/~/g, '-')
		.replace(/\s+/g, ' ')
		.trim();

	return [cleanArtist, cleanTitle].filter(Boolean).join(' ');
}

export function getSongsterrTabUrl(title: string, artist?: string | null): string {
	const query = normalizeTabSearchQuery(title, artist);
	if (!query) return 'https://www.songsterr.com/';
	return `https://www.songsterr.com/?pattern=${encodeURIComponent(query)}`;
}

export function getUltimateGuitarUrl(title: string, artist?: string | null): string {
	const query = normalizeTabSearchQuery(title, artist);
	if (!query) return 'https://www.ultimate-guitar.com/';
	return `https://www.ultimate-guitar.com/search.php?search_type=title&value=${encodeURIComponent(query)}`;
}
