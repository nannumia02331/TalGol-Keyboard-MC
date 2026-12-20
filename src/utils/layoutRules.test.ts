import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  applyLayoutKeyModifyingRules,
  applyLayoutReplacingModule,
  countReplacingModuleRules,
  parseKeyModifyingRules,
  parseReplacementPairs,
} from './layoutRules';

describe('layoutRules', () => {
  it('parses and applies Key Modifying Rules like এ+এ=ঐ and ও+ও=ঔ', () => {
    const raw = 'এ+এ=ঐ\nও+ও=ঔ\n# comment\n';
    const parsed = parseKeyModifyingRules(raw);
    assert.equal(parsed.length, 2);

    const res1 = applyLayoutKeyModifyingRules('এএ', 2, raw);
    assert.equal(res1.changed, true);
    assert.equal(res1.text, 'ঐ');
    assert.equal(res1.cursor, 1);

    const res2 = applyLayoutKeyModifyingRules('ওও', 2, raw);
    assert.equal(res2.changed, true);
    assert.equal(res2.text, 'ঔ');
    assert.equal(res2.cursor, 1);

    const resNoMatch = applyLayoutKeyModifyingRules('এক', 2, raw);
    assert.equal(resNoMatch.changed, false);
    assert.equal(resNoMatch.text, 'এক');
  });

  it('parses replacement pairs and counts all 4 Replacing Module conditions', () => {
    const mod = {
      bounded: 'বিদদুত=বিদ্যুৎ\nতমরা=তোমরা',
      before: 'তমাদের=তোমাদের',
      after: 'কিন্ত=কিন্তু',
      instant: 'ববাংলা=বাংলা',
    };
    assert.equal(parseReplacementPairs(mod.bounded).length, 2);
    assert.equal(countReplacingModuleRules(mod), 5);
  });

  it('applies bounded condition only when surrounded by space/punctuation or start/end', () => {
    const mod = { bounded: 'তমরা=তোমরা' };
    const matched = applyLayoutReplacingModule('আমি তমরা ', 9, mod, ' ');
    assert.equal(matched.changed, true);
    assert.equal(matched.text, 'আমি তোমরা ');

    const notPreceded = applyLayoutReplacingModule('কতমরা ', 6, mod, ' ');
    assert.equal(notPreceded.changed, false);
    assert.equal(notPreceded.text, 'কতমরা ');

    const noTrailing = applyLayoutReplacingModule('আমি তমরা', 8, mod, 'া');
    assert.equal(noTrailing.changed, false);
  });

  it('applies before, after, and instant conditions accurately', () => {
    const beforeMod = { before: 'তমাদের=তোমাদের' };
    const b1 = applyLayoutReplacingModule('তমাদের', 6, beforeMod, 'র');
    assert.equal(b1.text, 'তোমাদের');
    const b2 = applyLayoutReplacingModule('কতমাদের', 7, beforeMod, 'র');
    assert.equal(b2.changed, false);

    const afterMod = { after: 'বিদদুত=বিদ্যুৎ' };
    const a1 = applyLayoutReplacingModule('প্রবিদদুত ', 10, afterMod, ' ');
    assert.equal(a1.text, 'প্রবিদ্যুৎ ');
    const a2 = applyLayoutReplacingModule('প্রবিদদুত', 9, afterMod, 'ত');
    assert.equal(a2.changed, false);

    const instantMod = { instant: 'বদত=বিদ্যুৎ' };
    const i1 = applyLayoutReplacingModule('আমিবদত', 6, instantMod, 'ত');
    assert.equal(i1.changed, true);
    assert.equal(i1.text, 'আমিবিদ্যুৎ');
  });
});
