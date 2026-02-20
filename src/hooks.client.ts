import { handleErrorWithSentry, replayIntegration } from '@sentry/sveltekit';
import * as Sentry from '@sentry/sveltekit';
import { createBeforeSend, getSentryPIIConfig } from '$lib/security/sentry-pii';

Sentry.init({
	dsn: 'https://797e5f39eb75d8a65153920a3ed4e0c9@o4509746107580416.ingest.us.sentry.io/4510866866176000',

	tracesSampleRate: 1.0,

	// Enable logs to be sent to Sentry
	enableLogs: true,

	// This sets the sample rate to be 10%. You may want this to be 100% while
	// in development and sample at a lower rate in production
	replaysSessionSampleRate: 0.1,

	// If the entire session is not sampled, use the below sample rate to sample
	// sessions when an error occurs.
	replaysOnErrorSampleRate: 1.0,

	// If you don't want to use Session Replay, just remove the line below:
	integrations: [replayIntegration()],

	// PII Redaction: Custom beforeSend hook to redact sensitive data
	beforeSend: createBeforeSend(),

	// Environment-based PII configuration
	// Development: more lenient for debugging
	// Production: strict PII protection
	...getSentryPIIConfig()
});

// If you have a custom error handler, pass it to `handleErrorWithSentry`
export const handleError = handleErrorWithSentry();
