import {
  KeyboardLayout,
  KeyboardTheme,
  TalGolState,
} from '../types/keyboard';
import { applyThemeWithRecommendedBundle } from './themePresetBundles';

/**
 * Extracts layout IDs matching any layout ID or layout name references
 * found in an imported theme JSON object.
 */
export function extractMatchedLayoutIdsFromTheme(
  theme: Partial<KeyboardTheme> & Record<string, unknown>,
  layouts: KeyboardLayout[]
): string[] {
  if (!theme || !Array.isArray(layouts) || layouts.length === 0) return [];

  const candidateTokens = new Set<string>();

  const collectStrings = (val: unknown) => {
    if (!val) return;
    if (typeof val === 'string' && val.trim()) {
      candidateTokens.add(val.trim().toLowerCase());
    } else if (Array.isArray(val)) {
      for (const item of val) {
        if (typeof item === 'string' && item.trim()) {
          candidateTokens.add(item.trim().toLowerCase());
        } else if (item && typeof item === 'object') {
          const obj = item as Record<string, unknown>;
          if (typeof obj.id === 'string' && obj.id.trim()) {
            candidateTokens.add(obj.id.trim().toLowerCase());
          }
          if (typeof obj.name === 'string' && obj.name.trim()) {
            candidateTokens.add(obj.name.trim().toLowerCase());
          }
        }
      }
    }
  };

  collectStrings(theme.applicableLayouts);
  collectStrings(theme.applicableLayoutNames);
  collectStrings(theme.layoutNames);
  collectStrings(theme.layouts);
  if (typeof theme.layoutName === 'string') collectStrings(theme.layoutName);
  if (typeof theme.layoutId === 'string') collectStrings(theme.layoutId);

  if (theme.perLayoutBackgrounds && typeof theme.perLayoutBackgrounds === 'object') {
    for (const key of Object.keys(theme.perLayoutBackgrounds)) {
      if (key && key !== 'default') {
        candidateTokens.add(key.trim().toLowerCase());
      }
    }
  }

  if (candidateTokens.size === 0) return [];

  return layouts
    .filter((lay) => {
      const idLower = lay.id.trim().toLowerCase();
      const nameLower = lay.name.trim().toLowerCase();
      return candidateTokens.has(idLower) || candidateTokens.has(nameLower);
    })
    .map((lay) => lay.id);
}

/**
 * Resolves the effective scope and layout IDs:
 * If scope is 'single' but selectedLayoutIds is empty, falls back to 'all'.
 */
export function normalizeLayoutSelectionScope(
  scope: 'all' | 'single',
  selectedLayoutIds: string[]
): { effectiveScope: 'all' | 'single'; layoutIds: string[] } {
  const uniqueIds = Array.from(new Set(selectedLayoutIds.filter(Boolean)));
  if (scope === 'all' || uniqueIds.length === 0) {
    return { effectiveScope: 'all', layoutIds: [] };
  }
  return { effectiveScope: 'single', layoutIds: uniqueIds };
}

/**
 * Updates layoutThemeMap without clobbering unrelated layouts.
 * Removes stale assignments pointing to `themeId` for layouts no longer selected,
 * then assigns `themeId` to each layout in `selectedLayoutIds`.
 */
export function assignThemeToSpecificLayoutsInMap(
  currentMap: Record<string, string> | undefined,
  themeId: string,
  selectedLayoutIds: string[]
): Record<string, string> {
  const nextMap: Record<string, string> = {};
  const selectedSet = new Set(selectedLayoutIds);

  if (currentMap) {
    for (const [layId, mappedThemeId] of Object.entries(currentMap)) {
      // Keep other layouts' themes intact; only prune stale entries for THIS theme if deselected
      if (mappedThemeId !== themeId || selectedSet.has(layId)) {
        nextMap[layId] = mappedThemeId;
      }
    }
  }

  for (const layId of selectedLayoutIds) {
    nextMap[layId] = themeId;
  }

  return nextMap;
}

/**
 * Applies a theme either globally ('all') or only to selected layouts ('single').
 * When 'single', other layouts keep their existing theme (activeThemeId or their own layoutThemeMap entry).
 */
export function applyThemeToScope(
  prev: TalGolState,
  theme: KeyboardTheme,
  scope: 'all' | 'single',
  selectedLayoutIds: string[]
): TalGolState {
  const { effectiveScope, layoutIds } = normalizeLayoutSelectionScope(scope, selectedLayoutIds);

  const updatedTheme: KeyboardTheme = {
    ...theme,
    applicableLayouts: effectiveScope === 'single' ? layoutIds : [],
  };

  const exists = prev.themes.some((t) => t.id === updatedTheme.id);
  const nextThemes = exists
    ? prev.themes.map((t) => (t.id === updatedTheme.id ? updatedTheme : t))
    : [updatedTheme, ...prev.themes];

  if (effectiveScope === 'all') {
    const withThemes: TalGolState = {
      ...prev,
      themes: nextThemes,
    };
    const bundled = applyThemeWithRecommendedBundle(withThemes, updatedTheme);
    return {
      ...bundled,
      activeThemeId: updatedTheme.id,
      settings: {
        ...bundled.settings,
        layoutThemeMap: {},
      },
    };
  }

  const nextLayoutThemeMap = assignThemeToSpecificLayoutsInMap(
    prev.settings.layoutThemeMap,
    updatedTheme.id,
    layoutIds
  );

  return {
    ...prev,
    themes: nextThemes,
    settings: {
      ...prev.settings,
      layoutThemeMap: nextLayoutThemeMap,
    },
  };
}

