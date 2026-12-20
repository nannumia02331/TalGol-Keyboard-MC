/**
 * Pure parser and runtime engine for per-layout:
 *  1. Key Modifying Rules (e.g. "এ+এ=ঐ", "ও+ও=ঔ")
 *  2. Replacing Module (4 boundary conditions: bounded, before, after, instant)
 */

export interface KeyModifyingRule {
  inputs: string[];
  sequence: string;
  output: string;
  rawLine: string;
}

export interface ReplacementPair {
  from: string;
  to: string;
  rawLine: string;
}

export interface LayoutReplacingModule {
  /** আগে ও পরে space/punctuation থাকলে */
  bounded?: string;
  /** আগে space/punctuation থাকলে */
  before?: string;
  /** পরে space/punctuation থাকলে */
  after?: string;
  /** type অবস্থাতেই পরিবর্তিত হবে */
  instant?: string;
}

export type ReplacingConditionKey = keyof LayoutReplacingModule;

export const REPLACING_CONDITION_META: Array<{
  key: ReplacingConditionKey;
  number: number;
  bnTitle: string;
  enTitle: string;
  description: string;
  placeholder: string;
}> = [
  {
    key: 'bounded',
    number: 1,
    bnTitle: 'আগে ও পরে space/punctuation থাকলে',
    enTitle: 'Before & After Space/Punctuation',
    description: 'শব্দের আগে ও পরে space বা punctuation থাকলেই পরিবর্তিত হবে।',
    placeholder: 'বিদদুত=বিদ্যুৎ\nতমরা=তোমরা\nতমাদের=তোমাদের',
  },
  {
    key: 'before',
    number: 2,
    bnTitle: 'আগে space/punctuation থাকলে',
    enTitle: 'After Leading Space/Punctuation',
    description: 'শব্দের আগে space বা punctuation (বা লাইনের শুরু) থাকলে পরিবর্তিত হবে।',
    placeholder: 'বিদদুত=বিদ্যুৎ\nতমরা=তোমরা\nতমাদের=তোমাদের',
  },
  {
    key: 'after',
    number: 3,
    bnTitle: 'পরে space/punctuation থাকলে',
    enTitle: 'Before Trailing Space/Punctuation',
    description: 'শব্দের পরে space বা punctuation চাপলেই পরিবর্তিত হবে।',
    placeholder: 'বিদদুত=বিদ্যুৎ\nতমরা=তোমরা\nতমাদের=তোমাদের',
  },
  {
    key: 'instant',
    number: 4,
    bnTitle: 'type অবস্থাতেই পরিবর্তিত হবে',
    enTitle: 'Instant While Typing',
    description: 'কোনো space বা punctuation ছাড়াই টাইপ করা মাত্র পরিবর্তিত হবে।',
    placeholder: 'বিদদুত=বিদ্যুৎ\nতমরা=তোমরা\nতমাদের=তোমাদের',
  },
];

const BOUNDARY_CHAR_RE = /^[\s.,!?;:()"'[\]{}<>/\\|@#$%^&*~`+=—–।,\-_\n\r\t]$/;

export function isBoundaryChar(ch: string | undefined): boolean {
  if (!ch) return true; // start/end of text acts as a boundary
  return BOUNDARY_CHAR_RE.test(ch);
}

/**
 * Parses lines like:
 *   এ+এ=ঐ
 *   ও+ও=ঔ
 *   ক+্+ষ=ক্ষ
 */
export function parseKeyModifyingRules(raw?: string): KeyModifyingRule[] {
  if (!raw || typeof raw !== 'string') return [];
  const rules: KeyModifyingRule[] = [];
  const lines = raw.split(/\r?\n/);

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx <= 0) continue;
    const lhs = trimmed.slice(0, eqIdx).trim();
    const rhs = trimmed.slice(eqIdx + 1);
    if (!lhs || rhs.length === 0) continue;

    const inputs = lhs
      .split('+')
      .map((part) => part.trim())
      .filter((part) => part.length > 0);
    if (inputs.length === 0) continue;

    rules.push({
      inputs,
      sequence: inputs.join(''),
      output: rhs,
      rawLine: trimmed,
    });
  }

  // Match longest sequence first to avoid premature partial replacement
  return rules.sort((a, b) => b.sequence.length - a.sequence.length);
}

/**
 * Parses lines like:
 *   বিদদুত=বিদ্যুৎ
 *   তমরা=তোমরা
 */
export function parseReplacementPairs(raw?: string): ReplacementPair[] {
  if (!raw || typeof raw !== 'string') return [];
  const pairs: ReplacementPair[] = [];
  const lines = raw.split(/\r?\n/);

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx <= 0) continue;
    const from = trimmed.slice(0, eqIdx).trim();
    const to = trimmed.slice(eqIdx + 1);
    if (!from || to.length === 0) continue;
    pairs.push({ from, to, rawLine: trimmed });
  }

  return pairs.sort((a, b) => b.from.length - a.from.length);
}

