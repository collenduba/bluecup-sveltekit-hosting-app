# Implementation Plan: Platform Admin RBAC System

This plan outlines the steps to implement a granular Role-Based Access Control (RBAC) system for the platform's administrative dashboard.

## Phase 1: Data Model & Schema [checkpoint: 1859d89]
- [x] Task: Define Permissions and Roles Schema in Convex (862b89c)
    - [ ] Update `src/convex/schema.ts` to include `admin_roles` table
    - [ ] Update `src/convex/schema.ts` to include `admin_permissions` constants/types
    - [ ] Define relationships between Admins and Roles
- [ ] Task: Conductor - User Manual Verification 'Phase 1: Data Model & Schema' (Protocol in workflow.md)

## Phase 2: Backend Logic & Mutations [checkpoint: 5af917f]
- [x] Task: Implement Role CRUD Mutations (b14568f)
    - [x] Write Tests: `src/convex/admin.test.ts` for Role CRUD
    - [x] Implement: `admin:createRole` mutation in `src/convex/admin.ts`
    - [x] Implement: `admin:updateRole` mutation in `src/convex/admin.ts`
    - [x] Implement: `admin:deleteRole` mutation in `src/convex/admin.ts`
    - [x] Implement: `admin:duplicateRole` mutation in `src/convex/admin.ts`
- [x] Task: Implement Role Queries (b14568f)
    - [x] Write Tests: `src/convex/admin.test.ts` for listing roles
    - [x] Implement: `admin:listRoles` query in `src/convex/admin.ts`
    - [x] Implement: `admin:getRole` query in `src/convex/admin.ts`
- [ ] Task: Conductor - User Manual Verification 'Phase 2: Backend Logic & Mutations' (Protocol in workflow.md)

## Phase 3: Administrative UI (Management) [checkpoint: 76d984d]
- [x] Task: Create Roles Management View (232568f)
    - [x] Create `src/routes/admin/settings/roles/+page.svelte`
    - [x] Implement `DataView` for listing roles
    - [x] Add "Duplicate" action to the role list
- [x] Task: Implement Role Editor Dialog (232568f)
    - [x] Create `src/lib/admin/ui/RoleEditor.svelte` component
    - [x] Integrate with `Dialog` for Create and Edit flows
    - [x] Implement permission checkboxes/toggles for the 4 modules (Users, Orgs, Billing, Monitoring)
- [ ] Task: Conductor - User Manual Verification 'Phase 3: Administrative UI (Management)' (Protocol in workflow.md)

## Phase 4: Access Control Enforcement [checkpoint: 7cbddb2]
- [x] Task: Implement Authorization Middleware/Helper (c9a668b)
    - [x] Write Tests: Verify access restriction logic
    - [x] Create `hasAdminPermission` helper in `src/convex/admin.ts`
- [x] Task: Secure Admin API Endpoints (e4753dc)
    - [x] Apply `hasAdminPermission` checks to existing administrative mutations/queries
- [x] Task: Secure Admin UI Routes (e4753dc)
    - [x] Update admin layouts/pages to conditionally show/hide UI elements based on user permissions
- [ ] Task: Conductor - User Manual Verification 'Phase 4: Access Control Enforcement' (Protocol in workflow.md)

## Phase: Review Fixes
- [x] Task: Apply review suggestions (836f33b)
