import { defineConfig } from '@playwright/test';

export default defineConfig({
	// Test files configuration
	testDir: 'e2e',
	testMatch: '**/*.test.ts',

	// Timeout settings
	timeout: 30000, // 30 seconds per test
	expect: {
		timeout: 5000 // 5 seconds for assertions
	},

	// Retry logic for flaky tests
	retries: process.env.CI ? 2 : 0, // Retry twice in CI, no retries locally

	// Parallel execution
	workers: process.env.CI ? 1 : undefined, // Single worker in CI to avoid resource contention

	// Reporter configuration
	reporter: [
		['list'],
		['html', { outputFolder: 'playwright-report', open: 'never' }],
		['json', { outputFile: 'playwright-report/results.json' }]
	],

	// Shared settings for all projects
	use: {
		// Base URL for relative URLs
		baseURL: process.env.BASE_URL || 'http://localhost:4173',

		// Browser options
		headless: true,
		viewport: { width: 1280, height: 720 },

		// Test artifacts
		screenshot: 'only-on-failure',
		video: 'retain-on-failure',
		trace: 'retain-on-failure',

		// Actionability options
		actionTimeout: 10000,
		navigationTimeout: 30000
	},

	// Web server configuration
	webServer: {
		command: 'npm run build && npm run preview',
		port: 4173,
		timeout: 120000,
		reuseExistingServer: !process.env.CI
	},

	// Browser projects
	projects: [
		{
			name: 'chromium',
			use: {
				...defineConfig().use,
				// Emulate desktop Chrome
				userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
			}
		},
		{
			name: 'firefox',
			use: {
				...defineConfig().use,
				// Emulate desktop Firefox
				userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:109.0) Gecko/20100101 Firefox/115.0'
			}
		},
		{
			name: 'webkit',
			use: {
				...defineConfig().use,
				// Emulate desktop Safari
				userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15'
			}
		},
		{
			name: 'mobile-chrome',
			use: {
				...defineConfig().use,
				// Emulate Pixel 5
				...defineConfig().devices['Pixel 5']
			}
		},
		{
			name: 'mobile-safari',
			use: {
				...defineConfig().use,
				// Emulate iPhone 12
				...defineConfig().devices['iPhone 12']
			}
		}
	],

	// Folder for test artifacts
	outputDir: 'playwright-report/test-results'
});
