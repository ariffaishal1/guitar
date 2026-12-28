const VIDEO_ID_REGEX = /^[A-Za-z0-9_-]{11}$/;

/**
 * Extracts an 11-character YouTube video ID from common YouTube URL formats
 * (`watch?v=`, `youtu.be/`, `shorts/`, `embed/`, `live/`) or a bare 11-char ID.
 * Returns `null` if the input is empty or not a valid YouTube reference.
 */
export function extractYouTubeId(input: string | null | undefined): string | null {
	if (!input) return null;
	const trimmed = input.trim();
	if (!trimmed) return null;

	if (VIDEO_ID_REGEX.test(trimmed)) {
		return trimmed;
	}

	let parsed: URL;
	try {
		parsed = new URL(trimmed.startsWith('http://') || trimmed.startsWith('https://') ? trimmed : `https://${trimmed}`);
	} catch {
		return null;
	}

	const host = parsed.hostname.replace(/^www\./, '').toLowerCase();

	if (host === 'youtu.be') {
		const candidate = parsed.pathname.split('/').filter(Boolean)[0] ?? '';
		return VIDEO_ID_REGEX.test(candidate) ? candidate : null;
	}

	const isYouTubeHost =
		host === 'youtube.com' ||
		host === 'm.youtube.com' ||
		host === 'music.youtube.com' ||
		host === 'youtube-nocookie.com';

	if (!isYouTubeHost) {
		return null;
	}

	const vParam = parsed.searchParams.get('v');
	if (vParam && VIDEO_ID_REGEX.test(vParam)) {
		return vParam;
	}

	const segments = parsed.pathname.split('/').filter(Boolean);
	if (segments.length >= 2 && ['embed', 'shorts', 'live', 'v'].includes(segments[0])) {
		const candidate = segments[1];
		return VIDEO_ID_REGEX.test(candidate) ? candidate : null;
	}

	return null;
}

export function getYouTubeEmbedUrl(videoId: string): string {
	return `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`;
}

export function getYouTubeWatchUrl(videoId: string): string {
	return `https://www.youtube.com/watch?v=${videoId}`;
}

export function getYouTubeThumbnailUrl(videoId: string): string {
	return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
}
