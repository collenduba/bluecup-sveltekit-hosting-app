import { page } from 'vitest/browser';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import LogEntry from './LogEntry.svelte';

describe('LogEntry.svelte', () => {
	const mockLog = {
		_id: 'log1',
		timestamp: Date.now(),
		level: 'error',
		service: 'auth',
		action: 'LOGIN_FAILURE',
		message: 'Failed login attempt for user@example.com'
	};

	it('should render log details correctly', async () => {
		render(LogEntry, {
			props: {
				log: mockLog
			}
		});

		await expect.element(page.getByText('auth')).toBeInTheDocument();
		await expect.element(page.getByText('LOGIN_FAILURE')).toBeInTheDocument();
		await expect.element(page.getByText('Failed login attempt for user@example.com')).toBeInTheDocument();
	});

	it('should apply correct color class based on log level', async () => {
		const { rerender } = render(LogEntry, {
			props: {
				log: { ...mockLog, level: 'error' }
			}
		});

		const errorBadge = page.getByText('error');
		await expect.element(errorBadge).toHaveClass(/text-red/);

		await rerender({
			log: { ...mockLog, level: 'warn' }
		});
		const warnBadge = page.getByText('warn');
		await expect.element(warnBadge).toHaveClass(/text-yellow/);

		await rerender({
			log: { ...mockLog, level: 'info' }
		});
		const infoBadge = page.getByText('info');
		await expect.element(infoBadge).toHaveClass(/text-blue/);
	});
});
