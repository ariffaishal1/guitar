import { dev } from '$app/environment';
import { getServerSupabaseEnvConfig } from '$lib/server/supabaseConfig';
import { createServerClient } from '@supabase/ssr';
import { json, redirect, type Handle } from '@sveltejs/kit';

export const handle: Handle = async ({ event, resolve }) => {
	const config = getServerSupabaseEnvConfig();
	const pathname = event.url.pathname;
	const isPublicPath = pathname === '/login' || pathname === '/api/health';

	event.locals.supabase = null;
	event.locals.userId = null;
	event.locals.userEmail = null;
	event.locals.isPreviewMode = false;
	event.locals.isSupabaseConfigured = Boolean(config);

	if (config) {
		const appliedHeaders = new Set<string>();
		const supabase = createServerClient(config.url, config.key, {
			cookies: {
				getAll: () => event.cookies.getAll(),
				setAll: (cookiesToSet, headers) => {
					cookiesToSet.forEach(({ name, value, options }) => {
						event.cookies.set(name, value, {
							...options,
							path: '/',
							httpOnly: true,
							sameSite: options.sameSite ?? 'lax',
							secure: options.secure ?? event.url.protocol === 'https:'
						});
					});
					if (headers && Object.keys(headers).length > 0) {
						const freshHeaders: Record<string, string> = {};
						for (const [key, value] of Object.entries(headers)) {
							const lower = key.toLowerCase();
							if (!appliedHeaders.has(lower)) {
								appliedHeaders.add(lower);
								freshHeaders[key] = value;
							}
						}
						if (Object.keys(freshHeaders).length > 0) {
							try {
								event.setHeaders(freshHeaders);
							} catch {
								// Ignore duplicate or post-response header errors.
							}
						}
					}
				}
			}
		});

		event.locals.supabase = supabase;

		// Validate JWT via getClaims (fast asymmetric local check when supported), falling back to getUser.
		try {
			const { data: claimsData, error: claimsError } = await supabase.auth.getClaims();
			if (!claimsError && claimsData?.claims?.sub) {
				event.locals.userId = claimsData.claims.sub;
				event.locals.userEmail =
					typeof claimsData.claims.email === 'string' ? claimsData.claims.email : null;
			}

			if (!event.locals.userId) {
				const { data: userData, error: userError } = await supabase.auth.getUser();
				if (!userError && userData?.user?.id) {
					event.locals.userId = userData.user.id;
					event.locals.userEmail = userData.user.email ?? null;
				}
			}
		} catch {
			event.locals.userId = null;
			event.locals.userEmail = null;
		}

		if (!event.locals.userId && !isPublicPath) {
			if (pathname.startsWith('/api/')) {
				return json({ error: 'Sesi login tidak aktif. Silakan masuk kembali.' }, { status: 401 });
			}
			const next = encodeURIComponent(pathname + event.url.search);
			redirect(303, `/login?next=${next}`);
		}
	} else if (dev) {
		// Dev-only local preview mode so the user can explore and practice immediately
		// before creating their Supabase project and filling `.env`.
		event.locals.isPreviewMode = true;
	} else if (!isPublicPath) {
		// Never bypass auth in production builds without Supabase environment variables.
		if (pathname.startsWith('/api/')) {
			return json(
				{ error: 'Supabase belum dikonfigurasi pada deployment ini.' },
				{ status: 503 }
			);
		}
		redirect(303, '/login?setup=missing');
	}

	const response = await resolve(event, {
		filterSerializedResponseHeaders(name: string) {
			return name === 'content-range' || name === 'x-supabase-api-version';
		}
	});

	if ((event.locals.userId || !isPublicPath) && !response.headers.has('cache-control')) {
		try {
			response.headers.set('cache-control', 'private, no-store');
		} catch {
			// Ignore immutable response headers (e.g., Response.redirect()).
		}
	}

	return response;
};
