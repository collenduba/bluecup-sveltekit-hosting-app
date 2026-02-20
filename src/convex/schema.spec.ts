import { describe, it, expect } from 'vitest';
import schema from './schema';

describe('Convex Schema Definitions', () => {
    it('should have organization table definition', () => {
        expect(schema.tables).toHaveProperty('organization');
    });

    it('should have member table definition', () => {
        expect(schema.tables).toHaveProperty('member');
    });

    it('should have invitation table definition', () => {
        expect(schema.tables).toHaveProperty('invitation');
    });

    it('should have admin_roles table definition', () => {
        expect(schema.tables).toHaveProperty('admin_roles');
    });

    it('should have admin_user_roles table definition', () => {
        expect(schema.tables).toHaveProperty('admin_user_roles');
    });

    it('should have audit_logs table definition', () => {
        expect(schema.tables).toHaveProperty('audit_logs');
    });
});
