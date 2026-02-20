/**
 * Validation Schemas Library
 * 
 * Central export for all validation schemas and utilities.
 * Uses Zod for runtime type validation.
 */

// Password validation
export {
	validatePassword,
	getPasswordStrengthLabel,
	getPasswordStrengthColor,
	passwordSchema,
	PasswordStrength,
	type PasswordValidationResult
} from './password';

// Email validation
export { emailSchema, validateEmail } from './email';

// Slug validation
export { slugSchema, validateSlug, generateSlug } from './slug';

// Organization validation
export {
	createOrganizationSchema,
	updateOrganizationSchema,
	inviteMemberSchema,
	memberRoleSchema,
	type CreateOrganizationInput,
	type UpdateOrganizationInput,
	type InviteMemberInput
} from './organization';

// User profile validation
export { updateProfileSchema, type UpdateProfileInput } from './profile';

// Authentication validation
export {
	passwordChangeSchema,
	resetPasswordSchema,
	setPasswordSchema,
	type PasswordChangeInput,
	type ResetPasswordInput,
	type SetPasswordInput
} from './auth';

// Billing validation
export {
	checkoutSessionSchema,
	updateSubscriptionSchema,
	billingPortalSchema,
	type CheckoutSessionInput,
	type UpdateSubscriptionInput,
	type BillingPortalInput
} from './billing';

// Common regex patterns (for reference, not used in schemas to avoid circular deps)
export const PATTERNS = {
	// Slug: lowercase alphanumeric with hyphens
	SLUG: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,

	// Email: standard email format
	EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,

	// UUID v4
	UUID: /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
};
