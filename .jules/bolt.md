## 2025-02-13 - Vitest & Sentry SvelteKit Plugin
**Learning:** The `@sentry/sveltekit` plugin in `vite.config.ts` can cause module resolution errors when running `vitest` if dependencies are not perfectly aligned or if running in a minimal environment.
**Action:** Use a temporary `vitest.config.ts` that extends nothing or excludes the Sentry plugin when running isolated unit tests if the main config fails.
