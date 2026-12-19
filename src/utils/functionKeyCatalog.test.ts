import test from 'node:test';
import assert from 'node:assert/strict';
import {
  findFunctionKeyPresetById,
  formatLongPressActionLabel,
  getLongPressActionGroup,
  LONG_PRESS_ACTION_META,
  STUDIO_FUNCTION_KEYS,
} from '../data/functionKeyCatalog';
import { LONG_PRESS_ACTIONS } from '../types/keyboard';

test('every LongPressAction has a concise single-line label and thematic group', () => {
  assert.ok(LONG_PRESS_ACTIONS.includes('Cursor move line start'));
  assert.ok(LONG_PRESS_ACTIONS.includes('Cursor move line end'));
  assert.ok(LONG_PRESS_ACTIONS.includes('Cursor move paragraph start'));
  assert.ok(LONG_PRESS_ACTIONS.includes('Cursor move paragraph end'));
  assert.ok(LONG_PRESS_ACTIONS.includes('Cursor move document start'));
  assert.ok(LONG_PRESS_ACTIONS.includes('Cursor move document end'));
  assert.ok(LONG_PRESS_ACTIONS.includes('Delete line'));
  assert.ok(LONG_PRESS_ACTIONS.includes('Delete paragraph'));
  assert.ok(LONG_PRESS_ACTIONS.includes('Cursor move page up'));
  assert.ok(LONG_PRESS_ACTIONS.includes('Cursor move page down'));
  assert.ok(LONG_PRESS_ACTIONS.includes('Lang globe'));
  assert.ok(LONG_PRESS_ACTIONS.includes('Backspace'));
  assert.ok(LONG_PRESS_ACTIONS.includes('Enter'));
  assert.ok(LONG_PRESS_ACTIONS.includes('Spacebar'));
  assert.ok(LONG_PRESS_ACTIONS.includes('Shift'));

  assert.equal(getLongPressActionGroup('Backspace'), 'Basic');
  assert.equal(getLongPressActionGroup('Enter'), 'Basic');
  assert.equal(getLongPressActionGroup('Spacebar'), 'Basic');
  assert.equal(getLongPressActionGroup('Shift'), 'Basic');

  for (const action of LONG_PRESS_ACTIONS) {
    assert.ok(LONG_PRESS_ACTION_META[action], `Missing LONG_PRESS_ACTION_META entry for ${action}`);
    const label = formatLongPressActionLabel(action);
    const group = getLongPressActionGroup(action);
    assert.ok(label.length > 0 && label.length <= 16, `Label too long for ${action}: ${label}`);
    assert.ok(['Basic', 'Editing', 'Navigation', 'Panels', 'System'].includes(group));
  }
});

test('STUDIO_FUNCTION_KEYS mirrors LONG_PRESS_ACTIONS 1-to-1 in titles, categories, and order', () => {
  assert.equal(STUDIO_FUNCTION_KEYS.length, LONG_PRESS_ACTIONS.length);
  LONG_PRESS_ACTIONS.forEach((action, idx) => {
    const fnKey = STUDIO_FUNCTION_KEYS[idx];
    const meta = LONG_PRESS_ACTION_META[action];
    assert.equal(fnKey.tapAction, action);
    assert.equal(fnKey.title, meta.label);
    assert.equal(fnKey.group, meta.group);
    assert.ok(
      fnKey.title.length > 0 && fnKey.title.length <= 16,
      `Function key title too long: ${fnKey.title}`
    );
  });
});

test('findFunctionKeyPresetById resolves both studio actions and legacy alias IDs', () => {
  assert.equal(findFunctionKeyPresetById('cursor_line_start')?.title, 'Line Start');
  assert.equal(findFunctionKeyPresetById('lang_globe')?.title, 'Lang Globe');
  assert.equal(findFunctionKeyPresetById('enter')?.title, 'Enter');
  assert.equal(findFunctionKeyPresetById('enter')?.group, 'Basic');
  assert.equal(findFunctionKeyPresetById('backspace')?.title, 'Backspace');
  assert.equal(findFunctionKeyPresetById('backspace')?.group, 'Basic');
  assert.equal(findFunctionKeyPresetById('shift')?.title, 'Shift');
  assert.equal(findFunctionKeyPresetById('shift')?.group, 'Basic');
  assert.equal(findFunctionKeyPresetById('space')?.title, 'Spacebar');
  assert.equal(findFunctionKeyPresetById('space')?.group, 'Basic');
});
