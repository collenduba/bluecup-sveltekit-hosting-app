import { describe, it, expect } from 'vitest';
import { 
	generateSecurityHeaders, 
	HSTSConfig, 
	COEPConfig, 
	COOPConfig, 
	CORPConfig 
} from './security-headers';

describe('Security Headers Utility', () => {
	describe('HSTSConfig', () => {
		it('should export HSTS configuration', () => {
			expect(HSTSConfig).toBeDefined();
			expect(HSTSConfig.maxAge).toBe(31536000); // 1 year
			expect(HSTSConfig.includeSubDomains).toBe(true);
			expect(HSTSConfig.preload).toBe(true);
		});

		it('should generate valid HSTS header value', () => {
			const headerValue = HSTSConfig.value;
			expect(headerValue).toContain('max-age=31536000');
			expect(headerValue).toContain('includeSubDomains');
			expect(headerValue).toContain('preload');
		});
	});

	describe('COEPConfig', () => {
		it('should export COEP configuration', () => {
			expect(COEPConfig).toBeDefined();
			expect(COEPConfig.value).toBe('require-corp');
		});
	});

	describe('COOPConfig', () => {
		it('should export COOP configuration', () => {
			expect(COOPConfig).toBeDefined();
			expect(COOPConfig.value).toBe('same-origin');
		});
	});

	describe('CORPConfig', () => {
		it('should export CORP configuration', () => {
			expect(CORPConfig).toBeDefined();
			expect(CORPConfig.value).toBe('same-origin');
		});
	});

	describe('generateSecurityHeaders', () => {
		it('should return a Map of security headers', () => {
			const headers = generateSecurityHeaders();
			expect(headers).toBeInstanceOf(Map);
		});

		it('should include Strict-Transport-Security header', () => {
			const headers = generateSecurityHeaders();
			expect(headers.has('Strict-Transport-Security')).toBe(true);
			const value = headers.get('Strict-Transport-Security');
			expect(value).toContain('max-age=31536000');
			expect(value).toContain('includeSubDomains');
			expect(value).toContain('preload');
		});

		it('should include Cross-Origin-Embedder-Policy header', () => {
			const headers = generateSecurityHeaders();
			expect(headers.has('Cross-Origin-Embedder-Policy')).toBe(true);
			expect(headers.get('Cross-Origin-Embedder-Policy')).toBe('require-corp');
		});

		it('should include Cross-Origin-Opener-Policy header', () => {
			const headers = generateSecurityHeaders();
			expect(headers.has('Cross-Origin-Opener-Policy')).toBe(true);
			expect(headers.get('Cross-Origin-Opener-Policy')).toBe('same-origin');
		});

		it('should include Cross-Origin-Resource-Policy header', () => {
			const headers = generateSecurityHeaders();
			expect(headers.has('Cross-Origin-Resource-Policy')).toBe(true);
			expect(headers.get('Cross-Origin-Resource-Policy')).toBe('same-origin');
		});

		it('should include all required security headers', () => {
			const headers = generateSecurityHeaders();
			const requiredHeaders = [
				'Strict-Transport-Security',
				'Cross-Origin-Embedder-Policy',
				'Cross-Origin-Opener-Policy',
				'Cross-Origin-Resource-Policy'
			];

			for (const header of requiredHeaders) {
				expect(headers.has(header)).toBe(true);
			}
		});

		it('should have correct number of headers', () => {
			const headers = generateSecurityHeaders();
			// We expect 4 new security headers
			expect(headers.size).toBeGreaterThanOrEqual(4);
		});
	});

	describe('Header Values', () => {
		it('HSTS max-age should be at least 1 year', () => {
			expect(HSTSConfig.maxAge).toBeGreaterThanOrEqual(31536000);
		});

		it('COEP should require corp', () => {
			expect(COEPConfig.value).toMatch(/^require-corp/);
		});

		it('COOP should be same-origin', () => {
			expect(COOPConfig.value).toBe('same-origin');
		});

		it('CORP should be same-origin', () => {
			expect(CORPConfig.value).toBe('same-origin');
		});
	});
});
