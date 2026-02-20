import { page } from 'vitest/browser';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import LogDetailPanel from './LogDetailPanel.svelte';

describe('LogDetailPanel.svelte', () => {
	const mockLog = {
		_id: 'log1',
		timestamp: Date.now(),
		level: 'error',
		service: 'auth',
		action: 'LOGIN_FAILURE',
		message: 'Failed login attempt',
		metadata: {
			userId: 'user123',
			ip: '127.0.0.1',
			userAgent: 'Mozilla/5.0'
		}
	};

	it('should render log details and metadata', async () => {
		render(LogDetailPanel, {
			props: {
				log: mockLog
			}
		});

		await expect.element(page.getByText('Log Details')).toBeInTheDocument();
		await expect.element(page.getByText('LOGIN_FAILURE')).toBeInTheDocument();
		await expect.element(page.getByText('user123')).toBeInTheDocument();
		await expect.element(page.getByText('127.0.0.1')).toBeInTheDocument();
	});

	it('should show "No log selected" when log is null', async () => {
		render(LogDetailPanel, {
			props: {
				log: null
			}
		});

		await expect.element(page.getByText('Select a log entry to view details')).toBeInTheDocument();
	});
});
