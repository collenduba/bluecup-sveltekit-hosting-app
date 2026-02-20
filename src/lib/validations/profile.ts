/**
 * User Profile Validation Schemas
 */

import { z } from 'zod';
import { emailSchema } from './email';

/**
 * Schema for updating user profile
 */
export const updateProfileSchema = z.object({
	name: z
		.string()
		.min(1, 'Name is required')
		.max(100, 'Name must be less than 100 characters'),
	email: emailSchema.optional(),
	image: z
		.string()
		.url('Invalid image URL')
		.optional()
});

// Type exports
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
