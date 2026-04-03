export type CheckResult = {
  pass: boolean;
  feedback: string;
};

/**
 * Send user code to the backend for syntax checking.
 * Falls back to client-side regex matching if the API is unavailable.
 */
export async function checkSyntax(
  userCode: string,
  expectedPatterns: string[]
): Promise<CheckResult> {
  // Client-side fast path: exact match
  const trimmed = userCode.trim();
  for (const pattern of expectedPatterns) {
    if (trimmed === pattern.trim()) {
      return { pass: true, feedback: 'Correct! Great job!' };
    }
  }

  try {
    const response = await fetch('/api/check-syntax', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userCode: trimmed, expectedPatterns }),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data: CheckResult = await response.json();
    return data;
  } catch (error) {
    console.warn('API unavailable, falling back to regex matching:', error);
    return fallbackCheck(trimmed, expectedPatterns);
  }
}

/**
 * Client-side fallback: basic regex/pattern matching.
 */
function fallbackCheck(userCode: string, expectedPatterns: string[]): CheckResult {
  // Normalize whitespace for comparison
  const normalizeWs = (s: string) => s.replace(/\s+/g, ' ').trim();
  const normalizedUser = normalizeWs(userCode);

  for (const pattern of expectedPatterns) {
    if (normalizeWs(pattern) === normalizedUser) {
      return { pass: true, feedback: 'Correct! Great job!' };
    }
  }

  // Check if it's structurally similar (single vs double quotes)
  for (const pattern of expectedPatterns) {
    const p = normalizeWs(pattern).replace(/'/g, '"');
    const u = normalizedUser.replace(/'/g, '"');
    if (p === u) {
      return { pass: true, feedback: 'Correct! (Note: quote style differs but code is valid)' };
    }
  }

  return {
    pass: false,
    feedback: 'Not quite right. Check your syntax and try again.',
  };
}
