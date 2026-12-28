import { env as privateEnv } from '$env/dynamic/private';
import { env as publicEnv } from '$env/dynamic/public';
import {
	detectSecretKeyMisconfiguration,
	resolveSupabaseEnvConfig,
	type SupabaseEnvConfig
} from '$lib/supabase/config';

function getCombinedEnv(): Record<string, string | undefined> {
	return {
		...privateEnv,
		...publicEnv
	};
}

export function getServerSupabaseEnvConfig(): SupabaseEnvConfig | null {
	return resolveSupabaseEnvConfig(getCombinedEnv());
}

export function isServerSupabaseSecretKeyMisconfigured(): boolean {
	return detectSecretKeyMisconfiguration(getCombinedEnv());
}
