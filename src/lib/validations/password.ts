/**
 * Password Validation Utility
 * 
 * Provides password strength validation and requirements checking.
 * Used for user registration, password changes, and reset flows.
 */

import { z } from 'zod';

/**
 * Password strength levels
 */
export enum PasswordStrength {
	WEAK = 1,
	MEDIUM = 2,
	STRONG = 3,
	VERY_STRONG = 4
}

/**
 * Password validation result
 */
export interface PasswordValidationResult {
	valid: boolean;
	strength: PasswordStrength;
	errors: string[];
}

/**
 * Zod schema for password validation
 * Can be used directly in forms or API validation
 */
export const passwordSchema = z
	.string()
	.min(8, 'Password must be at least 8 characters')
	.max(128, 'Password must be less than 128 characters');

/**
 * Validates password strength and requirements
 * 
 * @param password - The password to validate
 * @returns Validation result with strength score and errors
 * 
 * @example
 * const result = validatePassword('MyP@ssw0rd');
 * if (!result.valid) {
 *   console.error(result.errors);
 * }
 */
export function validatePassword(password: string): PasswordValidationResult {
	const errors: string[] = [];
	let strength = PasswordStrength.WEAK;

	// Check if password is provided
	if (!password) {
		return {
			valid: false,
			strength: PasswordStrength.WEAK,
			errors: ['Password is required']
		};
	}

	// Check minimum length
	if (password.length < 8) {
		errors.push('Password must be at least 8 characters');
	}

	// Check maximum length (prevent DoS)
	if (password.length > 128) {
		errors.push('Password must be less than 128 characters');
	}

	// Check for character types
	const hasLowercase = /[a-z]/.test(password);
	const hasUppercase = /[A-Z]/.test(password);
	const hasNumber = /\d/.test(password);
	const hasSpecial = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);

	// Calculate strength
	if (password.length >= 8) {
		strength = PasswordStrength.WEAK;

		if (hasLowercase && hasUppercase) {
			strength = PasswordStrength.MEDIUM;
		}

		if (hasLowercase && hasUppercase && hasNumber) {
			strength = PasswordStrength.STRONG;
		}

		if (hasLowercase && hasUppercase && hasNumber && hasSpecial) {
			strength = PasswordStrength.VERY_STRONG;
		}
	}

	// Add warnings for missing character types (not errors, just strength indicators)
	if (!hasLowercase && password.length >= 8) {
		errors.push('Consider adding lowercase letters for a stronger password');
	}

	if (!hasUppercase && password.length >= 8) {
		errors.push('Consider adding uppercase letters for a stronger password');
	}

	if (!hasNumber && password.length >= 8) {
		errors.push('Consider adding numbers for a stronger password');
	}

	if (!hasSpecial && strength < PasswordStrength.VERY_STRONG) {
		errors.push('Consider adding special characters for a stronger password');
	}

	return {
		valid: errors.filter((e) => !e.startsWith('Consider')).length === 0,
		strength,
		errors: errors.filter((e) => !e.startsWith('Consider'))
	};
}

/**
 * Gets a human-readable label for password strength
 * 
 * @param strength - The password strength level
 * @returns Human-readable strength label
 */
export function getPasswordStrengthLabel(strength: PasswordStrength): string {
	switch (strength) {
		case PasswordStrength.WEAK:
			return 'Weak';
		case PasswordStrength.MEDIUM:
			return 'Medium';
		case PasswordStrength.STRONG:
			return 'Strong';
		case PasswordStrength.VERY_STRONG:
			return 'Very Strong';
		default:
			return 'Unknown';
	}
}

/**
 * Gets a color code for password strength (for UI indicators)
 * 
 * @param strength - The password strength level
 * @returns Color code (hex or CSS color name)
 */
export function getPasswordStrengthColor(strength: PasswordStrength): string {
	switch (strength) {
		case PasswordStrength.WEAK:
			return '#ef4444'; // red-500
		case PasswordStrength.MEDIUM:
			return '#f59e0b'; // amber-500
		case PasswordStrength.STRONG:
			return '#10b981'; // emerald-500
		case PasswordStrength.VERY_STRONG:
			return '#059669'; // emerald-600
		default:
			return '#6b7280'; // gray-500
	}
}
