import { describe, it, expect } from 'vitest';
import { formatLatencyData, formatErrorRateData } from './monitoring';

describe('monitoring utils', () => {
	describe('formatLatencyData', () => {
		it('should convert raw metrics to SVG path data', () => {
			const data = [
				{ time: '10:00', avg: 10, p95: 20 },
				{ time: '10:05', avg: 20, p95: 40 },
				{ time: '10:10', avg: 15, p95: 30 }
			];
			const result = formatLatencyData(data, 100, 100);
			expect(result.avgPath).toContain('M');
			expect(result.p95Path).toContain('M');
		});
	});

	describe('formatErrorRateData', () => {
		it('should convert raw error rates to SVG path data', () => {
			const data = [
				{ time: '10:00', rate: 0.1 },
				{ time: '10:05', rate: 0.2 }
			];
			const result = formatErrorRateData(data, 100, 100);
			expect(result.path).toContain('M');
		});
	});
});
