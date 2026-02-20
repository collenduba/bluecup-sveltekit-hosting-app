# Specification: Better Auth Integration Audit & Optimization

## 1. Overview
This track involves a comprehensive audit and refactoring of the authentication and organization management systems. The goal is to strictly adhere to the "Better Auth as Source of Truth" architecture, ensuring that the Convex application schema remains "empty" of redundant auth-related data and that all identity/membership logic is handled exclusively through the Better Auth component integration.

## 2. Functional Requirements
### 2.1 Schema Cleanup
- **User Data:** Remove any custom `users` table from the application schema (`src/convex/schema.ts`). All user references in other application tables must point directly to the Better Auth component's user identifiers.
- **Organization Data:** Remove any custom `organizations` or `tenants` tables from the application schema. 
- **Settings Migration:** Relocate application-specific organization data (e.g., subscription plans, feature flags, custom branding) to the `metadata` field within the Better Auth `organization` table.

### 2.2 API Consolidation
- **Creation Logic Audit:** Audit all Convex mutations (`src/convex/`) and remove any manual logic for creating or updating users and organizations that replicates Better Auth functionality.
- **Standardized Client Usage:** Ensure the frontend exclusively uses the Better Auth client API for sign-ups, sign-ins, and organization management.
- **Data Access:** Update application queries to fetch user and organization data through the `better-auth` component accessors rather than application-level tables.

## 3. Non-Functional Requirements
- **Data Integrity:** Ensure that existing user/org relationships are preserved or successfully mapped to the component-managed tables during refactoring.
- **Performance:** Ensure that utilizing component-managed metadata for organization settings does not introduce significant latency in common application paths.
- **Type Safety:** Maintain strict TypeScript definitions for organization metadata to ensure the "Better Auth as Source of Truth" approach remains robust.

## 4. Acceptance Criteria
- [ ] No `users` or `organizations` tables exist in the primary application schema (`src/convex/schema.ts`).
- [ ] All user/organization creation and membership logic is handled via the `@convex-dev/better-auth` integration.
- [ ] Custom organization settings (plans, branding) are correctly retrieved from and stored in Better Auth metadata.
- [ ] Redundant Convex mutations for user/org lifecycle management have been deleted.
- [ ] Automated tests verify that application logic correctly interacts with the component-managed data.

## 5. Out of Scope
- Migrating historical data from external auth providers (if any exist beyond the current dev environment).
- Implementing new UI features not related to the consolidation of auth logic.
