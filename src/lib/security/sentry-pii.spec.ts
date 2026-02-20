import { describe, it, expect } from 'vitest';
import { redactPII, SENSITIVE_PATTERNS, maskEmail, maskIP } from './sentry-pii';

describe('Sentry PII Redaction', () => {
	describe('SENSITIVE_PATTERNS', () => {
		it('should include patterns for sensitive keywords', () => {
			expect(SENSITIVE_PATTERNS).toBeInstanceOf(Array);
			expect(SENSITIVE_PATTERNS.length).toBeGreaterThan(0);
			expect(SENSITIVE_PATTERNS.some(p => p.test('password'))).toBe(true);
			expect(SENSITIVE_PATTERNS.some(p => p.test('token'))).toBe(true);
			expect(SENSITIVE_PATTERNS.some(p => p.test('secret'))).toBe(true);
			expect(SENSITIVE_PATTERNS.some(p => p.test('api_key'))).toBe(true);
		});
	});

	describe('maskEmail', () => {
		it('should mask email addresses preserving domain', () => {
			const masked = maskEmail('user@example.com');
			expect(masked).toContain('@example.com');
			expect(masked).not.toContain('user');
			expect(masked).toContain('*');
		});

		it('should handle different email lengths', () => {
			const masked1 = maskEmail('a@b.com');
			expect(masked1).toContain('@b.com');
			
			const masked2 = maskEmail('verylongemail@test.com');
			expect(masked2).toContain('@test.com');
			expect(masked2).not.toContain('verylongemail');
		});

		it('should return unchanged string if not an email', () => {
			expect(maskEmail('not an email')).toBe('not an email');
		});

		it('should handle empty string', () => {
			expect(maskEmail('')).toBe('');
		});
	});

	describe('maskIP', () => {
		it('should mask IPv4 addresses', () => {
			const masked = maskIP('192.168.1.1');
			expect(masked).not.toBe('192.168.1.1');
			expect(masked).toContain('*');
		});

		it('should mask IPv6 addresses', () => {
			const result = maskIP('2001:0db8:85a3:0000:0000:8a2e:0370:7334');
			expect(result).not.toBe('2001:0db8:85a3:0000:0000:8a2e:0370:7334');
		});

		it('should return unchanged string if not an IP', () => {
			expect(maskIP('not an ip')).toBe('not an ip');
		});

		it('should handle empty string', () => {
			expect(maskIP('')).toBe('');
		});
	});

	describe('redactPII', () => {
		it('should remove cookies from request object', () => {
			const obj = {
				request: {
					cookies: { session: 'abc123', token: 'xyz' }
				}
			};
			const result = redactPII(obj);
			expect(result.request?.cookies).toBeUndefined();
		});

		it('should remove authorization headers', () => {
			const obj = {
				request: {
					headers: {
						authorization: 'Bearer token123',
						'content-type': 'application/json'
					}
				}
			};
			const result = redactPII(obj);
			expect(result.request?.headers?.authorization).toBeUndefined();
			expect(result.request?.headers['content-type']).toBe('application/json');
		});

		it('should mask email addresses in user objects', () => {
			const obj = {
				user: {
					email: 'test@example.com',
					name: 'Test User'
				}
			};
			const result = redactPII(obj);
			expect(result.user.email).toContain('@example.com');
			expect(result.user.email).not.toContain('test');
			expect(result.user.name).toBe('Test User');
		});

		it('should remove IP addresses', () => {
			const obj = {
				request: {
					ip: '192.168.1.100'
				}
			};
			const result = redactPII(obj);
			expect(result.request?.ip).toBeUndefined();
		});

		it('should redact fields with sensitive keywords', () => {
			const obj = {
				password: 'secret123',
				api_key: 'key123',
				secret_token: 'token123',
				normal_field: 'visible'
			};
			const result = redactPII(obj);
			expect(result.password).toBe('[REDACTED]');
			expect(result.api_key).toBe('[REDACTED]');
			expect(result.secret_token).toBe('[REDACTED]');
			expect(result.normal_field).toBe('visible');
		});

		it('should handle nested objects', () => {
			const obj = {
				user: {
					email: 'nested@example.com',
					profile: {
						password: 'nested_secret'
					}
				}
			};
			const result = redactPII(obj);
			expect(result.user.email).toContain('@example.com');
			expect(result.user.email).not.toContain('nested');
			expect(result.user.profile.password).toBe('[REDACTED]');
		});

		it('should handle arrays', () => {
			const obj = {
				users: [
					{ email: 'user1@example.com' },
					{ email: 'user2@example.com' }
				]
			};
			const result = redactPII(obj);
			expect(result.users[0].email).toContain('@example.com');
			expect(result.users[0].email).not.toContain('user1');
			expect(result.users[1].email).toContain('@example.com');
			expect(result.users[1].email).not.toContain('user2');
		});

		it('should return primitive values unchanged', () => {
			expect(redactPII('string')).toBe('string');
			expect(redactPII(123)).toBe(123);
			expect(redactPII(null)).toBe(null);
			expect(redactPII(undefined)).toBe(undefined);
		});

		it('should handle empty objects', () => {
			expect(redactPII({})).toEqual({});
		});
	});

	describe('beforeSend hook', () => {
		it('should create beforeSend function', async () => {
			const { createBeforeSend } = await import('./sentry-pii');
			const beforeSend = createBeforeSend();
			expect(beforeSend).toBeInstanceOf(Function);
		});

		it('beforeSend should redact PII from error events', async () => {
			const { createBeforeSend } = await import('./sentry-pii');
			const beforeSend = createBeforeSend();
			
			const event = {
				request: {
					cookies: { session: 'secret' },
					headers: { authorization: 'Bearer token' },
					url: 'https://example.com'
				},
				user: {
					email: 'user@example.com',
					id: '123'
				}
			};
			
			const result = beforeSend(event);
			expect(result).toBeDefined();
			expect(result?.request?.cookies).toBeUndefined();
			expect(result?.request?.headers?.authorization).toBeUndefined();
		});

		it('beforeSend should return null for events to drop', async () => {
			const { createBeforeSend } = await import('./sentry-pii');
			const beforeSend = createBeforeSend();
			
			// Test with an event that should be dropped
			const result = beforeSend(null);
			expect(result).toBeNull();
		});
	});
});
