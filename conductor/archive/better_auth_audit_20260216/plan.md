# Implementation Plan: Better Auth Integration Audit & Optimization

This plan outlines the refactoring steps to ensure Better Auth is the sole source of truth for identity and organization management, keeping the application schema lean.

## Phase 1: Schema Refactoring [checkpoint: c396645]
- [x] Task: Audit and Identify Redundancies
    - [x] Scan `src/convex/schema.ts` for tables and fields that duplicate Better Auth data (e.g., `users`, `organizations`, `tenants`).
    - [x] Map all application-level settings (plans, feature flags) that need to move to metadata.
- [x] Task: Implement Schema Cleanup
    - [x] Remove redundant tables from `src/convex/schema.ts`.
    - [x] Update any tables with foreign keys to use the Better Auth component's ID formats.
- [x] Task: Conductor - User Manual Verification 'Phase 1: Schema Refactoring' (Protocol in workflow.md)

## Phase 2: Mutation & Logic Consolidation [checkpoint: c396645]
- [x] Task: Refactor User Lifecycle
    - [x] Write Tests: Ensure no manual database insertions occur during sign-up/creation.
    - [x] Implement: Delete manual user creation mutations and ensure frontend relies solely on Better Auth client.
- [x] Task: Refactor Organization Management
    - [x] Write Tests: Verify that organization settings (plans, branding) are correctly persisted in Better Auth metadata.
    - [x] Implement: Remove manual organization setup logic; migrate settings storage to component-managed metadata.
- [x] Task: Conductor - User Manual Verification 'Phase 2: Mutation & Logic Consolidation' (Protocol in workflow.md)

## Phase 3: Query Refactoring & Verification [checkpoint: c396645]
- [x] Task: Refactor Data Retrieval
    - [x] Write Tests: Verify that application queries return correct user/org data using component accessors.
    - [x] Implement: Update all queries in `src/convex/` to fetch data via `ctx.auth` component rather than application tables.
- [x] Task: Final Integration Audit
    - [x] Execute full E2E test suite to confirm sign-in, organization creation, and permission flows remain operational.
- [x] Task: Conductor - User Manual Verification 'Phase 3: Query Refactoring & Verification' (Protocol in workflow.md)

## Phase: Review Fixes
- [x] Task: Apply review suggestions 73435ee
