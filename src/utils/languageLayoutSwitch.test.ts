import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { DEFAULT_LAYOUTS } from '../data/defaultData';
import type { KeyboardLayout } from '../types/keyboard';
import {
  getNextLanguageLayout,
  getSwitchableLanguageLayouts,
  isMainLanguageLayout,
  resolvePreferredMainLayoutId,
} from './languageLayoutSwitch';

describe('languageLayoutSwitch', () => {
  it('recognizes Bengali and English as main language layouts and excludes macro and utility layouts', () => {
    const bn = DEFAULT_LAYOUTS.find((l) => l.id === 'layout-bn-talgol');
    const en = DEFAULT_LAYOUTS.find((l) => l.id === 'layout-en-qwerty');
    const macro = DEFAULT_LAYOUTS.find((l) => l.id === 'layout-macro-default');
    const symbol = DEFAULT_LAYOUTS.find((l) => l.category === 'symbol');
    const numpad = DEFAULT_LAYOUTS.find((l) => l.category === 'numpad');

    assert.equal(isMainLanguageLayout(bn), true);
    assert.equal(isMainLanguageLayout(en), true);
    assert.equal(isMainLanguageLayout(macro), false);
    assert.equal(isMainLanguageLayout(symbol), false);
    assert.equal(isMainLanguageLayout(numpad), false);
    assert.equal(isMainLanguageLayout(null), false);
  });

  it('excludes macro-like custom layouts from switchable language layouts', () => {
    const switchable = getSwitchableLanguageLayouts(DEFAULT_LAYOUTS);
    const ids = switchable.map((l) => l.id);
    assert.equal(ids.includes('layout-bn-talgol'), true);
    assert.equal(ids.includes('layout-en-qwerty'), true);
    assert.equal(ids.includes('layout-macro-default'), false);
  });

  it('cycles directly between Bengali and English without landing on Macro & Snippets Pad', () => {
    const first = getNextLanguageLayout(DEFAULT_LAYOUTS, 'layout-bn-talgol');
    assert.equal(first?.id, 'layout-en-qwerty');

    const second = getNextLanguageLayout(DEFAULT_LAYOUTS, first!.id);
    assert.equal(second?.id, 'layout-bn-talgol');
  });

  it('returns to saved English layout when leaving a utility or macro layout', () => {
    const symbol = DEFAULT_LAYOUTS.find((l) => l.category === 'symbol')!;
    const fromSymbol = getNextLanguageLayout(DEFAULT_LAYOUTS, symbol.id, {
      savedLastLangId: 'layout-en-qwerty',
      preferredDefaultMainId: 'layout-bn-talgol',
    });
    assert.equal(fromSymbol?.id, 'layout-en-qwerty');

    const fromMacro = getNextLanguageLayout(DEFAULT_LAYOUTS, 'layout-macro-default', {
      savedLastLangId: 'layout-en-qwerty',
      preferredDefaultMainId: 'layout-bn-talgol',
    });
    assert.equal(fromMacro?.id, 'layout-en-qwerty');
  });

  it('keeps saved English layout ID when valid and falls back to defaultMainId when invalid', () => {
    assert.equal(
      resolvePreferredMainLayoutId(DEFAULT_LAYOUTS, 'layout-en-qwerty', 'layout-bn-talgol'),
      'layout-en-qwerty'
    );
    assert.equal(
      resolvePreferredMainLayoutId(DEFAULT_LAYOUTS, 'layout-macro-default', 'layout-bn-talgol'),
      'layout-bn-talgol'
    );
    assert.equal(
      resolvePreferredMainLayoutId(DEFAULT_LAYOUTS, 'deleted-layout-id', 'layout-bn-talgol'),
      'layout-bn-talgol'
    );
    assert.equal(
      resolvePreferredMainLayoutId(DEFAULT_LAYOUTS, null, 'layout-bn-talgol'),
      'layout-bn-talgol'
    );
  });

  it('supports custom user-added language layouts when cycling', () => {
    const extra: KeyboardLayout = {
      id: 'layout-custom-hi',
      name: 'Hindi Custom',
      category: 'custom',
      rows: [],
    };
    const layouts = [...DEFAULT_LAYOUTS, extra];
    assert.equal(isMainLanguageLayout(extra), true);
    assert.equal(getNextLanguageLayout(layouts, 'layout-bn-talgol')?.id, 'layout-en-qwerty');
    assert.equal(getNextLanguageLayout(layouts, 'layout-en-qwerty')?.id, 'layout-custom-hi');
    assert.equal(getNextLanguageLayout(layouts, 'layout-custom-hi')?.id, 'layout-bn-talgol');
  });
});
