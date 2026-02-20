<script lang="ts">
	/**
	 * TestWrapper Component
	 *
	 * Provides a mock Convex client context for component testing.
	 * Use this wrapper when rendering components that depend on Convex.
	 *
	 * @example
	 * ```ts
	 * import { render } from '@testing-library/svelte';
	 * import TestWrapper from '$lib/test/TestWrapper.svelte';
	 * import MyComponent from './MyComponent.svelte';
	 *
	 * render(MyComponent, {
	 *   wrapper: TestWrapper,
	 *   props: { ... }
	 * });
	 * ```
	 */

	import { setContext } from 'svelte';
	import type { Snippet } from 'svelte';

	interface TestWrapperProps {
		children?: Snippet;
		/** Optional mock Convex client */
		mockConvex?: any;
		/** Optional initial loading state */
		initialLoading?: boolean;
	}

	let { children, mockConvex, initialLoading = false }: TestWrapperProps = $props();

	// Set up mock Convex context
	// This mimics the structure provided by the real Convex client
	const mockConvexContext = {
		query: (_name: string, _args?: any) => {
			return [];
		},
		mutation: (_name: string, _args?: any) => {
			return Promise.resolve(null);
		},
		action: (_name: string, _args?: any) => {
			return Promise.resolve(null);
		},
		isLoading: initialLoading,
		isAuthenticated: true
	};

	// Provide the mock context to child components
	setContext('convex', mockConvex ?? null);
	setContext('convexContext', mockConvexContext);
</script>

<div class="test-wrapper" data-testid="test-wrapper">
	{@render children?.()}
</div>

<style>
	.test-wrapper {
		/* Wrapper styles - intentionally minimal to avoid affecting tests */
		display: contents;
	}
</style>
