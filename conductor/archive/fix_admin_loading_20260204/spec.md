# Specification: Fix Admin Detail Pages Loading State

## Overview
Users navigating the Admin Dashboard are unable to view individual details for Organizations and Users. Instead of displaying the data, the pages remain indefinitely in a "loading" state (showing spinners). This affects all records system-wide.

## Functional Requirements
- **Fix Organization Details:** The page at `/admin/organizations/[id]` must correctly fetch and display organization-specific data.
- **Fix User Details:** The page at `/admin/users/[id]` must correctly fetch and display user-specific data.
- **Loading States:** Ensure that loading spinners are only shown while data is actually being fetched and are replaced by content or appropriate error messages once the request completes.

## Non-Functional Requirements
- **Performance:** Data fetching should be efficient and utilize Convex's real-time capabilities where appropriate.
- **Reliability:** Components should gracefully handle cases where data might be missing or unauthorized.

## Acceptance Criteria
- [ ] Navigating to any organization detail page in the admin dashboard displays the correct information.
- [ ] Navigating to any user detail page in the admin dashboard displays the correct information.
- [ ] No infinite loading spinners are present when data is available or when a request finishes.
- [ ] Appropriate "Not Found" or "Error" states are displayed if the record doesn't exist or fetching fails.

## Out of Scope
- Redesigning the admin dashboard UI.
- Adding new fields or features to the detail pages.
