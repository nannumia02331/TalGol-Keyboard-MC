import { KeyboardKey, KeyRole, LayoutCategory, LayoutSubCategory, LongPressAction } from '../types/keyboard';

export interface StudioFunctionKeyPreset {
  id: string;
  title: string;
  group: 'Core' | 'Editing' | 'Navigation' | 'Tools' | 'Window';
  label: string;
  role: KeyRole;
  width: number;
  singlePress: string;
  tapAction?: LongPressAction;
  longPressAction: LongPressAction;
  iconName: string;
}

export const STUDIO_FUNCTION_KEYS: StudioFunctionKeyPreset[] = [
  // Core (11)
  { id: 'enter', title: '1. Enter', group: 'Core', label: '↵', role: 'enter', width: 1.5, singlePress: '\n', longPressAction: 'None', iconName: 'enter' },
  { id: 'backspace', title: '2. Backspace', group: 'Core', label: '⌫', role: 'backspace', width: 1.4, singlePress: '', longPressAction: 'delete all', iconName: 'backspace' },
  { id: 'forward_delete', title: '3. Fwd Delete', group: 'Core', label: '⌦', role: 'action', width: 1.2, singlePress: '', tapAction: 'Forward delete', longPressAction: 'Delete next word', iconName: 'forward_delete' },
  { id: 'shift', title: '4. Shift', group: 'Core', label: '⇧', role: 'shift', width: 1.4, singlePress: '', longPressAction: 'None', iconName: 'shift' },
  { id: 'space', title: '5. Spacebar', group: 'Core', label: 'Space', role: 'space', width: 4.0, singlePress: ' ', longPressAction: 'IME picker', iconName: 'space' },
  { id: 'tab', title: '6. Tab Key', group: 'Core', label: '⇥ Tab', role: 'action', width: 1.2, singlePress: '', tapAction: 'Tab', longPressAction: 'None', iconName: 'tab' },
  { id: 'symbol_switch', title: '7. ?123 Symbol', group: 'Core', label: '?123', role: 'symbol', width: 1.3, singlePress: '', longPressAction: 'Open symbol 2', iconName: 'layout_picker' },
  { id: 'numpad_switch', title: '8. 123 Numpad', group: 'Core', label: '123', role: 'numpad', width: 1.3, singlePress: '', longPressAction: 'Open numpad 2', iconName: 'calculator' },
  { id: 'lang_globe', title: '9. Lang Globe', group: 'Core', label: '🌐', role: 'lang', width: 1.2, singlePress: '', longPressAction: 'IME picker', iconName: 'globe' },
  { id: 'next_lang', title: '10. Next Lang', group: 'Core', label: 'Lang', role: 'action', width: 1.2, singlePress: '', tapAction: 'SWITCH_NEXT_LANG', longPressAction: 'Open layout switcher', iconName: 'next_lang' },
  { id: 'hide_keyboard', title: '11. Hide KB', group: 'Core', label: '⌄', role: 'action', width: 1.15, singlePress: '', tapAction: 'Hide keyboard', longPressAction: 'None', iconName: 'hide_kb' },

  // Editing (11)
  { id: 'undo', title: '12. Undo', group: 'Editing', label: '↶ Undo', role: 'action', width: 1.15, singlePress: '', tapAction: 'Undo', longPressAction: 'None', iconName: 'undo' },
  { id: 'redo', title: '13. Redo', group: 'Editing', label: '↷ Redo', role: 'action', width: 1.15, singlePress: '', tapAction: 'Redo', longPressAction: 'None', iconName: 'redo' },
  { id: 'cut', title: '14. Cut', group: 'Editing', label: '✂ Cut', role: 'action', width: 1.1, singlePress: '', tapAction: 'Cut', longPressAction: 'None', iconName: 'cut' },
  { id: 'copy', title: '15. Copy', group: 'Editing', label: 'Copy', role: 'action', width: 1.1, singlePress: '', tapAction: 'Copy', longPressAction: 'Copy all', iconName: 'copy' },
  { id: 'copy_all', title: '16. Copy All', group: 'Editing', label: 'Copy All', role: 'action', width: 1.25, singlePress: '', tapAction: 'Copy all', longPressAction: 'None', iconName: 'copy_all' },
  { id: 'paste', title: '17. Paste', group: 'Editing', label: 'Paste', role: 'action', width: 1.1, singlePress: '', tapAction: 'Paste', longPressAction: 'Open Clipboard', iconName: 'paste' },
  { id: 'select_all', title: '18. Select All', group: 'Editing', label: 'Sel All', role: 'action', width: 1.2, singlePress: '', tapAction: 'Select all', longPressAction: 'None', iconName: 'select_all' },
  { id: 'toggle_selection', title: '19. Toggle Sel', group: 'Editing', label: 'Sel', role: 'action', width: 1.15, singlePress: '', tapAction: 'Toggle selection', longPressAction: 'Select all', iconName: 'toggle_sel' },
  { id: 'delete_all', title: '20. Clear All', group: 'Editing', label: 'Clear', role: 'action', width: 1.2, singlePress: '', tapAction: 'delete all', longPressAction: 'None', iconName: 'delete_all' },
  { id: 'delete_prev_word', title: '21. Del Prev Word', group: 'Editing', label: 'Del Word', role: 'action', width: 1.25, singlePress: '', tapAction: 'Delete prev word', longPressAction: 'delete all', iconName: 'backspace' },
  { id: 'delete_next_word', title: '22. Del Next Word', group: 'Editing', label: 'Del Next', role: 'action', width: 1.25, singlePress: '', tapAction: 'Delete next word', longPressAction: 'None', iconName: 'forward_delete' },

  // Navigation (8)
  { id: 'left', title: '23. Cursor Left', group: 'Navigation', label: '◀', role: 'action', width: 1.0, singlePress: '', tapAction: 'Left', longPressAction: 'Move HOME', iconName: 'left' },
  { id: 'right', title: '24. Cursor Right', group: 'Navigation', label: '▶', role: 'action', width: 1.0, singlePress: '', tapAction: 'Right', longPressAction: 'Move END', iconName: 'right' },
  { id: 'up', title: '25. Cursor Up', group: 'Navigation', label: '▲', role: 'action', width: 1.0, singlePress: '', tapAction: 'Up', longPressAction: 'None', iconName: 'up' },
  { id: 'down', title: '26. Cursor Down', group: 'Navigation', label: '▼', role: 'action', width: 1.0, singlePress: '', tapAction: 'Down', longPressAction: 'None', iconName: 'down' },
  { id: 'home', title: '27. Move Home', group: 'Navigation', label: '⇤ Home', role: 'action', width: 1.15, singlePress: '', tapAction: 'Move HOME', longPressAction: 'None', iconName: 'home' },
  { id: 'end', title: '28. Move End', group: 'Navigation', label: 'End ⇥', role: 'action', width: 1.15, singlePress: '', tapAction: 'Move END', longPressAction: 'None', iconName: 'end' },
  { id: 'word_left', title: '29. Word Left', group: 'Navigation', label: '↞ Word', role: 'action', width: 1.15, singlePress: '', tapAction: 'Word left', longPressAction: 'Move HOME', iconName: 'word_left' },
  { id: 'word_right', title: '30. Word Right', group: 'Navigation', label: 'Word ↠', role: 'action', width: 1.15, singlePress: '', tapAction: 'Word right', longPressAction: 'Move END', iconName: 'word_right' },

  // Tools & Panels (17)
  { id: 'emoji', title: '31. Emoji Panel', group: 'Tools', label: '😊', role: 'action', width: 1.15, singlePress: '', tapAction: 'Open emoji', longPressAction: 'None', iconName: 'emoji' },
  { id: 'voice', title: '32. Voice Input', group: 'Tools', label: '🎙', role: 'action', width: 1.15, singlePress: '', tapAction: 'Voice input', longPressAction: 'None', iconName: 'voice' },
  { id: 'clipboard', title: '33. Clipboard', group: 'Tools', label: '📋', role: 'action', width: 1.15, singlePress: '', tapAction: 'Open Clipboard', longPressAction: 'Paste', iconName: 'clipboard' },
  { id: 'edit_pad', title: '34. Edit Pad', group: 'Tools', label: 'Edit', role: 'action', width: 1.2, singlePress: '', tapAction: 'Open text editing', longPressAction: 'None', iconName: 'edit_pad' },
  { id: 'calculator', title: '35. Calculator', group: 'Tools', label: 'Calc', role: 'action', width: 1.2, singlePress: '', tapAction: 'Open calculator', longPressAction: 'None', iconName: 'calculator' },
  { id: 'layout_picker', title: '36. Layout Pick', group: 'Tools', label: '⊞', role: 'action', width: 1.15, singlePress: '', tapAction: 'Open layout picker', longPressAction: 'None', iconName: 'layout_picker' },
  { id: 'layout_switcher', title: '37. Switcher', group: 'Tools', label: '⇄', role: 'action', width: 1.15, singlePress: '', tapAction: 'Open layout switcher', longPressAction: 'Open layout picker', iconName: 'layout_switcher' },
  { id: 'shortcuts', title: '38. Shortcuts', group: 'Tools', label: '⚡', role: 'action', width: 1.15, singlePress: '', tapAction: 'Open text shortcuts', longPressAction: 'None', iconName: 'shortcuts' },
  { id: 'numpad_toggle', title: 'Mode: Numpad 1', group: 'Tools', label: '123', role: 'numpad', width: 1.2, singlePress: '', tapAction: 'Open numpad', longPressAction: 'Open numpad', iconName: 'numpad' },
  { id: 'numpad2_toggle', title: 'Mode: Numpad 2', group: 'Tools', label: '১২৩', role: 'numpad', width: 1.2, singlePress: '', tapAction: 'Open numpad 2', longPressAction: 'Open numpad 2', iconName: 'numpad2' },
  { id: 'edit_toggle', title: 'Mode: Edit 1', group: 'Tools', label: 'Edit', role: 'action', width: 1.2, singlePress: '', tapAction: 'Open text editing', longPressAction: 'Open text editing', iconName: 'edit_pad' },
  { id: 'edit2_toggle', title: 'Mode: Edit 2', group: 'Tools', label: 'Edit 2', role: 'action', width: 1.2, singlePress: '', tapAction: 'Open text editing 2', longPressAction: 'Open text editing 2', iconName: 'edit_pad2' },
  { id: 'symbol_toggle', title: 'Mode: Symbol 1', group: 'Tools', label: '?123', role: 'symbol', width: 1.2, singlePress: '', tapAction: 'Open symbol 1', longPressAction: 'Open symbol 1', iconName: 'symbol' },
  { id: 'symbol2_toggle', title: 'Mode: Symbol 2', group: 'Tools', label: '=\\<', role: 'symbol', width: 1.2, singlePress: '', tapAction: 'Open symbol 2', longPressAction: 'Open symbol 2', iconName: 'symbol2' },
  { id: 'calculator_toggle', title: 'Mode: Calc', group: 'Tools', label: 'Calc', role: 'action', width: 1.2, singlePress: '', tapAction: 'Open calculator', longPressAction: 'Open calculator', iconName: 'calculator' },
  { id: 'macro_toggle', title: 'Mode: Macro', group: 'Tools', label: 'Macro', role: 'action', width: 1.2, singlePress: '', tapAction: 'Open macro', longPressAction: 'Open macro', iconName: 'shortcuts' },
  { id: 'emoji_toggle', title: 'Mode: Emoji', group: 'Tools', label: '😊', role: 'action', width: 1.15, singlePress: '', tapAction: 'Open emoji', longPressAction: 'Open emoji', iconName: 'emoji' },

  // Window & System (3 -> total 41)
  { id: 'floating', title: '39. Floating KB', group: 'Window', label: 'Float', role: 'action', width: 1.2, singlePress: '', tapAction: 'TOGGLE_FLOATING', longPressAction: 'TOGGLE_RESIZE', iconName: 'floating' },
  { id: 'one_handed', title: '40. One-Hand', group: 'Window', label: '1-Hand', role: 'action', width: 1.2, singlePress: '', tapAction: 'TOGGLE_ONE_HANDED', longPressAction: 'None', iconName: 'one_handed' },
  { id: 'settings', title: '41. Settings', group: 'Window', label: '⚙', role: 'action', width: 1.15, singlePress: '', tapAction: 'OPEN_SETTINGS', longPressAction: 'IME picker', iconName: 'settings' },
];

