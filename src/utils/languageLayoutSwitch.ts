import type { KeyboardLayout } from '../types/keyboard';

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
  const strict = layouts.filter((layout) => isMainLanguageLayout(layout));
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
