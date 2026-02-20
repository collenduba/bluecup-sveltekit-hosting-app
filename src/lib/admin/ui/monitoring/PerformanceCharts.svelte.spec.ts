import { page } from 'vitest/browser';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import PerformanceCharts from './PerformanceCharts.svelte';

describe('PerformanceCharts.svelte', () => {
	const mockMetrics = {
		latency: [
			{ time: '10:00', avg: 45, p95: 120 },
			{ time: '10:05', avg: 42, p95: 115 }
		],
		errorRates: [
			{ time: '10:00', rate: 0.01 },
			{ time: '10:05', rate: 0.02 }
		],
		usage: {
			totalUdfCalls: 12500,
			storageUsed: 4.2,
			activeUsers: 85
		}
	};

	it('should render charts and usage stats', async () => {
		render(PerformanceCharts, {
			props: {
				metrics: mockMetrics
			}
		});

		await expect.element(page.getByText('UDF Latency')).toBeInTheDocument();
		await expect.element(page.getByText('Error Rate')).toBeInTheDocument();
		await expect.element(page.getByText('12,500')).toBeInTheDocument();
		await expect.element(page.getByText('4.2 GB')).toBeInTheDocument();
	});
});
