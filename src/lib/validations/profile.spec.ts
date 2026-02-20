import { describe, it, expect } from 'vitest';
import { updateProfileSchema } from './profile';

describe('Profile Validation Integration', () => {
	describe('updateProfileSchema', () => {
		it('should accept valid profile update data', () => {
			const result = updateProfileSchema.safeParse({
				name: 'John Doe',
				email: 'john@example.com'
			});
			expect(result.success).toBe(true);
		});

		it('should accept profile with only name', () => {
			const result = updateProfileSchema.safeParse({
				name: 'John Doe'
			});
			expect(result.success).toBe(true);
		});

		it('should reject empty name', () => {
			const result = updateProfileSchema.safeParse({
				name: ''
			});
			expect(result.success).toBe(false);
			if (!result.success) {
				expect(result.error.issues.length).toBeGreaterThan(0);
			}
		});

		it('should reject name that is too long', () => {
			const result = updateProfileSchema.safeParse({
				name: 'a'.repeat(101)
			});
			expect(result.success).toBe(false);
			if (!result.success) {
				expect(result.error.issues.length).toBeGreaterThan(0);
			}
		});

		it('should reject invalid email format', () => {
			const result = updateProfileSchema.safeParse({
				name: 'John Doe',
				email: 'invalid-email'
			});
			expect(result.success).toBe(false);
			if (!result.success) {
				expect(result.error.issues.length).toBeGreaterThan(0);
			}
		});

		it('should accept valid image URL', () => {
			const result = updateProfileSchema.safeParse({
				name: 'John Doe',
				image: 'https://example.com/avatar.jpg'
			});
			expect(result.success).toBe(true);
		});

		it('should reject invalid image URL', () => {
			const result = updateProfileSchema.safeParse({
				name: 'John Doe',
				image: 'not-a-url'
			});
			expect(result.success).toBe(false);
			if (!result.success) {
				expect(result.error.issues.length).toBeGreaterThan(0);
			}
		});

		it('should provide helpful error messages', () => {
			const result = updateProfileSchema.safeParse({
				name: '',
				email: 'invalid',
				image: 'not-url'
			});
			expect(result.success).toBe(false);
			if (!result.success) {
				expect(result.error.issues.length).toBeGreaterThan(0);
			}
		});
	});
});
