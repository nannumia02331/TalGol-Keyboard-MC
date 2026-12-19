import {
  KeyboardKey,
  KeyRole,
  LayoutCategory,
  LayoutSubCategory,
  LONG_PRESS_ACTIONS,
  LongPressAction,
} from '../types/keyboard';

export type LongPressActionGroup = 'Basic' | 'Editing' | 'Navigation' | 'Panels' | 'System';

export interface StudioFunctionKeyPreset {
  id: string;
  title: string;
  group: LongPressActionGroup;
  label: string;
  role: KeyRole;
  width: number;
  singlePress: string;
  tapAction?: LongPressAction;
  longPressAction: LongPressAction;
  iconName: string;
}

export const LONG_PRESS_ACTION_META: Record<
  LongPressAction,
  { label: string; group: LongPressActionGroup }
> = {
  None: { label: 'None', group: 'Basic' },
  Tab: { label: 'Tab Key', group: 'Basic' },
  Backspace: { label: 'Backspace', group: 'Basic' },
  Enter: { label: 'Enter', group: 'Basic' },
  Spacebar: { label: 'Spacebar', group: 'Basic' },
  Shift: { label: 'Shift', group: 'Basic' },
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
  'Delete line': { label: 'Delete Line', group: 'Editing' },
  'Delete paragraph': { label: 'Delete Para', group: 'Editing' },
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
  'Cursor move line start': { label: 'Line Start', group: 'Navigation' },
  'Cursor move line end': { label: 'Line End', group: 'Navigation' },
  'Cursor move paragraph start': { label: 'Para Start', group: 'Navigation' },
  'Cursor move paragraph end': { label: 'Para End', group: 'Navigation' },
  'Cursor move document start': { label: 'Doc Start', group: 'Navigation' },
  'Cursor move document end': { label: 'Doc End', group: 'Navigation' },
  'Cursor move page up': { label: 'Page Up', group: 'Navigation' },
  'Cursor move page down': { label: 'Page Down', group: 'Navigation' },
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
  'Lang globe': { label: 'Lang Globe', group: 'System' },
  'Open layout picker': { label: 'Layout Picker', group: 'Panels' },
  'Open layout switcher': { label: 'Layout Switch', group: 'Panels' },
  'IME picker': { label: 'IME Picker', group: 'System' },
  OPEN_SETTINGS: { label: 'KB Settings', group: 'System' },
  'Open text shortcuts': { label: 'Shortcuts', group: 'Panels' },
};

const ACTION_TO_FUNCTION_CONFIG: Record<
  LongPressAction,
  {
    id: string;
    label: string;
    role: KeyRole;
    width: number;
    longPressAction: LongPressAction;
    iconName: string;
  }
