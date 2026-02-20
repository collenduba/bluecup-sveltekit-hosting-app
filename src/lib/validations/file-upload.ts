/**
 * File Upload Validation Utility
 * 
 * Provides comprehensive validation for image uploads including:
 * - MIME type validation
 * - File extension validation
 * - Magic number validation (prevent MIME spoofing)
 * - File size validation
 * - Image dimension validation
 */

/**
 * Allowed image MIME types
 */
export const ALLOWED_IMAGE_MIME_TYPES = [
	'image/jpeg',
	'image/png',
	'image/webp',
	'image/gif'
] as const;

export type AllowedImageMimeType = (typeof ALLOWED_IMAGE_MIME_TYPES)[number];

/**
 * Allowed file extensions mapped to MIME types
 */
export const EXTENSION_TO_MIME_TYPE: Record<string, AllowedImageMimeType> = {
	'.jpg': 'image/jpeg',
	'.jpeg': 'image/jpeg',
	'.png': 'image/png',
	'.webp': 'image/webp',
	'.gif': 'image/gif'
};

/**
 * Magic numbers for file type detection
 * These are the first bytes of files that identify their true format
 */
export const MAGIC_NUMBERS: Record<string, AllowedImageMimeType> = {
	'ffd8ff': 'image/jpeg',
	'89504e47': 'image/png',
	'52494646': 'image/webp', // RIFF header (also used by AVI, but we check WEBP inside)
	'47494638': 'image/gif'
};

/**
 * File validation result
 */
export interface FileValidationResult {
	valid: boolean;
	errors: string[];
	file: File | null;
}

/**
 * File validation options
 */
export interface FileValidationOptions {
	maxSizeKB?: number;
	maxWidth?: number;
	maxHeight?: number;
	allowedTypes?: AllowedImageMimeType[];
}

/**
 * Extract magic number (first bytes) from file
 */
async function getFileMagicNumber(file: File): Promise<string> {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => {
			const buffer = reader.result as ArrayBuffer;
			const bytes = new Uint8Array(buffer);
			// Convert first 8 bytes to hex string
			let hex = '';
			for (let i = 0; i < Math.min(8, bytes.length); i++) {
				hex += bytes[i].toString(16).padStart(2, '0');
			}
			resolve(hex);
		};
		reader.onerror = reject;
		reader.readAsArrayBuffer(file.slice(0, 8));
	});
}

/**
 * Get image dimensions from file
 */
async function getImageDimensions(file: File): Promise<{ width: number; height: number }> {
	return new Promise((resolve, reject) => {
		const img = new Image();
		const url = URL.createObjectURL(file);
		
		img.onload = () => {
			const dimensions = { width: img.width, height: img.height };
			URL.revokeObjectURL(url);
			resolve(dimensions);
		};
		img.onerror = (err) => {
			URL.revokeObjectURL(url);
			reject(err);
		};
		img.src = url;
	});
}

/**
 * Validates file extension matches MIME type
 */
function validateFileExtension(file: File): { valid: boolean; error?: string } {
	const filename = file.name.toLowerCase();
	const ext = '.' + filename.split('.').pop();
	
	const expectedMimeType = EXTENSION_TO_MIME_TYPE[ext];
	if (!expectedMimeType) {
		return {
			valid: false,
			error: `Invalid file extension '${ext}'. Allowed: ${Object.keys(EXTENSION_TO_MIME_TYPE).join(', ')}`
		};
	}
	
	// Check if extension matches MIME type
	if (file.type !== expectedMimeType) {
		return {
			valid: false,
			error: `File extension '${ext}' does not match file type '${file.type}'`
		};
	}
	
	return { valid: true };
}

/**
 * Validates magic number matches claimed file type
 */
