# Product Guidelines

## Design Principles
- **Clarity & Simplicity:** Interfaces should be intuitive and self-explanatory. Avoid clutter and prioritize key actions.
- **Accessibility First:** All components must be built with accessibility in mind, adhering to WAI-ARIA standards to ensure usability for all users.
- **Responsive by Default:** The UI must adapt seamlessly to all screen sizes, from mobile devices to large desktop monitors.

## Code Standards
- **Component Modularity:** Build small, reusable components. Use Svelte 5 Runes (`$state`, `$derived`, `$effect`) for state management to ensure reactivity is explicit and efficient.
- **Type Safety:** Strict TypeScript usage is mandatory. Interfaces and types should be shared between the backend (Convex) and frontend to ensure end-to-end type safety.
- **Tailwind CSS:** Use Tailwind utility classes for styling to maintain consistency and reduce CSS bundle size. Avoid inline styles or custom CSS files unless absolutely necessary.

## Development Workflow
- **Atomic Commits:** Make small, focused commits that address a single concern.
- **Testing:**
    - **Unit Tests:** Use Vitest for logic-heavy components and utilities.
    - **E2E Tests:** Use Playwright to verify critical user flows (authentication, organization creation).
- **Documentation:** Comment complex logic and maintain up-to-date documentation for all reusable components and API integrations.

## UX/UI Patterns
- **Feedback:** Provide immediate visual feedback for all user actions (loading states, success toasts, error messages).
- **Navigation:** Maintain consistent navigation structures (sidebars for app context, top bars for global context).
- **Forms:** Use consistent form validation and error handling patterns across the application.
