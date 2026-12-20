import { LONG_PRESS_ACTIONS } from '../types/keyboard';
import type { KeyboardLayout, LongPressAction } from '../types/keyboard';

export const LAST_LANGUAGE_LAYOUT_STORAGE_KEY = 'talgol_last_language_layout_id_v1';

/**
 * Returns true only for primary typing language layouts (e.g. Bengali, English,
 * user-created custom language layouts). Excludes utility/macro/switcher layouts
 * such as `layout-macro-default` even though it uses `category: 'custom'`.
 */
export function isMainLanguageLayout(
  layout: Pick<KeyboardLayout, 'id' | 'category' | 'subCategory' | 'languageTag'> | null | undefined
): boolean {
  if (!layout) return false;
  if (layout.category !== 'custom') return false;
  if (layout.id === 'layout-macro-default') return false;
  if (layout.subCategory === 'macro' || layout.subCategory === 'layout_switcher') return false;
  if (layout.languageTag === 'universal') return false;
  return true;
}

/**
 * Returns layouts suitable for cycling with the language switch (🌐) action.
 * Falls back to `category === 'custom'` only if no strict main language layouts exist.
 */
export function getSwitchableLanguageLayouts(layouts: KeyboardLayout[]): KeyboardLayout[] {
  const strict = layouts.filter(
    (layout) =>
      isMainLanguageLayout(layout) &&
      layout.transliterationMode !== 'banglish' &&
      layout.id !== 'layout-bn-banglish'
  );
  if (strict.length > 0) return strict;
  return layouts.filter((layout) => layout.category === 'custom');
}

/**
 * Resolves which main language layout should be active when opening the keyboard
 * or returning from a utility layout (Symbol / Numpad / Edit / Calculator / Macro).
 */
export function resolvePreferredMainLayoutId(
  layouts: KeyboardLayout[],
  savedLastLangId: string | null | undefined,
  defaultMainId: string | null | undefined
): string {
  if (savedLastLangId) {
    const saved = layouts.find((layout) => layout.id === savedLastLangId);
    if (isMainLanguageLayout(saved)) {
      return saved!.id;
    }
  }
  if (defaultMainId) {
    const fallbackMain = layouts.find((layout) => layout.id === defaultMainId);
    if (fallbackMain) {
      return fallbackMain.id;
    }
  }
  const switchable = getSwitchableLanguageLayouts(layouts);
  return switchable[0]?.id ?? layouts[0]?.id ?? '';
}

/**
 * Returns the next language layout when pressing 🌐 or swiping Spacebar to change language.
 * - If currently on a utility/macro layout, returns the preferred last language layout.
 * - If preferred pair IDs are provided (e.g. Spacebar swipe toggle between bn/en), switches cleanly between them.
 * - Otherwise cycles cleanly through switchable main language layouts, skipping macro/switcher layouts.
 */
export function getNextLanguageLayout(
  layouts: KeyboardLayout[],
  currentLayoutId: string,
  options?: {
    savedLastLangId?: string | null;
    preferredDefaultMainId?: string | null;
    preferredEnglishId?: string | null;
    togglePairOnly?: boolean;
  }
): KeyboardLayout | null {
  const switchable = getSwitchableLanguageLayouts(layouts);
  if (switchable.length === 0) return null;

  const currentLayout = layouts.find((layout) => layout.id === currentLayoutId);
  if (!isMainLanguageLayout(currentLayout)) {
    const targetId = resolvePreferredMainLayoutId(
      layouts,
      options?.savedLastLangId,
      options?.preferredDefaultMainId
    );
    return layouts.find((layout) => layout.id === targetId) ?? switchable[0];
  }

  if (options?.togglePairOnly && options.preferredEnglishId && options.preferredDefaultMainId) {
    const enLayout = switchable.find((layout) => layout.id === options.preferredEnglishId);
    const bnLayout = switchable.find((layout) => layout.id === options.preferredDefaultMainId);
    if (enLayout && bnLayout && enLayout.id !== bnLayout.id) {
      return currentLayoutId === bnLayout.id ? enLayout : bnLayout;
    }
  }

  const idx = switchable.findIndex((layout) => layout.id === currentLayoutId);
  if (idx === -1) return switchable[0];
  return switchable[(idx + 1) % switchable.length];
}

export function loadLastLanguageLayoutId(): string | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    const raw = window.localStorage.getItem(LAST_LANGUAGE_LAYOUT_STORAGE_KEY);
    return raw && raw.trim().length > 0 ? raw.trim() : null;
  } catch {
    return null;
  }
}

export function saveLastLanguageLayoutId(layoutId: string): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    if (!layoutId || !layoutId.trim()) return;
    window.localStorage.setItem(LAST_LANGUAGE_LAYOUT_STORAGE_KEY, layoutId.trim());
  } catch {
    // ignore storage quota/privacy mode errors
  }
}

