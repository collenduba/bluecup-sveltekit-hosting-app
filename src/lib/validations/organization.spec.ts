import { describe, it, expect } from 'vitest';
import {
	createOrganizationSchema,
	updateOrganizationSchema,
	inviteMemberSchema,
	memberRoleSchema
} from './organization';

describe('Organization Validation', () => {
	describe('createOrganizationSchema', () => {
		it('should accept valid organization data', () => {
			const result = createOrganizationSchema.safeParse({
				name: 'My Organization',
				slug: 'my-org'
			});
			expect(result.success).toBe(true);
		});

		it('should reject name shorter than 3 characters', () => {
			const result = createOrganizationSchema.safeParse({
				name: 'AB',
				slug: 'ab'
			});
			expect(result.success).toBe(false);
		});

		it('should reject name longer than 100 characters', () => {
			const result = createOrganizationSchema.safeParse({
				name: 'a'.repeat(101),
				slug: 'long-name'
			});
			expect(result.success).toBe(false);
		});

		it('should reject slug shorter than 3 characters', () => {
			const result = createOrganizationSchema.safeParse({
				name: 'Organization',
				slug: 'ab'
			});
			expect(result.success).toBe(false);
		});

		it('should reject slug longer than 50 characters', () => {
			const result = createOrganizationSchema.safeParse({
				name: 'Organization',
				slug: 'a'.repeat(51)
			});
			expect(result.success).toBe(false);
		});

		it('should reject slug with uppercase letters', () => {
			const result = createOrganizationSchema.safeParse({
				name: 'Organization',
				slug: 'My-Org'
			});
			expect(result.success).toBe(false);
		});

		it('should reject slug with special characters', () => {
			const result = createOrganizationSchema.safeParse({
				name: 'Organization',
				slug: 'my_org!'
			});
			expect(result.success).toBe(false);
		});

		it('should accept slug with hyphens', () => {
			const result = createOrganizationSchema.safeParse({
				name: 'My Organization',
				slug: 'my-org-name'
			});
			expect(result.success).toBe(true);
		});

		it('should accept slug with numbers', () => {
			const result = createOrganizationSchema.safeParse({
				name: 'Organization 123',
				slug: 'org-123'
			});
			expect(result.success).toBe(true);
		});
	});

	describe('updateOrganizationSchema', () => {
		it('should accept valid update data with name only', () => {
			const result = updateOrganizationSchema.safeParse({
				name: 'Updated Name'
			});
			expect(result.success).toBe(true);
		});

		it('should accept valid update data with slug only', () => {
			const result = updateOrganizationSchema.safeParse({
				slug: 'updated-slug'
			});
			expect(result.success).toBe(true);
		});

		it('should accept valid update data with both fields', () => {
			const result = updateOrganizationSchema.safeParse({
				name: 'Updated Name',
				slug: 'updated-slug'
			});
			expect(result.success).toBe(true);
		});

		it('should accept empty update (no fields)', () => {
			const result = updateOrganizationSchema.safeParse({});
			expect(result.success).toBe(true);
		});

		it('should reject invalid name', () => {
			const result = updateOrganizationSchema.safeParse({
				name: 'AB'  // Too short
			});
			expect(result.success).toBe(false);
		});

		it('should reject invalid slug', () => {
			const result = updateOrganizationSchema.safeParse({
				slug: 'Invalid_Slug'  // Uppercase and underscore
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

		it('should accept admin role', () => {
			const result = inviteMemberSchema.safeParse({
				email: 'admin@example.com',
				role: 'admin'
			});
			expect(result.success).toBe(true);
		});

		it('should accept owner role', () => {
			const result = inviteMemberSchema.safeParse({
				email: 'owner@example.com',
				role: 'owner'
			});
			expect(result.success).toBe(true);
		});

		it('should reject invalid email', () => {
			const result = inviteMemberSchema.safeParse({
				email: 'invalid-email',
				role: 'member'
			});
			expect(result.success).toBe(false);
		});

		it('should reject invalid role', () => {
			const result = inviteMemberSchema.safeParse({
				email: 'user@example.com',
				role: 'superuser'
			});
			expect(result.success).toBe(false);
		});

		it('should reject missing email', () => {
			const result = inviteMemberSchema.safeParse({
				role: 'member'
			});
			expect(result.success).toBe(false);
		});

		it('should reject missing role', () => {
			const result = inviteMemberSchema.safeParse({
				email: 'user@example.com'
			});
			expect(result.success).toBe(false);
		});
	});

	describe('memberRoleSchema', () => {
		it('should accept valid roles', () => {
			expect(memberRoleSchema.safeParse('member').success).toBe(true);
			expect(memberRoleSchema.safeParse('admin').success).toBe(true);
			expect(memberRoleSchema.safeParse('owner').success).toBe(true);
		});

		it('should reject invalid roles', () => {
			expect(memberRoleSchema.safeParse('user').success).toBe(false);
			expect(memberRoleSchema.safeParse('superadmin').success).toBe(false);
			expect(memberRoleSchema.safeParse('').success).toBe(false);
		});
	});
});
