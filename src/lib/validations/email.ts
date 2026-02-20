/**
 * Email Validation
 */

import { z } from 'zod';

/**
 * Zod schema for email validation
 */
export const emailSchema = z
	.string()
	.min(1, 'Email is required')
	.email('Invalid email address')
	.max(255, 'Email must be less than 255 characters');

/**
 * Validates an email address
 * 
 * @param email - The email to validate
 * @returns True if valid, false otherwise
 */
export function validateEmail(email: string): boolean {
	return emailSchema.safeParse(email).success;
}
