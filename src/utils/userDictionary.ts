export type UserDictLang = 'en' | 'bn';

export interface BanglishDictEntry {
  banglish: string;
  bangla: string;
}

export interface UserDictionaryStore {
  en: string[];
  bn: string[];
  banglish: BanglishDictEntry[];
}

export interface WordCandidate {
  word: string;
  lang: UserDictLang;
}

export const USER_DICTIONARY_STORAGE_KEY = 'talgol_user_dictionary_v1';
export const MAX_USER_DICTIONARY_WORDS_PER_LANG = 2000;

const EDGE_PUNCTUATION_RE = /^[\s.,!?;:()"'[\]{}।॥—–\-“”‘’/\\|<>~`@#$%^&*+=_]+|[\s.,!?;:()"'[\]{}।॥—–\-“”‘’/\\|<>~`@#$%^&*+=_]+$/g;
const BENGALI_LETTER_RE = /[\u0985-\u09B9\u09CE\u09DC-\u09DF]/;
const ENGLISH_LETTER_RE = /[A-Za-z]/;
const PURE_DIGITS_RE = /^[0-9\u09E6-\u09EF.,+-]+$/;
const URL_OR_EMAIL_RE = /(?:https?:\/\/|www\.|@|\.[a-z]{2,}\/)/i;

export function normalizeBengaliDictWord(word: string): string {
  return word
    .replace(/\u09AF\u09BC/g, '\u09DF') // য + ় -> য়
    .replace(/\u09A1\u09BC/g, '\u09DC') // ড + ় -> ড়
    .replace(/\u09A2\u09BC/g, '\u09DD'); // ঢ + ় -> ঢ়
}

export function normalizeDictLookupKey(word: string, lang: UserDictLang): string {
  const trimmed = word.trim();
  if (!trimmed) return '';
  return lang === 'en' ? trimmed.toLowerCase() : normalizeBengaliDictWord(trimmed);
}

export function detectWordDictionaryLang(
  word: string,
  fallbackLang: UserDictLang
): UserDictLang | null {
  if (BENGALI_LETTER_RE.test(word)) return 'bn';
  if (ENGLISH_LETTER_RE.test(word)) return 'en';
  return fallbackLang === 'bn' && /[\u0980-\u09FF]/.test(word) ? 'bn' : null;
}

/**
 * Validates and cleans a candidate word before checking/saving to the user dictionary.
 * Returns null for short fragments, pure numbers, punctuation, URLs, or emails.
 */
export function sanitizeDictionaryCandidate(
  rawWord: string,
  fallbackLang: UserDictLang
): WordCandidate | null {
  const stripped = (rawWord || '').replace(EDGE_PUNCTUATION_RE, '').trim();
  if (!stripped) return null;
  if (Array.from(stripped).length < 2) return null;
  if (PURE_DIGITS_RE.test(stripped)) return null;
  if (URL_OR_EMAIL_RE.test(stripped)) return null;
  if (/\s/.test(stripped)) return null;

  const lang = detectWordDictionaryLang(stripped, fallbackLang);
  if (!lang) return null;

  const word = lang === 'bn' ? normalizeBengaliDictWord(stripped) : stripped;
  return { word, lang };
}

/**
 * Extracts the trailing word right before cursor when Spacebar is pressed.
 * Returns null if cursor is immediately after whitespace or ineligible text.
 */
export function extractTrailingWordCandidate(
  beforeText: string,
  fallbackLang: UserDictLang
): WordCandidate | null {
  if (!beforeText) return null;
  // Do not prompt when pressing Spacebar multiple times in a row
  if (/[\s\n\r\t]$/.test(beforeText)) return null;
  const match = beforeText.match(/([^\s\n\r\t]+)$/);
  if (!match) return null;
  return sanitizeDictionaryCandidate(match[1], fallbackLang);
}

export function createEmptyUserDictionary(): UserDictionaryStore {
  return { en: [], bn: [], banglish: [] };
}

export function sanitizeBanglishEntry(
  rawBanglish: string,
  rawBangla: string
): BanglishDictEntry | null {
  const banglish = (rawBanglish || '')
    .trim()
    .replace(EDGE_PUNCTUATION_RE, '')
    .toLowerCase();
  const bangla = normalizeBengaliDictWord((rawBangla || '').trim());
  if (!banglish || !bangla) return null;
  if (!/^[a-z]{1,}$/i.test(banglish)) return null;
  if (/\s/.test(banglish)) return null;
  return { banglish, bangla };
}

export function expandBanglishEntries(
  rawBanglish: string,
  rawBangla: string
): BanglishDictEntry[] {
  const banglish = (rawBanglish || '')
    .trim()
    .replace(EDGE_PUNCTUATION_RE, '')
    .toLowerCase();
  if (!banglish || !/^[a-z]{1,}$/i.test(banglish) || /\s/.test(banglish)) {
    return [];
  }
  const parts = (rawBangla || '').split(/[,،|]+/);
  const out: BanglishDictEntry[] = [];
  const seen = new Set<string>();
  for (const part of parts) {
    const bangla = normalizeBengaliDictWord(part.trim());
    if (!bangla || seen.has(bangla)) continue;
    seen.add(bangla);
    out.push({ banglish, bangla });
  }
  return out;
}

export function parseBulkDictionaryInput(
  rawText: string,
  mode: 'bn' | 'en' | 'banglish'
): { words: string[]; banglishEntries: BanglishDictEntry[] } {
  const lines = (rawText || '').split(/\r?\n/);
  if (mode === 'banglish') {
    const banglishEntries: BanglishDictEntry[] = [];
    const seen = new Set<string>();
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed) continue;
      const eqIdx = trimmed.indexOf('=');
      if (eqIdx <= 0) continue;
      const left = trimmed.slice(0, eqIdx).trim();
      const right = trimmed.slice(eqIdx + 1).trim();
      for (const entry of expandBanglishEntries(left, right)) {
        const key = `${entry.banglish}::${entry.bangla}`;
        if (seen.has(key)) continue;
        seen.add(key);
        banglishEntries.push(entry);
      }
    }
    return { words: [], banglishEntries };
  }
  const words: string[] = [];
  const seen = new Set<string>();
  for (const line of lines) {
    const clean = sanitizeDictionaryCandidate(line.trim(), mode);
    if (!clean || clean.lang !== mode) continue;
    const key = normalizeDictLookupKey(clean.word, mode);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    words.push(clean.word);
  }
  return { words, banglishEntries: [] };
}

