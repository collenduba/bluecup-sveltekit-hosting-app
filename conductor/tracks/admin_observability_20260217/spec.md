# Specification: Admin Observability Dashboard (Logs & Performance)

## Overview
This track implements a comprehensive monitoring and observability system within the Admin Space. It replaces the current placeholders for System Logs and Analytics with a unified interface that allows platform administrators to monitor system performance, troubleshoot issues via real-time Convex logs, and track key operational metrics across the entire SaaS platform.

## Functional Requirements
- **Unified Integrated View:** A primary dashboard (/admin/monitoring) that features high-level performance visualizations with an integrated "Live Feed" sidebar for real-time logs.
- **Real-time Log Streaming:** Integration with Convex log streams to provide live "tailing" of UDF executions, authentication events, and system audits.
- **Log Inspection (Master-Detail):** A list-based log feed where clicking an entry opens a detail panel showing the full JSON payload, stack traces, and associated metadata.
- **Advanced Filtering & Search:**
    - Filter logs by Level (Error, Warn, Info).
    - Filter by Service (Auth, Billing, Database, UDFs).
    - Filter by Context (Organization ID, User ID).
    - Full-text search across log messages.
- **Performance Visualizations:**
    - UDF Latency: Line charts showing average and P95 execution times.
    - Error Rates: Time-series charts showing error frequency by category.
    - Usage Metrics: Tracking UDF calls and storage consumption per organization.
    - Event Timeline: Correlation view to align performance spikes with specific log events.

## Non-Functional Requirements
- **Low Latency:** Log streaming should feel "real-time" with minimal delay from the Convex backend.
- **Performance:** The dashboard should handle high log volumes without degrading the browser's UI responsiveness (using virtualization for long lists).
- **Security:** Ensure only users with `ADMIN_PERMISSIONS.MONITORING` can access this data.

## Acceptance Criteria
- [ ] Admin sidebar links for "System Logs" and "Analytics" (or a new unified "Monitoring" link) navigate to the functional observability dashboard.
- [ ] Logs from Convex are successfully captured and displayed in the live feed.
- [ ] Filters (Level, Service) correctly narrow down the visible log entries.
- [ ] Clicking a log entry reveals its full technical details in a side panel.
- [ ] Performance charts correctly render data fetched from Convex admin queries.

## Out of Scope
- User-facing analytics (this is for platform admins only).
- Historical log archiving beyond the retention period provided by the Convex log API.
- Automated alerting/notifications (e.g., Slack/Email alerts) based on log patterns (to be handled in a separate track).