export type LongPressActionGroup = 'Basic' | 'Editing' | 'Navigation' | 'Panels' | 'System';

export const LONG_PRESS_ACTION_META: Record<
  LongPressAction,
  { label: string; group: LongPressActionGroup }
> = {
  None: { label: 'None', group: 'Basic' },
  Tab: { label: 'Tab Key', group: 'Basic' },
  'Symbol switch': { label: 'Symbol Switch', group: 'Panels' },
  'numpad toggle': { label: 'Numpad Toggle', group: 'Panels' },
  Undo: { label: 'Undo', group: 'Editing' },
  Redo: { label: 'Redo', group: 'Editing' },
  Cut: { label: 'Cut', group: 'Editing' },
  Copy: { label: 'Copy', group: 'Editing' },
  'Copy all': { label: 'Copy All', group: 'Editing' },
  Paste: { label: 'Paste', group: 'Editing' },
  'Select all': { label: 'Select All', group: 'Editing' },
  'Forward delete': { label: 'Fwd Delete', group: 'Editing' },
  'Delete next word': { label: 'Del Next Word', group: 'Editing' },
  'Delete prev word': { label: 'Del Prev Word', group: 'Editing' },
  'delete all': { label: 'Delete All', group: 'Editing' },
  'Toggle selection': { label: 'Toggle Sel', group: 'Editing' },
  Clear: { label: 'Clear Text', group: 'Editing' },
  Left: { label: 'Cursor Left', group: 'Navigation' },
  Right: { label: 'Cursor Right', group: 'Navigation' },
  'Word left': { label: 'Word Left', group: 'Navigation' },
  'Word right': { label: 'Word Right', group: 'Navigation' },
  Up: { label: 'Cursor Up', group: 'Navigation' },
  Down: { label: 'Cursor Down', group: 'Navigation' },
  'Move HOME': { label: 'Move Home', group: 'Navigation' },
  'Move END': { label: 'Move End', group: 'Navigation' },
  'Hide keyboard': { label: 'Hide Keyboard', group: 'System' },
  'Open Clipboard': { label: 'Clipboard', group: 'Panels' },
  'Voice input': { label: 'Voice Input', group: 'Panels' },
  'Open emoji': { label: 'Emoji Panel', group: 'Panels' },
  'Open numpad': { label: 'Numpad 1', group: 'Panels' },
  'Open numpad 2': { label: 'Numpad 2', group: 'Panels' },
  'Open symbol 1': { label: 'Symbol 1', group: 'Panels' },
  'Open symbol 2': { label: 'Symbol 2', group: 'Panels' },
  'Open calculator': { label: 'Calculator', group: 'Panels' },
  'Open phone': { label: 'Phone Pad', group: 'Panels' },
  'Open text editing': { label: 'Edit Pad 1', group: 'Panels' },
  'Open text editing 2': { label: 'Edit Pad 2', group: 'Panels' },
  'Open macro': { label: 'Macro Panel', group: 'Panels' },
  TOGGLE_FLOATING: { label: 'Floating KB', group: 'System' },
  TOGGLE_ONE_HANDED: { label: 'One-Hand Mode', group: 'System' },
  TOGGLE_RESIZE: { label: 'Resize KB', group: 'System' },
  SWITCH_NEXT_LANG: { label: 'Next Lang', group: 'System' },
  'Open layout picker': { label: 'Layout Picker', group: 'Panels' },
  'Open layout switcher': { label: 'Layout Switch', group: 'Panels' },
  'IME picker': { label: 'IME Picker', group: 'System' },
  OPEN_SETTINGS: { label: 'KB Settings', group: 'System' },
  'Open text shortcuts': { label: 'Shortcuts', group: 'Panels' },
};