export type DefaultLayoutSlotKey =
  | 'main'
  | 'english'
  | 'numpad'
  | 'numpadBengali'
  | 'numpad2'
  | 'symbol'
  | 'symbol2'
  | 'themeSwitcher'
  | 'layoutSwitcher'
  | 'phone'
  | 'calculator'
  | 'edit'
  | 'edit2'
  | 'macro';

export type DefaultLayoutsMap = Partial<Record<DefaultLayoutSlotKey, string>>;

export interface LayoutCategorySlotInfo {
  groupKey: string;
  slotKey: DefaultLayoutSlotKey;
  extraSlotKeys?: DefaultLayoutSlotKey[];
  label: string;
}

/**
 * Maps a layout to its category group so Layout Switch cycles only within
 * layouts belonging to the exact same category (e.g. Bengali Avrolink ⇋ Dohati).
 */
export function getLayoutCategorySlot(
  layout:
    | Pick<KeyboardLayout, 'id' | 'category' | 'subCategory' | 'languageTag' | 'transliterationMode'>
    | null
    | undefined,
  defaultLayouts?: DefaultLayoutsMap
): LayoutCategorySlotInfo | null {
  if (!layout) return null;

  if (layout.id === 'layout-macro-default' || layout.subCategory === 'macro') {
    return { groupKey: 'macro', slotKey: 'macro', label: 'Macro' };
  }
  if (layout.subCategory === 'layout_switcher') {
    return {
      groupKey: 'layout_switcher',
      slotKey: 'layoutSwitcher',
      extraSlotKeys: ['themeSwitcher'],
      label: 'Layout Switcher',
    };
  }
  if (layout.category === 'custom') {
    if (layout.transliterationMode === 'banglish' || layout.id === 'layout-bn-banglish') {
      return { groupKey: 'banglish', slotKey: 'main', label: 'Banglish' };
    }
    if (layout.languageTag === 'bn' || layout.subCategory === 'main') {
      return { groupKey: 'main_bn', slotKey: 'main', label: 'Bengali' };
    }
    if (layout.languageTag === 'en') {
      return { groupKey: 'main_en', slotKey: 'english', label: 'English' };
    }
    return { groupKey: 'main_other', slotKey: 'main', label: 'Main' };
  }
  if (layout.category === 'numpad') {
    if (
      layout.subCategory === 'numpad_bengali' ||
      layout.id === defaultLayouts?.numpad2 ||
      layout.id === defaultLayouts?.numpadBengali
    ) {
      return {
        groupKey: 'numpad_bengali',
        slotKey: 'numpad2',
        extraSlotKeys: ['numpadBengali'],
        label: 'Numpad 2',
      };
    }
    return { groupKey: 'numpad', slotKey: 'numpad', label: 'Numpad' };
  }
  if (layout.category === 'symbol') {
    if (layout.subCategory === 'symbol_2' || layout.id === defaultLayouts?.symbol2) {
      return { groupKey: 'symbol_2', slotKey: 'symbol2', label: 'Symbol 2' };
    }
    return { groupKey: 'symbol', slotKey: 'symbol', label: 'Symbol' };
  }
  if (layout.category === 'edit') {
    if (layout.id === defaultLayouts?.edit2 || layout.id === 'layout-edit2-default') {
      return { groupKey: 'edit', slotKey: 'edit2', label: 'Edit' };
    }
    return { groupKey: 'edit', slotKey: 'edit', label: 'Edit' };
  }
  if (layout.category === 'calculator') {
    return { groupKey: 'calculator', slotKey: 'calculator', label: 'Calculator' };
  }
  if (layout.category === 'phone') {
    return { groupKey: 'phone', slotKey: 'phone', label: 'Phone' };
  }
  return null;
}

export interface CategorySwitchResult<T extends DefaultLayoutsMap = DefaultLayoutsMap> {
  nextLayout: KeyboardLayout;
  slotKey: DefaultLayoutSlotKey;
  label: string;
  updatedDefaultLayouts: T;
}

/**
 * Cycles to the next layout in the same category as `currentLayoutId`
 * and updates that category's default layout slot to the newly selected layout.
 * Returns null if there are fewer than 2 layouts in that category.
 */
export function switchWithinLayoutCategory<T extends DefaultLayoutsMap>(
  layouts: KeyboardLayout[],
  currentLayoutId: string,
  defaultLayouts: T
): CategorySwitchResult<T> | null {
  const current = layouts.find((l) => l.id === currentLayoutId);
  if (!current) return null;
  const info = getLayoutCategorySlot(current, defaultLayouts);
  if (!info) return null;

  const groupLayouts = layouts.filter((candidate) => {
    const cInfo = getLayoutCategorySlot(candidate, defaultLayouts);
    return cInfo?.groupKey === info.groupKey;
  });

  if (groupLayouts.length < 2) return null;
  const idx = groupLayouts.findIndex((l) => l.id === current.id);
  const nextLayout = groupLayouts[(idx + 1) % groupLayouts.length];
  if (!nextLayout || nextLayout.id === current.id) return null;

  const nextDefaults: Record<string, string | undefined> = {
    ...defaultLayouts,
    [info.slotKey]: nextLayout.id,
  };
  if (info.extraSlotKeys) {
    for (const extra of info.extraSlotKeys) {
      nextDefaults[extra] = nextLayout.id;
    }
  }

  return {
    nextLayout,
    slotKey: info.slotKey,
    label: info.label,
    updatedDefaultLayouts: nextDefaults as T,
  };
}


