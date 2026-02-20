# AGENTS.md: Multi-Tenant SAAS Base with SvelteKit + Convex + BetterAuth

> **Version:** 1.0.0  
> **Last Updated:** 2026-02-09  
> **Stack:** SvelteKit 5.x, Convex (latest), BetterAuth 1.2.x with Convex Component

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Architecture Principles](#2-architecture-principles)
3. [Tech Stack Specifications](#3-tech-stack-specifications)
4. [Project Structure](#4-project-structure)
5. [Implementation Phases](#5-implementation-phases)
6. [Core Features Specification](#6-core-features-specification)
7. [Security Requirements](#7-security-requirements)
8. [Database Schema Design](#8-database-schema-design)
9. [API Design Patterns](#9-api-design-patterns)
10. [Frontend Patterns](#10-frontend-patterns)
11. [Testing Requirements](#11-testing-requirements)
12. [Deployment Configuration](#12-deployment-configuration)
13. [Agent Implementation Checklist](#13-agent-implementation-checklist)

---

## 1. Project Overview

### 1.1 Purpose

Build a **production-ready, multi-tenant SAAS foundation** that can serve as a base for any type of SAAS application. The base must be fully functional on its own before any domain-specific features are added.

### 1.2 Core Capabilities

| Capability | Description | Priority |
|------------|-------------|----------|
| **Multi-Tenancy** | Organizations with complete data isolation | P0 |
| **Multi-User** | Role-based access within organizations | P0 |
| **Authentication** | Email/password + Social OAuth (GitHub, Google) | P0 |
| **Admin Platform** | Super admin dashboard for platform management | P0 |
| **Organization Management** | Create, manage, invite members to orgs | P0 |
| **User Dashboard** | Personal and organization-scoped dashboards | P0 |
| **Real-time Updates** | Live data sync across clients | P1 |
| **API Foundation** | Extensible API structure for future features | P1 |

### 1.3 Success Criteria

- [ ] Users can sign up, create organizations, and invite members
- [ ] Data is strictly isolated between organizations
- [ ] Platform admins can manage all tenants and users
- [ ] All authentication flows work (signup, login, password reset, email verification)
- [ ] Role-based permissions enforce access control
- [ ] The app is deployable and functional without any domain-specific features

---

## 2. Architecture Principles

### 2.1 Core Tenets

1. **Security First**: All data access must be authorized. Never trust client input.
2. **Minimal Dependencies**: Use Convex components and BetterAuth plugins instead of external libraries
3. **Type Safety**: Full end-to-end TypeScript with generated types
4. **Real-time by Default**: Leverage Convex's reactive queries
5. **Tenant Isolation**: Every query must filter by `organizationId`
6. **Defense in Depth**: Authorization at multiple layers (DB, API, UI)

### 2.2 Multi-Tenancy Strategy

**Pattern:** Shared Database + Tenant Identifiers (Row-Level Tenancy)

```
┌─────────────────────────────────────────────────────────────┐
│                    Convex Database                          │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  Table: users                                       │   │
│  │  ├─ _id, email, name, ...                           │   │
│  │  └─ (no orgId - global user table)                  │   │
│  └─────────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  Table: organizations                               │   │
│  │  ├─ _id, name, slug, ownerId, ...                   │   │
│  │  └─ (BetterAuth org plugin manages this)            │   │
│  └─────────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  Table: members                                     │   │
│  │  ├─ _id, organizationId, userId, role, ...          │   │
│  │  └─ (BetterAuth org plugin manages this)            │   │
│  └─────────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  Table: todos (example domain table)                │   │
│  │  ├─ _id, organizationId, createdById, ...           │   │
│  │  └─ EVERY domain table MUST have organizationId     │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

### 2.3 Authorization Layers

```
┌─────────────────────────────────────────────────────────────┐
│  Layer 1: Authentication (BetterAuth + Convex)              │
│  └─ Is the user who they claim to be?                       │
├─────────────────────────────────────────────────────────────┤
│  Layer 2: Organization Membership (BetterAuth Org Plugin)   │
│  └─ Is the user a member of this organization?              │
├─────────────────────────────────────────────────────────────┤
│  Layer 3: Role-Based Permissions (BetterAuth RBAC)          │
│  └─ Does the user have permission for this action?          │
├─────────────────────────────────────────────────────────────┤
│  Layer 4: Data Access Control (Convex Queries)              │
│  └─ Can the user access this specific resource?             │
└─────────────────────────────────────────────────────────────┘
```

---

## 3. Tech Stack Specifications

### 3.1 Required Dependencies

```json
{
  "dependencies": {
    "better-auth": "1.2.7",
    "@convex-dev/better-auth": "latest",
    "convex": "latest",
    "convex-svelte": "latest"
  },
  "devDependencies": {
    "@sveltejs/kit": "^2.0.0",
    "svelte": "^5.0.0",
    "typescript": "^5.0.0",
    "vite": "^5.0.0"
  }
}
```

### 3.2 BetterAuth Plugins to Use

| Plugin | Purpose | Required |
|--------|---------|----------|
| `organization` | Multi-tenant orgs, members, invitations | YES |
| `admin` | Platform admin capabilities | YES |
| `emailAndPassword` | Email/password auth | YES |
| `twoFactor` | 2FA for enhanced security | RECOMMENDED |
| `passkey` | Passwordless auth option | OPTIONAL |
| `magicLink` | Passwordless email login | OPTIONAL |
| `oauthProxy` | Social OAuth providers | YES |

### 3.3 Convex Components

| Component | Purpose | Required |
|-----------|---------|----------|
| `@convex-dev/better-auth` | BetterAuth integration | YES |
| `convex-svelte` | SvelteKit reactive integration | YES |

---

## 4. Project Structure

```
my-saas-base/
├── convex/                          # Convex backend
│   ├── _generated/                  # Auto-generated by Convex
│   ├── betterAuth/                  # BetterAuth component (local install)
│   │   ├── convex.config.ts
│   │   ├── auth.ts
│   │   ├── adapter.ts
│   │   └── schema.ts
│   ├── auth.config.ts               # Convex auth provider config
│   ├── convex.config.ts             # Main Convex app config
│   ├── http.ts                      # HTTP routes (BetterAuth endpoints)
│   ├── schema.ts                    # Main database schema
│   ├── lib/
│   │   ├── auth.ts                  # Auth helpers
│   │   ├── permissions.ts           # Permission definitions
│   │   └── validators.ts            # Input validation
│   ├── model/                       # Data access layer
│   │   ├── users.ts
│   │   ├── organizations.ts
│   │   └── helpers.ts
│   ├── queries/                     # Public queries
│   │   ├── dashboard.ts
│   │   └── admin.ts
│   ├── mutations/                   # Public mutations
│   │   ├── dashboard.ts
│   │   └── admin.ts
│   └── internal/                    # Internal functions
│       └── seed.ts
├── src/
│   ├── app.d.ts                     # SvelteKit type definitions
│   ├── app.html
│   ├── hooks.server.ts              # SvelteKit server hooks
│   ├── hooks.client.ts              # Client hooks (optional)
│   ├── lib/
│   │   ├── auth/
│   │   │   ├── client.ts            # BetterAuth client
│   │   │   └── server.ts            # Server auth helpers
│   │   ├── convex/
│   │   │   └── client.ts            # Convex client setup
│   │   ├── components/              # Reusable Svelte components
│   │   │   ├── ui/                  # UI primitives
│   │   │   ├── layout/              # Layout components
│   │   │   └── auth/                # Auth-related components
│   │   ├── stores/                  # Svelte stores
│   │   │   ├── auth.ts
│   │   │   └── organization.ts
│   │   └── utils/
│   │       └── helpers.ts
│   ├── routes/
│   │   ├── (public)/                # Public routes group
│   │   │   ├── +layout.svelte
│   │   │   ├── +page.svelte         # Landing page
│   │   │   ├── login/
│   │   │   │   └── +page.svelte
│   │   │   ├── signup/
│   │   │   │   └── +page.svelte
│   │   │   └── forgot-password/
│   │   │       └── +page.svelte
│   │   ├── (app)/                   # Authenticated app routes
│   │   │   ├── +layout.server.ts    # Auth guard
│   │   │   ├── +layout.svelte
│   │   │   ├── dashboard/
│   │   │   │   └── +page.svelte
│   │   │   ├── settings/
│   │   │   │   ├── profile/
│   │   │   │   ├── organization/
│   │   │   │   └── members/
│   │   │   └── org-switcher/        # Organization selection
│   │   │       └── +page.svelte
│   │   ├── (admin)/                 # Platform admin routes
│   │   │   ├── +layout.server.ts    # Admin guard
│   │   │   ├── +layout.svelte
│   │   │   └── admin/
│   │   │       ├── +page.svelte
│   │   │       ├── users/
│   │   │       ├── organizations/
│   │   │       └── settings/
│   │   └── api/
│   │       └── auth/
│   │           └── [...all]/
│   │               └── +server.ts   # BetterAuth API proxy
│   └── styles/
│       └── app.css
├── static/
├── tests/
├── .env.local.example
├── convex.json
├── package.json
├── svelte.config.js
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## 5. Implementation Phases

### Phase 1: Foundation (P0)

| Task | Description | Acceptance Criteria |
|------|-------------|---------------------|
| 1.1 | Project setup with SvelteKit + Convex | `npm run dev` works, Convex connected |
| 1.2 | BetterAuth + Convex integration | Auth endpoints responding, DB schema generated |
| 1.3 | Email/password authentication | Signup, login, logout, password reset work |
| 1.4 | Session management in SvelteKit | `event.locals.user` populated, auth guards work |
| 1.5 | Basic layout and navigation | Public landing, auth pages styled |

### Phase 2: Multi-Tenancy Core (P0)

| Task | Description | Acceptance Criteria |
|------|-------------|---------------------|
| 2.1 | Organization plugin setup | BetterAuth org plugin configured |
| 2.2 | Organization CRUD | Create, update, delete organizations |
| 2.3 | Member invitations | Invite by email, accept/decline flow |
| 2.4 | Role management | Owner, Admin, Member roles functional |
| 2.5 | Organization context | Active org stored, org-scoped data works |
| 2.6 | Organization switcher | UI to switch between user's orgs |

### Phase 3: Admin Platform (P0)

| Task | Description | Acceptance Criteria |
|------|-------------|---------------------|
| 3.1 | Admin plugin setup | BetterAuth admin plugin configured |
| 3.2 | Admin role detection | Users with `admin` role identified |
| 3.3 | Admin dashboard | Platform overview stats |
| 3.4 | User management | List, search, ban, impersonate users |
| 3.5 | Organization management | View all orgs, manage org settings |
| 3.6 | Admin guards | Admin routes protected |

### Phase 4: User Dashboard (P0)

| Task | Description | Acceptance Criteria |
|------|-------------|---------------------|
| 4.1 | Dashboard layout | Sidebar, header, content area |
| 4.2 | Organization home | Default dashboard for selected org |
| 4.3 | Settings pages | Profile, org settings, member management |
| 4.4 | Real-time data | Convex reactive queries working |

### Phase 5: Polish & Production (P1)

| Task | Description | Acceptance Criteria |
|------|-------------|---------------------|
| 5.1 | Email verification | Verify email on signup |
| 5.2 | Social OAuth | GitHub, Google login options |
| 5.3 | 2FA support | TOTP-based two-factor auth |
| 5.4 | Error handling | Global error boundary, toast notifications |
| 5.5 | Loading states | Skeleton loaders, optimistic updates |
| 5.6 | Responsive design | Mobile-friendly layouts |

---

## 6. Core Features Specification

### 6.1 Authentication System

#### 6.1.1 Email/Password Flow

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Sign Up   │────▶│   Verify    │────▶│  Dashboard  │
│   Page      │     │   Email     │     │  (Onboarding│
└─────────────┘     └─────────────┘     │  or Org)    │
                                        └─────────────┘
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Login     │────▶│  Session    │────▶│  Dashboard  │
│   Page      │     │  Created    │     │             │
└─────────────┘     └─────────────┘     └─────────────┘
```

**Requirements:**
- Password strength validation (min 8 chars, 1 uppercase, 1 number)
- Email verification required before full access
- Rate limiting on auth endpoints (5 attempts per 15 min)
- Secure password reset via email link (1 hour expiry)

#### 6.1.2 Social OAuth Flow

**Supported Providers:**
- GitHub
- Google

**Requirements:**
- Auto-create user on first OAuth login
- Link OAuth to existing account if email matches
- Allow multiple OAuth providers per account

### 6.2 Organization System

#### 6.2.1 Organization Lifecycle

```typescript
// Organization states
interface Organization {
  _id: Id<"organizations">;
  name: string;
  slug: string;           // URL-friendly identifier
  logo?: string;
  metadata?: Record<string, any>;
  createdAt: number;
  updatedAt: number;
}
```

**Flows:**
1. **Creation**: User creates org → becomes Owner → personal org auto-created on signup
2. **Invitation**: Owner/Admin invites by email → invitee accepts/declines
3. **Membership**: Member can leave, Owner can remove members
4. **Deletion**: Only Owner can delete, requires confirmation

#### 6.2.2 Role Hierarchy

```
┌─────────────────────────────────────────────────────────┐
│  Owner (1 per org)                                      │
│  └─ Full control, can delete org, transfer ownership    │
├─────────────────────────────────────────────────────────┤
│  Admin (multiple)                                       │
│  └─ Manage members, settings, cannot delete org         │
├─────────────────────────────────────────────────────────┤
│  Member (multiple)                                      │
│  └─ Standard access, can leave org                      │
└─────────────────────────────────────────────────────────┘
```

**Permissions Matrix:**

| Action | Owner | Admin | Member |
|--------|-------|-------|--------|
| View org data | ✅ | ✅ | ✅ |
| Edit org settings | ✅ | ✅ | ❌ |
| Invite members | ✅ | ✅ | ❌ |
| Remove members | ✅ | ✅ | ❌ |
| Change member roles | ✅ | ✅ | ❌ |
| Delete org | ✅ | ❌ | ❌ |
| Transfer ownership | ✅ | ❌ | ❌ |

### 6.3 Admin Platform

#### 6.3.1 Admin Capabilities

```typescript
// Admin user - identified by role: "admin" in user table
interface AdminCapabilities {
  // User Management
  listAllUsers: (filters: UserFilters) => PaginatedUsers;
  banUser: (userId: string, reason: string, expiresIn?: number) => void;
  unbanUser: (userId: string) => void;
  impersonateUser: (userId: string) => Session;
  deleteUser: (userId: string) => void;
  
  // Organization Management
  listAllOrganizations: (filters: OrgFilters) => PaginatedOrgs;
  deleteOrganization: (orgId: string) => void;
  transferOrgOwnership: (orgId: string, newOwnerId: string) => void;
  
  // Platform Stats
  getPlatformStats: () => PlatformStats;
}
```

#### 6.3.2 Admin Dashboard Views

1. **Overview**: Total users, orgs, active sessions, recent signups
2. **Users**: Searchable table with filters, actions (ban, impersonate, delete)
3. **Organizations**: List all orgs with member counts, actions
4. **Settings**: Platform-wide configuration

### 6.4 Data Isolation Rules

**CRITICAL: Every domain query MUST include organizationId filter**

```typescript
// ✅ CORRECT - Organization-scoped query
export const getTodos = query({
  args: { organizationId: v.id("organizations") },
  handler: async (ctx, args) => {
    // Verify user is member of this org
    const membership = await ctx.db
      .query("members")
      .withIndex("by_org_user", (q) => 
        q.eq("organizationId", args.organizationId)
         .eq("userId", ctx.user._id)
      )
      .unique();
    
    if (!membership) throw new Error("Not a member of this organization");
    
    // Now safe to query org-scoped data
    return ctx.db
      .query("todos")
      .withIndex("by_organization", (q) => 
        q.eq("organizationId", args.organizationId)
      )
      .collect();
  },
});

// ❌ WRONG - Missing organization filter
export const getTodosWrong = query({
  args: {},
  handler: async (ctx) => {
    return ctx.db.query("todos").collect(); // DANGER: Returns all todos!
  },
});
```

---

## 7. Security Requirements

### 7.1 Authentication Security

| Requirement | Implementation |
|-------------|----------------|
| Password hashing | BetterAuth default (Argon2id) |
| Session tokens | Secure, httpOnly cookies |
| CSRF protection | BetterAuth built-in |
| Rate limiting | Convex rate limiter on auth endpoints |
| Email verification | Required for full access |
| Password reset | Time-limited tokens (1 hour) |

### 7.2 Authorization Patterns

```typescript
// Pattern: Check auth at start of every function
async function requireAuth(ctx: QueryCtx | MutationCtx) {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) throw new Error("Unauthorized");
  return identity;
}

// Pattern: Check organization membership
async function requireOrgMember(
  ctx: QueryCtx | MutationCtx,
  organizationId: Id<"organizations">
) {
  const identity = await requireAuth(ctx);
  const user = await getUserByIdentity(ctx, identity);
  
  const membership = await ctx.db
    .query("members")
    .withIndex("by_org_user", (q) =>
      q.eq("organizationId", organizationId).eq("userId", user._id)
    )
    .unique();
  
  if (!membership) throw new Error("Not a member of this organization");
  return { user, membership };
}

// Pattern: Check specific permission
async function requirePermission(
  ctx: MutationCtx,
  organizationId: Id<"organizations">,
  permission: Permission
) {
  const { membership } = await requireOrgMember(ctx, organizationId);
  
  const rolePermissions = ROLE_PERMISSIONS[membership.role];
  if (!rolePermissions.includes(permission)) {
    throw new Error("Insufficient permissions");
  }
  return membership;
}
```

### 7.3 Data Validation

```typescript
// Use Convex validators for all inputs
import { v } from "convex/values";

// ✅ Always validate inputs
export const createTodo = mutation({
  args: {
    organizationId: v.id("organizations"),
    title: v.string(),
    description: v.optional(v.string()),
    priority: v.union(v.literal("low"), v.literal("medium"), v.literal("high")),
  },
  handler: async (ctx, args) => {
    // Validate title length
    if (args.title.length < 1 || args.title.length > 200) {
      throw new Error("Title must be 1-200 characters");
    }
    // ... handler logic
  },
});
```

### 7.4 Environment Variables

**Convex Environment (set via `npx convex env set`):**
```bash
BETTER_AUTH_SECRET              # Required: Random 32-byte base64
SITE_URL                        # Required: Your app URL
RESEND_API_KEY                  # Optional: For email sending
RESET_EMAIL_FROM                # Optional: Sender email
GOOGLE_CLIENT_ID                # Optional: Google OAuth
GOOGLE_CLIENT_SECRET            # Optional: Google OAuth
GITHUB_CLIENT_ID                # Optional: GitHub OAuth
GITHUB_CLIENT_SECRET            # Optional: GitHub OAuth
```

**Local Environment (.env.local):**
```bash
CONVEX_DEPLOYMENT               # Auto-generated by convex dev
PUBLIC_CONVEX_URL               # Auto-generated
PUBLIC_CONVEX_SITE_URL          # Auto-generated (ends in .site)
PUBLIC_SITE_URL                 # http://localhost:5173
```

---

## 8. Database Schema Design

### 8.1 BetterAuth-Managed Tables

These tables are managed by BetterAuth plugins. Do not modify directly.

```typescript
// Users table (BetterAuth core)
// Fields: _id, email, emailVerified, name, image, role, banned, banReason, banExpires, createdAt, updatedAt

// Sessions table (BetterAuth core)
// Fields: _id, userId, token, expiresAt, ipAddress, userAgent, createdAt, updatedAt

// Accounts table (BetterAuth core - for OAuth)
// Fields: _id, userId, accountId, providerId, accessToken, refreshToken, etc.

// Verifications table (BetterAuth core)
// Fields: _id, identifier, value, expiresAt, createdAt, updatedAt

// Organizations table (BetterAuth org plugin)
// Fields: _id, name, slug, logo, metadata, createdAt, updatedAt

// Members table (BetterAuth org plugin)
// Fields: _id, organizationId, userId, role, createdAt, updatedAt

// Invitations table (BetterAuth org plugin)
// Fields: _id, organizationId, email, role, status, expiresAt, inviterId, createdAt, updatedAt
```

### 8.2 Application-Specific Schema

```typescript
// convex/schema.ts
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // Domain tables MUST include organizationId for tenant isolation
  
  // Example: Projects (replace with your domain)
  projects: defineTable({
    organizationId: v.id("organizations"),
    name: v.string(),
    description: v.optional(v.string()),
    status: v.union(v.literal("active"), v.literal("archived")),
    createdById: v.id("users"),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_organization", ["organizationId"])
    .index("by_organization_status", ["organizationId", "status"]),
  
  // Example: Activity logs
  activityLogs: defineTable({
    organizationId: v.id("organizations"),
    userId: v.id("users"),
    action: v.string(),
    resourceType: v.string(),
    resourceId: v.optional(v.string()),
    metadata: v.optional(v.record(v.any())),
    createdAt: v.number(),
  })
    .index("by_organization", ["organizationId"])
    .index("by_organization_user", ["organizationId", "userId"])
    .index("by_createdAt", ["createdAt"]),
  
  // Platform settings (global, not org-scoped)
  platformSettings: defineTable({
    key: v.string(),
    value: v.any(),
    updatedAt: v.number(),
  })
    .index("by_key", ["key"]),
});
```

### 8.3 Indexes for Performance

Every table with `organizationId` MUST have these indexes:

```typescript
.index("by_organization", ["organizationId"])
.index("by_organization_createdAt", ["organizationId", "createdAt"])
```

---

## 9. API Design Patterns

### 9.1 Query Patterns

```typescript
// File: convex/queries/dashboard.ts

import { query } from "../_generated/server";
import { v } from "convex/values";
import { requireOrgMember } from "../lib/auth";

// Get dashboard data for an organization
export const getDashboardData = query({
  args: {
    organizationId: v.id("organizations"),
  },
  handler: async (ctx, args) => {
    // 1. Verify membership
    const { user, membership } = await requireOrgMember(ctx, args.organizationId);
    
    // 2. Fetch org-scoped data
    const [projects, recentActivity, memberCount] = await Promise.all([
      ctx.db
        .query("projects")
        .withIndex("by_organization", (q) => q.eq("organizationId", args.organizationId))
        .take(10),
      
      ctx.db
        .query("activityLogs")
        .withIndex("by_organization", (q) => q.eq("organizationId", args.organizationId))
        .order("desc")
        .take(20),
      
      ctx.db
        .query("members")
        .withIndex("by_organization", (q) => q.eq("organizationId", args.organizationId))
        .collect()
        .then(members => members.length),
    ]);
    
    return {
      user,
      membership,
      projects,
      recentActivity,
      memberCount,
    };
  },
});
```

### 9.2 Mutation Patterns

```typescript
// File: convex/mutations/projects.ts

import { mutation } from "../_generated/server";
import { v } from "convex/values";
import { requirePermission } from "../lib/auth";
import { PERMISSIONS } from "../lib/permissions";

export const createProject = mutation({
  args: {
    organizationId: v.id("organizations"),
    name: v.string(),
    description: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    // 1. Check permission
    await requirePermission(ctx, args.organizationId, PERMISSIONS.PROJECT_CREATE);
    
    // 2. Validate input
    if (args.name.length < 1 || args.name.length > 100) {
      throw new Error("Project name must be 1-100 characters");
    }
    
    // 3. Get current user
    const identity = await ctx.auth.getUserIdentity();
    const user = await getUserByIdentity(ctx, identity!);
    
    // 4. Create document
    const projectId = await ctx.db.insert("projects", {
      organizationId: args.organizationId,
      name: args.name,
      description: args.description,
      status: "active",
      createdById: user._id,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });
    
    // 5. Log activity
    await ctx.db.insert("activityLogs", {
      organizationId: args.organizationId,
      userId: user._id,
      action: "project.created",
      resourceType: "project",
      resourceId: projectId,
      createdAt: Date.now(),
    });
    
    return projectId;
  },
});
```

### 9.3 Internal Functions

```typescript
// File: convex/internal/seed.ts

import { internalMutation } from "../_generated/server";

// Internal functions for system operations
export const seedPlatformSettings = internalMutation({
  args: {},
  handler: async (ctx) => {
    await ctx.db.insert("platformSettings", {
      key: "signupEnabled",
      value: true,
      updatedAt: Date.now(),
    });
  },
});
```

---

## 10. Frontend Patterns

### 10.1 SvelteKit Server Hooks

```typescript
// src/hooks.server.ts
import type { Handle } from "@sveltejs/kit";
import { sequence } from "@sveltejs/kit/hooks";
import { auth } from "$lib/auth/server";
import { svelteKitHandler } from "better-auth/svelte-kit";
import { building } from "$app/environment";

// 1. BetterAuth handler
const betterAuthHandle: Handle = async ({ event, resolve }) => {
  return svelteKitHandler({ event, resolve, auth, building });
};

// 2. Session population
const sessionHandle: Handle = async ({ event, resolve }) => {
  const session = await auth.api.getSession({
    headers: event.request.headers,
  });
  
  if (session) {
    event.locals.user = session.user;
    event.locals.session = session.session;
  } else {
    event.locals.user = null;
    event.locals.session = null;
  }
  
  return resolve(event);
};

export const handle = sequence(betterAuthHandle, sessionHandle);
```

### 10.2 Type Definitions

```typescript
// src/app.d.ts
declare global {
  namespace App {
    interface Locals {
      user: import("better-auth").User | null;
      session: import("better-auth").Session | null;
    }
    
    interface PageData {
      user?: import("better-auth").User | null;
    }
  }
}

export {};
```

### 10.3 Auth Client

```typescript
// src/lib/auth/client.ts
import { createAuthClient } from "better-auth/svelte";
import { organizationClient } from "better-auth/client/plugins";
import { adminClient } from "better-auth/client/plugins";

export const authClient = createAuthClient({
  plugins: [
    organizationClient(),
    adminClient(),
  ],
});

// Export typed helpers
export const { signIn, signUp, signOut, useSession } = authClient;
```

### 10.4 Protected Layout

```typescript
// src/routes/(app)/+layout.server.ts
import { redirect } from "@sveltejs/kit";
import type { LayoutServerLoad } from "./$types";

export const load: LayoutServerLoad = async ({ locals, url }) => {
  // Redirect to login if not authenticated
  if (!locals.user) {
    const redirectTo = encodeURIComponent(url.pathname + url.search);
    throw redirect(302, `/login?redirect=${redirectTo}`);
  }
  
  return {
    user: locals.user,
    session: locals.session,
  };
};
```

```svelte
<!-- src/routes/(app)/+layout.svelte -->
<script lang="ts">
  import { page } from "$app/state";
  import Sidebar from "$lib/components/layout/Sidebar.svelte";
  import Header from "$lib/components/layout/Header.svelte";
  
  let { children } = $props();
  let { user } = $derived(page.data);
</script>

<div class="flex h-screen bg-gray-50">
  <Sidebar user={user} />
  <div class="flex-1 flex flex-col overflow-hidden">
    <Header user={user} />
    <main class="flex-1 overflow-auto p-6">
      {@render children()}
    </main>
  </div>
</div>
```

### 10.5 Admin Guard

```typescript
// src/routes/(admin)/+layout.server.ts
import { redirect, error } from "@sveltejs/kit";
import type { LayoutServerLoad } from "./$types";

export const load: LayoutServerLoad = async ({ locals }) => {
  // Must be authenticated
  if (!locals.user) {
    throw redirect(302, "/login");
  }
  
  // Must be admin
  if (locals.user.role !== "admin") {
    throw error(403, "Admin access required");
  }
  
  return {
    user: locals.user,
  };
};
```

### 10.6 Convex Integration

```typescript
// src/lib/convex/client.ts
import { ConvexReactClient } from "convex/react";
import { ConvexBetterAuthProvider } from "@convex-dev/better-auth/react";
import { authClient } from "$lib/auth/client";

const convex = new ConvexReactClient(PUBLIC_CONVEX_URL);

export { convex, ConvexBetterAuthProvider, authClient };
```

```svelte
<!-- src/routes/+layout.svelte -->
<script lang="ts">
  import { convex, ConvexBetterAuthProvider, authClient } from "$lib/convex/client";
  
  let { children, data } = $props();
</script>

<ConvexBetterAuthProvider
  client={convex}
  authClient={authClient}
  initialToken={data.token}
>
  {@render children()}
</ConvexBetterAuthProvider>
```

```typescript
// src/routes/+layout.server.ts
import type { LayoutServerLoad } from "./$types";
import { getToken } from "$lib/auth/server";

export const load: LayoutServerLoad = async ({ request }) => {
  const token = await getToken(request);
  return { token };
};
```

### 10.7 Using Convex in Components

```svelte
<!-- src/routes/(app)/dashboard/+page.svelte -->
<script lang="ts">
  import { useQuery } from "convex-svelte";
  import { api } from "$convex/api";
  import { page } from "$app/state";
  
  // Get organization from URL or store
  let organizationId = $derived(page.params.orgId);
  
  // Reactive Convex query
  let dashboardData = useQuery(
    api.queries.dashboard.getDashboardData,
    () => organizationId ? { organizationId } : "skip"
  );
  
  let isLoading = $derived(dashboardData.isLoading);
  let data = $derived(dashboardData.data);
</script>

{#if isLoading}
  <DashboardSkeleton />
{:else if data}
  <DashboardContent {data} />
{:else}
  <ErrorState message="Failed to load dashboard" />
{/if}
```

---

## 11. Testing Requirements

### 11.1 Test Categories

| Category | Scope | Tools |
|----------|-------|-------|
| Unit Tests | Utility functions, validators | Vitest |
| Integration Tests | Convex functions | Convex test runner |
| E2E Tests | Full user flows | Playwright |

### 11.2 Critical Test Paths

1. **Authentication Flows**
   - Sign up with email/password
   - Login with valid/invalid credentials
   - Password reset flow
   - Email verification
   - Social OAuth (mocked)

2. **Organization Flows**
   - Create organization
   - Invite member
   - Accept invitation
   - Change roles
   - Leave organization
   - Delete organization

3. **Authorization Flows**
   - Member cannot access admin routes
   - User cannot access other orgs' data
   - Role permissions enforced

4. **Admin Flows**
   - Admin can view all users
   - Admin can ban/unban users
   - Admin can impersonate users
   - Non-admin cannot access admin routes

### 11.3 Test Data Setup

```typescript
// tests/helpers/setup.ts
export async function createTestUser(auth: Auth, email: string, password: string) {
  return auth.api.signUpEmail({
    body: { email, password, name: "Test User" },
  });
}

export async function createTestOrg(auth: Auth, userId: string, name: string) {
  return auth.api.createOrganization({
    body: { name, slug: name.toLowerCase().replace(/\s+/g, "-") },
    headers: await getAuthHeaders(userId),
  });
}
```

---

## 12. Deployment Configuration

### 12.1 Convex Deployment

```bash
# Deploy to production
npx convex deploy

# Set production environment variables
npx convex env set BETTER_AUTH_SECRET "your-secret"
npx convex env set SITE_URL "https://yourapp.com"
```

### 12.2 Build Configuration

```javascript
// svelte.config.js
import adapter from "@sveltejs/adapter-auto";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";

/** @type {import('@sveltejs/kit').Config} */
const config = {
  preprocess: vitePreprocess(),
  kit: {
    adapter: adapter(),
    alias: {
      $convex: "./convex",
      $lib: "./src/lib",
    },
  },
};

export default config;
```

### 12.3 Pre-Deployment Checklist

- [ ] All environment variables set in Convex dashboard
- [ ] Database migrations applied
- [ ] Email provider configured (Resend/AWS SES)
- [ ] OAuth apps configured for production URLs
- [ ] Rate limiting enabled
- [ ] Error tracking configured (Sentry)
- [ ] Analytics configured (optional)

---

## 13. Agent Implementation Checklist

### 13.1 Phase 1: Foundation

- [ ] Initialize SvelteKit project with TypeScript
- [ ] Install and configure Convex
- [ ] Install BetterAuth with exact version pinning
- [ ] Set up BetterAuth Convex component (local install)
- [ ] Configure `convex.config.ts` with BetterAuth component
- [ ] Create `auth.config.ts` for Convex auth provider
- [ ] Create `convex/betterAuth/auth.ts` with BetterAuth instance
- [ ] Create `convex/betterAuth/adapter.ts` with adapter functions
- [ ] Create `convex/betterAuth/schema.ts` with auth schema
- [ ] Set up `convex/http.ts` with BetterAuth routes
- [ ] Configure SvelteKit hooks with BetterAuth handler
- [ ] Create auth client in `src/lib/auth/client.ts`
- [ ] Create server auth helpers in `src/lib/auth/server.ts`
- [ ] Set up Convex client provider in `src/lib/convex/client.ts`
- [ ] Create `src/app.d.ts` with locals type definitions
- [ ] Build public layout (landing page)
- [ ] Build auth pages (login, signup, forgot-password)
- [ ] Style auth pages with Tailwind CSS

### 13.2 Phase 2: Multi-Tenancy

- [ ] Add organization plugin to BetterAuth config
- [ ] Add organization client plugin
- [ ] Create organization creation page
- [ ] Build organization list/switcher component
- [ ] Create organization settings page
- [ ] Build member management UI
- [ ] Implement invitation flow (send, accept, decline)
- [ ] Create role-based UI components
- [ ] Add organization context to all queries
- [ ] Test organization data isolation

### 13.3 Phase 3: Admin Platform

- [ ] Add admin plugin to BetterAuth config
- [ ] Add admin client plugin
- [ ] Create admin layout with navigation
- [ ] Build admin dashboard overview
- [ ] Create users management page
- [ ] Implement user actions (ban, impersonate, delete)
- [ ] Create organizations management page
- [ ] Build platform settings page
- [ ] Add admin guards to all admin routes
- [ ] Test admin capabilities

### 13.4 Phase 4: User Dashboard

- [ ] Create app layout with sidebar
- [ ] Build dashboard home page
- [ ] Create user profile settings
- [ ] Build organization settings page
- [ ] Create member management for org owners/admins
- [ ] Add real-time data with Convex reactive queries
- [ ] Implement loading states and error handling
- [ ] Add toast notifications for actions

### 13.5 Phase 5: Polish

- [ ] Add email verification flow
- [ ] Configure social OAuth providers
- [ ] Add 2FA support (optional)
- [ ] Implement global error boundary
- [ ] Add loading skeletons
- [ ] Ensure responsive design
- [ ] Add meta tags and SEO
- [ ] Write basic documentation

### 13.6 Final Verification

- [ ] All P0 features working
- [ ] Data isolation verified between organizations
- [ ] Admin platform fully functional
- [ ] Authentication flows tested
- [ ] No console errors
- [ ] TypeScript compiles without errors
- [ ] App deploys successfully

---

## Appendix A: Common Patterns

### A.1 Permission Definitions

```typescript
// convex/lib/permissions.ts
export const PERMISSIONS = {
  // Organization
  ORG_UPDATE: "org:update",
  ORG_DELETE: "org:delete",
  ORG_TRANSFER: "org:transfer",
  
  // Members
  MEMBER_INVITE: "member:invite",
  MEMBER_REMOVE: "member:remove",
  MEMBER_ROLE_UPDATE: "member:role:update",
  
  // Projects (example domain)
  PROJECT_CREATE: "project:create",
  PROJECT_UPDATE: "project:update",
  PROJECT_DELETE: "project:delete",
} as const;

export type Permission = typeof PERMISSIONS[keyof typeof PERMISSIONS];

export const ROLE_PERMISSIONS: Record<string, Permission[]> = {
  owner: Object.values(PERMISSIONS),
  admin: [
    PERMISSIONS.ORG_UPDATE,
    PERMISSIONS.MEMBER_INVITE,
    PERMISSIONS.MEMBER_REMOVE,
    PERMISSIONS.MEMBER_ROLE_UPDATE,
    PERMISSIONS.PROJECT_CREATE,
    PERMISSIONS.PROJECT_UPDATE,
    PERMISSIONS.PROJECT_DELETE,
  ],
  member: [
    PERMISSIONS.PROJECT_CREATE,
    PERMISSIONS.PROJECT_UPDATE,
  ],
};
```

### A.2 Error Handling

```typescript
// convex/lib/errors.ts
export class AppError extends Error {
  constructor(
    message: string,
    public code: string,
    public statusCode: number = 500
  ) {
    super(message);
    this.name = "AppError";
  }
}

export const Errors = {
  UNAUTHORIZED: new AppError("Unauthorized", "AUTH_001", 401),
  FORBIDDEN: new AppError("Forbidden", "AUTH_002", 403),
  NOT_FOUND: new AppError("Not found", "APP_001", 404),
  VALIDATION: new AppError("Validation failed", "APP_002", 400),
};
```

### A.3 Toast Notifications

```svelte
<!-- src/lib/components/ui/Toast.svelte -->
<script lang="ts" context="module">
  import { writable } from "svelte/store";
  
  export interface Toast {
    id: string;
    message: string;
    type: "success" | "error" | "info" | "warning";
    duration?: number;
  }
  
  export const toasts = writable<Toast[]>([]);
  
  export function addToast(message: string, type: Toast["type"] = "info") {
    const id = Math.random().toString(36).substr(2, 9);
    toasts.update((t) => [...t, { id, message, type, duration: 5000 }]);
    setTimeout(() => {
      toasts.update((t) => t.filter((toast) => toast.id !== id));
    }, 5000);
  }
</script>
```

---

## Appendix B: Troubleshooting

### B.1 Common Issues

| Issue | Cause | Solution |
|-------|-------|----------|
| "Unauthorized" on all requests | Missing/invalid session | Check cookie settings, verify `BETTER_AUTH_SECRET` |
| Type errors in Convex | Schema out of sync | Run `npx convex dev` to regenerate |
| Organization data leaking | Missing org filter | Add `.withIndex("by_organization")` to all queries |
| Admin routes accessible | Missing admin guard | Add `+layout.server.ts` with role check |
| Email not sending | Missing RESEND_API_KEY | Set in Convex environment |

### B.2 Debug Mode

```typescript
// Enable verbose logging in development
export const authComponent = createClient<DataModel>(components.betterAuth, {
  verbose: process.env.NODE_ENV === "development",
});
```

---

## References

- [BetterAuth Documentation](https://www.better-auth.com/docs)
- [Convex + BetterAuth Integration](https://labs.convex.dev/better-auth)
- [SvelteKit Documentation](https://kit.svelte.dev/docs)
- [Convex Documentation](https://docs.convex.dev)
- [BetterAuth Organization Plugin](https://www.better-auth.com/docs/plugins/organization)
- [BetterAuth Admin Plugin](https://www.better-auth.com/docs/plugins/admin)

---

*End of AGENTS.md*