export function formatLongPressActionLabel(action: LongPressAction): string {
  return LONG_PRESS_ACTION_META[action]?.label ?? action;
}

export function getLongPressActionGroup(action: LongPressAction): LongPressActionGroup {
  return LONG_PRESS_ACTION_META[action]?.group ?? 'Basic';
}

export function inferFunctionKeyPresetId(key: KeyboardKey | undefined): string {
  if (!key || key.role === 'char') return '';
  if (key.functionKeyId !== undefined) {
    return key.functionKeyId;
  }
  if (key.role === 'enter') return 'enter';
  if (key.role === 'backspace') return 'backspace';
  if (key.role === 'shift') return 'shift';
  if (key.role === 'space') return 'space';
  if (key.role === 'symbol') return 'symbol_switch';
  if (key.role === 'numpad') return 'numpad_switch';
  if (key.role === 'lang') return 'lang_globe';
  if (key.tapAction && key.tapAction !== 'None') {
    const match = STUDIO_FUNCTION_KEYS.find((f) => f.tapAction === key.tapAction);
    if (match) return match.id;
  }
  return '';
}

export type StudioCategoryOptionId =
  | 'bengali'
  | 'english'
  | 'numpad'
  | 'numpad2'
  | 'symbol'
  | 'symbol2'
  | 'edit'
  | 'edit2'
  | 'phone'
  | 'layout_switcher'
  | 'calculator'
  | 'macro';

