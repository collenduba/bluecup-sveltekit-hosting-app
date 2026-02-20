# Specification: Platform Admin RBAC System

## 1. Overview
This track implements a Role-Based Access Control (RBAC) system for the platform's administrative area. It allows super-admins to define granular roles with specific permissions for managing users, organizations, billing, and system monitoring. The system will support full CRUD operations and a "duplicate" feature for efficient role management.

## 2. Functional Requirements
### 2.1 Role Management (CRUD)
- **Create Role:** Define a new role with a name, description, and a set of selected permissions.
- **Read/List Roles:** View all existing administrative roles in a unified list within the Admin Settings.
- **Update Role:** Edit the name, description, or permission set of an existing role.
- **Delete Role:** Remove a role from the system (with validation to ensure no users are currently assigned to it).
- **Duplicate Role:** Create a new role by copying the permission set and metadata from an existing role (Shallow Copy).

### 2.2 Permissions Scope
Roles will control access to the following administrative modules:
- **User Management:** View, edit, or delete platform users.
- **Organization Management:** Manage tenants/organizations.
- **Billing & Subscriptions:** Access financial data and manage subscription plans.
- **System Monitoring:** Access logs, performance metrics, and system announcements.

### 2.3 UI/UX
- The management interface will be located under **Admin > Settings > Roles**.
- Use consistent UI primitives (Dialogs for creation/editing, DataView for listing).

## 3. Non-Functional Requirements
- **Type Safety:** All permissions and roles must be strictly typed using TypeScript and Convex schema validators.
- **Security:** Ensure that only users with a "Super Admin" capability can manage these roles.

## 4. Acceptance Criteria
- [ ] Interface for managing roles exists under Admin Settings.
- [ ] Users can create a role with a custom name and a subset of the 4 defined permission areas.
- [ ] Users can edit existing roles and changes are reflected immediately.
- [ ] "Duplicate" action successfully creates a new role pre-populated with the original's settings.
- [ ] Roles can be deleted if not in use.
- [ ] (Testing) Access to Admin modules (Users, Orgs, etc.) is correctly restricted based on the assigned role's permissions.

## 5. Out of Scope
- Organization-level RBAC (this system is dedicated to platform-wide administration).
- Inherited or hierarchical roles.
