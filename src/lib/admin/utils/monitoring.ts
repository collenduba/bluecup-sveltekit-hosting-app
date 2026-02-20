export interface LatencyMetric {
	time: string;
	avg: number;
	p95: number;
}

export interface ErrorRateMetric {
	time: string;
	rate: number;
}

/**
 * Formats latency data into SVG path strings.
 */
export function formatLatencyData(data: LatencyMetric[], width: number, height: number) {
	if (data.length === 0) return { avgPath: '', p95Path: '' };

	const maxVal = Math.max(...data.map((d) => d.p95), 100);
	const stepX = width / (data.length - 1);

	const avgPoints = data.map((d, i) => ({
		x: i * stepX,
		y: height - (d.avg / maxVal) * height
	}));

	const p95Points = data.map((d, i) => ({
		x: i * stepX,
		y: height - (d.p95 / maxVal) * height
	}));

	return {
		avgPath: pointsToPath(avgPoints),
		p95Path: pointsToPath(p95Points)
	};
}

/**
 * Formats error rate data into SVG path strings.
 */
export function formatErrorRateData(data: ErrorRateMetric[], width: number, height: number) {
	if (data.length === 0) return { path: '' };

	const maxVal = Math.max(...data.map((d) => d.rate), 0.05);
	const stepX = width / (data.length - 1);

	const points = data.map((d, i) => ({
		x: i * stepX,
		y: height - (d.rate / maxVal) * height
	}));

	return {
		path: pointsToPath(points)
	};
}

function pointsToPath(points: { x: number; y: number }[]) {
	return points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x},${p.y}`).join(' ');
}
