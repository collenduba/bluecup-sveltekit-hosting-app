/**
 * E2E Test Fixtures Index
 *
 * Central export point for all E2E test fixtures.
 */

export { test, expect } from './auth-fixtures';
export type { AuthFixture } from './auth-fixtures';

export { test as orgTest, expect as orgExpect } from './organization-fixtures';
export type { OrganizationFixture } from './organization-fixtures';

export { test as adminTest, expect as adminExpect } from './admin-fixtures';
export type { AdminFixture } from './admin-fixtures';

/**
 * Combined fixture type for tests that need multiple fixtures
 */
export type AllFixtures = AuthFixture & OrganizationFixture & AdminFixture;
