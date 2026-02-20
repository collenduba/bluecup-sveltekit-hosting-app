/**
 * Authentication Flow Validation Schemas
 * 
 * Password change, reset password, and other auth-related validations.
 */

import { z } from 'zod';
import { validatePassword, PasswordStrength } from './password';

/**
 * Schema for changing password
 * Requires current password and new password with strength requirements
 */
export const passwordChangeSchema = z.object({
	currentPassword: z
		.string()
		.min(8, 'Current password must be at least 8 characters'),
	newPassword: z
		.string()
		.min(8, 'New password must be at least 8 characters')
		.max(128, 'Password must be less than 128 characters')
		.refine(
			(pwd) => validatePassword(pwd).strength >= PasswordStrength.MEDIUM,
			'Password must contain uppercase, lowercase, and numbers'
		)
});

/**
 * Schema for resetting password (with token)
 */
export const resetPasswordSchema = z.object({
	token: z
		.string()
		.uuid('Invalid reset token'),
	newPassword: z
		.string()
		.min(8, 'Password must be at least 8 characters')
		.max(128, 'Password must be less than 128 characters')
		.refine(
			(pwd) => validatePassword(pwd).strength >= PasswordStrength.MEDIUM,
			'Password must contain uppercase, lowercase, and numbers'
		)
});

/**
 * Schema for setting password (first-time or admin reset)
 */
export const setPasswordSchema = z.object({
	password: z
		.string()
		.min(8, 'Password must be at least 8 characters')
		.max(128, 'Password must be less than 128 characters')
		.refine(
			(pwd) => validatePassword(pwd).strength >= PasswordStrength.MEDIUM,
			'Password must contain uppercase, lowercase, and numbers'
		)
});

// Type exports
export type PasswordChangeInput = z.infer<typeof passwordChangeSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
export type SetPasswordInput = z.infer<typeof setPasswordSchema>;