function validateMagicNumber(magicNumber: string, mimeType: string): { valid: boolean; error?: string } {
	// Check if we have a magic number for this MIME type
	const expectedMagic = Object.entries(MAGIC_NUMBERS).find(
		([, type]) => type === mimeType
	)?.[0];
	
	if (!expectedMagic) {
		// Unknown format, allow it through (could be valid but not in our list)
		return { valid: true };
	}
	
	// Check if magic number starts with expected bytes
	if (!magicNumber.startsWith(expectedMagic)) {
		return {
			valid: false,
			error: 'File content does not match claimed file type (possible MIME spoofing)'
		};
	}
	
	// Special handling for WEBP (RIFF container)
	if (mimeType === 'image/webp') {
		// WEBP files have 'WEBP' at bytes 8-11
		if (magicNumber.length >= 12 && magicNumber.substring(8, 12) !== '5745') {
			return {
				valid: false,
				error: 'Invalid WEBP file format'
			};
		}
	}
	
	return { valid: true };
}

/**
 * Comprehensive file validation for image uploads
 * 
 * @param file - The file to validate
 * @param options - Validation options
 * @returns Validation result with errors
 * 
 * @example
 * const result = await validateImageUpload(file, {
 *   maxSizeKB: 5000,
 *   maxWidth: 4096,
 *   maxHeight: 4096
 * });
 * 
 * if (!result.valid) {
 *   console.error(result.errors);
 * }
 */
export async function validateImageUpload(
	file: File,
	options: FileValidationOptions = {}
): Promise<FileValidationResult> {
	const errors: string[] = [];
	
	const {
		maxSizeKB = 5000, // 5MB default
		maxWidth = 4096,
		maxHeight = 4096,
		allowedTypes = ALLOWED_IMAGE_MIME_TYPES
	} = options;
	
	// 1. Check file size
	if (file.size > maxSizeKB * 1024) {
		errors.push(`File size exceeds maximum (${(file.size / 1024).toFixed(1)}KB > ${maxSizeKB}KB)`);
	}
	
	// 2. Check MIME type (whitelist)
	if (!allowedTypes.includes(file.type as AllowedImageMimeType)) {
		errors.push(
			`Invalid file type '${file.type}'. Allowed: ${allowedTypes.join(', ')}`
		);
	}
	
	// 3. Check file extension
	const extValidation = validateFileExtension(file);
	if (!extValidation.valid) {
		errors.push(extValidation.error!);
	}
	
	// 4. Check magic number (prevent MIME spoofing)
	try {
		const magicNumber = await getFileMagicNumber(file);
		const magicValidation = validateMagicNumber(magicNumber, file.type);
		if (!magicValidation.valid) {
			errors.push(magicValidation.error!);
		}
	} catch (error) {
		errors.push('Failed to read file content');
	}
	
	// 5. Check image dimensions
	try {
		const dimensions = await getImageDimensions(file);
		
		if (dimensions.width > maxWidth) {
			errors.push(`Image width exceeds maximum (${dimensions.width}px > ${maxWidth}px)`);
		}
		
		if (dimensions.height > maxHeight) {
			errors.push(`Image height exceeds maximum (${dimensions.height}px > ${maxHeight}px)`);
		}
	} catch (error) {
		// If we can't read dimensions, it might not be a valid image
		if (!errors.length) {
			errors.push('Failed to read image dimensions. File may be corrupted.');
		}
	}
	
	return {
		valid: errors.length === 0,
		errors,
		file: errors.length === 0 ? file : null
	};
}

/**
 * Quick validation without reading file content (faster but less secure)
 * Use for initial client-side validation before upload
 */
export function quickValidateImage(file: File, allowedTypes: readonly AllowedImageMimeType[] = ALLOWED_IMAGE_MIME_TYPES): {
	valid: boolean;
	errors: string[];
} {
	const errors: string[] = [];
	
	// Check MIME type
	if (!allowedTypes.includes(file.type as AllowedImageMimeType)) {
		errors.push(`Invalid file type. Allowed: ${allowedTypes.join(', ')}`);
	}
	
	// Check extension
	const extValidation = validateFileExtension(file);
	if (!extValidation.valid) {
		errors.push(extValidation.error!);
	}
	
	return {
		valid: errors.length === 0,
		errors
	};
}
