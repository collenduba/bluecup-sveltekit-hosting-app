import { describe, it, expect } from 'vitest';
import * as invitationMutations from './mutations';

describe('Invitation Mutations', () => {
    it('should export createInvitation', () => {
        expect(invitationMutations.createInvitation).toBeDefined();
    });
    it('should export revokeInvitation', () => {
        expect(invitationMutations.revokeInvitation).toBeDefined();
    });
     it('should export acceptInvitation', () => {
        expect(invitationMutations.acceptInvitation).toBeDefined();
    });
});
