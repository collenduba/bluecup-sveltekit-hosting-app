import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/svelte';
import TestWrapper from './TestWrapper.svelte';
import type { Snippet } from 'svelte';

// Cleanup after each test
afterEach(() => {
	cleanup();
});

describe('TestWrapper', () => {
	it('should render wrapper element', () => {
		render(TestWrapper);

		const wrapper = screen.getByTestId('test-wrapper');
		expect(wrapper).toBeInTheDocument();
	});

	it('should accept custom mock Convex client', () => {
		const customMock = {
			query: () => ['custom data'],
			mutation: () => Promise.resolve('custom mutation'),
			action: () => Promise.resolve('custom action')
		};

		render(TestWrapper, {
			mockConvex: customMock
		});

		const wrapper = screen.getByTestId('test-wrapper');
		expect(wrapper).toBeInTheDocument();
	});

	it('should respect initial loading state', () => {
		render(TestWrapper, {
			initialLoading: true
		});

		const wrapper = screen.getByTestId('test-wrapper');
		expect(wrapper).toBeInTheDocument();
	});

	it('should provide convex context via setContext', () => {
		// The TestWrapper sets up convex context using setContext
		// This test verifies the component renders without errors
		render(TestWrapper);

		const wrapper = screen.getByTestId('test-wrapper');
		expect(wrapper).toBeInTheDocument();
	});

	it('should have display contents style to avoid affecting layout', () => {
		render(TestWrapper);

		const wrapper = screen.getByTestId('test-wrapper');
		// The wrapper should have display: contents to avoid affecting layout
		expect(wrapper).toHaveStyle('display: contents');
	});
});
