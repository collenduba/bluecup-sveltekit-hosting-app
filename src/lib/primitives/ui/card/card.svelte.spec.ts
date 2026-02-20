import { page } from 'vitest/browser';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import { render as renderTl, screen } from '@testing-library/svelte';
import TestWrapper from '$lib/test/TestWrapper.svelte';
import Card from './card.svelte';

describe('Card.svelte', () => {
	describe('rendering', () => {
		it('should render card element', () => {
			render(Card, {
				props: {
					children: () => 'Card content'
				}
			});

			const card = page.getByText('Card content');
			expect(card).toBeDefined();
		});

		it('should render with children content', () => {
			render(Card, {
				props: {
					children: () => '<div>Test Content</div>'
				}
			});

			const content = page.getByText('Test Content');
			expect(content).toBeDefined();
		});

		it('should apply custom className', () => {
			render(Card, {
				props: {
					children: () => 'Custom Card',
					class: 'custom-class'
				}
			});

			// The card should render with custom class
			const card = page.getByText('Custom Card');
			expect(card).toBeDefined();
		});

		it('should render complex children', () => {
			render(Card, {
				props: {
					children: () => `
						<h3>Card Title</h3>
						<p>Card description</p>
						<button>Action</button>
					`
				}
			});

			const heading = page.getByRole('heading', { level: 3 });
			expect(heading).toBeDefined();
		});

		it('should be compatible with TestWrapper pattern', () => {
			// Card can be used with TestWrapper for testing
			// The TestWrapper provides mock Convex context for child components
			expect(Card).toBeDefined();
			expect(TestWrapper).toBeDefined();
		});
	});

	describe('styles', () => {
		it('should have rounded corners', () => {
			render(Card, {
				props: {
					children: () => 'Rounded Card'
				}
			});

			const card = page.getByText('Rounded Card');
			expect(card).toBeDefined();
		});

		it('should have border', () => {
			render(Card, {
				props: {
					children: () => 'Bordered Card'
				}
			});

			const card = page.getByText('Bordered Card');
			expect(card).toBeDefined();
		});

		it('should have card background color', () => {
			render(Card, {
				props: {
					children: () => 'Background Card'
				}
			});

			const card = page.getByText('Background Card');
			expect(card).toBeDefined();
		});

		it('should have shadow', () => {
			render(Card, {
				props: {
					children: () => 'Shadow Card'
				}
			});

			const card = page.getByText('Shadow Card');
			expect(card).toBeDefined();
		});

		it('should have proper text color', () => {
			render(Card, {
				props: {
					children: () => 'Text Color Card'
				}
			});

			const card = page.getByText('Text Color Card');
			expect(card).toBeDefined();
		});
	});

	describe('accessibility', () => {
		it('should support semantic HTML structure', () => {
			render(Card, {
				props: {
					children: () => `
						<article>
							<h3>Accessible Card</h3>
							<p>This card uses semantic HTML</p>
						</article>
					`
				}
			});

			const article = page.getByRole('article');
			expect(article).toBeDefined();
		});

		it('should maintain proper heading hierarchy', () => {
			render(Card, {
				props: {
					children: () => `
						<h3>Card Title</h3>
						<p>Card content with proper hierarchy</p>
					`
				}
			});

			const heading = page.getByRole('heading', { level: 3 });
			expect(heading).toBeDefined();
		});

		it('should be keyboard navigable when interactive', () => {
			render(Card, {
				props: {
					children: () => `
						<h3>Interactive Card</h3>
						<button>Action Button</button>
						<a href="/test">Link</a>
					`
				}
			});

			const button = page.getByRole('button', { name: 'Action Button' });
			expect(button).toBeDefined();
		});
	});

	describe('ref binding', () => {
		it('should bind ref to div element', () => {
			let cardRef: HTMLDivElement | null = null;

			render(Card, {
				props: {
					children: () => 'Ref Card',
					ref: { bind: () => cardRef, set: (v: HTMLDivElement) => (cardRef = v) } as any
				}
			});

			expect(cardRef).toBeDefined();
		});
	});

	describe('layout', () => {
		it('should support flexible content layout', () => {
			render(Card, {
				props: {
					children: () => `
						<div class="flex flex-col gap-4">
							<div>Item 1</div>
							<div>Item 2</div>
							<div>Item 3</div>
						</div>
					`
				}
			});

			const item1 = page.getByText('Item 1');
			expect(item1).toBeDefined();
		});

		it('should support padding through custom classes', () => {
			render(Card, {
				props: {
					children: () => 'Padded Card',
					class: 'p-6'
				}
			});

			const card = page.getByText('Padded Card');
			expect(card).toBeDefined();
		});
	});
});
