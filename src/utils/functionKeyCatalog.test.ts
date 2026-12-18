import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatLongPressActionLabel,
  getLongPressActionGroup,
  LONG_PRESS_ACTION_META,
  STUDIO_FUNCTION_KEYS,
} from '../data/functionKeyCatalog';
import { LongPressAction } from '../types/keyboard';

const ALL_LONG_PRESS_ACTIONS: LongPressAction[] = [
  'None',
  'Tab',
  'Symbol switch',
  'numpad toggle',
  'Undo',
  'Redo',
  'Cut',
  'Copy',
  'Copy all',
  'Paste',
  'Select all',
  'Forward delete',
  'Delete next word',
  'Delete prev word',
  'delete all',
  'Toggle selection',
  'Clear',
  'Left',
  'Right',
  'Word left',
  'Word right',
  'Up',
  'Down',
  'Move HOME',
  'Move END',
  'Hide keyboard',
  'Open Clipboard',
  'Voice input',
  'Open emoji',
  'Open numpad',
  'Open numpad 2',
  'Open symbol 1',
  'Open symbol 2',
  'Open calculator',
  'Open phone',
  'Open text editing',
  'Open text editing 2',
  'Open macro',
  'TOGGLE_FLOATING',
  'TOGGLE_ONE_HANDED',
  'TOGGLE_RESIZE',
  'SWITCH_NEXT_LANG',
  'Open layout picker',
  'Open layout switcher',
  'IME picker',
  'OPEN_SETTINGS',
  'Open text shortcuts',
];

test('every LongPressAction has a concise single-line label and thematic group', () => {
  for (const action of ALL_LONG_PRESS_ACTIONS) {
    assert.ok(LONG_PRESS_ACTION_META[action], `Missing LONG_PRESS_ACTION_META entry for ${action}`);
    const label = formatLongPressActionLabel(action);
    const group = getLongPressActionGroup(action);
    assert.ok(label.length > 0 && label.length <= 16, `Label too long for ${action}: ${label}`);
    assert.ok(['Basic', 'Editing', 'Navigation', 'Panels', 'System'].includes(group));
  }
});

test('all STUDIO_FUNCTION_KEYS titles stay compact for single-line rendering', () => {
  assert.ok(STUDIO_FUNCTION_KEYS.length >= 40);
  for (const fnKey of STUDIO_FUNCTION_KEYS) {
    assert.ok(
      fnKey.title.length > 0 && fnKey.title.length <= 18,
      `Function key title too long: ${fnKey.title}`
    );
  }
});
