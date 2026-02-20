import { describe, it, expect } from 'vitest';
import {
	passwordChangeSchema,
	resetPasswordSchema,
	setPasswordSchema
} from './auth';

describe('Authentication Validation', () => {
	describe('passwordChangeSchema', () => {
		it('should accept valid password change data', () => {
			const result = passwordChangeSchema.safeParse({
				currentPassword: 'OldPassword123',
				newPassword: 'NewPassword123!'
			});
			expect(result.success).toBe(true);
		});

		it('should reject current password shorter than 8 characters', () => {
			const result = passwordChangeSchema.safeParse({
				currentPassword: 'short',
				newPassword: 'NewPassword123!'
			});
			expect(result.success).toBe(false);
		});

		it('should reject new password shorter than 8 characters', () => {
			const result = passwordChangeSchema.safeParse({
				currentPassword: 'OldPassword123',
				newPassword: 'short'
			});
			expect(result.success).toBe(false);
		});

		it('should reject weak new password (only lowercase)', () => {
			const result = passwordChangeSchema.safeParse({
				currentPassword: 'OldPassword123',
				newPassword: 'onlylowercase'
			});
			expect(result.success).toBe(false);
		});

		it('should accept strong new password with special character', () => {
			const result = passwordChangeSchema.safeParse({
				currentPassword: 'OldPassword123',
				newPassword: 'StrongP@ss123'
			});
			expect(result.success).toBe(true);
		});
	});

	describe('resetPasswordSchema', () => {
		it('should accept valid reset password data', () => {
			const result = resetPasswordSchema.safeParse({
				token: '123e4567-e89b-12d3-a456-426614174000',
				newPassword: 'NewPassword123!'
			});
			expect(result.success).toBe(true);
		});

		it('should reject invalid UUID token', () => {
			const result = resetPasswordSchema.safeParse({
				token: 'invalid-token',
				newPassword: 'NewPassword123!'
			});
			expect(result.success).toBe(false);
		});

		it('should reject weak new password', () => {
			const result = resetPasswordSchema.safeParse({
				token: '123e4567-e89b-12d3-a456-426614174000',
				newPassword: 'weak'
			});
			expect(result.success).toBe(false);
		});
	});

	describe('setPasswordSchema', () => {
		it('should accept valid password', () => {
			const result = setPasswordSchema.safeParse({
				password: 'SecureP@ss123'
			});
			expect(result.success).toBe(true);
		});

		it('should reject password shorter than 8 characters', () => {
			const result = setPasswordSchema.safeParse({
				password: 'short'
			});
			expect(result.success).toBe(false);
		});

		it('should reject password longer than 128 characters', () => {
			const result = setPasswordSchema.safeParse({
				password: 'a'.repeat(129)
			});
			expect(result.success).toBe(false);
		});

		it('should reject weak password (missing uppercase)', () => {
			const result = setPasswordSchema.safeParse({
				password: 'lowercase123!'
			});
			expect(result.success).toBe(false);
		});

		it('should reject weak password (only lowercase)', () => {
			const result = setPasswordSchema.safeParse({
				password: 'onlylowercaseletters'  // Only lowercase, no uppercase/numbers
			});
			expect(result.success).toBe(false);
		});

		it('should accept password with all requirements', () => {
			const result = setPasswordSchema.safeParse({
				password: 'CompleteP@ss123'
			});
			expect(result.success).toBe(true);
		});
	});
});
