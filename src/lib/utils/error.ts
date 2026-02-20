/**
 * Error Handling Utility
 * 
 * Provides generic error messages for users while logging detailed errors server-side.
 * Prevents sensitive information leakage through error messages.
 */

/**
 * Error types that should not expose details to users
 */
const SENSITIVE_ERROR_PATTERNS = [
	/password/i,
	/token/i,
	/secret/i,
	/api[-_]?key/i,
	/api\s*key/i,
	/\bkey\b/i,
	/authorization/i,
	/credential/i,
	/database/i,
	/sql/i,
	/query/i,
	/connection/i,
	/network/i,
	/timeout/i,
	/internal/i,
	/stack/i,
	/trace/i,
	/bcrypt/i,
	/hash/i,
	/fetch/i
];

/**
 * Generic error messages to use instead of detailed errors
 */
const GENERIC_ERROR_MESSAGES: Record<string, string> = {
	default: 'An error occurred. Please try again.',
	validation: 'Invalid input. Please check your entries.',
	authentication: 'Authentication failed. Please sign in again.',
	authorization: 'You do not have permission to perform this action.',
	network: 'Connection error. Please check your internet and try again.',
	server: 'Server error. Please try again later.',
	timeout: 'Request timed out. Please try again.',
	notFound: 'The requested resource was not found.',
	conflict: 'This action conflicts with existing data.',
	badRequest: 'Invalid request. Please try again.'
};

/**
 * Determines if an error message contains sensitive information
 */
function isSensitiveError(message: string): boolean {
	return SENSITIVE_ERROR_PATTERNS.some(pattern => pattern.test(message));
}

/**
 * Gets a user-friendly error message without exposing sensitive details
 * 
 * @param error - The error object or message
 * @param context - Optional context for better error categorization
 * @returns User-friendly error message
 * 
 * @example
 * const userMessage = getUserFriendlyError(error);
 * toast.error(userMessage);
 */
export function getUserFriendlyError(
	error: unknown,
	context?: string
): string {
	// Handle different error types
	let errorMessage = 'Unknown error';
	
	if (error instanceof Error) {
		errorMessage = error.message;
	} else if (typeof error === 'string') {
		errorMessage = error;
	} else if (error && typeof error === 'object' && 'message' in error) {
		errorMessage = String((error as any).message);
	}

	// Check for specific error types that should have generic messages
	const lowerMessage = errorMessage.toLowerCase();

	// Validation errors can be shown as-is (already sanitized by validation schemas)
	if (lowerMessage.includes('required') || 
		lowerMessage.includes('invalid input') || 
		lowerMessage.includes('must be')) {
		return errorMessage;
	}

	// Check for sensitive patterns - log and return generic server error
	if (isSensitiveError(errorMessage)) {
		console.error(`[Error Sanitization] Original error in ${context || 'unknown'}:`, errorMessage);
		return GENERIC_ERROR_MESSAGES.server;
	}

	// Map common error types to generic messages
	if (lowerMessage.includes('unauthorized') || lowerMessage.includes('authentication') || lowerMessage.includes('sign in')) {
		return GENERIC_ERROR_MESSAGES.authentication;
	}

	if (lowerMessage.includes('permission') || lowerMessage.includes('forbidden')) {
		return GENERIC_ERROR_MESSAGES.authorization;
	}

	if (lowerMessage.includes('network') || lowerMessage.includes('fetch')) {
		return GENERIC_ERROR_MESSAGES.network;
	}

	if (lowerMessage.includes('timeout')) {
		return GENERIC_ERROR_MESSAGES.timeout;
	}

	if (lowerMessage.includes('not found')) {
		return GENERIC_ERROR_MESSAGES.notFound;
	}

	if (lowerMessage.includes('conflict') || lowerMessage.includes('already exists')) {
		return GENERIC_ERROR_MESSAGES.conflict;
	}

	// For internal server errors, always use generic message
	if (lowerMessage.includes('internal') || lowerMessage.includes('server')) {
		console.error(`[Server Error] ${context || 'unknown'}:`, errorMessage);
		return GENERIC_ERROR_MESSAGES.server;
	}

	// Default: return original message if it doesn't contain sensitive info
	// But sanitize long errors or errors with stack traces
	if (errorMessage.length > 100 || errorMessage.includes('\n') || errorMessage.includes('stack') || errorMessage.includes('trace')) {
		console.error(`[Long/Debug Error] ${context || 'unknown'}:`, errorMessage);
		return GENERIC_ERROR_MESSAGES.default;
	}

	return errorMessage;
}

/**
 * Logs error with context for debugging
 * Always logs full error details server-side
 */
export function logError(
	error: unknown,
	context: string,
	metadata?: Record<string, unknown>
): void {
	const errorDetails = {
		context,
		timestamp: new Date().toISOString(),
		error: error instanceof Error ? {
			name: error.name,
			message: error.message,
			stack: error.stack
		} : error,
		metadata
	};

	// In production, you might want to send this to your error tracking service
	console.error('[Application Error]', JSON.stringify(errorDetails, null, 2));
}

/**
 * Error handler for toast notifications
 * Combines user-friendly message with proper logging
 */
export function handleToastError(
	error: unknown,
	context: string,
	customMessage?: string
): void {
	// Log the full error for debugging
	logError(error, context);

	// Show user-friendly message
	const userMessage = customMessage || getUserFriendlyError(error, context);
	
	// Import toast dynamically to avoid circular dependencies
	import('svelte-sonner').then(({ toast }) => {
		toast.error(userMessage);
	});
}
