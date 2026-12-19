/**
 * Pure calculator expression extraction & evaluation logic for TalGol Keyboard.
 * Ensures that once a calculation is finalized (e.g. "14×23 = 322"), subsequent
 * calculations start cleanly instead of concatenating the previous result ("3225+6").
 */

const FINALIZED_RESULT_RE = /=\s*-?[0-9]+(?:\.[0-9]+)?(?:e[+-]?[0-9]+)?\s*$/i;
const CALC_START_INPUT_RE = /^[0-9.(]/;
const CALC_OPERATOR_INPUT_RE = /^[+\-*/×÷−%]/;

/**
 * Finds the start index of the active trailing math expression in `beforeCursor`.
 * Stops at newlines and after any previously finalized `= <result>` boundary.
 */
export function getTrailingMathStartIndex(beforeCursor: string): number {
  if (!beforeCursor) return beforeCursor.length;

  // 1. Never cross a newline boundary
  const lastNewline = beforeCursor.lastIndexOf('\n');
  let segmentStart = lastNewline >= 0 ? lastNewline + 1 : 0;

  // 2. Never cross a finalized `= <number>` result token on the same line
  const line = beforeCursor.slice(segmentStart);
  const eqRegex = /=\s*-?[0-9]+(?:\.[0-9]+)?(?:e[+-]?[0-9]+)?/gi;
  let lastEqEnd = -1;
  let m: RegExpExecArray | null;
  while ((m = eqRegex.exec(line)) !== null) {
    lastEqEnd = m.index + m[0].length;
  }
  if (lastEqEnd >= 0) {
    // Skip any whitespace immediately after the finalized result
    let afterRes = lastEqEnd;
    while (afterRes < line.length && /\s/.test(line[afterRes])) {
      afterRes += 1;
    }
    segmentStart += afterRes;
  }

  const activeSegment = beforeCursor.slice(segmentStart);
  const match = activeSegment.match(/([0-9+\-*/×÷−().%\s]+)$/);
  if (!match) return beforeCursor.length;

  const rawMatched = match[1];
  const leadingSpaces = rawMatched.length - rawMatched.trimStart().length;
  return beforeCursor.length - rawMatched.length + leadingSpaces;
}

/**
 * Extracts only the current (un-evaluated) math expression before the cursor.
 * Returns empty string if the cursor is right after a completed `= <result>`.
 */
export function extractTrailingMathExpression(beforeCursor: string): string {
  const start = getTrailingMathStartIndex(beforeCursor);
  if (start >= beforeCursor.length) return '';
  return beforeCursor.slice(start).trim();
}

/**
 * Evaluates a math expression safely using basic arithmetic operators.
 * Returns null if incomplete, invalid, or just a plain number without operators.
 */
export function evaluateMathExpression(rawExpr: string): string | null {
  const cleaned = rawExpr
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .replace(/\s+/g, '');
  if (!cleaned || !/^[0-9+\-*/().%]+$/.test(cleaned)) return null;
  if (!/[+\-*/%]/.test(cleaned) && !cleaned.includes('(')) return null;
  try {
    const sanitized = cleaned.replace(/%/g, '/100');
    const result = Function(`"use strict"; return (${sanitized})`)();
    if (typeof result === 'number' && Number.isFinite(result)) {
      return String(Number(result.toPrecision(12)));
    }
  } catch {
    return null;
  }
  return null;
}

/**
 * Returns true if the cursor currently sits immediately after a finalized
 * calculation result like `14×23 = 322` (with optional trailing spaces).
 */
export function isImmediatelyAfterCalcResult(beforeCursor: string): boolean {
  if (!beforeCursor) return false;
  const lastNewline = beforeCursor.lastIndexOf('\n');
  const line = lastNewline >= 0 ? beforeCursor.slice(lastNewline + 1) : beforeCursor;
  return FINALIZED_RESULT_RE.test(line);
}

/**
 * Determines whether incoming calculator key input should be separated onto a
 * fresh line so the previous `= result` never leaks into the new calculation.
 */
export function shouldSeparateNewCalcInput(
  beforeCursor: string,
  incoming: string,
  justEvaluated: boolean
): boolean {
  if (!incoming) return false;
  const trimmed = incoming.trim();
  if (!trimmed) return false;
  // Never separate if user is hitting '=' or inserting a newline
  if (trimmed.startsWith('=') || incoming.includes('\n')) return false;

  const afterResult = justEvaluated || isImmediatelyAfterCalcResult(beforeCursor);
  if (!afterResult) return false;

  // Separate both fresh numbers/parens (e.g. "5+6") and fresh operators after "="
  return CALC_START_INPUT_RE.test(trimmed) || CALC_OPERATOR_INPUT_RE.test(trimmed);
}

/**
 * Formats the next text chunk to insert in calculator mode, prepending `\n`
 * when starting a new calculation after a completed result.
 */
export function formatCalculatorInput(
  beforeCursor: string,
  incoming: string,
  justEvaluated: boolean
): { text: string; startedFreshLine: boolean } {
  if (shouldSeparateNewCalcInput(beforeCursor, incoming, justEvaluated)) {
    return { text: `\n${incoming}`, startedFreshLine: true };
  }
  return { text: incoming, startedFreshLine: false };
}
