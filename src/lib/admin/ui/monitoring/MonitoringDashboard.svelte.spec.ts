import { page } from 'vitest/browser';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import MonitoringDashboard from './MonitoringDashboard.svelte';

describe('MonitoringDashboard.svelte', () => {
	const mockLogs = [
		{ _id: 'log1', timestamp: Date.now(), level: 'info', service: 'auth', message: 'Message 1' },
		{ _id: 'log2', timestamp: Date.now(), level: 'error', service: 'db', message: 'Message 2' }
	];

	it('should render the dashboard and show details when a log is clicked', async () => {
		render(MonitoringDashboard, {
			props: {
				logs: mockLogs
			}
		});

		await expect.element(page.getByText('System Monitoring')).toBeInTheDocument();
		await expect.element(page.getByText('Message 1')).toBeInTheDocument();
		await expect.element(page.getByText('Message 2')).toBeInTheDocument();

		// Click a log entry
		const log1 = page.getByText('Message 1');
		await log1.click();

		// Check if detail panel shows up
		await expect.element(page.getByText('Log Details')).toBeInTheDocument();
	});
});
