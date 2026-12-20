import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { DEFAULT_LAYOUTS } from '../data/defaultData';
import type { KeyboardLayout } from '../types/keyboard';
import {
  getNextLanguageLayout,
  getSwitchableLanguageLayouts,
  isMainLanguageLayout,
  isOtherSpacebarSwipeMode,
  resolvePreferredMainLayoutId,
  resolveSpacebarSwipeAction,
  spacebarActionToLongPressAction,
  switchWithinLayoutCategory,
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

  it('switches only within the same category (Bengali Avrolink <-> Dohati) and saves as default', () => {
    const avrolink: KeyboardLayout = {
      id: 'layout-bn-avrolink',
      name: 'Avrolink',
      category: 'custom',
      languageTag: 'bn',
      rows: [],
    };
    const dohati: KeyboardLayout = {
      id: 'layout-bn-dohati',
      name: 'Dohati',
      category: 'custom',
      languageTag: 'bn',
      rows: [],
    };
    const englishAlt: KeyboardLayout = {
      id: 'layout-en-dvorak',
      name: 'English Dvorak',
      category: 'custom',
      languageTag: 'en',
      rows: [],
    };
    const layouts = [avrolink, dohati, ...DEFAULT_LAYOUTS.filter((l) => l.id !== 'layout-bn-talgol'), englishAlt];
    const defaults = { main: 'layout-bn-avrolink', english: 'layout-en-qwerty' };

    const res1 = switchWithinLayoutCategory(layouts, 'layout-bn-avrolink', defaults);
    assert.ok(res1);
    assert.equal(res1.nextLayout.id, 'layout-bn-dohati');
    assert.equal(res1.updatedDefaultLayouts.main, 'layout-bn-dohati');
    assert.equal(res1.updatedDefaultLayouts.english, 'layout-en-qwerty');

    const res2 = switchWithinLayoutCategory(layouts, 'layout-bn-dohati', res1.updatedDefaultLayouts);
    assert.ok(res2);
    assert.equal(res2.nextLayout.id, 'layout-bn-avrolink');
    assert.equal(res2.updatedDefaultLayouts.main, 'layout-bn-avrolink');

    // English category switches only within English layouts
    const enRes = switchWithinLayoutCategory(layouts, 'layout-en-qwerty', defaults);
    assert.ok(enRes);
    assert.equal(enRes.nextLayout.id, 'layout-en-dvorak');
    assert.equal(enRes.updatedDefaultLayouts.english, 'layout-en-dvorak');
    assert.equal(enRes.updatedDefaultLayouts.main, 'layout-bn-avrolink');

    // Single-layout category returns null
    const singleRes = switchWithinLayoutCategory(DEFAULT_LAYOUTS, 'layout-bn-talgol', {
      main: 'layout-bn-talgol',
      english: 'layout-en-qwerty',
    });
    assert.equal(singleRes, null);
  });

  it('resolves independent left/right spacebar swipe actions for short and long press', () => {
    const settings = {
      spacebarSwipeAction: 'cursor' as const,
      spacebarSwipeLeftAction: 'change_language' as const,
      spacebarSwipeRightAction: 'cursor' as const,
      spacebarLongPressSwipeAction: 'change_language' as const,
      spacebarLongPressSwipeLeftAction: 'cursor' as const,
      spacebarLongPressSwipeRightAction: 'change_language' as const,
    };

    assert.equal(resolveSpacebarSwipeAction(settings, false, 'left'), 'change_language');
    assert.equal(resolveSpacebarSwipeAction(settings, false, 'right'), 'cursor');
    assert.equal(resolveSpacebarSwipeAction(settings, true, 'left'), 'cursor');
    assert.equal(resolveSpacebarSwipeAction(settings, true, 'right'), 'change_language');

    // Legacy fallback when directional keys are undefined
    assert.equal(
      resolveSpacebarSwipeAction({ spacebarSwipeAction: 'change_language' }, false, 'right'),
      'change_language'
    );
    assert.equal(
      resolveSpacebarSwipeAction({ spacebarLongPressSwipeAction: 'cursor' }, true, 'left'),
      'cursor'
    );

    // Other mode with arbitrary LongPressAction per direction
    assert.equal(isOtherSpacebarSwipeMode('cursor'), false);
    assert.equal(isOtherSpacebarSwipeMode('other'), true);
    assert.equal(isOtherSpacebarSwipeMode('change_language'), true);
    assert.equal(spacebarActionToLongPressAction('cursor'), 'None');
    assert.equal(spacebarActionToLongPressAction('change_language'), 'SWITCH_NEXT_LANG');
    assert.equal(spacebarActionToLongPressAction('Open Clipboard'), 'Open Clipboard');
    assert.equal(
      resolveSpacebarSwipeAction(
        {
          spacebarSwipeAction: 'other',
          spacebarSwipeLeftAction: 'Undo',
          spacebarSwipeRightAction: 'Redo',
        },
        false,
        'left'
      ),
      'Undo'
    );
    assert.equal(
      resolveSpacebarSwipeAction(
        {
          spacebarLongPressSwipeAction: 'other',
          spacebarLongPressSwipeRightAction: 'Open emoji',
        },
        true,
        'right'
      ),
      'Open emoji'
    );
  });
});

import {
  isBengaliIndicatorLayout,
  LAYOUT_INDICATOR_COLOR_PALETTE,
  reorderLayoutsByIds,
  resolveLayoutIndicatorColor,
} from './languageLayoutSwitch';

describe('Bengali layout indicator & layout picker reordering', () => {
  it('identifies Bengali layouts and resolves configured or fallback colors', () => {
    const layouts = [
      { id: 'bn-1', languageTag: 'bn' as const },
      { id: 'en-1', languageTag: 'en' as const },
      { id: 'bn-2', languageTag: 'bn' as const },
      { id: 'uni-1', languageTag: 'universal' as const },
    ];
    assert.equal(isBengaliIndicatorLayout(layouts[0]), true);
    assert.equal(isBengaliIndicatorLayout(layouts[1]), false);
    assert.equal(isBengaliIndicatorLayout(layouts[3]), false);

    assert.equal(
      resolveLayoutIndicatorColor(layouts[0], { 'bn-1': '#ff0055' }, layouts),
      '#ff0055'
    );
    assert.equal(
      resolveLayoutIndicatorColor(layouts[2], {}, layouts),
      LAYOUT_INDICATOR_COLOR_PALETTE[1].hex
    );
  });

  it('reorders layouts cleanly when dragging by id', () => {
    const items = [{ id: 'a' }, { id: 'b' }, { id: 'c' }, { id: 'd' }];
    assert.deepEqual(
      reorderLayoutsByIds(items, 'c', 'a').map((x) => x.id),
      ['c', 'a', 'b', 'd']
    );
    assert.deepEqual(
      reorderLayoutsByIds(items, 'a', 'd').map((x) => x.id),
      ['b', 'c', 'd', 'a']
    );
    assert.deepEqual(
      reorderLayoutsByIds(items, 'b', 'missing').map((x) => x.id),
      ['a', 'b', 'c', 'd']
    );
  });
});


