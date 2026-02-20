# Implementation Plan: Admin Observability Dashboard

This plan outlines the steps to implement a unified observability dashboard in the Admin Space, integrating real-time Convex logs with performance metrics using a Master-Detail layout.

## Phase 1: Backend Infrastructure & Data Collection [checkpoint: 2575114]
Focus on creating the Convex functions to fetch log streams and calculate performance metrics.

- [x] Task: Define Schema for Persistence (if needed) [73d569b]
    - [x] Create unit tests for any new log-related internal tables in `src/convex/schema.spec.ts`
    - [x] Implement schema changes in `src/convex/schema.ts` (audit_logs, csp_violations tables)
- [x] Task: Implement Log Streaming Query [71ad0b5]
    - [x] Write tests for a new `admin:getLogs` query that interfaces with Convex's log system
    - [x] Implement the `admin:getLogs` query with support for filtering (level, service)
- [x] Task: Implement Performance Metrics Queries [71ad0b5]
    - [x] Write tests for `admin:getPerformanceMetrics` (latency, error rates)
    - [x] Implement the query to aggregate data from UDF execution history
- [x] Task: Conductor - User Manual Verification 'Phase 1: Backend Infrastructure & Data Collection' (Protocol in workflow.md) [2575114]

## Phase 2: Core Observability Layout & Components [checkpoint: b43cf02]
Build the frontend structure using a Master-Detail layout as specified.

- [x] Task: Create Monitoring Layout Primitives [eb49bee]
    - [x] Write tests for the `LogEntry` and `LogDetailPanel` components
    - [x] Implement the Master-Detail container in `src/lib/admin/ui/monitoring/`
- [x] Task: Implement Real-time Log Feed Sidebar [a18e738]
    - [x] Write tests for the live-tailing logic and auto-scroll behavior
    - [x] Implement the `LiveLogFeed` component using Convex subscriptions
- [x] Task: Implement Filtering and Search UI [c9893ec]
    - [x] Write tests for filter state management
    - [x] Implement the search bar and dropdown filters for Level and Service
- [x] Task: Conductor - User Manual Verification 'Phase 2: Core Observability Layout & Components' (Protocol in workflow.md) [b43cf02]

## Phase 3: Performance Visualizations & Integration [checkpoint: 341f01a]
Integrate charts and correlate them with the log feed.

- [x] Task: Implement Latency and Error Charts [7d6a1ab]
    - [x] Write tests for data formatting logic for charts
    - [x] Implement UDF Latency and Error Rate charts using a lightweight charting library
- [x] Task: Implement Event Timeline Correlation [0837672]
    - [x] Write tests for synchronizing timeline selection with log feed filters
    - [x] Implement the interactive timeline component
- [x] Task: Final Routing and Navigation Cleanup [a18e738]
    - [x] Update `AdminSidebar.svelte` to point to the new `/admin/monitoring` if required
    - [x] Remove old placeholders and ensure RBAC protection
- [x] Task: Conductor - User Manual Verification 'Phase 3: Performance Visualizations & Integration' (Protocol in workflow.md) [341f01a]