export interface StudioCategoryDef {
  id: StudioCategoryOptionId;
  label: string;
  category: LayoutCategory;
  subCategory?: LayoutSubCategory;
  languageTag?: 'bn' | 'en';
  defaultFolder: string;
  defaultSlot: keyof import('../types/keyboard').DefaultLayoutAssignments;
}

export const STUDIO_LAYOUT_CATEGORIES: StudioCategoryDef[] = [
  { id: 'bengali', label: 'Bengali', category: 'custom', subCategory: 'main', languageTag: 'bn', defaultFolder: 'layout/Bengali', defaultSlot: 'main' },
  { id: 'english', label: 'English', category: 'custom', subCategory: 'main', languageTag: 'en', defaultFolder: 'layout/English', defaultSlot: 'english' },
  { id: 'numpad', label: 'Numpad', category: 'numpad', subCategory: 'numpad', defaultFolder: 'layout/Numpad', defaultSlot: 'numpad' },
  { id: 'numpad2', label: 'Numpad2', category: 'numpad', subCategory: 'numpad_bengali', defaultFolder: 'layout/Numpad2', defaultSlot: 'numpadBengali' },
  { id: 'symbol', label: 'Symbol', category: 'symbol', subCategory: 'symbol_1', defaultFolder: 'layout/Symbol', defaultSlot: 'symbol' },
  { id: 'symbol2', label: 'Symbol2', category: 'symbol', subCategory: 'symbol_2', defaultFolder: 'layout/Symbol2', defaultSlot: 'symbol2' },
  { id: 'edit', label: 'Edit', category: 'edit', subCategory: 'edit', defaultFolder: 'layout/Edit', defaultSlot: 'edit' },
  { id: 'edit2', label: 'Edit2', category: 'edit', subCategory: 'edit_2', defaultFolder: 'layout/Edit2', defaultSlot: 'edit2' },
  { id: 'phone', label: 'Phone', category: 'phone', defaultFolder: 'layout/Phone', defaultSlot: 'phone' },
  { id: 'layout_switcher', label: 'Layout Switcher', category: 'phone', subCategory: 'layout_switcher', defaultFolder: 'layout/Layout Switcher', defaultSlot: 'layoutSwitcher' },
  { id: 'calculator', label: 'Calculator', category: 'calculator', subCategory: 'calculator', defaultFolder: 'layout/Calculator', defaultSlot: 'calculator' },
  { id: 'macro', label: 'Macro', category: 'custom', subCategory: 'macro', defaultFolder: 'layout/Macro', defaultSlot: 'macro' },
];

export function resolveStudioCategoryId(
  category: LayoutCategory,
  subCategory?: LayoutSubCategory,
  languageTag?: 'bn' | 'en' | 'universal',
  layoutId?: string
): StudioCategoryOptionId {
  if (subCategory === 'macro' || layoutId === 'layout-macro-default') return 'macro';
  if (subCategory === 'edit_2' || layoutId === 'layout-edit2-default') return 'edit2';
  if (subCategory === 'edit' || category === 'edit') return 'edit';
  if (subCategory === 'numpad_bengali') return 'numpad2';
  if (subCategory === 'numpad' || category === 'numpad') return 'numpad';
  if (subCategory === 'symbol_2') return 'symbol2';
  if (subCategory === 'symbol_1' || category === 'symbol') return 'symbol';
  if (subCategory === 'calculator' || category === 'calculator') return 'calculator';
  if (subCategory === 'layout_switcher') return 'layout_switcher';
  if (category === 'phone') return 'phone';
  if (languageTag === 'en') return 'english';
  return 'bengali';
}
