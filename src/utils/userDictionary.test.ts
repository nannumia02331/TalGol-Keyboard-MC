import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  createEmptyUserDictionary,
  expandBanglishEntries,
  extractTrailingBanglishWord,
  extractTrailingWordCandidate,
  filterUserBanglishSuggestions,
  filterUserDictionarySuggestions,
  insertBanglishEntryIntoStore,
  insertWordIntoStore,
  normalizeDictLookupKey,
  parseBulkDictionaryInput,
  sanitizeBanglishEntry,
  sanitizeDictionaryCandidate,
} from './userDictionary';

describe('userDictionary', () => {
  it('extracts eligible English and Bengali words right before cursor', () => {
    assert.deepEqual(extractTrailingWordCandidate('Hello TalGolX', 'en'), {
      word: 'TalGolX',
      lang: 'en',
    });
    assert.deepEqual(extractTrailingWordCandidate('আমি তলগোলএক্স', 'bn'), {
      word: 'তলগোলএক্স',
      lang: 'bn',
    });
    // Cross-script detection: English word typed while Bengali layout is active
    assert.deepEqual(extractTrailingWordCandidate('আমি Zorpix', 'bn'), {
      word: 'Zorpix',
      lang: 'en',
    });
  });

  it('ignores double spaces, single characters, digits, punctuation, and URLs', () => {
    assert.equal(extractTrailingWordCandidate('hello ', 'en'), null);
    assert.equal(extractTrailingWordCandidate('a', 'en'), null);
    assert.equal(extractTrailingWordCandidate('ক', 'bn'), null);
    assert.equal(extractTrailingWordCandidate('12345', 'en'), null);
    assert.equal(extractTrailingWordCandidate('১২৩৪৫', 'bn'), null);
    assert.equal(extractTrailingWordCandidate('!!!', 'en'), null);
    assert.equal(extractTrailingWordCandidate('user@example.com', 'en'), null);
    assert.equal(extractTrailingWordCandidate('https://example.com', 'en'), null);
  });

  it('strips edge punctuation while preserving Bengali precomposed normalization', () => {
    const cleanEn = sanitizeDictionaryCandidate('"Quixotic!"', 'en');
    assert.deepEqual(cleanEn, { word: 'Quixotic', lang: 'en' });

    const cleanBn = sanitizeDictionaryCandidate('“ময়ূর।”', 'bn');
    assert.deepEqual(cleanBn, { word: 'ম\u09DFূর', lang: 'bn' });
    assert.equal(
      normalizeDictLookupKey('ম\u09AF\u09BCূর', 'bn'),
      normalizeDictLookupKey('ম\u09DFূর', 'bn')
    );
  });

  it('inserts words deduplicating case-insensitively for English and normalized for Bengali', () => {
    let store = createEmptyUserDictionary();
    const r1 = insertWordIntoStore(store, 'en', 'Zorpix');
    assert.equal(r1.added, true);
    store = r1.nextStore;

    const r2 = insertWordIntoStore(store, 'en', 'zorpix');
    assert.equal(r2.added, false);
    assert.equal(store.en.length, 1);

    const r3 = insertWordIntoStore(store, 'bn', 'ক\u09AF\u09BCরা');
    assert.equal(r3.added, true);
    store = r3.nextStore;
    const r4 = insertWordIntoStore(store, 'bn', 'ক\u09DFরা');
    assert.equal(r4.added, false);
    assert.equal(store.bn.length, 1);
  });

  it('matches exact and prefix user-dictionary suggestions with exact match first', () => {
    const words = ['talgolx', 'talgolstudio', 'banana'];
    assert.deepEqual(filterUserDictionarySuggestions(words, 'en', 'talgol'), [
      'talgolx',
      'talgolstudio',
    ]);
    assert.deepEqual(filterUserDictionarySuggestions(words, 'en', 'talgolstudio'), [
      'talgolstudio',
    ]);
    assert.deepEqual(filterUserDictionarySuggestions(['তলগোলএক্স', 'বাংলা'], 'bn', 'তলগো'), [
      'তলগোলএক্স',
    ]);
  });

  it('validates, inserts, updates, and filters Banglish EN->BN entries', () => {
    assert.deepEqual(sanitizeBanglishEntry('  Kokhonoi! ', 'কখনোই'), {
      banglish: 'kokhonoi',
      bangla: 'কখনোই',
    });
    assert.equal(sanitizeBanglishEntry('123', '১২৩'), null);
    assert.equal(extractTrailingBanglishWord('ami kokhonoi'), 'kokhonoi');
    assert.equal(extractTrailingBanglishWord('hello '), null);

    let store = createEmptyUserDictionary();
    const a1 = insertBanglishEntryIntoStore(store, 'kokhonoi', 'কখনোই');
    assert.equal(a1.added, true);
    store = a1.nextStore;

    // Identical entry is deduplicated
    const a2 = insertBanglishEntryIntoStore(store, 'Kokhonoi', 'কখনোই');
    assert.equal(a2.added, false);
    assert.equal(store.banglish.length, 1);

    // Same Banglish key with a different Bangla word keeps BOTH entries
    const a3 = insertBanglishEntryIntoStore(store, 'kokhonoi', 'কখনই');
    assert.equal(a3.added, true);
    store = a3.nextStore;
    assert.equal(store.banglish.length, 2);
    assert.deepEqual(filterUserBanglishSuggestions(store.banglish, 'kokhonoi'), [
      'কখনই',
      'কখনোই',
    ]);

    const a4 = insertBanglishEntryIntoStore(store, 'kokhon', 'কখন');
    store = a4.nextStore;
    assert.deepEqual(filterUserBanglishSuggestions(store.banglish, 'kokhon'), [
      'কখন',
      'কখনই',
      'কখনোই',
    ]);

    // Multiple Bangla mappings for "namta" both appear in suggestions
    let namtaStore = createEmptyUserDictionary();
    namtaStore = insertBanglishEntryIntoStore(namtaStore, 'namta', 'নামটা').nextStore;
    namtaStore = insertBanglishEntryIntoStore(namtaStore, 'namta', 'নামতা').nextStore;
    assert.equal(namtaStore.banglish.length, 2);
    assert.deepEqual(filterUserBanglishSuggestions(namtaStore.banglish, 'namta'), [
      'নামতা',
      'নামটা',
    ]);
  });

  it('expands comma-separated Banglish entries and parses bulk dictionary lines', () => {
    assert.deepEqual(expandBanglishEntries('namta', 'নামতা, নামটা'), [
      { banglish: 'namta', bangla: 'নামতা' },
      { banglish: 'namta', bangla: 'নামটা' },
    ]);
    assert.deepEqual(parseBulkDictionaryInput('namta=নামতা,নামটা\nami=আমি\nbadline', 'banglish'), {
      words: [],
      banglishEntries: [
        { banglish: 'namta', bangla: 'নামতা' },
        { banglish: 'namta', bangla: 'নামটা' },
        { banglish: 'ami', bangla: 'আমি' },
      ],
    });
    assert.deepEqual(parseBulkDictionaryInput('বাংলা\nকলম\n123\n', 'bn'), {
      words: ['বাংলা', 'কলম'],
      banglishEntries: [],
    });
    assert.deepEqual(parseBulkDictionaryInput('hello\nworld\n', 'en'), {
      words: ['hello', 'world'],
      banglishEntries: [],
    });
  });
});
