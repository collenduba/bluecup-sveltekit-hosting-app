/**
 * Security Headers Utility
 * 
 * Provides additional security headers beyond the basic ones.
 * These headers protect against various web vulnerabilities.
 * 
 * @see https://owasp.org/www-project-secure-headers/
 */

/**
 * HTTP Strict Transport Security (HSTS) Configuration
 * 
 * Forces browsers to use HTTPS instead of HTTP.
 * Prevents protocol downgrade attacks and cookie hijacking.
 * 
 * max-age: 1 year (31536000 seconds) - OWASP recommended minimum
 * includeSubDomains: Apply to all subdomains
 * preload: Allow inclusion in browser HSTS preload lists
 */
export const HSTSConfig = {
	maxAge: 31536000, // 1 year in seconds
	includeSubDomains: true,
	preload: true,
	get value(): string {
		let value = `max-age=${this.maxAge}`;
		if (this.includeSubDomains) {
			value += '; includeSubDomains';
		}
		if (this.preload) {
			value += '; preload';
		}
		return value;
	}
} as const;

/**
 * Cross-Origin Embedder Policy (COEP) Configuration
 * 
 * Prevents loading of cross-origin resources that don't explicitly grant permission.
 * Helps mitigate Spectre-like side-channel attacks.
 * 
 * require-corp: Resources must have Cross-Origin-Resource-Policy header
 */
export const COEPConfig = {
	value: 'require-corp'
} as const;

/**
 * Cross-Origin Opener Policy (COOP) Configuration
 * 
 * Isolates the browsing context from other windows/tabs.
 * Prevents other windows from accessing the window object.
 * 
 * same-origin: Isolate from cross-origin windows
 */
export const COOPConfig = {
	value: 'same-origin'
} as const;

/**
 * Cross-Origin Resource Policy (CORP) Configuration
 * 
 * Restricts which cross-origin resources can be loaded by your site.
 * Protects against Spectre-like attacks and data exfiltration.
 * 
 * same-origin: Only allow same-origin resources
 */
export const CORPConfig = {
	value: 'same-origin'
} as const;

/**
 * Generates a Map of all security headers
 * 
 * @returns Map with header names as keys and values
 * 
 * @example
 * const headers = generateSecurityHeaders();
 * for (const [name, value] of headers.entries()) {
 *   response.headers.set(name, value);
 * }
 */
export function generateSecurityHeaders(): Map<string, string> {
	const headers = new Map<string, string>();

	// HSTS - Force HTTPS
	headers.set('Strict-Transport-Security', HSTSConfig.value);

	// COEP - Require CORP for cross-origin resources
	headers.set('Cross-Origin-Embedder-Policy', COEPConfig.value);

	// COOP - Isolate browsing context
	headers.set('Cross-Origin-Opener-Policy', COOPConfig.value);

	// CORP - Restrict cross-origin resource loading
	headers.set('Cross-Origin-Resource-Policy', CORPConfig.value);

	return headers;
}

/**
 * Gets a single security header value by name
 * 
 * @param name - The header name
 * @returns The header value or undefined if not found
 */
export function getSecurityHeader(name: string): string | undefined {
	const headers = generateSecurityHeaders();
	return headers.get(name);
}

/**
 * Applies all security headers to a Response object
 * 
 * @param response - The Response object to modify
 * @returns The same Response object (for chaining)
 * 
 * @example
 * const response = await resolve(event);
 * applySecurityHeaders(response);
 * return response;
 */
export function applySecurityHeaders(response: Response): Response {
	const headers = generateSecurityHeaders();
	for (const [name, value] of headers.entries()) {
		response.headers.set(name, value);
	}
	return response;
}