export type SpacebarSwipeMode = 'cursor' | 'other' | 'change_language';
export type SpacebarSwipeActionType = 'cursor' | 'change_language' | LongPressAction;

export interface SpacebarSwipeDirectionSettings {
  spacebarSwipeAction?: SpacebarSwipeMode;
  spacebarSwipeLeftAction?: SpacebarSwipeActionType;
  spacebarSwipeRightAction?: SpacebarSwipeActionType;
  spacebarLongPressSwipeAction?: SpacebarSwipeMode;
  spacebarLongPressSwipeLeftAction?: SpacebarSwipeActionType;
  spacebarLongPressSwipeRightAction?: SpacebarSwipeActionType;
}

export function isOtherSpacebarSwipeMode(mode?: SpacebarSwipeMode): boolean {
  return mode === 'other' || mode === 'change_language';
}

export function spacebarActionToLongPressAction(
  action?: SpacebarSwipeActionType
): LongPressAction {
  if (!action || action === 'cursor') return 'None';
  if (action === 'change_language') return 'SWITCH_NEXT_LANG';
  if ((LONG_PRESS_ACTIONS as readonly string[]).includes(action)) {
    return action as LongPressAction;
  }
  return 'None';
}

export function resolveSpacebarSwipeAction(
  settings: SpacebarSwipeDirectionSettings,
  isLongPress: boolean,
  direction: 'left' | 'right'
): SpacebarSwipeActionType {
  if (isLongPress) {
    const rawMode = settings.spacebarLongPressSwipeAction ?? 'other';
    const fallback: SpacebarSwipeActionType =
      rawMode === 'cursor'
        ? 'cursor'
        : rawMode === 'change_language'
        ? 'change_language'
        : 'SWITCH_NEXT_LANG';
    return direction === 'left'
      ? settings.spacebarLongPressSwipeLeftAction ?? fallback
      : settings.spacebarLongPressSwipeRightAction ?? fallback;
  }
  const rawMode = settings.spacebarSwipeAction ?? 'cursor';
  const fallback: SpacebarSwipeActionType =
    rawMode === 'cursor'
      ? 'cursor'
      : rawMode === 'change_language'
      ? 'change_language'
      : 'SWITCH_NEXT_LANG';
  return direction === 'left'
    ? settings.spacebarSwipeLeftAction ?? fallback
    : settings.spacebarSwipeRightAction ?? fallback;
}

export const LAYOUT_INDICATOR_COLOR_PALETTE: ReadonlyArray<{ hex: string; label: string }> = [
  { hex: '#10b981', label: 'Emerald' },
  { hex: '#f59e0b', label: 'Amber' },
  { hex: '#3b82f6', label: 'Blue' },
  { hex: '#f43f5e', label: 'Rose' },
  { hex: '#8b5cf6', label: 'Violet' },
  { hex: '#06b6d4', label: 'Cyan' },
  { hex: '#f97316', label: 'Orange' },
  { hex: '#ec4899', label: 'Pink' },
];

export function isBengaliIndicatorLayout(
  layout: Pick<KeyboardLayout, 'languageTag'> | null | undefined
): boolean {
  return Boolean(layout && layout.languageTag === 'bn');
}

export function resolveLayoutIndicatorColor(
  layout: Pick<KeyboardLayout, 'id' | 'languageTag'>,
  colorMap: Record<string, string> | undefined,
  allLayouts: ReadonlyArray<Pick<KeyboardLayout, 'id' | 'languageTag'>>
): string {
  const configured = colorMap?.[layout.id];
  if (configured && configured.trim()) return configured.trim();
  const bnLayouts = allLayouts.filter((l) => l.languageTag === 'bn');
  const idx = bnLayouts.findIndex((l) => l.id === layout.id);
  const safeIdx = idx >= 0 ? idx : 0;
  return LAYOUT_INDICATOR_COLOR_PALETTE[safeIdx % LAYOUT_INDICATOR_COLOR_PALETTE.length].hex;
}

export function reorderLayoutsByIds<T extends { id: string }>(
  layouts: ReadonlyArray<T>,
  fromId: string,
  toId: string
): T[] {
  if (!fromId || !toId || fromId === toId) return [...layouts];
  const fromIdx = layouts.findIndex((l) => l.id === fromId);
  const toIdx = layouts.findIndex((l) => l.id === toId);
  if (fromIdx < 0 || toIdx < 0) return [...layouts];
  const next = [...layouts];
  const [moved] = next.splice(fromIdx, 1);
  next.splice(toIdx, 0, moved);
  return next;
}

