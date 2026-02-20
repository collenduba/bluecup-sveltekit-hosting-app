import { v } from 'convex/values';
import { action, mutation } from '../../_generated/server';
import { authComponent, createAuth } from '../../auth';
import { ConvexError } from 'convex/values';
import { APIError } from 'better-auth/api';

/**
 * Creates an invitation for a user to join an organization.
 * Uses Better Auth's invitation plugin.
 * This is an action because it sends an email.
 */
export const createInvitation = action({
	args: {
		organizationId: v.string(),
		email: v.string(),
		role: v.string() // 'admin', 'member', 'owner'
	},
	handler: async (ctx, args) => {
		const user = await authComponent.safeGetAuthUser(ctx);
		if (!user) {
			throw new ConvexError('Not authenticated');
		}

		const auth = createAuth(ctx);

		try {
			// Check permissions (optional, BA handles this but good to fail fast)
			// For now rely on BA.

			const invitation = await auth.api.createInvitation({
				body: {
					organizationId: args.organizationId,
					email: args.email,
					role: args.role as "member" | "admin" | "owner"
				},
				headers: await authComponent.getHeaders(ctx)
			});
            
            return invitation;
		} catch (error) {
			if (error instanceof APIError) {
				throw new ConvexError(`${error.message}`);
			}
			throw new ConvexError(`Failed to create invitation: ${error}`);
		}
	}
});

/**
 * Revokes (cancels) an invitation.
 */
export const revokeInvitation = action({
	args: {
		invitationId: v.string()
	},
	handler: async (ctx, args) => {
		const user = await authComponent.safeGetAuthUser(ctx);
		if (!user) {
			throw new ConvexError('Not authenticated');
		}

		const auth = createAuth(ctx);

		try {
			await auth.api.cancelInvitation({
				body: {
					invitationId: args.invitationId
				},
				headers: await authComponent.getHeaders(ctx)
			});
            
            return true;
		} catch (error) {
			if (error instanceof APIError) {
				throw new ConvexError(`${error.message}`);
			}
			throw new ConvexError(`Failed to revoke invitation: ${error}`);
		}
	}
});

/**
 * Accepts an invitation.
 * This is usually handled by the frontend via a link, but having a mutation is useful.
 */
export const acceptInvitation = action({
    args: {
        invitationId: v.string()
    },
    handler: async (ctx, args) => {
        const user = await authComponent.safeGetAuthUser(ctx);
		if (!user) {
			throw new ConvexError('Not authenticated');
		}

        const auth = createAuth(ctx);
        try {
            const result = await auth.api.acceptInvitation({
                body: {
                    invitationId: args.invitationId
                },
                headers: await authComponent.getHeaders(ctx)
            });
            return result;
        } catch (error) {
             if (error instanceof APIError) {
				throw new ConvexError(`${error.message}`);
			}
			throw new ConvexError(`Failed to accept invitation: ${error}`);
        }
    }
});
