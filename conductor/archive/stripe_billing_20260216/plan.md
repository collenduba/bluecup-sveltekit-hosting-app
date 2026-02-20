# Implementation Plan: Stripe Integration for Product-Based Billing

This plan outlines the steps to integrate Stripe for granular, product-based billing, replacing the generic mock subscription logic.

## Phase 1: Infrastructure & Component Setup [checkpoint: 0e2dc76]
- [x] Task: Install and Configure @convex-dev/stripe ed26171
    - [x] Add `@convex-dev/stripe` to the project.
    - [x] Configure `convex/convex.config.ts` to use the Stripe component.
    - [x] Set up environment variables (STRIPE_API_KEY, STRIPE_WEBHOOK_SECRET) in Convex.
- [x] Task: Remove Mock Billing Logic fa63e6c
    - [x] Audit `src/convex/schema.ts` and remove any generic `plans` or `subscriptions` fields.
    - [x] Delete mock billing routes and dummy data generators.
- [x] Task: Conductor - User Manual Verification 'Phase 1: Infrastructure & Component Setup' (Protocol in workflow.md) 0e2dc76

## Phase 2: Admin Product Management [checkpoint: b612016]
- [x] Task: Implement Product CRUD Mutations 4985841
    - [x] Write Tests: `src/convex/admin.test.ts` for product synchronization.
    - [x] Implement: `admin:createProduct` mutation that creates records in both Convex and Stripe.
    - [x] Implement: `admin:listProducts` query to show synchronized Stripe products.
- [x] Task: Build Admin Product UI 5f40d63
    - [x] Create `src/routes/admin/billing/products/+page.svelte`.
    - [x] Build forms for defining product names, descriptions, and pricing (recurring vs one-time).
- [x] Task: Conductor - User Manual Verification 'Phase 2: Admin Product Management' (Protocol in workflow.md) b612016

## Phase 3: Embedded Checkout & Fulfillment [checkpoint: 76443c6]
- [x] Task: Implement Checkout Server Actions 4732338
    - [x] Write Tests: Verify secure checkout session creation tied to Organization ID.
    - [x] Implement: Backend logic to create a Stripe Checkout Session for a specific product.
- [x] Task: Build Embedded Checkout UI 4732338
    - [x] Integrate Stripe Elements/Checkout in organization settings.
    - [x] Handle successful payment redirects and failure states.
- [x] Task: Implement Webhook Fulfillment 4732338
    - [x] Configure `@convex-dev/stripe` webhook handlers to react to `checkout.session.completed` and subscription updates.
- [x] Task: Conductor - User Manual Verification 'Phase 3: Embedded Checkout & Fulfillment' (Protocol in workflow.md) 76443c6

## Phase 4: Access Control & Enforcement [checkpoint: 76443c6]
- [x] Task: Implement Direct Entitlement Checks 8861685
    - [x] Write Tests: Verify `hasProductAccess` logic against various Stripe statuses.
    - [x] Implement: Server-side helper `hasProductAccess(orgId, productId)` that queries the component tables.
- [x] Task: Secure Application Features 81c0d6a
    - [x] Update frontend components and backend mutations to use `hasProductAccess` before performing protected actions.
- [x] Task: Conductor - User Manual Verification 'Phase 4: Access Control & Enforcement' (Protocol in workflow.md) 76443c6

## Phase: Review Fixes
- [x] Task: Apply review suggestions 30eea22