/**
 * Adds a newly saved ("Save As") theme to state.themes and applies/targets the chosen layouts
 * without clobbering unrelated layouts when scope is 'single'.
 */
export function saveAsThemeWithScope(
  prev: TalGolState,
  baseTheme: KeyboardTheme,
  newName: string,
  scope: 'all' | 'single',
  selectedLayoutIds: string[],
  customId?: string
): { nextState: TalGolState; createdTheme: KeyboardTheme } {
  const { effectiveScope, layoutIds } = normalizeLayoutSelectionScope(scope, selectedLayoutIds);
  const createdTheme: KeyboardTheme = {
    ...baseTheme,
    id: customId || `theme-custom-${Date.now()}`,
    name: newName.trim() || baseTheme.name,
    source: 'custom',
    applicableLayouts: effectiveScope === 'single' ? layoutIds : [],
    perKeyStyles: { ...(baseTheme.perKeyStyles ?? {}) },
    perLayoutBackgrounds: { ...(baseTheme.perLayoutBackgrounds ?? {}) },
  };

  const nextThemes = [...prev.themes, createdTheme];

  if (effectiveScope === 'all') {
    return {
      createdTheme,
      nextState: {
        ...prev,
        themes: nextThemes,
        activeThemeId: createdTheme.id,
        settings: {
          ...prev.settings,
          layoutThemeMap: {},
        },
      },
    };
  }

  const nextLayoutThemeMap = assignThemeToSpecificLayoutsInMap(
    prev.settings.layoutThemeMap,
    createdTheme.id,
    layoutIds
  );

  return {
    createdTheme,
    nextState: {
      ...prev,
      themes: nextThemes,
      settings: {
        ...prev.settings,
        layoutThemeMap: nextLayoutThemeMap,
      },
    },
  };
}

/**
 * Imports one or more themes into state.themes and applies the primary imported theme
 * to either all layouts or selected layouts only.
 */
export function importThemesWithScope(
  prev: TalGolState,
  importedThemes: KeyboardTheme[],
  scope: 'all' | 'single',
  selectedLayoutIds: string[]
): { nextState: TalGolState; primaryTheme: KeyboardTheme } {
  const { effectiveScope, layoutIds } = normalizeLayoutSelectionScope(scope, selectedLayoutIds);
  const normalizedList = importedThemes.map((item) => ({
    ...item,
    applicableLayouts: effectiveScope === 'single' ? layoutIds : [],
    perKeyStyles: { ...(item.perKeyStyles ?? {}) },
    perLayoutBackgrounds: { ...(item.perLayoutBackgrounds ?? {}) },
  }));

  const primaryTheme = normalizedList[0];
  let nextThemes = [...prev.themes];
  for (const item of normalizedList) {
    const existingIdx = nextThemes.findIndex((t) => t.id === item.id);
    if (existingIdx >= 0) {
      nextThemes[existingIdx] = item;
    } else {
      nextThemes.push(item);
    }
  }

  if (effectiveScope === 'all') {
    return {
      primaryTheme,
      nextState: {
        ...prev,
        themes: nextThemes,
        activeThemeId: primaryTheme.id,
        settings: {
          ...prev.settings,
          layoutThemeMap: {},
        },
      },
    };
  }

  const nextLayoutThemeMap = assignThemeToSpecificLayoutsInMap(
    prev.settings.layoutThemeMap,
    primaryTheme.id,
    layoutIds
  );

  return {
    primaryTheme,
    nextState: {
      ...prev,
      themes: nextThemes,
      settings: {
        ...prev.settings,
        layoutThemeMap: nextLayoutThemeMap,
      },
    },
  };
}

/**
 * Checks whether a theme is currently active globally or assigned to specific layouts.
 */
export function getThemeAssignmentStatus(
  state: TalGolState,
  themeId: string
): { isGlobalActive: boolean; assignedLayoutIds: string[]; isAnyActive: boolean } {
  const map = state.settings.layoutThemeMap || {};
  const assignedLayoutIds = Object.entries(map)
    .filter(([, mappedThemeId]) => mappedThemeId === themeId)
    .map(([layId]) => layId);
  const isGlobalActive = state.activeThemeId === themeId;
  // Note: If another theme is mapped to ALL layouts, isGlobalActive might still be true in state.activeThemeId,
  // but any layout without an override uses state.activeThemeId.
  const anyUnmappedLayouts = state.layouts.some((l) => !map[l.id]);
  const isEffectiveGlobal = isGlobalActive && anyUnmappedLayouts;
  return {
    isGlobalActive: isEffectiveGlobal,
    assignedLayoutIds,
    isAnyActive: isEffectiveGlobal || assignedLayoutIds.length > 0,
  };
}