export function extractTrailingBanglishWord(beforeText: string): string | null {
  if (!beforeText) return null;
  if (/[\s\n\r\t]$/.test(beforeText)) return null;
  const tokenMatch = beforeText.match(/([^\s\n\r\t]+)$/);
  if (!tokenMatch) return null;
  const token = tokenMatch[1];
  if (URL_OR_EMAIL_RE.test(token)) return null;
  const m = token.match(/([a-zA-Z]+)$/);
  if (!m || !m[1] || m[1].length < 2) return null;
  return m[1].toLowerCase();
}

export function loadUserDictionaryFromStorage(): UserDictionaryStore {
  if (typeof window === 'undefined' || !window.localStorage) {
    return createEmptyUserDictionary();
  }
  try {
    const raw = window.localStorage.getItem(USER_DICTIONARY_STORAGE_KEY);
    if (!raw) return createEmptyUserDictionary();
    const parsed = JSON.parse(raw) as Partial<UserDictionaryStore> | null;
    if (!parsed || typeof parsed !== 'object') return createEmptyUserDictionary();
    const sanitizeList = (list: unknown, lang: UserDictLang): string[] => {
      if (!Array.isArray(list)) return [];
      const seen = new Set<string>();
      const out: string[] = [];
      for (const item of list) {
        if (typeof item !== 'string') continue;
        const clean = sanitizeDictionaryCandidate(item, lang);
        if (!clean || clean.lang !== lang) continue;
        const key = normalizeDictLookupKey(clean.word, lang);
        if (!key || seen.has(key)) continue;
        seen.add(key);
        out.push(clean.word);
        if (out.length >= MAX_USER_DICTIONARY_WORDS_PER_LANG) break;
      }
      return out;
    };
    const sanitizeBanglishList = (list: unknown): BanglishDictEntry[] => {
      if (!Array.isArray(list)) return [];
      const seen = new Set<string>();
      const out: BanglishDictEntry[] = [];
      for (const item of list) {
        if (!item || typeof item !== 'object') continue;
        const rec = item as Partial<BanglishDictEntry>;
        if (typeof rec.banglish !== 'string' || typeof rec.bangla !== 'string') continue;
        const expanded = expandBanglishEntries(rec.banglish, rec.bangla);
        for (const clean of expanded) {
          const pairKey = `${clean.banglish}::${clean.bangla}`;
          if (seen.has(pairKey)) continue;
          seen.add(pairKey);
          out.push(clean);
          if (out.length >= MAX_USER_DICTIONARY_WORDS_PER_LANG) break;
        }
        if (out.length >= MAX_USER_DICTIONARY_WORDS_PER_LANG) break;
      }
      return out;
    };
    return {
      en: sanitizeList(parsed.en, 'en'),
      bn: sanitizeList(parsed.bn, 'bn'),
      banglish: sanitizeBanglishList(parsed.banglish),
    };
  } catch {
    return createEmptyUserDictionary();
  }
}

