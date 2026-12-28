import { env } from '$env/dynamic/public';

export interface SupabaseEnvConfig {
	url: string;
	key: string;
}

const URL_KEYS = ['PUBLIC_SUPABASE_URL', 'SUPABASE_URL', 'NEXT_PUBLIC_SUPABASE_URL'] as const;
const PUBLISHABLE_KEY_NAMES = [
	'PUBLIC_SUPABASE_PUBLISHABLE_KEY',
	'PUBLIC_SUPABASE_ANON_KEY',
	'SUPABASE_PUBLISHABLE_KEY',
	'SUPABASE_ANON_KEY',
	'NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY',
	'NEXT_PUBLIC_SUPABASE_ANON_KEY'
] as const;

function firstNonEmpty(
	envMap: Record<string, string | undefined>,
	keys: readonly string[]
): string {
	for (const key of keys) {
		const value = envMap[key]?.trim() ?? '';
		if (value) return value;
	}
	return '';
}

function isPlaceholderValue(value: string): boolean {
	return (
		value.includes('your-project-ref') ||
		value.startsWith('your-') ||
		value.includes('<') ||
		value.includes('>')
	);
}

function normalizeHttpUrl(rawUrl: string): string | null {
	const cleaned = rawUrl.replace(/\/+$/, '');
	if (!cleaned || isPlaceholderValue(cleaned)) return null;

	try {
		const parsed = new URL(cleaned);
		if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
		return cleaned;
	} catch {
		return null;
	}
}

export function detectSecretKeyMisconfiguration(
	envMap: Record<string, string | undefined>
): boolean {
	return PUBLISHABLE_KEY_NAMES.some((name) => {
		const value = envMap[name]?.trim() ?? '';
		return value.startsWith('sb_secret_');
	});
}

export function resolveSupabaseEnvConfig(
	envMap: Record<string, string | undefined>
): SupabaseEnvConfig | null {
	const rawUrl = firstNonEmpty(envMap, URL_KEYS);
	const key = firstNonEmpty(envMap, PUBLISHABLE_KEY_NAMES);

	if (!rawUrl || !key) return null;
	if (isPlaceholderValue(key)) return null;
	if (key.startsWith('sb_secret_')) return null;

	const url = normalizeHttpUrl(rawUrl);
	if (!url) return null;

	return { url, key };
}

export function getSupabaseEnvConfig(): SupabaseEnvConfig | null {
	return resolveSupabaseEnvConfig(env);
}

export function isSupabaseConfigured(): boolean {
	return getSupabaseEnvConfig() !== null;
}