export function countReplacingModuleRules(module?: LayoutReplacingModule): number {
  if (!module) return 0;
  return (
    parseReplacementPairs(module.bounded).length +
    parseReplacementPairs(module.before).length +
    parseReplacementPairs(module.after).length +
    parseReplacementPairs(module.instant).length
  );
}

export function applyLayoutKeyModifyingRules(
  fullText: string,
  curPos: number,
  rawRules?: string
): { text: string; cursor: number; changed: boolean } {
  const rules = parseKeyModifyingRules(rawRules);
  if (rules.length === 0) {
    return { text: fullText, cursor: curPos, changed: false };
  }

  const before = fullText.slice(0, curPos);
  const after = fullText.slice(curPos);

  for (const rule of rules) {
    if (rule.sequence && before.endsWith(rule.sequence)) {
      const nextBefore = before.slice(0, before.length - rule.sequence.length) + rule.output;
      return {
        text: nextBefore + after,
        cursor: nextBefore.length,
        changed: true,
      };
    }
  }

  return { text: fullText, cursor: curPos, changed: false };
}

/**
 * Applies the 4 Replacing Module conditions to text right around the cursor.
 * - `bounded`: triggers when a space/punctuation boundary was just inserted after a token
 *              that is also preceded by space/punctuation or start of text.
 * - `after`: triggers when a space/punctuation boundary was just inserted after a matching suffix.
 * - `before`: triggers when the text ending at cursor matches a rule preceded by space/punctuation or start of text.
 * - `instant`: triggers immediately whenever the text ending at cursor matches a rule.
 */
export function applyLayoutReplacingModule(
  fullText: string,
  curPos: number,
  module?: LayoutReplacingModule,
  insertedChunk = ''
): { text: string; cursor: number; changed: boolean } {
  if (!module) {
    return { text: fullText, cursor: curPos, changed: false };
  }

  let before = fullText.slice(0, curPos);
  const after = fullText.slice(curPos);
  let changed = false;

  // Check if the just-inserted chunk ends with a boundary char (space/punctuation/newline)
  const insertedLastChar = insertedChunk.length > 0 ? insertedChunk[insertedChunk.length - 1] : '';
  const justTypedBoundary =
    insertedChunk.length > 0 && isBoundaryChar(insertedLastChar);

  if (justTypedBoundary && before.length >= 1) {
    const trailingBoundary = before.slice(before.length - insertedChunk.length);
    const wordRegion = before.slice(0, before.length - insertedChunk.length);

    // 1. আগে ও পরে space/punctuation থাকলে (bounded)
    const boundedPairs = parseReplacementPairs(module.bounded);
    let matchedBoundaryRule = false;
    for (const pair of boundedPairs) {
      if (wordRegion.endsWith(pair.from)) {
        const charBeforeIdx = wordRegion.length - pair.from.length - 1;
        const charBefore = charBeforeIdx >= 0 ? wordRegion[charBeforeIdx] : undefined;
        if (isBoundaryChar(charBefore)) {
          const nextWordRegion = wordRegion.slice(0, wordRegion.length - pair.from.length) + pair.to;
          before = nextWordRegion + trailingBoundary;
          changed = true;
          matchedBoundaryRule = true;
          break;
        }
      }
    }

    // 3. পরে space/punctuation থাকলে (after)
    if (!matchedBoundaryRule) {
      const afterPairs = parseReplacementPairs(module.after);
      for (const pair of afterPairs) {
        if (wordRegion.endsWith(pair.from)) {
          const nextWordRegion = wordRegion.slice(0, wordRegion.length - pair.from.length) + pair.to;
          before = nextWordRegion + trailingBoundary;
          changed = true;
          break;
        }
      }
    }
  }

  // 2. আগে space/punctuation থাকলে (before)
  if (!changed) {
    const beforePairs = parseReplacementPairs(module.before);
    for (const pair of beforePairs) {
      if (before.endsWith(pair.from)) {
        const charBeforeIdx = before.length - pair.from.length - 1;
        const charBefore = charBeforeIdx >= 0 ? before[charBeforeIdx] : undefined;
        if (isBoundaryChar(charBefore)) {
          before = before.slice(0, before.length - pair.from.length) + pair.to;
          changed = true;
          break;
        }
      }
    }
  }

  // 4. type অবস্থাতেই পরিবর্তিত হবে (instant)
  if (!changed) {
    const instantPairs = parseReplacementPairs(module.instant);
    for (const pair of instantPairs) {
      if (before.endsWith(pair.from)) {
        before = before.slice(0, before.length - pair.from.length) + pair.to;
        changed = true;
        break;
      }
    }
  }

  if (changed) {
    return { text: before + after, cursor: before.length, changed: true };
  }
  return { text: fullText, cursor: curPos, changed: false };
}
