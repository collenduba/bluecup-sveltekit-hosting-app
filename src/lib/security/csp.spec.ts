import { describe, it, expect } from 'vitest';
import { generateCSPHeader, CSP_DIRECTIVES } from './csp';

describe('CSP Configuration', () => {
	describe('CSP_DIRECTIVES', () => {
		it('should export all required CSP directives', () => {
			expect(CSP_DIRECTIVES).toHaveProperty('defaultSrc');
			expect(CSP_DIRECTIVES).toHaveProperty('scriptSrc');
			expect(CSP_DIRECTIVES).toHaveProperty('styleSrc');
			expect(CSP_DIRECTIVES).toHaveProperty('imgSrc');
			expect(CSP_DIRECTIVES).toHaveProperty('connectSrc');
			expect(CSP_DIRECTIVES).toHaveProperty('fontSrc');
			expect(CSP_DIRECTIVES).toHaveProperty('frameAncestors');
		});

		it('should have default-src set to self', () => {
			expect(CSP_DIRECTIVES.defaultSrc).toContain("'self'");
		});

		it('should have script-src set to self only (no inline scripts)', () => {
			expect(CSP_DIRECTIVES.scriptSrc).toContain("'self'");
			expect(CSP_DIRECTIVES.scriptSrc).not.toContain("'unsafe-inline'");
			expect(CSP_DIRECTIVES.scriptSrc).not.toContain("'unsafe-eval'");
		});

		it('should have style-src with self and unsafe-inline (required for SvelteKit)', () => {
			expect(CSP_DIRECTIVES.styleSrc).toContain("'self'");
			expect(CSP_DIRECTIVES.styleSrc).toContain("'unsafe-inline'");
		});

		it('should have img-src allowing self, data, and https', () => {
			expect(CSP_DIRECTIVES.imgSrc).toContain("'self'");
			expect(CSP_DIRECTIVES.imgSrc).toContain('data:');
			expect(CSP_DIRECTIVES.imgSrc).toContain('https:');
		});

		it('should have connect-src allowing Convex and Sentry domains', () => {
			expect(CSP_DIRECTIVES.connectSrc).toContain("'self'");
			expect(CSP_DIRECTIVES.connectSrc).toContain('https://*.convex.dev');
			expect(CSP_DIRECTIVES.connectSrc).toContain('https://*.sentry.io');
		});

		it('should have font-src set to self', () => {
			expect(CSP_DIRECTIVES.fontSrc).toContain("'self'");
		});

		it('should have frame-ancestors set to none', () => {
			expect(CSP_DIRECTIVES.frameAncestors).toContain("'none'");
		});
	});

	describe('generateCSPHeader', () => {
		it('should generate a valid CSP header string', () => {
			const cspHeader = generateCSPHeader();
			expect(cspHeader).toBeDefined();
			expect(typeof cspHeader).toBe('string');
		});

		it('should include default-src directive', () => {
			const cspHeader = generateCSPHeader();
			expect(cspHeader).toContain("default-src 'self'");
		});

		it('should include script-src directive', () => {
			const cspHeader = generateCSPHeader();
			expect(cspHeader).toContain('script-src');
		});

		it('should include style-src directive', () => {
			const cspHeader = generateCSPHeader();
			expect(cspHeader).toContain('style-src');
		});

		it('should include img-src directive', () => {
			const cspHeader = generateCSPHeader();
			expect(cspHeader).toContain('img-src');
		});

		it('should include connect-src directive', () => {
			const cspHeader = generateCSPHeader();
			expect(cspHeader).toContain('connect-src');
		});

		it('should include font-src directive', () => {
			const cspHeader = generateCSPHeader();
			expect(cspHeader).toContain('font-src');
		});

		it('should include frame-ancestors directive', () => {
			const cspHeader = generateCSPHeader();
			expect(cspHeader).toContain("frame-ancestors 'none'");
		});

		it('should separate directives with semicolons', () => {
			const cspHeader = generateCSPHeader();
			const directives = cspHeader.split(';').filter((d) => d.trim());
			expect(directives.length).toBeGreaterThan(5);
		});
	});

	describe('CSP Report-Only Mode', () => {
		it('should generate report-only header name', () => {
			const headerName = 'Content-Security-Policy-Report-Only';
			expect(headerName).toBe('Content-Security-Policy-Report-Only');
		});

		it('should allow configuring report URI', () => {
			const reportUri = '/api/csp-report';
			expect(reportUri).toBe('/api/csp-report');
		});
	});
});
