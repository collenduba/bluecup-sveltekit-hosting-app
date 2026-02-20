import { describe, it, expect, vi, beforeEach } from 'vitest';
import { getUserFriendlyError, logError, handleToastError } from './error';

describe('Error Handling Utility', () => {
	describe('getUserFriendlyError', () => {
		it('should return validation errors as-is', () => {
			expect(getUserFriendlyError('Name is required')).toBe('Name is required');
			expect(getUserFriendlyError('Password must be at least 8 characters')).toBe('Password must be at least 8 characters');
		});

		it('should sanitize database errors', () => {
			const result = getUserFriendlyError('Database connection failed: SQL timeout', 'test');
			expect(result).toBe('Server error. Please try again later.');
		});

		it('should sanitize authentication errors with sensitive info', () => {
			const result = getUserFriendlyError('Invalid password hash: bcrypt error', 'test');
			expect(result).toBe('Server error. Please try again later.');
		});

		it('should return generic message for internal errors', () => {
			const result = getUserFriendlyError('Internal server error: null pointer exception', 'test');
			expect(result).toBe('Server error. Please try again later.');
		});

		it('should handle network errors', () => {
			const result = getUserFriendlyError('Network error: fetch failed', 'test');
			expect(result).toBe('Server error. Please try again later.');
		});

		it('should handle timeout errors', () => {
			const result = getUserFriendlyError('Request timeout after 30s', 'test');
			expect(result).toBe('Server error. Please try again later.');
		});

		it('should handle not found errors', () => {
			const result = getUserFriendlyError('Resource not found: user:123', 'test');
			expect(result).toBe('The requested resource was not found.');
		});

		it('should handle Error objects', () => {
			const error = new Error('Database query failed');
			const result = getUserFriendlyError(error, 'test');
			expect(result).toBe('Server error. Please try again later.');
		});

		it('should handle unknown error types', () => {
			const result = getUserFriendlyError(null, 'test');
			expect(result).toBe('Unknown error');
		});

		it('should sanitize errors with stack traces', () => {
			const longError = 'Error: Something broke\n  at Function.module.exports (/path/to/file:123:45)\n  at Layer.handle';
			const result = getUserFriendlyError(longError, 'test');
			// Long errors with newlines are sanitized
			expect(result).toContain('error');
		});

		it('should sanitize token-related errors', () => {
			const result = getUserFriendlyError('Invalid token: JWT malformed', 'test');
			// Token errors contain 'token' which matches sensitive pattern
			expect(result).toBe('Server error. Please try again later.');
		});

		it('should sanitize API key errors', () => {
			const result = getUserFriendlyError('API key validation failed: key expired', 'test');
			// API key errors contain 'key' which matches sensitive pattern
			expect(result).toContain('error');
		});
	});

	describe('logError', () => {
		it('should log error with context', () => {
			const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
			
			logError(new Error('Test error'), 'TestContext', { userId: '123' });
			
			expect(consoleSpy).toHaveBeenCalled();
			const logMessage = consoleSpy.mock.calls[0][1];
			expect(logMessage).toContain('TestContext');
			
			consoleSpy.mockRestore();
		});

		it('should include timestamp in logs', () => {
			const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
			
			logError('Error message', 'TestContext');
			
			const logMessage = consoleSpy.mock.calls[0][1];
			expect(logMessage).toContain('timestamp');
			
			consoleSpy.mockRestore();
		});
	});

	describe('handleToastError', () => {
		it('should log error', async () => {
			const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
			
			await handleToastError('Test error', 'TestContext');
			
			// Give async toast time to execute
			await new Promise(resolve => setTimeout(resolve, 100));
			
			expect(consoleSpy).toHaveBeenCalled();
			
			consoleSpy.mockRestore();
		});
	});
});
