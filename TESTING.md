# Testing Guide

This document provides comprehensive guidance for testing in the Bluecup SvelteKit project.

## Table of Contents

- [Overview](#overview)
- [Test Infrastructure](#test-infrastructure)
- [Running Tests](#running-tests)
- [TestWrapper Usage](#testwrapper-usage)
- [Convex Mocking](#convex-mocking)
- [Test Utilities](#test-utilities)
- [Writing Component Tests](#writing-component-tests)
- [Best Practices](#best-practices)

## Overview

The project uses two testing frameworks:

- **Vitest** - Unit testing framework for components and server-side code
- **Playwright** - E2E testing framework for browser-based tests

### Test Projects

The Vitest configuration defines two projects:

1. **Client Project** - Browser-based component tests using `vitest-browser-svelte`
2. **Server Project** - Node.js environment tests for server-side code

## Test Infrastructure

### TestWrapper

The `TestWrapper` component provides a mock Convex client context for component testing. Use this wrapper when testing components that depend on Convex.

**Location:** `src/lib/test/TestWrapper.svelte`

#### Usage with @testing-library/svelte

```ts
import { render, screen } from '@testing-library/svelte';
import TestWrapper from '$lib/test/TestWrapper.svelte';
import MyComponent from './MyComponent.svelte';

// Basic usage
render(MyComponent, {
  wrapper: TestWrapper,
  props: {
    // component props
  }
});

// With custom mock Convex client
const customMock = {
  query: (name, args) => {
    // Custom query implementation
    return [];
  },
  mutation: (name, args) => Promise.resolve(null),
  action: (name, args) => Promise.resolve(null)
};

render(MyComponent, {
  wrapper: TestWrapper,
  props: {
    mockConvex: customMock
  }
});

// With initial loading state
render(MyComponent, {
  wrapper: TestWrapper,
  props: {
    initialLoading: true
  }
});
```

#### Usage with vitest-browser-svelte

```ts
import { render } from 'vitest-browser-svelte';
import { page } from 'vitest/browser';
import TestWrapper from '$lib/test/TestWrapper.svelte';
import MyComponent from './MyComponent.svelte';

// Wrap your component with TestWrapper
render(TestWrapper, {
  props: {
    children: () => render(MyComponent, { props: { /* props */ } })
  }
});
```

### Convex Mocking

The project uses `convex-test` library for mocking Convex functions.

#### Using createMockConvex

```ts
import { createMockConvex } from '$lib/test';
import { api } from '@/convex/_generated/api';

// Create mock Convex instance
const t = createMockConvex();

// Set up mock data
t.set('users:list', [
  { id: '1', name: 'User 1' },
  { id: '2', name: 'User 2' }
]);

// Run queries against mock
const users = await t.runQuery(api.users.list);

// Set up custom handlers
t.setQuery(api.users.get, (ctx, args) => {
  return { id: args.id, name: 'Mocked User' };
});

t.setMutation(api.users.create, (ctx, args) => {
  return { id: 'new-id', ...args };
});

t.setAction(api.users.sendEmail, (ctx, args) => {
  return { success: true };
});
```

## Running Tests

### Commands

```bash
# Run all unit tests
npm run test:unit

# Run all unit tests (non-watch mode)
npm run test:unit -- --run

# Run specific test file
npm run test:unit -- --run src/lib/test/TestWrapper.svelte.spec.ts

# Run tests matching a pattern
npm run test:unit -- --run -t "TestWrapper"

# Run all tests (unit + E2E)
npm run test

# Run E2E tests only
npm run test:e2e

# Run tests with coverage
npm run test:coverage

# Run tests with coverage (CI mode)
npm run test:coverage:ci
```

### Test Coverage

The project uses Vitest's built-in coverage reporting with the following configuration:

- **Provider:** V8 (built-in to Node.js)
- **Threshold:** 80% for statements, branches, functions, and lines
- **Reports:** Text, JSON, HTML, and LCOV

#### Coverage Commands

```bash
# Run tests with coverage report
npm run test:coverage

# View HTML coverage report
open coverage/index.html  # macOS
xdg-open coverage/index.html  # Linux
start coverage/index.html  # Windows
```

#### Coverage Reports

After running `npm run test:coverage`, reports are generated in the `coverage/` directory:

- **`coverage/index.html`** - Interactive HTML report
- **`coverage/lcov.info`** - LCOV format for CI integration
- **`coverage/coverage-final.json`** - JSON format for tool integration
- **Text summary** - Printed to console after test run

#### Coverage Thresholds

The project enforces a minimum of 80% coverage:

- **Statements:** 80%
- **Branches:** 80%
- **Functions:** 80%
- **Lines:** 80%

If coverage falls below these thresholds, the build will fail in CI environments.

#### Excluded from Coverage

The following files are excluded from coverage reporting:

- Test files (`*.spec.ts`, `*.test.ts`)
- Test utilities (`src/lib/test/**`)
- SvelteKit route files (`src/routes/**/+*.{js,ts}`)
- Generated Convex types (`src/convex/_generated/**`)
- TypeScript declaration files (`**/*.d.ts`)

### Test File Naming Conventions

- **Component tests:** `*.svelte.spec.ts` (client project)
- **Server tests:** `*.test.ts` or `*.spec.ts` (server project)
- **Benchmark tests:** `*.bench.ts`
- **Performance tests:** `*.perf.ts`

## Test Utilities

### Available Utilities

Location: `src/lib/test/test-utils.ts`

```ts
import {
  // Convex mocking
  convexTest,
  createMockConvex,
  
  // Testing library exports
  render,
  screen,
  fireEvent,
  waitFor,
  within,
  
  // Mock helpers
  mockQuery,
  mockMutation,
  mockAction,
  
  // Test data factories
  createTestUser,
  createTestOrganization,
  
  // Utilities
  waitForLoad
} from '$lib/test';
```

### createTestUser

Creates a test user object with unique ID.

```ts
import { createTestUser } from '$lib/test';

// Default user
const user = createTestUser();
// { id: 'test-user-abc123', name: 'Test User', email: 'test@example.com' }

// Custom user
const customUser = createTestUser({
  name: 'Custom Name',
  email: 'custom@example.com'
});
```

### createTestOrganization

Creates a test organization object with unique ID.

```ts
import { createTestOrganization } from '$lib/test';

// Default organization
const org = createTestOrganization();
// { id: 'test-org-abc123', name: 'Test Organization', slug: 'test-org' }

// Custom organization
const customOrg = createTestOrganization({
  name: 'Custom Org',
  slug: 'custom-org'
});
```

### mockQuery / mockMutation / mockAction

Creates mock functions for testing.

```ts
import { mockQuery, mockMutation, mockAction } from '$lib/test';

// Mock query
const mockQueryFn = mockQuery([{ id: '1', name: 'Test' }]);
const result = await mockQueryFn(); // Returns the data

// Mock mutation
const mockMutationFn = mockMutation({ success: true, id: '123' });
const mutationResult = await mockMutationFn();

// Mock action
const mockActionFn = mockAction({ result: 'completed' });
const actionResult = await mockActionFn();
```

## Writing Component Tests

### Basic Component Test

```ts
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/svelte';
import TestWrapper from '$lib/test/TestWrapper.svelte';
import MyComponent from './MyComponent.svelte';

describe('MyComponent', () => {
  it('should render correctly', () => {
    render(MyComponent, {
      wrapper: TestWrapper,
      props: {
        title: 'Test Title'
      }
    });

    expect(screen.getByText('Test Title')).toBeInTheDocument();
  });

  it('should handle user interactions', async () => {
    const { container } = render(MyComponent, {
      wrapper: TestWrapper,
      props: {
        onClick: vi.fn()
      }
    });

    const button = screen.getByRole('button');
    await fireEvent.click(button);

    expect(button).toHaveClass('active');
  });
});
```

### Testing with Convex Data

```ts
import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/svelte';
import TestWrapper from '$lib/test/TestWrapper.svelte';
import { createMockConvex } from '$lib/test';
import { api } from '@/convex/_generated/api';
import DataComponent from './DataComponent.svelte';

describe('DataComponent', () => {
  it('should display data from Convex', async () => {
    // Create mock Convex with test data
    const t = createMockConvex();
    t.set('users:list', [
      { id: '1', name: 'User 1' },
      { id: '2', name: 'User 2' }
    ]);

    render(DataComponent, {
      wrapper: TestWrapper,
      props: {
        mockConvex: t
      }
    });

    // Wait for data to load
    await waitFor(() => {
      expect(screen.getByText('User 1')).toBeInTheDocument();
    });
  });
});
```

### Testing with vitest-browser-svelte

```ts
import { page } from 'vitest/browser';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import MyComponent from './MyComponent.svelte';

describe('MyComponent', () => {
  it('should render correctly', async () => {
    render(MyComponent, {
      props: {
        title: 'Test Title'
      }
    });

    const heading = page.getByRole('heading');
    await expect.element(heading).toBeInTheDocument();
    await expect.element(heading).toHaveTextContent('Test Title');
  });

  it('should handle interactions', async () => {
    render(MyComponent, {
      props: {
        clickable: true
      }
    });

    const button = page.getByRole('button');
    await button.click();
    
    await expect.element(button).toHaveClass('clicked');
  });
});
```

## E2E Testing with Playwright

### Overview

The project uses Playwright for end-to-end testing. E2E tests are located in the `e2e/` directory.

### Running E2E Tests

```bash
# Run all E2E tests
npm run test:e2e

# Run E2E tests with UI
npx playwright test --ui

# Run E2E tests in headed mode (visible browser)
npx playwright test --headed

# Run specific E2E test file
npx playwright test e2e/demo.test.ts

# Run tests matching a pattern
npx playwright test -g "home page"

# Run tests on specific browser
npx playwright test --project=chromium

# Run tests in debug mode
npx playwright test --debug
```

### Test Configuration

The Playwright configuration includes:

- **Retry Logic:** 2 retries in CI for flaky tests
- **Timeouts:** 30s per test, 5s for assertions
- **Artifacts:** Screenshots, videos, and traces on failure
- **Multi-browser:** Chromium, Firefox, WebKit
- **Mobile emulation:** Pixel 5, iPhone 12

### Test Artifacts

After running E2E tests, artifacts are stored in:

- **`playwright-report/`** - HTML report with test results
- **`playwright-report/test-results/`** - Screenshots, videos, traces

To view the HTML report:

```bash
npx playwright show-report
```

### Available Fixtures

The project provides reusable fixtures for common E2E scenarios:

#### Auth Fixtures

```ts
import { test, expect } from './fixtures/auth-fixtures';

test('user can sign in', async ({ page, signIn }) => {
  await signIn('user@example.com', 'password123');
  await expect(page).toHaveURL(/\/dashboard/);
});
```

Available fixtures:
- `signIn(email, password)` - Sign in with credentials
- `signOut()` - Sign out from current session
- `isAuthenticated()` - Check if user is authenticated
- `getUserEmail()` - Get current user email

#### Organization Fixtures

```ts
import { test, expect } from './fixtures/organization-fixtures';

test('user can create organization', async ({ page, createOrganization }) => {
  await createOrganization('My Org', 'my-org');
  await expect(page).toHaveURL(/\/organizations\/my-org/);
});
```

Available fixtures:
- `createOrganization(name, slug)` - Create a new organization
- `deleteOrganization()` - Delete current organization
- `inviteMember(email, role)` - Invite a member
- `getOrganizationName()` - Get current org name
- `getMembersCount()` - Get members count

#### Admin Fixtures

```ts
import { test, expect } from './fixtures/admin-fixtures';

test('admin can access dashboard', async ({ page, goToAdminDashboard }) => {
  await goToAdminDashboard();
  await expect(page.locator('h1')).toHaveText('Admin Dashboard');
});
```

Available fixtures:
- `goToAdminDashboard()` - Navigate to admin dashboard
- `goToAdminUsers()` - Navigate to users page
- `goToAdminOrganizations()` - Navigate to organizations page
- `goToAdminMonitoring()` - Navigate to monitoring page
- `hasAdminAccess()` - Check admin access
- `getDashboardStats()` - Get dashboard statistics

### Writing E2E Tests

```ts
import { test, expect } from '@playwright/test';

test.describe('Home Page', () => {
  test('should load successfully', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Bluecup/);
  });

  test('should have correct heading', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toBeVisible();
  });
});
```

### Best Practices for E2E Tests

1. **Use fixtures** - Leverage provided fixtures for common operations
2. **Test critical paths** - Focus on user-critical flows
3. **Keep tests independent** - Each test should be self-contained
4. **Use meaningful selectors** - Prefer `data-testid` attributes
5. **Handle loading states** - Wait for elements to be visible
6. **Clean up test data** - Remove test data after tests complete

## Best Practices

### General

1. **Use TestWrapper for Convex-dependent components** - Always wrap components that use Convex queries/mutations with TestWrapper.

2. **Keep tests isolated** - Each test should be independent and not rely on the state from other tests.

3. **Use meaningful test descriptions** - Test names should describe the expected behavior, not just the method being tested.

4. **Test user behavior, not implementation** - Focus on what the user sees and experiences, not internal implementation details.

### Mocking

1. **Mock external dependencies** - Always mock API calls, database queries, and external services.

2. **Use realistic test data** - Create test data that closely resembles production data.

3. **Test edge cases** - Include tests for empty states, error states, and boundary conditions.

### Performance

1. **Keep tests fast** - Avoid unnecessary delays and complex setup in tests.

2. **Use appropriate test types** - Use unit tests for logic, integration tests for interactions, and E2E tests for critical user flows.

3. **Clean up after tests** - Always clean up any side effects (timers, subscriptions, etc.) after tests complete.

### Accessibility

1. **Test accessibility** - Verify that components are accessible using screen readers and keyboard navigation.

2. **Use semantic queries** - Prefer `getByRole`, `getByLabelText`, etc. over `getByTestId`.

3. **Test keyboard interactions** - Ensure all interactive elements are keyboard accessible.

## Troubleshooting

### Common Issues

**"ConvexClient not found" error**
- Solution: Wrap your component with TestWrapper

**Tests timing out**
- Solution: Check for infinite loops or missing async/await
- Use `vi.useFakeTimers()` for timer-related tests

**Multiple elements found**
- Solution: Use more specific queries or `getAllBy*` variants
- Add `cleanup()` after each test

**Snapshot test failures**
- Solution: Run `npm run test:unit -- --update` to update snapshots

## Additional Resources

- [Vitest Documentation](https://vitest.dev/)
- [Testing Library Svelte](https://testing-library.com/docs/svelte-testing-library/intro/)
- [Playwright Documentation](https://playwright.dev/)
- [convex-test Documentation](https://github.com/get-convex/convex-test)
