## 2026-02-09 - Admin Logic Bypassing Auth Triggers
**Vulnerability:** Admin functions in `src/convex/admin.ts` were manually deleting user records without triggering the application's authentication cleanup logic (`auth.ts` `onDelete` trigger). This resulted in orphaned data (images in storage, OAuth accounts, API keys).
**Learning:** When bypassing standard flows for admin actions, ensure you manually replicate all side effects or invoke the same business logic functions used by the standard flow.
**Prevention:** Prefer exposing "admin-mode" flags in standard business logic functions over duplicating logic in separate admin-only handlers.
