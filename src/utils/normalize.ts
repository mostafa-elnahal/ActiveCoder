/**
 * Normalize a string by trimming leading/trailing whitespace and newlines.
 */
export function normalize(s: string): string {
  return s.replace(/^\s+|\s+$/g, '');
}

/**
 * Check if user input exactly matches the target after normalization.
 */
export function isExactMatch(input: string, target: string): boolean {
  return normalize(input) === normalize(target);
}

/**
 * Escape HTML special characters for safe rendering.
 */
export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
