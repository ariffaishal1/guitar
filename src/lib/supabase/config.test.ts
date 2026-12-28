import { describe, expect, it } from 'vitest';
import { detectSecretKeyMisconfiguration, resolveSupabaseEnvConfig } from './config';

describe('resolveSupabaseEnvConfig', () => {
	it('returns normalized PUBLIC_SUPABASE_URL and PUBLIC_SUPABASE_PUBLISHABLE_KEY', () => {
		expect(
			resolveSupabaseEnvConfig({
				PUBLIC_SUPABASE_URL: 'https://demo123.supabase.co///',
				PUBLIC_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_abc123'
			})
		).toEqual({
			url: 'https://demo123.supabase.co',
			key: 'sb_publishable_abc123'
		});
	});

	it('falls back to PUBLIC_SUPABASE_ANON_KEY when publishable key is empty string', () => {
		expect(
			resolveSupabaseEnvConfig({
				PUBLIC_SUPABASE_URL: 'https://demo123.supabase.co',
				PUBLIC_SUPABASE_PUBLISHABLE_KEY: '   ',
				PUBLIC_SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.demo'
			})
		).toEqual({
			url: 'https://demo123.supabase.co',
			key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.demo'
		});
	});

	it('supports Vercel-Supabase Marketplace env variable names', () => {
		expect(
			resolveSupabaseEnvConfig({
				SUPABASE_URL: 'https://market.supabase.co/',
				SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_market'
			})
		).toEqual({
			url: 'https://market.supabase.co',
			key: 'sb_publishable_market'
		});

		expect(
			resolveSupabaseEnvConfig({
				NEXT_PUBLIC_SUPABASE_URL: 'https://next.supabase.co',
				NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_next'
			})
		).toEqual({
			url: 'https://next.supabase.co',
			key: 'sb_publishable_next'
		});
	});

	it('rejects placeholder values and malformed URLs', () => {
		expect(
			resolveSupabaseEnvConfig({
				PUBLIC_SUPABASE_URL: 'https://your-project-ref.supabase.co',
				PUBLIC_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_abc'
			})
		).toBeNull();

		expect(
			resolveSupabaseEnvConfig({
				PUBLIC_SUPABASE_URL: 'https://demo123.supabase.co',
				PUBLIC_SUPABASE_PUBLISHABLE_KEY: 'your-publishable-or-anon-key'
			})
		).toBeNull();

		expect(
			resolveSupabaseEnvConfig({
				PUBLIC_SUPABASE_URL: 'https://<project-ref>.supabase.co',
				PUBLIC_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_abc'
			})
		).toBeNull();

		expect(
			resolveSupabaseEnvConfig({
				PUBLIC_SUPABASE_URL: 'not-a-url',
				PUBLIC_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_abc'
			})
		).toBeNull();
	});

	it('rejects sb_secret_ keys and flags misconfiguration', () => {
		const badEnv = {
			PUBLIC_SUPABASE_URL: 'https://demo123.supabase.co',
			PUBLIC_SUPABASE_PUBLISHABLE_KEY: 'sb_secret_do_not_use'
		};

		expect(detectSecretKeyMisconfiguration(badEnv)).toBe(true);
		expect(resolveSupabaseEnvConfig(badEnv)).toBeNull();

		expect(
			detectSecretKeyMisconfiguration({
				PUBLIC_SUPABASE_URL: 'https://demo123.supabase.co',
				PUBLIC_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_ok'
			})
		).toBe(false);
	});
});
