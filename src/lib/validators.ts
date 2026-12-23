import { z } from 'zod';

// URL validation schema that only allows http/https protocols
export const urlSchema = z.string()
  .url({ message: 'Please enter a valid URL' })
  .refine(
    (url) => url.startsWith('http://') || url.startsWith('https://'),
    { message: 'Only HTTP and HTTPS URLs are allowed' }
  );

// Validate and sanitize URL
export function validateUrl(url: string): { isValid: boolean; error?: string | undefined } {
  const result = urlSchema.safeParse(url);
  if (result.success) {
    return { isValid: true };
  }
  return { isValid: false, error: result.error.errors[0]?.message };
}

// Sanitize URL for display (ensure it starts with http/https)
export function sanitizeUrl(url: string): string {
  if (!url) return '';
  
  // Check for dangerous protocols
  const lowerUrl = url.toLowerCase().trim();
  if (
    lowerUrl.startsWith('javascript:') ||
    lowerUrl.startsWith('data:') ||
    lowerUrl.startsWith('vbscript:') ||
    lowerUrl.startsWith('file:')
  ) {
    return '';
  }
  
  // Ensure URL has a protocol
  if (!lowerUrl.startsWith('http://') && !lowerUrl.startsWith('https://')) {
    return `https://${url}`;
  }
  
  return url;
}