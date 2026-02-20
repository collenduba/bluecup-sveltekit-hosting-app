import { expect, test } from '@playwright/test';

test('response has security headers', async ({ page }) => {
	const response = await page.goto('/');
	expect(response).not.toBeNull();
	const headers = response!.headers();

	// Check if headers exist and have correct values
	expect(headers['x-frame-options']).toBe('DENY');
	expect(headers['x-content-type-options']).toBe('nosniff');
	expect(headers['referrer-policy']).toBe('strict-origin-when-cross-origin');
	expect(headers['permissions-policy']).toBe('geolocation=(), camera=(), microphone=()');
});
