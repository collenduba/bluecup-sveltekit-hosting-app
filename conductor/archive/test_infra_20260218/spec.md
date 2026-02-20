# Test Infrastructure Improvements Specification

## Overview

This track addresses critical test infrastructure issues causing test failures and timeouts across the codebase. The primary goal is to achieve 100% unit test pass rate by implementing proper Convex client mocking, improving test reliability, and establishing consistent testing patterns.

## Problem Statement

Current test infrastructure issues:
1. Component tests timeout due to missing Convex client context
2. Visual regression tests fail to regenerate baselines consistently
3. No standardized mock setup for Convex queries/mutations
4. Test coverage reporting is manual, not automated
5. E2E test infrastructure needs improvement for reliability

## Functional Requirements

### FR1: Convex Client Mock Setup
- **FR1.1:** Create global test wrapper component that provides mock Convex client context
- **FR1.2:** Integrate `convex-test` library for mocking Convex functions
- **FR1.3:** Create reusable mock utilities for common Convex operations (queries, mutations, actions)
- **FR1.4:** Ensure all existing tests can use the mock setup without breaking changes

### FR2: Component Test Improvements
- **FR2.1:** Fix Input, Card, Dialog component tests that currently timeout
- **FR2.2:** Regenerate visual regression baselines for all components
- **FR2.3:** Implement consistent test patterns using `@testing-library/svelte`
- **FR2.4:** Add test utilities for common component test scenarios

### FR3: Test Coverage & Reporting
- **FR3.1:** Configure automated test coverage reporting
- **FR3.2:** Set up coverage threshold enforcement (>80%)
- **FR3.3:** Generate HTML coverage reports for visual inspection
- **FR3.4:** Add coverage badges to README (optional)

### FR4: E2E Test Infrastructure
- **FR4.1:** Improve Playwright test setup and configuration
- **FR4.2:** Add test fixtures for common E2E scenarios
- **FR4.3:** Implement test retry logic for flaky tests
- **FR4.4:** Add E2E test reporting and artifacts

## Non-Functional Requirements

### NFR1: Performance
- Test suite execution time should not increase by more than 20%
- Visual regression tests should complete within 5 minutes

### NFR2: Maintainability
- All test utilities must be documented with usage examples
- New test patterns must follow existing conventions (`.spec.ts` for components, `.test.ts` for Convex)
- Mock utilities should be reusable across multiple test files

### NFR3: Compatibility
- Must work with existing Vitest configuration
- Must not break any currently passing tests
- Must support both unit tests and E2E tests

## Acceptance Criteria

### AC1: Unit Test Pass Rate
- **Metric:** 100% pass rate on all component unit tests
- **Verification:** `CI=true npm run test:unit -- --run` completes with 0 failures
- **Target:** All Input, Card, Dialog, and admin page tests pass

### AC2: Convex Mock Setup
- **Metric:** No "ConvexClient not found" errors in test output
- **Verification:** All tests using Convex queries/mutations pass consistently
- **Target:** Mock client works transparently in all test scenarios

### AC3: Visual Regression Baselines
- **Metric:** All visual regression tests complete without timeout
- **Verification:** `npm run test:unit -- --update` regenerates all baselines successfully
- **Target:** 100% baseline regeneration success rate

### AC4: Coverage Reporting
- **Metric:** Automated coverage reports generated on every test run
- **Verification:** Coverage HTML report available in `coverage/` directory
- **Target:** >80% code coverage enforced

### AC5: Documentation
- **Metric:** Test infrastructure documented with examples
- **Verification:** `TESTING.md` or equivalent documentation exists
- **Target:** New developers can set up and run tests following documentation

## Out of Scope

- Rewriting existing tests (unless they are broken)
- Adding new feature tests (this is infrastructure only)
- Changing test framework (Vitest/Playwright remain unchanged)
- Modifying production code (except for testability improvements)

## Tech Stack References

- **Test Runner:** Vitest
- **Component Testing:** @testing-library/svelte
- **Convex Mocking:** convex-test
- **E2E Testing:** Playwright
- **Coverage:** Vitest coverage (via Vite)
- **UI Testing:** vitest-browser-svelte

## Success Metrics Summary

| Metric | Target | Verification Method |
|--------|--------|---------------------|
| Unit Test Pass Rate | 100% | CI test run output |
| Convex Mock Errors | 0 | Test output analysis |
| Visual Regression Timeout | 0% | Test completion rate |
| Code Coverage | >80% | Coverage report |
| Test Documentation | Complete | Documentation review |
