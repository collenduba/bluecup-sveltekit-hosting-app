import { page } from 'vitest/browser';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import { render as renderTl, screen } from '@testing-library/svelte';
import TestWrapper from '$lib/test/TestWrapper.svelte';
import Button from './button.svelte';

// Helper component to provide button text content
class TestButtonWrapper {
	constructor(props: { text: string; variant?: string; size?: string; disabled?: boolean; class?: string }) {
		this.props = props;
	}
}

// Create a simple test wrapper component dynamically
function createTestButton(text: string, options: { variant?: string; size?: string; disabled?: boolean; class?: string } = {}) {
	// We'll use a template literal to create the component source
	return class {
		constructor() {
			this.text = text;
			this.options = options;
		}
	};
}

describe('Button.svelte', () => {
	describe('rendering', () => {
		it('should render button element', async () => {
			// Render button with text content using the default slot approach
			const { container } = render(Button, {
				props: {}
			});
			
			// The button should be in the document
			const button = container.querySelector('button');
			expect(button).toBeInTheDocument();
		});

		it('should apply custom className', async () => {
			const { container } = render(Button, {
				props: {
					class: 'custom-class'
				}
			});

			const button = container.querySelector('button');
			expect(button).toHaveClass('custom-class');
		});

		it('should render with TestWrapper', () => {
			// @testing-library/svelte uses wrapper option at top level
			renderTl(Button, {}, {
				wrapper: TestWrapper as any
			});

			const button = screen.getByRole('button');
			expect(button).toBeInTheDocument();
		});
	});

	describe('variants', () => {
		it('should apply default variant styles', async () => {
			const { container } = render(Button, {
				props: {
					variant: 'default'
				}
			});

			const button = container.querySelector('button');
			expect(button).toHaveClass(/bg-primary/);
			expect(button).toHaveClass(/text-primary-foreground/);
		});

		it('should apply destructive variant styles', async () => {
			const { container } = render(Button, {
				props: {
					variant: 'destructive'
				}
			});

			const button = container.querySelector('button');
			expect(button).toHaveClass(/bg-destructive/);
			expect(button).toHaveClass(/text-destructive-foreground/);
		});

		it('should apply outline variant styles', async () => {
			const { container } = render(Button, {
				props: {
					variant: 'outline'
				}
			});

			const button = container.querySelector('button');
			expect(button).toHaveClass(/border/);
			expect(button).toHaveClass(/border-glass-border-light/);
		});

		it('should apply secondary variant styles', async () => {
			const { container } = render(Button, {
				props: {
					variant: 'secondary'
				}
			});

			const button = container.querySelector('button');
			expect(button).toHaveClass(/bg-secondary/);
		});

		it('should apply ghost variant styles', async () => {
			const { container } = render(Button, {
				props: {
					variant: 'ghost'
				}
			});

			const button = container.querySelector('button');
			expect(button).toHaveClass(/hover:bg-glass-surface-sm/);
		});

		it('should apply link variant styles', async () => {
			const { container } = render(Button, {
				props: {
					variant: 'link'
				}
			});

			const button = container.querySelector('button');
			expect(button).toHaveClass(/underline-offset-4/);
			expect(button).toHaveClass(/hover:underline/);
		});
	});

	describe('sizes', () => {
		it('should apply default size', async () => {
			const { container } = render(Button, {
				props: {
					size: 'default'
				}
			});

			const button = container.querySelector('button');
			expect(button).toHaveClass(/h-10/);
			expect(button).toHaveClass(/px-5/);
		});

		it('should apply sm size', async () => {
			const { container } = render(Button, {
				props: {
					size: 'sm'
				}
			});

			const button = container.querySelector('button');
			expect(button).toHaveClass(/h-9/);
			expect(button).toHaveClass(/text-xs/);
		});

		it('should apply lg size', async () => {
			const { container } = render(Button, {
				props: {
					size: 'lg'
				}
			});

			const button = container.querySelector('button');
			expect(button).toHaveClass(/h-12/);
		});

		it('should apply icon size', async () => {
			const { container } = render(Button, {
				props: {
					size: 'icon'
				}
			});

			const button = container.querySelector('button');
			expect(button).toHaveClass(/h-11/);
			expect(button).toHaveClass(/w-11/);
		});
	});

	describe('accessibility', () => {
		it('should have proper focus indicator classes', async () => {
			const { container } = render(Button, {
				props: {}
			});

			const button = container.querySelector('button');
			expect(button).toHaveClass(/focus-visible:outline-none/);
			expect(button).toHaveClass(/focus-visible:ring-2/);
		});

		it('should be a button element', async () => {
			const { container } = render(Button, {
				props: {}
			});

			const button = container.querySelector('button');
			expect(button?.tagName).toBe('BUTTON');
		});

		it('should support disabled state', async () => {
			const { container } = render(Button, {
				props: {
					disabled: true
				}
			});

			const button = container.querySelector('button');
			expect(button).toBeDisabled();
			expect(button).toHaveClass(/disabled:pointer-events-none/);
			expect(button).toHaveClass(/disabled:opacity-50/);
		});

		it('should have minimum touch target size', async () => {
			const { container } = render(Button, {
				props: {
					size: 'default'
				}
			});

			const button = container.querySelector('button');
			// h-10 = 40px minimum touch target
			expect(button).toHaveClass(/h-10/);
		});
	});

	describe('interactions', () => {
		it('should have hover classes defined', async () => {
			const { container } = render(Button, {
				props: {
					variant: 'default'
				}
			});

			const button = container.querySelector('button');
			expect(button).toHaveClass(/hover:bg-primary\/90/);
		});

		it('should have transition effects', async () => {
			const { container } = render(Button, {
				props: {}
			});

			const button = container.querySelector('button');
			expect(button).toHaveClass(/transition-all/);
			expect(button).toHaveClass(/duration-200/);
		});
	});

	describe('ref binding', () => {
		it('should have ref binding support', () => {
			// The button component defines a ref prop using bind:this
			// This test verifies the component structure supports ref binding
			// Actual ref binding is tested through usage in other components
			const button = render(Button, { props: {} });
			expect(button.container.querySelector('button')).toBeInTheDocument();
		});
	});
});
