import { describe, it, expect } from 'vitest';
import { createTestUser, createTestOrganization, mockQuery, mockMutation, mockAction } from './test-utils';

describe('Test Utilities', () => {
	describe('createTestUser', () => {
		it('should create user with default values', () => {
			const user = createTestUser();

			expect(user.id).toMatch(/^test-user-/);
			expect(user.name).toBe('Test User');
			expect(user.email).toBe('test@example.com');
		});

		it('should create user with custom values', () => {
			const user = createTestUser({
				name: 'Custom Name',
				email: 'custom@example.com'
			});

			expect(user.name).toBe('Custom Name');
			expect(user.email).toBe('custom@example.com');
			expect(user.id).toMatch(/^test-user-/);
		});

		it('should create unique users', () => {
			const user1 = createTestUser();
			const user2 = createTestUser();

			expect(user1.id).not.toBe(user2.id);
		});
	});

	describe('createTestOrganization', () => {
		it('should create organization with default values', () => {
			const org = createTestOrganization();

			expect(org.id).toMatch(/^test-org-/);
			expect(org.name).toBe('Test Organization');
			expect(org.slug).toBe('test-org');
		});

		it('should create organization with custom values', () => {
			const org = createTestOrganization({
				name: 'Custom Org',
				slug: 'custom-org'
			});

			expect(org.name).toBe('Custom Org');
			expect(org.slug).toBe('custom-org');
			expect(org.id).toMatch(/^test-org-/);
		});

		it('should create unique organizations', () => {
			const org1 = createTestOrganization();
			const org2 = createTestOrganization();

			expect(org1.id).not.toBe(org2.id);
		});
	});

	describe('mockQuery', () => {
		it('should create mock function that resolves with data', async () => {
			const testData = [{ id: '1', name: 'Test' }];
			const mock = mockQuery(testData);

			const result = await mock();
			expect(result).toEqual(testData);
		});

		it('should have mockResolvedValue method for compatibility', () => {
			const mock = mockQuery([]);
			expect(mock.mockResolvedValue).toBeDefined();
			expect(typeof mock.mockResolvedValue).toBe('function');
		});
	});

	describe('mockMutation', () => {
		it('should create mock function that resolves with data', async () => {
			const testData = { success: true, id: '123' };
			const mock = mockMutation(testData);

			const result = await mock();
			expect(result).toEqual(testData);
		});

		it('should have mockResolvedValue method for compatibility', () => {
			const mock = mockMutation({});
			expect(mock.mockResolvedValue).toBeDefined();
		});
	});

	describe('mockAction', () => {
		it('should create mock function that resolves with data', async () => {
			const testData = { result: 'action completed' };
			const mock = mockAction(testData);

			const result = await mock();
			expect(result).toEqual(testData);
		});

		it('should have mockResolvedValue method for compatibility', () => {
			const mock = mockAction({});
			expect(mock.mockResolvedValue).toBeDefined();
		});
	});
});
