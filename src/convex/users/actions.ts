import { v } from 'convex/values';
import { action } from '../_generated/server';
import { internal } from '../_generated/api.js';
import validateEmail from '../model/emails/validateEmail.js';
import { AUTH_CONSTANTS } from '../auth.constants';
import { rateLimiter } from '../rateLimits';

/**
 * Verifies the email format and validity.
 * Does NOT return whether a user with this email already exists to prevent user enumeration.
 */
export const checkEmailAvailabilityAndValidity = action({
	args: {
		email: v.string()
	},
	handler: async (ctx, args) => {
		const { email } = args;

		await rateLimiter.limit(ctx, "checkEmail", { key: email });
		await rateLimiter.limit(ctx, "checkEmailGlobal", { key: "global" });

		// We check existence internally to optimize (if user exists, we don't need external validation)
		const userExists = await ctx.runQuery(internal.users.queries.isUserExisting, { email });

		if (userExists) {
			return {
				valid: true,
				email,
				reason: 'Email is valid'
			};
		}

		if (AUTH_CONSTANTS.validateEmails) {
			// If user doesn't exist, verify email format and validity
			const verificationResult = await validateEmail(ctx, email);
			return verificationResult;
		} else {
			return {
				valid: true,
				email,
				reason: 'Email is valid'
			};
		}
	}
});
