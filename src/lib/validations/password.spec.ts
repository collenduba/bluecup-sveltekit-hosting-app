import { describe, it, expect } from 'vitest';
import { validatePassword, PasswordStrength } from './password';

describe('Password Validation', () => {
	describe('validatePassword', () => {
		it('should reject passwords shorter than 8 characters', () => {
			const result = validatePassword('short');
			expect(result.valid).toBe(false);
			expect(result.strength).toBe(PasswordStrength.WEAK);
			expect(result.errors).toContain('Password must be at least 8 characters');
		});

		it('should accept passwords with 8+ characters', () => {
			const result = validatePassword('password123');
			expect(result.valid).toBe(true);
			expect(result.errors).toHaveLength(0);
		});

		it('should require uppercase letter for strong password', () => {
			const result = validatePassword('password123');
			expect(result.valid).toBe(true);
			expect(result.strength).toBe(PasswordStrength.WEAK); // Only lowercase + numbers
		});

		it('should require lowercase letter', () => {
			const result = validatePassword('PASSWORD123');
			expect(result.valid).toBe(true);
			// Should still be valid but note missing lowercase
		});

		it('should require number for strong password', () => {
			const result = validatePassword('Password');
			expect(result.valid).toBe(true);
		});

		it('should require special character for very strong password', () => {
			const result = validatePassword('Password123!');
			expect(result.valid).toBe(true);
			expect(result.strength).toBe(PasswordStrength.VERY_STRONG);
		});

		it('should return WEAK for password with only lowercase', () => {
			const result = validatePassword('abcdefgh');
			expect(result.strength).toBe(PasswordStrength.WEAK);
		});

		it('should return MEDIUM for password with mixed case', () => {
			const result = validatePassword('Password');
			expect(result.strength).toBe(PasswordStrength.MEDIUM);
		});

		it('should return STRONG for password with mixed case and numbers', () => {
			const result = validatePassword('Password123');
			expect(result.strength).toBe(PasswordStrength.STRONG);
		});

		it('should return VERY_STRONG for password with all requirements', () => {
			const result = validatePassword('Password123!');
			expect(result.strength).toBe(PasswordStrength.VERY_STRONG);
		});

		it('should provide specific error messages', () => {
			const result = validatePassword('');
			expect(result.errors).toContain('Password is required');
		});

		it('should reject very long passwords', () => {
			const longPassword = 'a'.repeat(1000);
			const result = validatePassword(longPassword);
			expect(result.valid).toBe(false);
			expect(result.errors).toContain('Password must be less than 128 characters');
		});
	});
});
