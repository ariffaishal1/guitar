import type { SupabaseClient } from '@supabase/supabase-js';

declare global {
	namespace App {
		interface Locals {
			supabase: SupabaseClient | null;
			userId: string | null;
			userEmail: string | null;
			isPreviewMode: boolean;
			isSupabaseConfigured: boolean;
		}
		interface PageData {
			userEmail: string | null;
			isPreviewMode: boolean;
			isSupabaseConfigured: boolean;
		}
	}
}

export {};
