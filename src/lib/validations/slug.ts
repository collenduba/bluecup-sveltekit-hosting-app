/**
 * Slug Validation
 */

import { z } from 'zod';

/**
 * Slug regex pattern: lowercase alphanumeric with hyphens
 */
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * Zod schema for slug validation
 * Slugs are lowercase alphanumeric with hyphens
 */
export const slugSchema = z
	.string()
	.min(3, 'Slug must be at least 3 characters')
	.max(50, 'Slug must be less than 50 characters')
	.regex(SLUG_PATTERN, 'Slug can only contain lowercase letters, numbers, and hyphens');

/**
 * Validates a slug
 * 
 * @param slug - The slug to validate
 * @returns True if valid, false otherwise
 */
export function validateSlug(slug: string): boolean {
	return slugSchema.safeParse(slug).success;
}

/**
 * Generates a slug from a string
 * Converts to lowercase, replaces spaces with hyphens, removes special chars
 * 
 * @param input - The string to convert to slug
 * @returns A valid slug
 */
export function generateSlug(input: string): string {
	return input
		.toLowerCase()
		.trim()
		.replace(/[^\w\s-]/g, '') // Remove special characters
		.replace(/[\s_-]+/g, '-') // Replace spaces/underscores with hyphens
		.replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens
}
