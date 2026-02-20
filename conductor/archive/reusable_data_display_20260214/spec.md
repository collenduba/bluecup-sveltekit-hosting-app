# Specification: Re-usable Multi-View Data Display Component

## Overview
The goal of this track is to build a highly versatile, "super re-usable" data display component for the Bluecup SvelteKit project. This component will serve as the primary interface for managing and viewing structured records (Users, Organizations, Invitations, etc.) across the application. It will leverage `shadcn-svelte` for a polished, consistent aesthetic and Svelte 5 Runes for efficient state management.

## Functional Requirements

### 1. Supported Views
The component must support the following visual layouts:
- **Table / Data Grid:** For dense, comparable, structured records.
- **List View:** A simplified vertical list for quick scanning.
- **Card (Grid) View:** A grid of cards for richer, mixed content (text, images, actions).
- **Kanban / Board View:** Columns representing states (e.g., Statuses) with draggable cards.

### 2. Core Interactivity
- **Sorting & Filtering:** Support for reordering data and filtering by specific fields.
- **Pagination:** Handling large datasets by breaking them into pages.
- **Row/Item Selection:** Support for single and multi-selection of items for bulk actions.
- **Global Search:** A unified search input to filter items across all relevant fields.
- **View Switching:** A seamless UI toggle to switch between active layouts (e.g., Table to Kanban) while maintaining the current data context and filters.

### 3. Data Interface & State Management
- **Data-Agnostic Design:** The component will be "dumb" regarding where data comes from. It will accept data, loading states, and pagination metadata as props.
- **Optimistic Kanban Moves:** For the Kanban view, the component will manage card movements internally for immediate visual feedback (Optimistic UI) before notifying the parent component to synchronize with the backend (Convex).
- **Svelte 5 Runes:** Use `$state`, `$derived`, and `$props` to manage the complex internal state of views, filters, and selections.

### 4. Integration
- **Shadcn-Svelte:** Compose the internal parts using standard shadcn components (Table, Card, Button, Input, Dropdown, etc.).
- **Tailwind CSS:** Ensure responsiveness and adherence to the project's design system.

## Non-Functional Requirements
- **Performance:** Efficient rendering of large lists (using virtualization if necessary in future iterations, though not required for MVP).
- **Accessibility:** Ensure keyboard navigation and screen reader support, adhering to ARIA patterns for tables and grids.
- **Type Safety:** Full TypeScript implementation for all props and internal state.

## Acceptance Criteria
- [ ] A single component (or a tightly coupled set) can render the same dataset in Table, List, Card, and Kanban formats.
- [ ] Switching views preserves the active search query and pagination state (where applicable).
- [ ] Multi-select works across all views.
- [ ] Kanban cards can be moved between columns with optimistic UI updates.
- [ ] The component is successfully used in at least one existing admin page (e.g., Users or Organizations).

## Out of Scope
- Calendar View (deferred to a later track).
- Timeline View (deferred to a later track).
- Graph/Map View (deferred to a later track).
- Complex custom filter builders (basic filtering only for now).
