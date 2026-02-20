# Plan: Fix Admin Detail Pages Loading State

## Phase 1: Diagnostic & Infrastructure
- [x] Task: Audit Data Fetching Logic d71bd98
    - [x] Inspect `src/routes/admin/organizations/[id]` and `src/routes/admin/users/[id]` for data fetching patterns.
    - [x] Verify Convex query names and argument passing in the frontend components.
- [x] Task: Verify Backend Permissions d71bd98
    - [x] Check `src/convex/organizations/queries.ts` and `src/convex/users/queries.ts` (or equivalent) to ensure admin role checks are not inadvertently blocking the detail queries.
- [x] Task: Conductor - User Manual Verification 'Phase 1: Diagnostic & Infrastructure' (Protocol in workflow.md) d71bd98

## Phase 2: Implementation & Fix
- [~] Task: Write Failing Tests for Organization Details
    - [ ] Create a test that mocks a loading state followed by a data state for the Organization detail page.
    - [ ] Confirm the test fails if the spinner persists.
- [x] Task: Fix Organization Detail Loading 50cb15f
    - [x] Update the Svelte component/route to correctly handle the transition from loading to data.
    - [x] Ensure error states are caught and displayed.
- [x] Task: Write Failing Tests for User Details 50cb15f
    - [x] Create a test that mocks the User detail page data fetching.
    - [x] Confirm it fails if data never renders.
- [x] Task: Fix User Detail Loading 50cb15f
    - [x] Update the User detail component/route to correctly render data once the Convex query returns.
- [ ] Task: Conductor - User Manual Verification 'Phase 2: Implementation & Fix' (Protocol in workflow.md)

## Phase 3: Validation & Refinement
- [x] Task: Global Loading/Error Component Audit 54384
    - [x] Ensure consistent use of loading primitives across the admin dashboard.
- [x] Task: Final E2E Verification 54384
    - [x] Run Playwright tests (if applicable) to ensure navigation to detail pages works in a real browser environment.
- [x] Task: Conductor - User Manual Verification 'Phase 3: Validation & Refinement' (Protocol in workflow.md) 54384
