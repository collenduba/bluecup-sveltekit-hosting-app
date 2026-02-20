/**
 * Content Security Policy (CSP) Configuration
 * 
 * Provides secure CSP headers to prevent XSS and other injection attacks.
 * Uses Report-Only mode initially to monitor violations before enforcement.
 */

/**
 * CSP Directives configuration
 * Each directive is an array of allowed sources
 */
export const CSP_DIRECTIVES = {
	// Default policy for all fetches not covered by other directives
	defaultSrc: ["'self'"],

	// Scripts - no inline or eval (strict security)
	scriptSrc: ["'self'"],

	// Styles - unsafe-inline required for SvelteKit SSR
	styleSrc: ["'self'", "'unsafe-inline'"],

	// Images - allow self, data URIs (for avatars), and HTTPS
	imgSrc: ["'self'", 'data:', 'https:'],

	// Connections (XHR, fetch, WebSocket, EventSource)
	connectSrc: ["'self'", 'https://*.convex.dev', 'https://*.sentry.io'],

	// Fonts
	fontSrc: ["'self'"],

	// Frames - deny all clickjacking
	frameAncestors: ["'none'"],

	// Base URI - prevent base tag injection
	baseUri: ["'self'"],

	// Form submissions - only to self
	formAction: ["'self'"],

	// Frame sources - deny all
	frameSrc: ["'none'"],

	// Object/embed sources - deny all
	objectSrc: ["'none'"],

	// Upgrade insecure requests
	upgradeInsecureRequests: []
} as const;

/**
 * CSP Directive type for type safety
 */
export type CSPDirectiveKey = keyof typeof CSP_DIRECTIVES;

/**
 * Converts a directive key to CSP header format
 * e.g., 'defaultSrc' -> 'default-src'
 */
function directiveKeyToHeader(key: string): string {
	return key.replace(/([A-Z])/g, '-$1').toLowerCase();
}

/**
 * Generates a CSP header string from the directives
 * @returns Complete CSP header value
 */
export function generateCSPHeader(): string {
	const directives = Object.entries(CSP_DIRECTIVES)
		.map(([key, sources]) => {
			const directiveName = directiveKeyToHeader(key);
			// Handle boolean directives (like upgrade-insecure-requests)
			if (sources.length === 0 && key === 'upgradeInsecureRequests') {
				return directiveName;
			}
			return `${directiveName} ${sources.join(' ')}`;
		})
		.join('; ');

	return `${directives};`;
}

/**
 * CSP Report-Only header name
 * Use this for monitoring violations before enforcement
 */
export const CSP_REPORT_ONLY_HEADER_NAME = 'Content-Security-Policy-Report-Only';

/**
 * CSP Enforcement header name
 * Use this for strict enforcement (after testing with Report-Only)
 */
export const CSP_ENFORCE_HEADER_NAME = 'Content-Security-Policy';

/**
 * Report URI for CSP violations
 * This endpoint should collect and log violation reports
 */
export const CSP_REPORT_URI = '/api/csp-report';

/**
 * Generates CSP header with report-uri directive
 * @param reportOnly - If true, generates report-only policy
 * @returns Object with header name and value
 */
export function generateCSPWithReportURI(reportOnly: boolean = true): {
	name: string;
	value: string;
} {
	const directives = Object.entries(CSP_DIRECTIVES)
		.map(([key, sources]) => {
			const directiveName = directiveKeyToHeader(key);
			if (sources.length === 0 && key === 'upgradeInsecureRequests') {
				return directiveName;
			}
			return `${directiveName} ${sources.join(' ')}`;
		})
		.join('; ');

	// Add report-uri directive
	const reportDirective = `report-uri ${CSP_REPORT_URI}; report-to csp-endpoint`;
	const fullPolicy = `${directives} ${reportDirective}`;

	return {
		name: reportOnly ? CSP_REPORT_ONLY_HEADER_NAME : CSP_ENFORCE_HEADER_NAME,
		value: fullPolicy
	};
}