> = {
  None: { id: 'none', label: 'None', role: 'action', width: 1.15, longPressAction: 'None', iconName: 'sparkles' },
  Tab: { id: 'tab', label: '⇥ Tab', role: 'action', width: 1.2, longPressAction: 'None', iconName: 'tab' },
  Backspace: { id: 'backspace', label: '⌫', role: 'backspace', width: 1.4, longPressAction: 'delete all', iconName: 'backspace' },
  Enter: { id: 'enter', label: '↵', role: 'enter', width: 1.5, longPressAction: 'None', iconName: 'enter' },
  Spacebar: { id: 'space', label: 'Space', role: 'space', width: 4.0, longPressAction: 'IME picker', iconName: 'space' },
  Shift: { id: 'shift', label: '⇧', role: 'shift', width: 1.4, longPressAction: 'None', iconName: 'shift' },
  'Symbol switch': { id: 'symbol_switch', label: '?123', role: 'symbol', width: 1.3, longPressAction: 'Open symbol 2', iconName: 'layout_picker' },
  'numpad toggle': { id: 'numpad_switch', label: '123', role: 'numpad', width: 1.3, longPressAction: 'Open numpad 2', iconName: 'calculator' },
  Undo: { id: 'undo', label: '↶ Undo', role: 'action', width: 1.15, longPressAction: 'None', iconName: 'undo' },
  Redo: { id: 'redo', label: '↷ Redo', role: 'action', width: 1.15, longPressAction: 'None', iconName: 'redo' },
  Cut: { id: 'cut', label: '✂ Cut', role: 'action', width: 1.1, longPressAction: 'None', iconName: 'cut' },
  Copy: { id: 'copy', label: 'Copy', role: 'action', width: 1.1, longPressAction: 'Copy all', iconName: 'copy' },
  'Copy all': { id: 'copy_all', label: 'Copy All', role: 'action', width: 1.25, longPressAction: 'None', iconName: 'copy_all' },
  Paste: { id: 'paste', label: 'Paste', role: 'action', width: 1.1, longPressAction: 'Open Clipboard', iconName: 'paste' },
  'Select all': { id: 'select_all', label: 'Sel All', role: 'action', width: 1.2, longPressAction: 'None', iconName: 'select_all' },
  'Forward delete': { id: 'forward_delete', label: '⌦', role: 'action', width: 1.2, longPressAction: 'Delete next word', iconName: 'forward_delete' },
  'Delete next word': { id: 'delete_next_word', label: 'Del Next', role: 'action', width: 1.25, longPressAction: 'None', iconName: 'forward_delete' },
  'Delete prev word': { id: 'delete_prev_word', label: 'Del Word', role: 'action', width: 1.25, longPressAction: 'delete all', iconName: 'backspace' },
  'Delete line': { id: 'delete_line', label: 'Del Line', role: 'action', width: 1.25, longPressAction: 'None', iconName: 'delete_line' },
  'Delete paragraph': { id: 'delete_paragraph', label: 'Del Para', role: 'action', width: 1.25, longPressAction: 'None', iconName: 'delete_para' },
  'delete all': { id: 'delete_all', label: 'Del All', role: 'action', width: 1.2, longPressAction: 'None', iconName: 'delete_all' },
  'Toggle selection': { id: 'toggle_selection', label: 'Sel', role: 'action', width: 1.15, longPressAction: 'Select all', iconName: 'toggle_sel' },
  Clear: { id: 'clear', label: 'Clear', role: 'action', width: 1.2, longPressAction: 'None', iconName: 'clear' },
  Left: { id: 'left', label: '◀', role: 'action', width: 1.0, longPressAction: 'Move HOME', iconName: 'left' },
  Right: { id: 'right', label: '▶', role: 'action', width: 1.0, longPressAction: 'Move END', iconName: 'right' },
  'Word left': { id: 'word_left', label: '↞ Word', role: 'action', width: 1.15, longPressAction: 'Move HOME', iconName: 'word_left' },
  'Word right': { id: 'word_right', label: 'Word ↠', role: 'action', width: 1.15, longPressAction: 'Move END', iconName: 'word_right' },
  Up: { id: 'up', label: '▲', role: 'action', width: 1.0, longPressAction: 'None', iconName: 'up' },
  Down: { id: 'down', label: '▼', role: 'action', width: 1.0, longPressAction: 'None', iconName: 'down' },
  'Move HOME': { id: 'home', label: '⇤ Home', role: 'action', width: 1.15, longPressAction: 'None', iconName: 'home' },
  'Move END': { id: 'end', label: 'End ⇥', role: 'action', width: 1.15, longPressAction: 'None', iconName: 'end' },
  'Cursor move line start': { id: 'cursor_line_start', label: '⇤ Line', role: 'action', width: 1.15, longPressAction: 'None', iconName: 'line_start' },
  'Cursor move line end': { id: 'cursor_line_end', label: 'Line ⇥', role: 'action', width: 1.15, longPressAction: 'None', iconName: 'line_end' },
  'Cursor move paragraph start': { id: 'cursor_para_start', label: '⇤ Para', role: 'action', width: 1.15, longPressAction: 'None', iconName: 'para_start' },
  'Cursor move paragraph end': { id: 'cursor_para_end', label: 'Para ⇥', role: 'action', width: 1.15, longPressAction: 'None', iconName: 'para_end' },
  'Cursor move document start': { id: 'cursor_doc_start', label: '⤒ Doc', role: 'action', width: 1.15, longPressAction: 'None', iconName: 'doc_start' },
  'Cursor move document end': { id: 'cursor_doc_end', label: 'Doc ⤓', role: 'action', width: 1.15, longPressAction: 'None', iconName: 'doc_end' },
  'Cursor move page up': { id: 'cursor_page_up', label: 'PgUp', role: 'action', width: 1.15, longPressAction: 'None', iconName: 'page_up' },
  'Cursor move page down': { id: 'cursor_page_down', label: 'PgDn', role: 'action', width: 1.15, longPressAction: 'None', iconName: 'page_down' },
  'Hide keyboard': { id: 'hide_keyboard', label: '⌄', role: 'action', width: 1.15, longPressAction: 'None', iconName: 'hide_kb' },
  'Open Clipboard': { id: 'clipboard', label: '📋', role: 'action', width: 1.15, longPressAction: 'Paste', iconName: 'clipboard' },
  'Voice input': { id: 'voice', label: '🎙', role: 'action', width: 1.15, longPressAction: 'None', iconName: 'voice' },
  'Open emoji': { id: 'emoji', label: '😊', role: 'action', width: 1.15, longPressAction: 'None', iconName: 'emoji' },
  'Open numpad': { id: 'numpad_toggle', label: '123', role: 'numpad', width: 1.2, longPressAction: 'Open numpad', iconName: 'numpad' },
  'Open numpad 2': { id: 'numpad2_toggle', label: '১২৩', role: 'numpad', width: 1.2, longPressAction: 'Open numpad 2', iconName: 'numpad2' },
  'Open symbol 1': { id: 'symbol_toggle', label: '?123', role: 'symbol', width: 1.2, longPressAction: 'Open symbol 1', iconName: 'symbol' },
  'Open symbol 2': { id: 'symbol2_toggle', label: '=\\<', role: 'symbol', width: 1.2, longPressAction: 'Open symbol 2', iconName: 'symbol2' },
  'Open calculator': { id: 'calculator_toggle', label: 'Calc', role: 'action', width: 1.2, longPressAction: 'Open calculator', iconName: 'calculator' },
  'Open phone': { id: 'phone_toggle', label: 'Phone', role: 'action', width: 1.2, longPressAction: 'Open phone', iconName: 'phone' },
  'Open text editing': { id: 'edit_toggle', label: 'Edit', role: 'action', width: 1.2, longPressAction: 'Open text editing', iconName: 'edit_pad' },
  'Open text editing 2': { id: 'edit2_toggle', label: 'Edit 2', role: 'action', width: 1.2, longPressAction: 'Open text editing 2', iconName: 'edit_pad2' },
  'Open macro': { id: 'macro_toggle', label: 'Macro', role: 'action', width: 1.2, longPressAction: 'Open macro', iconName: 'shortcuts' },
  TOGGLE_FLOATING: { id: 'floating', label: 'Float', role: 'action', width: 1.2, longPressAction: 'TOGGLE_RESIZE', iconName: 'floating' },
  TOGGLE_ONE_HANDED: { id: 'one_handed', label: '1-Hand', role: 'action', width: 1.2, longPressAction: 'None', iconName: 'one_handed' },
  TOGGLE_RESIZE: { id: 'resize', label: 'Resize', role: 'action', width: 1.2, longPressAction: 'None', iconName: 'resize' },
  SWITCH_NEXT_LANG: { id: 'next_lang', label: 'Lang', role: 'action', width: 1.2, longPressAction: 'Open layout switcher', iconName: 'next_lang' },
  'Lang globe': { id: 'lang_globe', label: '🌐', role: 'lang', width: 1.2, longPressAction: 'IME picker', iconName: 'globe' },
  'Open layout picker': { id: 'layout_picker', label: '⊞', role: 'action', width: 1.15, longPressAction: 'None', iconName: 'layout_picker' },
  'Open layout switcher': { id: 'layout_switcher', label: '⇄', role: 'action', width: 1.15, longPressAction: 'Open layout picker', iconName: 'layout_switcher' },
  'IME picker': { id: 'ime_picker', label: '⌨', role: 'action', width: 1.15, longPressAction: 'None', iconName: 'ime_picker' },
  OPEN_SETTINGS: { id: 'settings', label: '⚙', role: 'action', width: 1.15, longPressAction: 'IME picker', iconName: 'settings' },
  'Open text shortcuts': { id: 'shortcuts', label: '⚡', role: 'action', width: 1.15, longPressAction: 'None', iconName: 'shortcuts' },
};

