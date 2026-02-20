import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { checkAdminAccess } from './admin';
import { ConvexError } from 'convex/values';
import { authComponent } from './auth';

// Mock the auth module
vi.mock('./auth', async (importOriginal) => {
  const actual = await importOriginal<any>();
  return {
    ...actual,
    authComponent: {
      safeGetAuthUser: vi.fn(),
    },
  };
});

describe('checkAdminAccess', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    vi.resetModules();
    process.env = { ...originalEnv };
    process.env.ADMIN_EMAILS = 'admin@example.com';
  });

  afterEach(() => {
    process.env = originalEnv;
    vi.restoreAllMocks();
  });

  it('allows access for configured admin email', async () => {
    (authComponent.safeGetAuthUser as any).mockResolvedValue({
      _id: 'user:admin',
      email: 'admin@example.com',
    });
    const ctx = {} as any;
    const user = await checkAdminAccess(ctx);
    expect(user).toEqual({
      _id: 'user:admin',
      email: 'admin@example.com',
    });
  });

  it('allows access for user with admin role', async () => {
    (authComponent.safeGetAuthUser as any).mockResolvedValue({
      _id: 'user:roleadmin',
      email: 'role@example.com',
      role: 'admin',
    });
    const ctx = {} as any;
    const user = await checkAdminAccess(ctx);
    expect(user).toEqual({
      _id: 'user:roleadmin',
      email: 'role@example.com',
      role: 'admin',
    });
  });

  it('denies access for non-admin (no role, incorrect email)', async () => {
    (authComponent.safeGetAuthUser as any).mockResolvedValue({
      _id: 'user:regular',
      email: 'user@example.com',
      role: 'member',
    });
    const ctx = {} as any;

    // Spy on console.warn
    const consoleSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});

    await expect(checkAdminAccess(ctx)).rejects.toThrow('Unauthorized: User is not an admin');

    expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining('[RBAC] Unauthorized admin access attempt by user user:regular'));
  });

  it('denies access for unauthenticated user', async () => {
    (authComponent.safeGetAuthUser as any).mockResolvedValue(null);
    const ctx = {} as any;
    await expect(checkAdminAccess(ctx)).rejects.toThrow('Unauthorized: No session found');
  });

  it('denies access for user without email', async () => {
      (authComponent.safeGetAuthUser as any).mockResolvedValue({
        _id: 'user:noemail',
      });
      const ctx = {} as any;
      await expect(checkAdminAccess(ctx)).rejects.toThrow('Unauthorized: User is not an admin');
  });
});
