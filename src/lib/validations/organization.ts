/**
 * Organization Validation Schemas
 */

import { z } from 'zod';
import { slugSchema } from './slug';
import { emailSchema } from './email';

/**
 * Schema for creating an organization
 */
export const createOrganizationSchema = z.object({
	name: z
		.string()
		.min(3, 'Organization name must be at least 3 characters')
		.max(100, 'Organization name must be less than 100 characters'),
	slug: slugSchema
});

/**
 * Schema for updating an organization
 */
export const updateOrganizationSchema = z.object({
	name: z
		.string()
		.min(3, 'Organization name must be at least 3 characters')
		.max(100, 'Organization name must be less than 100 characters')
		.optional(),
	slug: slugSchema.optional()
});

/**
 * Valid member roles
 */
export const memberRoleSchema = z.enum(['member', 'admin', 'owner']);

/**
 * Schema for inviting a member
 */
export const inviteMemberSchema = z.object({
	email: emailSchema,
	role: memberRoleSchema
});

// Type exports
export type CreateOrganizationInput = z.infer<typeof createOrganizationSchema>;
export type UpdateOrganizationInput = z.infer<typeof updateOrganizationSchema>;
export type InviteMemberInput = z.infer<typeof inviteMemberSchema>;
