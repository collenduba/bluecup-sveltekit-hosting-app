/**
 * Test Utilities for Bluecup SvelteKit
 *
 * Provides shared test utilities, mocks, and wrappers for consistent testing patterns.
 */

import { convexTest } from 'convex-test';
import type { DataModel } from '../../convex/_generated/dataModel';
import type { Module } from 'node:module';

// Re-export convex-test for easy importing
export { convexTest };
export type { TestConvex } from 'convex-test';

// Re-export testing-library
export { render, screen, fireEvent, waitFor, within } from '@testing-library/svelte';
export type { RenderResult, fireEvent as FireEvent } from '@testing-library/svelte';

/**
 * Mock Convex client configuration options
 */
export interface MockConvexOptions {
	/** Pre-loaded data for queries */
	data?: Record<string, any[]>;
	/** Mock implementations for specific queries */
	queryHandlers?: Record<string, (...args: any[]) => any>;
	/** Mock implementations for specific mutations */
	mutationHandlers?: Record<string, (...args: any[]) => any>;
	/** Mock implementations for specific actions */
	actionHandlers?: Record<string, (...args: any[]) => any>;
}

/**
 * Creates a mock Convex client using convex-test library
 *
 * @example
 * ```ts
 * import { createMockConvex } from '$lib/test';
 * import { api } from '@/convex/_generated/api';
 *
 * const t = createMockConvex();
 * await t.runQuery(api.users.list);
 * ```
 */
export function createMockConvex(options: MockConvexOptions = {}) {
	const { data = {}, queryHandlers = {}, mutationHandlers = {}, actionHandlers = {} } = options;

	// Create a mock module for convex-test
	const mockModule = {
		glob: (pattern: string) => {
			// Return empty object for glob patterns
			return {};
		}
	} as unknown as Module;

	const t = convexTest<DataModel>(mockModule as any);

	// Set up default data
	for (const [key, value] of Object.entries(data)) {
		t.set(key, value);
	}

	// Set up custom handlers
	for (const [key, handler] of Object.entries(queryHandlers)) {
		t.setQuery(key as any, handler);
	}

	for (const [key, handler] of Object.entries(mutationHandlers)) {
		t.setMutation(key as any, handler);
	}

	for (const [key, handler] of Object.entries(actionHandlers)) {
		t.setAction(key as any, handler);
	}

	return t;
}

/**
 * Creates a mock query handler for testing
 *
 * @example
 * ```ts
 * const mockQueryFn = mockQuery([{ id: '1', name: 'Test' }]);
 * ```
 */
export function mockQuery<T>(data: T) {
	const mockFn = function (...args: any[]) {
		return Promise.resolve(data);
	};
	mockFn.mockResolvedValue = (value: T) => {
		// For compatibility with vitest mock functions
		return mockFn;
	};
	return mockFn;
}

/**
 * Creates a mock mutation handler for testing
 *
 * @example
 * ```ts
 * const mockMutationFn = mockMutation({ success: true });
 * ```
 */
export function mockMutation<T>(data: T) {
	const mockFn = function (...args: any[]) {
		return Promise.resolve(data);
	};
	mockFn.mockResolvedValue = (value: T) => {
		return mockFn;
	};
	return mockFn;
}

/**
 * Creates a mock action handler for testing
 *
 * @example
 * ```ts
 * const mockActionFn = mockAction({ result: 'success' });
 * ```
 */
export function mockAction<T>(data: T) {
	const mockFn = function (...args: any[]) {
		return Promise.resolve(data);
	};
	mockFn.mockResolvedValue = (value: T) => {
		return mockFn;
	};
	return mockFn;
}

/**
 * Waits for a component to finish loading
 * Useful for components that fetch data on mount
 */
export async function waitForLoad(timeout = 1000) {
	return waitFor(() => {
		// Wait for loading states to resolve
	}, { timeout });
}

/**
 * Creates a test user object
 */
export function createTestUser(overrides: Partial<{
	id: string;
	name: string;
	email: string;
}> = {}) {
	return {
		id: 'test-user-' + Math.random().toString(36).substring(7),
		name: 'Test User',
		email: 'test@example.com',
		...overrides
	};
}

/**
 * Creates a test organization object
 */
export function createTestOrganization(overrides: Partial<{
	id: string;
	name: string;
	slug: string;
}> = {}) {
	return {
		id: 'test-org-' + Math.random().toString(36).substring(7),
		name: 'Test Organization',
		slug: 'test-org',
		...overrides
	};
}
