import { describe, it, expect } from 'vitest';
import { emailSchema, validateEmail } from './email';
import { slugSchema, validateSlug, generateSlug } from './slug';
import {
	createOrganizationSchema,
	inviteMemberSchema,
	memberRoleSchema
} from './organization';
import { updateProfileSchema } from './profile';

describe('Validation Schemas', () => {
	describe('emailSchema', () => {
		it('should accept valid emails', () => {
			expect(emailSchema.safeParse('user@example.com').success).toBe(true);
			expect(emailSchema.safeParse('test.user+tag@domain.co.uk').success).toBe(true);
		});

		it('should reject invalid emails', () => {
			expect(emailSchema.safeParse('invalid').success).toBe(false);
			expect(emailSchema.safeParse('user@').success).toBe(false);
			expect(emailSchema.safeParse('@domain.com').success).toBe(false);
			expect(emailSchema.safeParse('').success).toBe(false);
		});
	});

	describe('validateEmail', () => {
		it('should return true for valid emails', () => {
			expect(validateEmail('user@example.com')).toBe(true);
		});

		it('should return false for invalid emails', () => {
			expect(validateEmail('invalid')).toBe(false);
		});
	});

	describe('slugSchema', () => {
		it('should accept valid slugs', () => {
			expect(slugSchema.safeParse('my-org').success).toBe(true);
			expect(slugSchema.safeParse('org123').success).toBe(true);
			expect(slugSchema.safeParse('a').success).toBe(false); // Too short
		});

		it('should reject invalid slugs', () => {
			expect(slugSchema.safeParse('MyOrg').success).toBe(false); // Uppercase
			expect(slugSchema.safeParse('my_org').success).toBe(false); // Underscore
			expect(slugSchema.safeParse('my--org').success).toBe(false); // Double hyphen
			expect(slugSchema.safeParse('').success).toBe(false);
		});

		it('should reject slugs outside length limits', () => {
			expect(slugSchema.safeParse('ab').success).toBe(false); // Too short
			expect(slugSchema.safeParse('a'.repeat(51)).success).toBe(false); // Too long
		});
	});

	describe('validateSlug', () => {
		it('should return true for valid slugs', () => {
			expect(validateSlug('my-org')).toBe(true);
		});

		it('should return false for invalid slugs', () => {
			expect(validateSlug('Invalid')).toBe(false);
		});
	});

	describe('generateSlug', () => {
		it('should convert string to slug', () => {
			expect(generateSlug('My Organization')).toBe('my-organization');
		});

		it('should remove special characters', () => {
			expect(generateSlug('Org! @#$Name')).toBe('org-name');
		});

		it('should handle extra spaces', () => {
			expect(generateSlug('  My   Org  ')).toBe('my-org');
		});
	});

	describe('createOrganizationSchema', () => {
		it('should accept valid organization data', () => {
			const result = createOrganizationSchema.safeParse({
				name: 'My Organization',
				slug: 'my-org'
			});
			expect(result.success).toBe(true);
		});

		it('should reject invalid organization data', () => {
			const result = createOrganizationSchema.safeParse({
				name: 'AB', // Too short
				slug: 'my-org'
			});
			expect(result.success).toBe(false);
		});
	});

	describe('inviteMemberSchema', () => {
		it('should accept valid invitation data', () => {
			const result = inviteMemberSchema.safeParse({
				email: 'user@example.com',
				role: 'member'
			});
			expect(result.success).toBe(true);
		});

		it('should accept all valid roles', () => {
			expect(inviteMemberSchema.safeParse({ email: 'u@e.com', role: 'member' }).success).toBe(true);
			expect(inviteMemberSchema.safeParse({ email: 'u@e.com', role: 'admin' }).success).toBe(true);
			expect(inviteMemberSchema.safeParse({ email: 'u@e.com', role: 'owner' }).success).toBe(true);
		});

		it('should reject invalid roles', () => {
			const result = inviteMemberSchema.safeParse({
				email: 'user@example.com',
				role: 'superuser'
			});
			expect(result.success).toBe(false);
		});

		it('should reject invalid email', () => {
			const result = inviteMemberSchema.safeParse({
				email: 'invalid',
				role: 'member'
			});
			expect(result.success).toBe(false);
		});
	});

	describe('updateProfileSchema', () => {
		it('should accept valid profile data', () => {
			const result = updateProfileSchema.safeParse({
				name: 'John Doe',
				email: 'john@example.com'
			});
			expect(result.success).toBe(true);
		});

		it('should accept profile with image URL', () => {
			const result = updateProfileSchema.safeParse({
				name: 'John Doe',
				image: 'https://example.com/avatar.jpg'
			});
			expect(result.success).toBe(true);
		});

		it('should reject empty name', () => {
			const result = updateProfileSchema.safeParse({
				name: ''
			});
			expect(result.success).toBe(false);
		});

		it('should reject invalid image URL', () => {
			const result = updateProfileSchema.safeParse({
				name: 'John Doe',
				image: 'not-a-url'
			});
			expect(result.success).toBe(false);
		});
	});
});