export function saveUserDictionaryToStorage(store: UserDictionaryStore): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(USER_DICTIONARY_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // ignore storage quota errors
  }
}

export function insertWordIntoStore(
  store: UserDictionaryStore,
  lang: UserDictLang,
  rawWord: string
): { nextStore: UserDictionaryStore; added: boolean; word: string | null } {
  const clean = sanitizeDictionaryCandidate(rawWord, lang);
  if (!clean || clean.lang !== lang) {
    return { nextStore: store, added: false, word: null };
  }
  const key = normalizeDictLookupKey(clean.word, lang);
  const existing = store[lang];
  const alreadyExists = existing.some((w) => normalizeDictLookupKey(w, lang) === key);
  if (alreadyExists) {
    return { nextStore: store, added: false, word: clean.word };
  }
  const nextList = [clean.word, ...existing].slice(0, MAX_USER_DICTIONARY_WORDS_PER_LANG);
  return {
    nextStore: {
      ...store,
      [lang]: nextList,
    },
    added: true,
    word: clean.word,
  };
}

export function insertBanglishEntryIntoStore(
  store: UserDictionaryStore,
  rawBanglish: string,
  rawBangla: string
): { nextStore: UserDictionaryStore; added: boolean; entry: BanglishDictEntry | null } {
  const clean = sanitizeBanglishEntry(rawBanglish, rawBangla);
  if (!clean) {
    return { nextStore: store, added: false, entry: null };
  }
  const existing = store.banglish ?? [];
  const exactPair = existing.find(
    (item) => item.banglish === clean.banglish && item.bangla === clean.bangla
  );
  if (exactPair) {
    return { nextStore: store, added: false, entry: exactPair };
  }
  // Keep all distinct Bangla words mapped to the same Banglish key
  const nextList = [clean, ...existing].slice(0, MAX_USER_DICTIONARY_WORDS_PER_LANG);
  return {
    nextStore: { ...store, banglish: nextList },
    added: true,
    entry: clean,
  };
}

export function filterUserBanglishSuggestions(
  entries: BanglishDictEntry[],
  typedRaw: string
): string[] {
  const q = (typedRaw || '').trim().toLowerCase();
  if (!q) return [];
  const exact: string[] = [];
  const prefix: string[] = [];
  const seen = new Set<string>();
  for (const item of entries) {
    const key = item.banglish.toLowerCase();
    if (key === q && !seen.has(item.bangla)) {
      seen.add(item.bangla);
      exact.push(item.bangla);
    }
  }
  for (const item of entries) {
    const key = item.banglish.toLowerCase();
    if (key !== q && key.startsWith(q) && !seen.has(item.bangla)) {
      seen.add(item.bangla);
      prefix.push(item.bangla);
    }
  }
  return [...exact, ...prefix];
}

export function filterUserDictionarySuggestions(
  words: string[],
  lang: UserDictLang,
  typedWord: string
): string[] {
  const trimmed = typedWord.trim();
  if (!trimmed) return [];
  const q = normalizeDictLookupKey(trimmed, lang);
  if (!q) return [];
  const exact: string[] = [];
  const prefix: string[] = [];
  for (const word of words) {
    const k = normalizeDictLookupKey(word, lang);
    if (k === q) {
      exact.push(word);
    } else if (k.startsWith(q)) {
      prefix.push(word);
    }
  }
  return [...exact, ...prefix];
}
