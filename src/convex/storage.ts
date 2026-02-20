import { mutation, query } from './_generated/server';
import { authComponent } from './auth';
import { v } from 'convex/values';

/**
 * Generates a URL for uploading organization logo
 */
export const generateUploadUrl = mutation({
	args: {},
	handler: async (ctx) => {
		await authComponent.getAuthUser(ctx);

		// Generate a URL for the client to upload an image directly to storage
		return await ctx.storage.generateUploadUrl();
	}
});

/**
 * Retrieves the public URL for a given storage ID.
 */
export const getUrl = query({
	args: {
		storageId: v.id('_storage')
	},
	handler: async (ctx, args) => {
		return await ctx.storage.getUrl(args.storageId);
	}
});
