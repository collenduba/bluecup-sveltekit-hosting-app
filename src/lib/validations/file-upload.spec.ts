import { describe, it, expect } from 'vitest';
import {
	validateImageUpload,
	quickValidateImage,
	ALLOWED_IMAGE_MIME_TYPES
} from './file-upload';

describe('File Upload Validation', () => {
	describe('ALLOWED_IMAGE_MIME_TYPES', () => {
		it('should include common image formats', () => {
			expect(ALLOWED_IMAGE_MIME_TYPES).toContain('image/jpeg');
			expect(ALLOWED_IMAGE_MIME_TYPES).toContain('image/png');
			expect(ALLOWED_IMAGE_MIME_TYPES).toContain('image/webp');
			expect(ALLOWED_IMAGE_MIME_TYPES).toContain('image/gif');
		});
	});

	describe('quickValidateImage', () => {
		it('should accept valid image file', () => {
			const file = new File(['test'], 'image.jpg', { type: 'image/jpeg' });
			const result = quickValidateImage(file);
			expect(result.valid).toBe(true);
			expect(result.errors).toHaveLength(0);
		});

		it('should reject invalid MIME type', () => {
			const file = new File(['test'], 'file.txt', { type: 'text/plain' });
			const result = quickValidateImage(file);
			expect(result.valid).toBe(false);
			expect(result.errors.length).toBeGreaterThan(0);
		});

		it('should reject mismatched extension', () => {
			const file = new File(['test'], 'image.txt', { type: 'image/jpeg' });
			const result = quickValidateImage(file);
			expect(result.valid).toBe(false);
		});

		it('should accept custom allowed types', () => {
			const file = new File(['test'], 'image.png', { type: 'image/png' });
			const result = quickValidateImage(file, ['image/png']);
			expect(result.valid).toBe(true);
		});
	});

	describe('validateImageUpload', () => {
		it('should reject file exceeding size limit', async () => {
			const largeFile = new File([new ArrayBuffer(6000 * 1024)], 'large.jpg', {
				type: 'image/jpeg'
			});
			
			const result = await validateImageUpload(largeFile, { maxSizeKB: 5000 });
			expect(result.valid).toBe(false);
			expect(result.errors.some(e => e.includes('size'))).toBe(true);
		});

		it('should reject invalid MIME type', async () => {
			const file = new File(['test'], 'file.txt', { type: 'text/plain' });
			
			const result = await validateImageUpload(file);
			expect(result.valid).toBe(false);
			expect(result.errors.some(e => e.includes('type'))).toBe(true);
		});

		it('should accept valid image file with minimal data', async () => {
			// Create a minimal file with valid MIME type
			const file = new File([new Uint8Array([0x89, 0x50, 0x4E, 0x47])], 'test.png', {
				type: 'image/png'
			});
			
			const result = await validateImageUpload(file, {
				maxSizeKB: 100,
				maxWidth: 1000,
				maxHeight: 1000
			});
			
			// File will fail dimension check since it's not a real image
			// But it should pass MIME type and size checks
			expect(result.errors.some(e => e.includes('type'))).toBe(false);
			expect(result.errors.some(e => e.includes('size'))).toBe(false);
		});

		it('should accept custom validation options', async () => {
			const file = new File([new Uint8Array([0x89, 0x50, 0x4E, 0x47])], 'test.png', {
				type: 'image/png'
			});
			
			const result = await validateImageUpload(file, {
				maxSizeKB: 100,
				maxWidth: 1000,
				maxHeight: 1000,
				allowedTypes: ['image/png']
			});
			
			// Should not have MIME type errors
			expect(result.errors.some(e => e.includes('type'))).toBe(false);
		});
	});
});
