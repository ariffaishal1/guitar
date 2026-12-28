import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ locals }) => {
	return {
		userEmail: locals.userEmail,
		isPreviewMode: locals.isPreviewMode,
		isSupabaseConfigured: locals.isSupabaseConfigured
	};
};