// Identical categorized catalog matching Long Press Action list 1-to-1
export const STUDIO_FUNCTION_KEYS: StudioFunctionKeyPreset[] = LONG_PRESS_ACTIONS.map((act) => {
  const meta = LONG_PRESS_ACTION_META[act];
  const cfg = ACTION_TO_FUNCTION_CONFIG[act];
  return {
    id: cfg.id,
    title: meta.label,
    group: meta.group,
    label: cfg.label,
    role: cfg.role,
    width: cfg.width,
    singlePress: '',
    tapAction: act,
    longPressAction: cfg.longPressAction,
    iconName: cfg.iconName,
  };
});

// Fallback presets for legacy alias IDs referenced by existing layouts
const CORE_KEY_COMPAT_PRESETS: StudioFunctionKeyPreset[] = [
  { id: 'edit_pad', title: 'Edit Pad 1', group: 'Panels', label: 'Edit', role: 'action', width: 1.2, singlePress: '', tapAction: 'Open text editing', longPressAction: 'None', iconName: 'edit_pad' },
  { id: 'calculator', title: 'Calculator', group: 'Panels', label: 'Calc', role: 'action', width: 1.2, singlePress: '', tapAction: 'Open calculator', longPressAction: 'None', iconName: 'calculator' },
  { id: 'emoji_toggle', title: 'Emoji Panel', group: 'Panels', label: '😊', role: 'action', width: 1.15, singlePress: '', tapAction: 'Open emoji', longPressAction: 'Open emoji', iconName: 'emoji' },
];

export function findFunctionKeyPresetById(id: string | undefined): StudioFunctionKeyPreset | null {
  if (!id) return null;
  return (
    STUDIO_FUNCTION_KEYS.find((f) => f.id === id) ??
    CORE_KEY_COMPAT_PRESETS.find((f) => f.id === id) ??
    null
  );
}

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
