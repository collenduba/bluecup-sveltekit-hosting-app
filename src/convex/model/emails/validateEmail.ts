import { api, internal } from '../../_generated/api';

// Types
import type { ActionCtx } from '../../_generated/server';

/**
 * Interface for email verification result
 */
export interface VerifyEmailReturnData {
	valid: boolean;
	email: string;
	reason?: string;
}

/**
 * Function to verify an email address
 * Validates format using an external service.
 * Note: Existence check should be performed by the caller to avoid redundant DB queries.
 */
export default async function validateEmail(
	ctx: ActionCtx,
	email: string
): Promise<VerifyEmailReturnData> {
	try {
		// Get the verification token from environment variables
		const verifierToken = process.env.REOON_EMAIL_VERIFIER_TOKEN;

		if (!verifierToken) {
			return {
				valid: false,
				email,
				reason: 'Email verification configuration missing'
			};
		}

		const response = await fetch(
			`https://emailverifier.reoon.com/api/v1/verify?email=${encodeURIComponent(email)}&key=${verifierToken}&mode=quick`
		);

		if (!response.ok) {
			return {
				valid: false,
				email,
				reason: 'Email verification service unavailable'
			};
		}

		const result = await response.json();

		if (result.status !== 'valid') {
			return {
				valid: false,
				email,
				reason: 'Invalid email'
			};
		}

		return {
			valid: true,
			email,
			reason: 'Email is valid'
		};
	} catch (error) {
		console.error('Error verifying email:', error);

		return {
			valid: false,
			email,
			reason: 'Error processing email verification'
		};
	}
}
