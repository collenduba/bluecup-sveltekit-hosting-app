import * as Sentry from '@sentry/sveltekit';
import { sequence } from '@sveltejs/kit/hooks';
import { building } from '$app/environment';
import { redirect, type Handle } from '@sveltejs/kit';
import { getSessionCookie } from 'better-auth/cookies';
import { createRouteMatcher } from './lib/primitives/utils/routeMatcher';
import { getToken } from '@mmailaender/convex-better-auth-svelte/sveltekit';
import { createAuth } from './convex/auth';
import { generateCSPWithReportURI, CSP_REPORT_ONLY_HEADER_NAME } from '$lib/security/csp';
import { applySecurityHeaders } from '$lib/security/security-headers';

/* --------------------------------------------------------- */
/* -------------------- route match helpers ---------------- */
/* --------------------------------------------------------- */

import { AUTH_ROUTES, PUBLIC_ROUTES } from '$lib/constants/routes';

/* --------------------------------------------------------- */
/* -------------------- route match helpers ---------------- */
/* --------------------------------------------------------- */

const isLogin = createRouteMatcher(AUTH_ROUTES);
const isPublic = createRouteMatcher(PUBLIC_ROUTES);

/* --------------------------------------------------------- */
/* ---------------------- auth helpers --------------------- */
/* --------------------------------------------------------- */

/** Builds `/path?redirectTo=/original/path%3Fquery`  */
const withRedirect = (to: string, event: Parameters<Handle>[0]['event']) =>
	`${to}?redirectTo=${encodeURIComponent(event.url.pathname + event.url.search)}`;

/* --------------------------------------------------------- */
/* ---------------------- main handler --------------------- */
/* --------------------------------------------------------- */

const securityHeaders: Handle = async ({ event, resolve }) => {
	const response = await resolve(event);
	
	// Existing security headers
	response.headers.set('X-Frame-Options', 'DENY');
	response.headers.set('X-Content-Type-Options', 'nosniff');
	response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
	response.headers.set('Permissions-Policy', 'geolocation=(), camera=(), microphone=()');
	
	// Content Security Policy (Report-Only mode for monitoring)
	const cspConfig = generateCSPWithReportURI(true);
	response.headers.set(cspConfig.name, cspConfig.value);
	
	// Additional security headers (HSTS, COEP, COOP, CORP)
	applySecurityHeaders(response);
	
	return response;
};

const requireAuth: Handle = async ({ event, resolve }) => {
	// ⛑️ During build/prerender, skip all auth logic.
	// This prevents "Cannot access url.search on a page with prerendering enabled".
	if (building) {
		return resolve(event);
	}

	const { pathname } = event.url;
	const sessionCookie = getSessionCookie(event.request);

	/* ---------- 1. Handle public routes first ---------- */
	if (isPublic(pathname)) {
		// Special case: redirect authenticated users away from signin
		if (isLogin(pathname) && sessionCookie) {
			throw redirect(307, '/');
		}
		return resolve(event);
	}

	/* ---------- 2. All other routes require authentication ---------- */
	if (!sessionCookie) {
		throw redirect(307, withRedirect('/signin', event));
	}

	return resolve(event);
};

export const setTokenFromCookies: Handle = async ({ event, resolve }) => {
	// ⛑️ During build/prerender, skip all auth logic.
	// This prevents "BetterAuthError on a page with prerendering enabled".
	if (building) {
		return resolve(event);
	}

	event.locals.token = await getToken(createAuth, event.cookies);

	return resolve(event);
};

/* --------------------------------------------------------- */
/* ---------------------- exported hook -------------------- */
/* --------------------------------------------------------- */

export const handle = sequence(
	Sentry.sentryHandle(),
	securityHeaders,
	sequence(/* 1 */ requireAuth, /* 2 */ setTokenFromCookies)
);
export type { Handle };
export const handleError = Sentry.handleErrorWithSentry();
