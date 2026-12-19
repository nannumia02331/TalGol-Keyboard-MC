import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildSpacebarWordMelody,
  DEFAULT_SPACEBAR_MELODY_CONFIG,
  extractTrailingTypedWordForMelody,
  mergeSpacebarMelodyConfig,
  PENTATONIC_FREQS,
} from './spacebarMelody';

describe('spacebarMelody', () => {
  it('generates exactly one musical note per typed character/key', () => {
    const enNotes = buildSpacebarWordMelody('hello', 75);
    assert.equal(enNotes.length, 5);
    assert.equal(enNotes[enNotes.length - 1].isFinal, true);
    assert.equal(enNotes[0].delayMs, 0);
    assert.equal(enNotes[4].delayMs, 300);

    const bnNotes = buildSpacebarWordMelody('বাংলা', 80);
    assert.equal(bnNotes.length, 5);
    for (const note of bnNotes) {
      assert.ok(PENTATONIC_FREQS.includes(note.freq));
    }
  });

  it('produces distinct signature melodies for different words', () => {
    const a = buildSpacebarWordMelody('hello').map((n) => n.freq);
    const b = buildSpacebarWordMelody('world').map((n) => n.freq);
    assert.notDeepEqual(a, b);
  });

  it('caps extremely long words safely at maxNotes', () => {
    const longWord = 'a'.repeat(40);
    const notes = buildSpacebarWordMelody(longWord, 60, 24);
    assert.equal(notes.length, 24);
    assert.equal(notes[notes.length - 1].isFinal, true);
  });

  it('extracts trailing word accurately for English and Bengali', () => {
    assert.equal(extractTrailingTypedWordForMelody('hello world'), 'world');
    assert.equal(extractTrailingTypedWordForMelody('আমি বাংলা'), 'বাংলা');
    assert.equal(extractTrailingTypedWordForMelody('   '), '');
  });

  it('clamps config values safely inside mergeSpacebarMelodyConfig', () => {
    const merged = mergeSpacebarMelodyConfig({
      enabled: true,
      style: 'kalimba',
      tempoMs: 10,
      volume: 150,
    });
    assert.equal(merged.enabled, true);
    assert.equal(merged.style, 'kalimba');
    assert.equal(merged.tempoMs, 45);
    assert.equal(merged.volume, 100);
    assert.equal(DEFAULT_SPACEBAR_MELODY_CONFIG.enabled, false);
  });
});
