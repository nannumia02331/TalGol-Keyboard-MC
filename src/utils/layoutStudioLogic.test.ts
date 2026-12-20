import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_TALGOL_STATE } from '../data/defaultData';
import {
  applyDefaultLayoutAssignment,
  applyLayoutTypeToLayout,
  createSaveAsLayout,
  DEFAULT_LAYOUT_TYPE_OPTIONS,
  deleteExistingLayout,
  formatSetDefaultMessage,
  getAssignedDefaultTypeIdsForLayout,
  ICON_STYLE_DEFAULT_LAYOUT_ORDER,
  overwriteExistingLayout,
  parseImportedLayoutsJson,
  resolveAssignedDefaultLayout,
  resolveLayoutTypeOption,
  resolveMultiTapBaseOutput,
  UNIQUE_LAYOUT_NAME_WARNING,
  validateUniqueLayoutName,
} from './layoutStudioLogic';
import { mergeWithDefaults } from './storage';

describe('Layout Editor Studio Logic', () => {
  it('exposes the exact 12 default layout type options in requested order', () => {
    assert.deepEqual(
      DEFAULT_LAYOUT_TYPE_OPTIONS.map((o) => o.label),
      [
        'Bengali',
        'English',
        'Numpad',
        'Numpad2',
        'Symbol',
        'Symbol2',
        'Edit',
        'Edit2',
        'Phone',
        'Layout Switcher',
        'Calculator',
        'Macro',
      ]
    );
  });

  it('resolves and applies all 12 layout types cleanly', () => {
    const base = INITIAL_TALGOL_STATE.layouts[0];
    assert.equal(resolveLayoutTypeOption(base).label, 'Bengali');

    const asPhone = applyLayoutTypeToLayout(base, 'phone');
    assert.equal(resolveLayoutTypeOption(asPhone).label, 'Phone');
    assert.equal(formatSetDefaultMessage(resolveLayoutTypeOption(asPhone)), 'This will be set as default Phone layout.');

    const asEdit2 = applyLayoutTypeToLayout(base, 'edit2');
    assert.equal(resolveLayoutTypeOption(asEdit2).label, 'Edit2');

    const asMacro = applyLayoutTypeToLayout(base, 'macro');
    assert.equal(resolveLayoutTypeOption(asMacro).label, 'Macro');
  });

  it('rejects empty or duplicate layout names with the required warning message', () => {
    const existing = INITIAL_TALGOL_STATE.layouts;
    const emptyRes = validateUniqueLayoutName('   ', existing);
    assert.equal(emptyRes.ok, false);
    if (!emptyRes.ok) {
      assert.equal(emptyRes.error, UNIQUE_LAYOUT_NAME_WARNING);
    }

    const dupRes = validateUniqueLayoutName(existing[0].name.toLowerCase(), existing);
    assert.equal(dupRes.ok, false);
    if (!dupRes.ok) {
      assert.equal(dupRes.error, UNIQUE_LAYOUT_NAME_WARNING);
    }

    const okRes = validateUniqueLayoutName('My Unique Studio Layout', existing);
    assert.deepEqual(okRes, { ok: true, name: 'My Unique Studio Layout' });
  });

  it('overwrites existing layout on Save and appends cloned layout on Save as', () => {
    const base = INITIAL_TALGOL_STATE.layouts;
    const target = base[0];
    const overwritten = overwriteExistingLayout(base, target.id, 'Updated Main Bangla');
    assert.equal(overwritten.length, base.length);
    assert.equal(overwritten[0].name, 'Updated Main Bangla');

    const { layouts: afterSaveAs, created } = createSaveAsLayout(
      overwritten,
      overwritten[0],
      'Bangla Pro Clone',
      'test1'
    );
    assert.equal(afterSaveAs.length, base.length + 1);
    assert.equal(created.name, 'Bangla Pro Clone');
    assert.equal(created.isBuiltIn, false);
    assert.notEqual(created.id, target.id);
  });

  it('deletes an existing layout cleanly and updates active editing & default slots', () => {
    const base = INITIAL_TALGOL_STATE.layouts;
    const defaults = {
      ...INITIAL_TALGOL_STATE.settings.defaultLayouts,
      phone: base[1].id,
    };
    const res = deleteExistingLayout(base, defaults, base[1].id, base[1].id);
    assert.equal(res.deleted, true);
    assert.equal(res.layouts.length, base.length - 1);
    assert.equal(res.nextEditingId, res.layouts[0].id);
    assert.equal(res.nextDefaults.phone, res.layouts[0].id);
  });

  it('assigns default layouts cleanly across all 12 types including synced slots', () => {
    const defaults = INITIAL_TALGOL_STATE.settings.defaultLayouts;
    const { nextDefaults: afterNumpad2 } = applyDefaultLayoutAssignment(
      defaults,
      'custom-num2',
      'numpad2'
    );
    assert.equal(afterNumpad2.numpad2, 'custom-num2');
    assert.equal(afterNumpad2.numpadBengali, 'custom-num2');

    const { nextDefaults: afterSwitcher } = applyDefaultLayoutAssignment(
      afterNumpad2,
      'custom-switcher',
      'layout_switcher'
    );
    assert.equal(afterSwitcher.layoutSwitcher, 'custom-switcher');
    assert.equal(afterSwitcher.themeSwitcher, 'custom-switcher');

    const { nextDefaults: afterSymbol } = applyDefaultLayoutAssignment(
      afterSwitcher,
      'custom-sym',
      'symbol'
    );
    assert.equal(afterSymbol.symbol, 'custom-sym');

    const assigned = getAssignedDefaultTypeIdsForLayout(afterSymbol, 'custom-switcher');
    assert.equal(assigned.map((a) => a.label).includes('Layout Switcher'), true);
  });

  it('parses imported layout JSON cleanly and prepares it to append to existing layouts', () => {
    const sample = INITIAL_TALGOL_STATE.layouts[0];
    const json = JSON.stringify({
      type: 'talgol-layout-studio-backup',
      layout: { ...sample, name: 'Imported Bangla Pearl' },
    });
    const parsed = parseImportedLayoutsJson(json);
    assert.equal(parsed.ok, true);
    if (parsed.ok) {
      assert.equal(parsed.imported.length, 1);
      assert.equal(parsed.imported[0].name, 'Imported Bangla Pearl');
      assert.equal(parsed.imported[0].isBuiltIn, false);
      assert.notEqual(parsed.imported[0].id, sample.id);
    }
  });

  it('lists all 12 icon style default layout entries with exact filter groups and resolves assigned layouts cleanly', () => {
    assert.equal(ICON_STYLE_DEFAULT_LAYOUT_ORDER.length, 12);
    assert.deepEqual(
      ICON_STYLE_DEFAULT_LAYOUT_ORDER.map((m) => m.typeId),
      [
        'bengali',
        'english',
        'numpad',
        'numpad2',
        'symbol',
        'symbol2',
        'edit',
        'edit2',
        'calculator',
        'phone',
        'macro',
        'layout_switcher',
      ]
    );
    const byGroup = (g: string) =>
      ICON_STYLE_DEFAULT_LAYOUT_ORDER.filter((m) => m.filterGroup === g).map((m) => m.typeId);
    assert.deepEqual(byGroup('main'), ['bengali', 'english']);
    assert.deepEqual(byGroup('numeric'), ['numpad', 'numpad2', 'calculator', 'phone']);
    assert.deepEqual(byGroup('symbolic'), ['symbol', 'symbol2']);
    assert.deepEqual(byGroup('utility'), ['edit', 'edit2', 'macro', 'layout_switcher']);

    const resolved = resolveAssignedDefaultLayout(
      INITIAL_TALGOL_STATE.layouts,
      INITIAL_TALGOL_STATE.settings.defaultLayouts,
      'english'
    );
    assert.equal(resolved.option.label, 'English');
    assert.equal(resolved.layout?.id, INITIAL_TALGOL_STATE.settings.defaultLayouts.english);
  });

  it('does not resurrect deleted built-in layouts across mergeWithDefaults', () => {
    const base = INITIAL_TALGOL_STATE.layouts;
    const removed = base[base.length - 1];
    const remaining = base.filter((l) => l.id !== removed.id);
    const merged = mergeWithDefaults({
      layouts: remaining,
      settings: {
        ...INITIAL_TALGOL_STATE.settings,
        deletedLayoutIds: [removed.id],
      },
    });
    assert.equal(merged.layouts.some((l) => l.id === removed.id), false);
    assert.equal(merged.layouts.length, remaining.length);
  });

  it('deleting an assigned default layout updates defaults and permanently removes it from layouts', () => {
    const layouts = INITIAL_TALGOL_STATE.layouts;
    const defaults = INITIAL_TALGOL_STATE.settings.defaultLayouts;
    const targetToDelete = layouts.find((l) => l.id === defaults.macro) || layouts[layouts.length - 1];

    const { layouts: nextLayouts, nextDefaults, deleted } = deleteExistingLayout(
      layouts,
      defaults,
      targetToDelete.id,
      layouts[0].id
    );

    assert.equal(deleted, true);
    assert.equal(nextLayouts.some((l) => l.id === targetToDelete.id), false);
    assert.notEqual(nextDefaults.macro, targetToDelete.id);
    assert.equal(nextDefaults.macro, nextLayouts[0].id);

    const merged = mergeWithDefaults({
      layouts: nextLayouts,
      settings: {
        ...INITIAL_TALGOL_STATE.settings,
        defaultLayouts: nextDefaults,
        deletedLayoutIds: [targetToDelete.id],
      },
    });
    assert.equal(merged.layouts.some((l) => l.id === targetToDelete.id), false);
  });

  it('appends base character when doublePress or triplePress is empty instead of replacing', () => {
    const key = {
      ...INITIAL_TALGOL_STATE.layouts[0].rows[0].keys[0],
      id: 'k-test-repeat',
      singlePress: 'ক',
      doublePress: '',
      triplePress: '',
      shiftOutput: 'খ',
      shiftDoublePress: '',
      shiftTriplePress: '',
    };

    const t1 = resolveMultiTapBaseOutput(key, null, 1000, 500, false);
    assert.equal(t1.output, 'ক');
    assert.equal(t1.replaceCount, 0);
    assert.equal(t1.nextTapCount, 1);

    const t2 = resolveMultiTapBaseOutput(
      key,
      { keyId: key.id, time: 1000, count: 1, insertedLen: 1 },
      1200,
      500,
      false
    );
    assert.equal(t2.output, 'ক');
    assert.equal(t2.replaceCount, 0);
    assert.equal(t2.nextTapCount, 2);

    const t3 = resolveMultiTapBaseOutput(
      key,
      { keyId: key.id, time: 1200, count: 2, insertedLen: 2 },
      1400,
      500,
      false
    );
    assert.equal(t3.output, 'ক');
    assert.equal(t3.replaceCount, 0);
    assert.equal(t3.nextTapCount, 3);

    // Custom triplePress replaces the accumulated previous double-press characters
    const mixedKey = { ...key, triplePress: 'ক্ষ' };
    const t3Custom = resolveMultiTapBaseOutput(
      mixedKey,
      { keyId: mixedKey.id, time: 1200, count: 2, insertedLen: 2 },
      1400,
      500,
      false
    );
    assert.equal(t3Custom.output, 'ক্ষ');
    assert.equal(t3Custom.replaceCount, 2);
    assert.equal(t3Custom.nextTapCount, 3);
  });
});
