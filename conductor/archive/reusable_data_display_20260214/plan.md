# Implementation Plan: Re-usable Multi-View Data Display Component

## Phase 1: Foundation & Type Definitions [checkpoint: f90ad0f]
- [x] Task: Define TypeScript interfaces for the component's data structure, view types, and configuration options. 833fc30
- [x] Task: Create the base Svelte component structure (`DataView.svelte`) and define its props using Svelte 5 Runes. 775d542
- [x] Task: Implement the internal state management logic for active views, pagination, and selection using `$state`. 8d6ad33
- [x] Task: Conductor - User Manual Verification 'Foundation & Type Definitions' (Protocol in workflow.md)

## Phase 2: Core Layouts (Table, List, Card) [checkpoint: b7aadd0]
- [x] Task: Write Tests: Verify rendering and layout switching between Table, List, and Card views. 23c5b24
- [x] Task: Implement: Create the `TableView` sub-component using `shadcn-svelte` Table primitives. 81fe114
- [x] Task: Implement: Create the `ListView` and `CardView` sub-components using `shadcn-svelte` Card and List primitives. 0d4f2c3
- [x] Task: Implement: Build the `ViewSwitcher` toolbar to toggle between active layouts. 410f872
- [x] Task: Conductor - User Manual Verification 'Core Layouts' (Protocol in workflow.md)

## Phase 3: Global Interactivity (Search, Pagination, Selection) [checkpoint: 7136aba]
- [x] Task: Write Tests: Verify that search, pagination, and selection states are correctly managed and propagated. ca4c710
- [x] Task: Implement: Add the Global Search input and integrate filtering logic into the data pipeline. ca4c710
- [x] Task: Implement: Add Pagination controls and event emitters for data fetching. ca4c710
- [x] Task: Implement: Add checkbox/selection logic to all views (Table rows, Card headers, etc.) and expose selected IDs. ca4c710
- [x] Task: Conductor - User Manual Verification 'Global Interactivity' (Protocol in workflow.md)

## Phase 4: Kanban Board & Optimistic UI [checkpoint: 05dee68]
- [x] Task: Write Tests: Verify drag-and-drop interactions and optimistic state updates for the Kanban board. 7c21f5b
- [x] Task: Implement: Create the `KanbanView` layout with configurable columns based on data attributes (e.g., `status`). 8b1a8d5
- [x] Task: Implement: Integrate a drag-and-drop library (or native API) to handle card movement. 8b1a8d5
- [x] Task: Implement: Add the Optimistic UI logic to immediately move cards locally before emitting the `onMove` event. 8b1a8d5
- [x] Task: Conductor - User Manual Verification 'Kanban Board' (Protocol in workflow.md)

## Phase 5: Integration & Final Polish [checkpoint: f18b966]
- [x] Task: Write Tests: Integration test for a full "Admin User List" flow using the new component. cab27d3
- [x] Task: Implement: Replace the existing static user or organization list in an admin route with the new `DataView` component. cab27d3
- [x] Task: Implement: Add final styling touches, transitions, and accessibility (ARIA) labels. 5c8df8c
- [x] Task: Conductor - User Manual Verification 'Integration & Final Polish' (Protocol in workflow.md)
