import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  getBanglishQuickSuggestions,
  normalizeBanglishKey,
  transliterateBanglishToBengali,
} from './banglishTransliterator';

describe('banglishTransliterator', () => {
  it('returns curated Bengali words for common Banglish inputs', () => {
    assert.ok(getBanglishQuickSuggestions('ami').includes('আমি'));
    assert.ok(getBanglishQuickSuggestions('bangla').includes('বাংলা'));
    assert.ok(getBanglishQuickSuggestions('bangladesh').includes('বাংলাদেশ'));
    assert.ok(getBanglishQuickSuggestions('tomra').includes('তোমরা'));
    assert.ok(getBanglishQuickSuggestions('tomader').includes('তোমাদের'));
    assert.ok(getBanglishQuickSuggestions('biddut').includes('বিদ্যুৎ'));
    assert.ok(getBanglishQuickSuggestions('valobasha').includes('ভালোবাসা'));
  });

  it('transliterates unseen phonetic strings into Bengali script', () => {
    const out = transliterateBanglishToBengali('kotha');
    assert.ok(/[\u0980-\u09FF]/.test(out));
    const suggestions = getBanglishQuickSuggestions('bangl');
    assert.ok(suggestions.includes('বাংলা'));
  });

  it('normalizes alternate Banglish spellings consistently', () => {
    assert.equal(normalizeBanglishKey('bhalo'), normalizeBanglishKey('valo'));
    assert.equal(normalizeBanglishKey('shomoy'), normalizeBanglishKey('somoy'));
    assert.equal(normalizeBanglishKey('phool'), normalizeBanglishKey('ful'));
  });
});
