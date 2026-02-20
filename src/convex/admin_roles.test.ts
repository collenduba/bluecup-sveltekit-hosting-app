import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ConvexError } from 'convex/values';

// Mock Convex server and generated files
vi.mock('./_generated/server', () => ({
  mutation: vi.fn((config) => config),
  query: vi.fn((config) => config),
  action: vi.fn((config) => config),
  internalMutation: vi.fn((config) => config),
}));

vi.mock('./auth', () => ({
  authComponent: {
    safeGetAuthUser: vi.fn(),
  },
  isPlatformAdmin: vi.fn(),
  createAuth: vi.fn(),
}));

import { createRole, updateRole, deleteRole, duplicateRole, listRoles, getRole, hasAdminPermission, requireAdminPermission, isSuperAdmin, getMyAdminPermissions } from './admin';
import { authComponent, isPlatformAdmin } from './auth';

describe('Admin Role CRUD', () => {
  let mockCtx: any;
  let mockQuery: any;

  beforeEach(() => {
    vi.clearAllMocks();

    mockQuery = {
      withIndex: vi.fn().mockReturnThis(),
      collect: vi.fn().mockResolvedValue([]),
      first: vi.fn().mockResolvedValue(null),
    };

    mockCtx = {
      db: {
        query: vi.fn().mockReturnValue(mockQuery),
        insert: vi.fn().mockResolvedValue('role123'),
        patch: vi.fn().mockResolvedValue(undefined),
        delete: vi.fn().mockResolvedValue(undefined),
        get: vi.fn().mockResolvedValue(null),
      },
    };

    // Mock successful admin check
    (authComponent.safeGetAuthUser as any).mockResolvedValue({ _id: 'admin', email: 'admin@example.com' });
    (isPlatformAdmin as any).mockReturnValue(true);
    process.env.ADMIN_EMAILS = 'admin@example.com';
  });

  describe('createRole', () => {
    it('creates a new role', async () => {
      const args = {
        name: 'Editor',
        description: 'Can edit things',
        permissions: ['users'],
      };

      const result = await (createRole as any).handler(mockCtx, args);

      expect(result).toBe('role123');
      expect(mockCtx.db.insert).toHaveBeenCalledWith('admin_roles', expect.objectContaining({
        name: 'Editor',
        permissions: ['users'],
        createdAt: expect.any(Number),
        updatedAt: expect.any(Number),
      }));
    });

    it('denies access if not admin', async () => {
      (isPlatformAdmin as any).mockReturnValue(false);
      const args = { name: 'Editor', permissions: [] };

      await expect((createRole as any).handler(mockCtx, args)).rejects.toThrow(ConvexError);
    });
  });

  describe('updateRole', () => {
    it('updates an existing role', async () => {
      const args = {
        id: 'role123' as any,
        name: 'New Name',
        permissions: ['billing'],
      };

      await (updateRole as any).handler(mockCtx, args);

      expect(mockCtx.db.patch).toHaveBeenCalledWith('role123', expect.objectContaining({
        name: 'New Name',
        permissions: ['billing'],
        updatedAt: expect.any(Number),
      }));
    });
  });

  describe('deleteRole', () => {
    it('deletes a role if not assigned to any user', async () => {
      mockCtx.db.get.mockResolvedValue({ _id: 'role123', name: 'Editor' });
      // Mock no users assigned
      mockQuery.first.mockResolvedValue(null);

      await (deleteRole as any).handler(mockCtx, { id: 'role123' as any });

      expect(mockCtx.db.delete).toHaveBeenCalledWith('role123');
    });

    it('throws error if role is assigned to users', async () => {
      mockCtx.db.get.mockResolvedValue({ _id: 'role123', name: 'Editor' });
      // Mock one user assigned
      mockQuery.first.mockResolvedValue({ _id: 'assignment1', roleId: 'role123' });

      await expect((deleteRole as any).handler(mockCtx, { id: 'role123' as any }))
        .rejects.toThrow('Cannot delete role: It is currently assigned to one or more users');
    });
  });

  describe('duplicateRole', () => {
    it('creates a copy of an existing role', async () => {
      mockCtx.db.get.mockResolvedValue({
        _id: 'role123',
        name: 'Editor',
        permissions: ['users', 'monitoring'],
      });

      await (duplicateRole as any).handler(mockCtx, { id: 'role123' as any });

      expect(mockCtx.db.insert).toHaveBeenCalledWith('admin_roles', expect.objectContaining({
        name: 'Editor (Copy)',
        permissions: ['users', 'monitoring'],
      }));
    });
  });

  describe('Queries', () => {
    it('listRoles returns all roles', async () => {
      const roles = [{ _id: '1', name: 'Admin' }, { _id: '2', name: 'Viewer' }];
      mockQuery.collect.mockResolvedValue(roles);

      const result = await (listRoles as any).handler(mockCtx, {});

      expect(result).toEqual(roles);
      expect(mockCtx.db.query).toHaveBeenCalledWith('admin_roles');
    });

    it('getRole returns a specific role', async () => {
      const role = { _id: 'role123', name: 'Editor' };
      mockCtx.db.get.mockResolvedValue(role);

      const result = await (getRole as any).handler(mockCtx, { id: 'role123' as any });

      expect(result).toBe(role);
      expect(mockCtx.db.get).toHaveBeenCalledWith('role123');
    });

    it('getMyAdminPermissions returns correct structure for super admin', async () => {
      process.env.ADMIN_EMAILS = 'admin@example.com';
      (authComponent.safeGetAuthUser as any).mockResolvedValue({ _id: 'admin', email: 'admin@example.com' });
      (isPlatformAdmin as any).mockReturnValue(true);

      const result = await (getMyAdminPermissions as any).handler(mockCtx, {});
      expect(result).toEqual({
        permissions: expect.arrayContaining(['users', 'organizations']),
        isSuperAdmin: true
      });
    });
  });

  describe('Permission Enforcement', () => {
    it('allows super admins all permissions', async () => {
      process.env.ADMIN_EMAILS = 'admin@example.com';
      (authComponent.safeGetAuthUser as any).mockResolvedValue({ _id: 'admin', email: 'admin@example.com' });
      (isPlatformAdmin as any).mockReturnValue(true);

      const hasPerm = await hasAdminPermission(mockCtx, 'billing' as any);
      expect(hasPerm).toBe(true);
    });

    it('allows granular access via assigned roles', async () => {
      (authComponent.safeGetAuthUser as any).mockResolvedValue({ _id: 'subadmin', email: 'sub@example.com' });
      (isPlatformAdmin as any).mockReturnValue(true); // Still an admin, but not super

      // Mock assignment
      mockQuery.collect.mockResolvedValueOnce([{ userId: 'subadmin', roleId: 'role1' }]);
      // Mock role permissions
      mockCtx.db.get.mockResolvedValueOnce({ _id: 'role1', permissions: ['users'] });

      expect(await hasAdminPermission(mockCtx, 'users' as any)).toBe(true);
      
      // Reset mocks for negative check
      mockQuery.collect.mockResolvedValueOnce([{ userId: 'subadmin', roleId: 'role1' }]);
      mockCtx.db.get.mockResolvedValueOnce({ _id: 'role1', permissions: ['users'] });
      expect(await hasAdminPermission(mockCtx, 'billing' as any)).toBe(false);
    });

    it('requireAdminPermission throws on missing permission', async () => {
      (authComponent.safeGetAuthUser as any).mockResolvedValue({ _id: 'subadmin', email: 'sub@example.com' });
      (isPlatformAdmin as any).mockReturnValue(true);
      mockQuery.collect.mockResolvedValueOnce([]); // No roles

      await expect(requireAdminPermission(mockCtx, 'billing' as any)).rejects.toThrow(ConvexError);
    });
  });
});
