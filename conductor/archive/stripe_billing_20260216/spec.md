# Specification: Stripe Integration for Product-Based Billing

## 1. Overview
This track implements a robust billing system using Stripe and the `@convex-dev/stripe` component. It moves away from generic seat-based or tier-based subscriptions to a granular "per-product" model. Organizations can purchase individual products (recurring or one-time), and access is verified in real-time against Stripe's data synchronized in Convex.

## 2. Functional Requirements
### 2.1 Admin Product Management
- **Product CRUD:** Administrators can create, edit, and archive products directly in the Admin Dashboard.
- **Pricing Types:** Support for both recurring (subscription) and one-time purchase pricing models.
- **Sync Logic:** Automatically synchronize application-defined products and prices with the linked Stripe account.

### 2.2 Embedded Purchase Flow
- **Product Catalog:** A UI for tenants to browse available products within their organization settings.
- **Custom Checkout:** Implementation of an embedded checkout experience using Stripe Elements or similar components, allowing users to pay without leaving the app.
- **Organization Attribution:** Ensure all Stripe Customer objects and subsequent purchases are correctly linked to the active Organization ID.

### 2.3 Access Enforcement (Direct Verification)
- **Entitlement Checks:** Implement a server-side helper to verify if an organization has access to a specific product by querying the synchronized Stripe tables in Convex.
- **Grace Period Handling:** Respect Stripe's subscription statuses (e.g., active, past_due, trialing) during access checks.

### 2.4 Cleanup & Migration
- **Dummy Data Removal:** Remove all hardcoded or mock subscription logic, tables, and UI elements currently present in the codebase.
- **Stripe Webhook Integration:** Configure webhooks via `@convex-dev/stripe` to handle asynchronous events like successful payments, subscription cancellations, and billing failures.

## 3. Non-Functional Requirements
- **Security:** Ensure PCI compliance by never handling raw credit card data on the application server.
- **Reliability:** Use idempotent Stripe API calls and robust webhook handling to prevent duplicate or missed billing events.
- **Type Safety:** Use shared TypeScript types for product definitions and checkout configurations.

## 4. Acceptance Criteria
- [ ] Administrators can create a recurring product in the Admin UI and see it reflected in the Stripe Dashboard.
- [ ] Tenants can initiate and complete an embedded checkout for a product.
- [ ] Application logic successfully grants/denies access to features based on direct Stripe status checks for the Organization.
- [ ] All previous mock billing data and UI components are removed.
- [ ] Stripe webhooks successfully update Convex state on payment events.

## 5. Out of Scope
- Tax calculation logic (delegated to Stripe Tax).
- Advanced coupon or promotion code management (Stripe Dashboard only for now).
- Metered usage billing (fixed price recurring/one-time only).
