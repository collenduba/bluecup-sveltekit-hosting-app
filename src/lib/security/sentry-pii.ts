/**
 * Sentry PII Redaction Utility
 * 
 * Provides functions to redact Personally Identifiable Information (PII)
 * from error events before they are sent to Sentry.
 * 
 * @see https://docs.sentry.io/platforms/javascript/guides/sveltekit/configuration/options/#sendDefaultPii
 */

/**
 * Regex patterns for detecting sensitive field names
 */
export const SENSITIVE_PATTERNS = [
	/password/i,
	/passwd/i,
	/secret/i,
	/token/i,
	/api[-_]?key/i,
	/api[-_]?secret/i,
	/authorization/i,
	/auth[-_]?token/i,
	/access[-_]?token/i,
	/refresh[-_]?token/i,
	/session[-_]?id/i,
	/cookie/i,
	/private[-_]?key/i,
	/credential/i
];

/**
 * Email regex pattern for detection
 */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * IPv4 pattern
 */
const IPV4_REGEX = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/;

/**
 * IPv6 pattern (simplified)
 */
const IPV6_REGEX = /^([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}$/;

/**
 * Masks an email address, showing only the first character and domain
 * @param email - The email address to mask
 * @returns Masked email address
 */
export function maskEmail(email: string): string {
	if (!email || !EMAIL_REGEX.test(email)) {
		return email;
	}

	const [local, domain] = email.split('@');
	if (!local || !domain) {
		return email;
	}

	// Show first character, mask the rest
	const maskedLocal = local.charAt(0) + '***';
	return `${maskedLocal}@${domain}`;
}

/**
 * Masks an IP address
 * @param ip - The IP address to mask
 * @returns Masked IP address
 */
export function maskIP(ip: string): string {
	if (!ip) {
		return ip;
	}

	if (IPV4_REGEX.test(ip)) {
		// For IPv4, show first two octets only
		const parts = ip.split('.');
		if (parts.length === 4) {
			return `${parts[0]}.${parts[1]}.*.*`;
		}
	}

	if (IPV6_REGEX.test(ip)) {
		// For IPv6, mask most of it
		return '****:****:****:****:***:****:****:****';
	}

	return ip;
}

/**
 * Checks if a field name matches sensitive patterns
 * @param fieldName - The field name to check
 * @returns True if the field is sensitive
 */
function isSensitiveField(fieldName: string): boolean {
	return SENSITIVE_PATTERNS.some((pattern) => pattern.test(fieldName));
}

/**
 * Recursively redacts PII from an object
 * @param obj - The object to redact
 * @returns A new object with PII redacted
 */
export function redactPII(obj: any): any {
	// Handle null/undefined
	if (obj === null || obj === undefined) {
		return obj;
	}

	// Handle primitives
	if (typeof obj !== 'object') {
		return obj;
	}

	// Handle arrays
	if (Array.isArray(obj)) {
		return obj.map((item) => redactPII(item));
	}

	// Handle objects
	const result: any = {};
	for (const [key, value] of Object.entries(obj)) {
		// Remove cookies entirely
		if (key === 'cookies') {
			continue;
		}

		// Remove authorization headers
		if (key === 'authorization' || key === 'Authorization') {
			continue;
		}

		// Remove IP addresses
		if (key === 'ip' || key === 'ip_address' || key === 'remote_addr') {
			continue;
		}

		// Mask email addresses
		if (key === 'email' && typeof value === 'string') {
			result[key] = maskEmail(value);
			continue;
		}

		// Redact sensitive fields
		if (isSensitiveField(key)) {
			result[key] = '[REDACTED]';
			continue;
		}

		// Recursively process nested objects
		result[key] = redactPII(value);
	}

	return result;
}

/**
 * Creates a Sentry beforeSend hook that redacts PII
 * @returns Sentry beforeSend function
 */
export function createBeforeSend() {
	return function beforeSend(event: any): any {
		// If event is null, drop it
		if (!event) {
			return null;
		}

		// Redact PII from the event
		const redactedEvent = redactPII(event);

		// Additional cleanup for Sentry-specific fields
		if (redactedEvent.request) {
			// Remove cookies if they somehow survived
			delete redactedEvent.request.cookies;

			// Remove sensitive headers
			if (redactedEvent.request.headers) {
				delete redactedEvent.request.headers.authorization;
				delete redactedEvent.request.headers.Authorization;
				delete redactedEvent.request.headers.cookie;
				delete redactedEvent.request.headers.Cookie;
			}

			// Remove IP
			delete redactedEvent.request.ip;
		}

		// Mask user email if present
		if (redactedEvent.user && redactedEvent.user.email) {
			redactedEvent.user.email = maskEmail(redactedEvent.user.email);
		}

		return redactedEvent;
	};
}

/**
 * Gets the Sentry PII configuration based on environment
 * @returns Object with sendDefaultPii setting
 */
export function getSentryPIIConfig(): { sendDefaultPii: boolean } {
	const isDevelopment = process.env.NODE_ENV === 'development';

	// In development, we can be more lenient for debugging
	// In production, always disable default PII sending
	return {
		sendDefaultPii: isDevelopment
	};
}
