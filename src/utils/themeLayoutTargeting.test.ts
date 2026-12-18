import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_TALGOL_STATE, READY_THEMES } from '../data/defaultData';
import { KeyboardTheme, TalGolState } from '../types/keyboard';
import { parseExternalPlayStoreTheme } from './playStoreThemeBridge';
import {
  applyThemeToScope,
  extractMatchedLayoutIdsFromTheme,
  getThemeAssignmentStatus,
  importThemesWithScope,
  saveAsThemeWithScope,
} from './themeLayoutTargeting';

test('Theme Layout Targeting & Per-Layout Themes', async (t) => {
  await t.test('extractMatchedLayoutIdsFromTheme matches by layout id and layout name', () => {
    const firstLayout = INITIAL_TALGOL_STATE.layouts[0];
    const secondLayout = INITIAL_TALGOL_STATE.layouts[1];

    const matchedById = extractMatchedLayoutIdsFromTheme(
      { applicableLayouts: [firstLayout.id] },
      INITIAL_TALGOL_STATE.layouts
    );
    assert.deepEqual(matchedById, [firstLayout.id]);

    const matchedByName = extractMatchedLayoutIdsFromTheme(
      {
        applicableLayouts: [],
        applicableLayoutNames: [secondLayout.name.toLowerCase()],
      },
      INITIAL_TALGOL_STATE.layouts
    );
    assert.deepEqual(matchedByName, [secondLayout.id]);

    const matchedEmpty = extractMatchedLayoutIdsFromTheme(
      { applicableLayouts: [] },
      INITIAL_TALGOL_STATE.layouts
    );
    assert.deepEqual(matchedEmpty, []);
  });

  await t.test('applyThemeToScope with single scope does NOT overwrite unrelated layouts or activeThemeId', () => {
    const baseState: TalGolState = {
      ...INITIAL_TALGOL_STATE,
      activeThemeId: 'ps-material-sage',
      settings: {
        ...INITIAL_TALGOL_STATE.settings,
        layoutThemeMap: {},
      },
    };
    const themeB = READY_THEMES.find((x) => x.id !== 'ps-material-sage') || READY_THEMES[0];
    const targetLayoutId = INITIAL_TALGOL_STATE.layouts[0].id;
    const otherLayoutId = INITIAL_TALGOL_STATE.layouts[1].id;

    const updated = applyThemeToScope(baseState, themeB, 'single', [targetLayoutId]);

    assert.equal(updated.activeThemeId, 'ps-material-sage');
    assert.equal(updated.settings.layoutThemeMap?.[targetLayoutId], themeB.id);
    assert.equal(updated.settings.layoutThemeMap?.[otherLayoutId], undefined);
    const updatedTheme = updated.themes.find((x) => x.id === themeB.id);
    assert.deepEqual(updatedTheme?.applicableLayouts, [targetLayoutId]);

    const statusB = getThemeAssignmentStatus(updated, themeB.id);
    assert.equal(statusB.isAnyActive, true);
    assert.deepEqual(statusB.assignedLayoutIds, [targetLayoutId]);
  });

  await t.test('applyThemeToScope removes stale layout assignments when user deselects a layout', () => {
    const l1 = INITIAL_TALGOL_STATE.layouts[0].id;
    const l2 = INITIAL_TALGOL_STATE.layouts[1].id;
    const themeB = READY_THEMES[1];

    const stateAfterFirst = applyThemeToScope(INITIAL_TALGOL_STATE, themeB, 'single', [l1, l2]);
    assert.equal(stateAfterFirst.settings.layoutThemeMap?.[l1], themeB.id);
    assert.equal(stateAfterFirst.settings.layoutThemeMap?.[l2], themeB.id);

    const stateAfterDeselect = applyThemeToScope(stateAfterFirst, themeB, 'single', [l2]);
    assert.equal(stateAfterDeselect.settings.layoutThemeMap?.[l1], undefined);
    assert.equal(stateAfterDeselect.settings.layoutThemeMap?.[l2], themeB.id);
  });

  await t.test('applyThemeToScope with all scope clears layoutThemeMap and sets activeThemeId', () => {
    const baseState: TalGolState = {
      ...INITIAL_TALGOL_STATE,
      activeThemeId: 'ps-material-sage',
      settings: {
        ...INITIAL_TALGOL_STATE.settings,
        layoutThemeMap: { [INITIAL_TALGOL_STATE.layouts[0].id]: READY_THEMES[1].id },
      },
    };
    const themeC = READY_THEMES[2] || READY_THEMES[0];
    const updated = applyThemeToScope(baseState, themeC, 'all', []);

    assert.equal(updated.activeThemeId, themeC.id);
    assert.deepEqual(updated.settings.layoutThemeMap, {});
  });

  await t.test('saveAsThemeWithScope adds named theme and assigns only selected layouts when single', () => {
    const targetLayoutId = INITIAL_TALGOL_STATE.layouts[0].id;
    const { nextState, createdTheme } = saveAsThemeWithScope(
      INITIAL_TALGOL_STATE,
      READY_THEMES[0],
      'My Sapphire Layout Theme',
      'single',
      [targetLayoutId],
      'theme-custom-test-1'
    );

    assert.equal(createdTheme.name, 'My Sapphire Layout Theme');
    assert.equal(createdTheme.source, 'custom');
    assert.deepEqual(createdTheme.applicableLayouts, [targetLayoutId]);
    assert.ok(nextState.themes.some((x) => x.id === 'theme-custom-test-1'));
    assert.equal(nextState.settings.layoutThemeMap?.[targetLayoutId], 'theme-custom-test-1');
    assert.equal(nextState.activeThemeId, INITIAL_TALGOL_STATE.activeThemeId);
  });

  await t.test('importThemesWithScope falls back to all layouts when selectedLayoutIds is empty', () => {
    const imported: KeyboardTheme = {
      ...READY_THEMES[0],
      id: 'theme-import-test-all',
      name: 'Imported Universal',
      source: 'custom',
    };
    const { nextState } = importThemesWithScope(INITIAL_TALGOL_STATE, [imported], 'single', []);
    assert.equal(nextState.activeThemeId, 'theme-import-test-all');
    assert.deepEqual(nextState.settings.layoutThemeMap, {});
  });

  await t.test('parseExternalPlayStoreTheme preserves applicableLayoutNames from generic JSON', () => {
    const l1 = INITIAL_TALGOL_STATE.layouts[0];
    const json = JSON.stringify({
      name: 'External Green',
      keyboardBackground: '#064E3B',
      keyBackground: '#065F46',
      keyTextColor: '#ECFDF5',
      applicableLayoutNames: [l1.name],
    });
    const parsed = parseExternalPlayStoreTheme(json, 'external_green.json');
    assert.ok(parsed);
    const matched = extractMatchedLayoutIdsFromTheme(
      parsed as KeyboardTheme & Record<string, unknown>,
      INITIAL_TALGOL_STATE.layouts
    );
    assert.deepEqual(matched, [l1.id]);
  });
});
