import { json, type RequestHandler } from '@sveltejs/kit';
import * as Sentry from '@sentry/sveltekit';
import { api } from '$convex/_generated/api';
import { ConvexHttpClient } from 'convex/browser';

// Create Convex client for server-side mutations
const convex = new ConvexHttpClient(process.env.PUBLIC_CONVEX_URL!);

/**
 * CSP Report Endpoint
 * 
 * Collects Content Security Policy violation reports.
 * These reports help identify legitimate CSP violations before enforcement.
 * 
 * @see https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy/report-uri
 */
export const POST: RequestHandler = async ({ request, request: { headers } }) => {
	try {
		const contentType = request.headers.get('content-type');

		// CSP reports are sent as application/csp-report
		if (!contentType?.includes('application/csp-report')) {
			return json({ error: 'Invalid content type' }, { status: 400 });
		}

		const report = await request.json();

		// Extract violation details
		const violation = report['csp-report'];
		if (!violation) {
			return json({ error: 'Invalid report format' }, { status: 400 });
		}

		// Store in Convex for monitoring
		await convex.mutation(api.csp.storeViolation, {
			blockedUri: violation['blocked-uri'] || 'unknown',
			directive: violation['violated-directive'] || violation['effective-directive'] || 'unknown',
			effectiveDirective: violation['effective-directive'] || 'unknown',
			originalPolicy: violation['original-policy'] || '',
			sourceFile: violation['source-file'],
			lineNumber: violation['line-number'],
			columnNumber: violation['column-number'],
			documentUri: violation['document-uri'],
			referrer: violation['referrer'],
			userAgent: headers.get('user-agent') || undefined
		});

		// Log the violation for monitoring
		console.warn('[CSP ViolATION]', JSON.stringify(report, null, 2));

		// Send to Sentry for tracking and alerting
		Sentry.captureMessage('CSP Violation', {
			level: 'warning',
			extra: {
				cspReport: report
			}
		});

		// Extract useful information from the report
		if (violation) {
			console.warn('[CSP Details]', {
				blockedURI: violation['blocked-uri'],
				directive: violation['effective-directive'],
				sourceFile: violation['source-file'],
				lineNumber: violation['line-number']
			});
		}

		// Always return 200 to acknowledge receipt
		return json({ success: true });
	} catch (error) {
		// Log parsing errors but don't expose details
		console.error('[CSP Report Error] Failed to process CSP report');
		Sentry.captureException(error);
		return json({ error: 'Failed to process report' }, { status: 400 });
	}
};
