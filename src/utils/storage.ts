import {
  DEFAULT_LAYOUTS,
  DEFAULT_PANDORA_ANIMATED_CONFIG,
  DEFAULT_SUGGESTION_TOOL_ORDER,
  INITIAL_TALGOL_STATE,
  READY_THEMES,
} from '../data/defaultData';
import { SuggestionToolId, TalGolState } from '../types/keyboard';
import { enforcePandoraClassicLimit } from './themePresetBundles';
import { mergeAiVoiceHubConfig } from './aiVoiceHub';
import { mergeKeyboardSceneEffectsConfig } from './keyboardSceneEffects';
import { mergeSpacebarAquariumConfig } from './spacebarHopEffects';

const DB_NAME = 'talgol_keyboard_db';
const STORE_NAME = 'state_store';
const STATE_KEY = 'talgol_app_state_v1';
const LS_FALLBACK_KEY = 'talgol_app_state_ls_v1';

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function loadTalGolState(): Promise<TalGolState> {
  try {
    const db = await openDB();
    const loaded = await new Promise<TalGolState | null>((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(STATE_KEY);
      req.onsuccess = () => resolve((req.result as TalGolState) ?? null);
      req.onerror = () => resolve(null);
    });
    if (loaded) {
      return mergeWithDefaults(loaded);
    }
  } catch {
    // Fallback to localStorage below
  }

  try {
    const raw = localStorage.getItem(LS_FALLBACK_KEY);
    if (raw) {
      return mergeWithDefaults(JSON.parse(raw) as Partial<TalGolState>);
    }
  } catch {
    // Ignore parse error
  }
  return INITIAL_TALGOL_STATE;
}

export async function saveTalGolState(state: TalGolState): Promise<void> {
  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(state, STATE_KEY);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    try {
      localStorage.setItem(LS_FALLBACK_KEY, JSON.stringify(state));
    } catch {
      // Quota exceeded on localStorage fallback
    }
  }
}

export async function resetTalGolState(): Promise<TalGolState> {
  try {
    const db = await openDB();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(STATE_KEY);
      tx.oncomplete = () => resolve();
    });
  } catch {
    // Ignore
  }
  try {
    localStorage.removeItem(LS_FALLBACK_KEY);
  } catch {
    // Ignore
  }
  return INITIAL_TALGOL_STATE;
}

function normalizeSuggestionOrder(saved?: SuggestionToolId[]): SuggestionToolId[] {
  if (!Array.isArray(saved) || saved.length === 0) {
    return DEFAULT_SUGGESTION_TOOL_ORDER;
  }
  const validSet = new Set<SuggestionToolId>(DEFAULT_SUGGESTION_TOOL_ORDER);
  const seen = new Set<SuggestionToolId>();
  const ordered: SuggestionToolId[] = [];
  for (const id of saved) {
    if (validSet.has(id) && !seen.has(id)) {
      seen.add(id);
      ordered.push(id);
    }
  }
  for (const id of DEFAULT_SUGGESTION_TOOL_ORDER) {
    if (!seen.has(id)) {
      ordered.push(id);
    }
  }
  return ordered;
}

export function mergeWithDefaults(partial: Partial<TalGolState>): TalGolState {
  const existingThemes = partial.themes?.length ? partial.themes : INITIAL_TALGOL_STATE.themes;
  const existingThemeIds = new Set(existingThemes.map((t) => t.id));
  const missingReadyThemes = READY_THEMES.filter((rt) => !existingThemeIds.has(rt.id));
  const mergedThemes = enforcePandoraClassicLimit([...missingReadyThemes, ...existingThemes]);
  const validThemeIdSet = new Set(mergedThemes.map((t) => t.id));
  const isLegacyBuiltInDefault =
    partial.activeThemeId === 'theme-obsidian-slate' ||
    partial.activeThemeId === 'theme-scheme-1' ||
    !partial.activeThemeId;

  const requestedThemeId = isLegacyBuiltInDefault
    ? 'ps-material-sage'
    : partial.activeThemeId;

  const resolvedActiveThemeId =
    requestedThemeId && validThemeIdSet.has(requestedThemeId)
      ? requestedThemeId
      : (validThemeIdSet.has('ps-material-sage')
          ? 'ps-material-sage'
          : mergedThemes[0]?.id ?? INITIAL_TALGOL_STATE.activeThemeId);

  const deletedLayoutIdSet = new Set(partial.settings?.deletedLayoutIds ?? []);
  const existingLayouts = partial.layouts?.length ? partial.layouts : INITIAL_TALGOL_STATE.layouts;
  const existingLayoutIds = new Set(existingLayouts.map((l) => l.id));
  const missingBuiltInLayouts = DEFAULT_LAYOUTS.filter(
    (dl) => !existingLayoutIds.has(dl.id) && !deletedLayoutIdSet.has(dl.id)
  );
  const mergedLayouts = [...existingLayouts, ...missingBuiltInLayouts];

  const legacySpaceSwipe = partial.settings?.spacebarCursorSwipe;
  const spacebarSwipeEnabled =
    partial.settings?.spacebarSwipeEnabled ??
    (legacySpaceSwipe !== undefined ? legacySpaceSwipe : INITIAL_TALGOL_STATE.settings.spacebarSwipeEnabled);

  return {
    ...INITIAL_TALGOL_STATE,
    ...partial,
    settings: {
      ...INITIAL_TALGOL_STATE.settings,
      ...(partial.settings ?? {}),
      keyHintsVisible:
        partial.settings?.keyHintsVisible ?? INITIAL_TALGOL_STATE.settings.keyHintsVisible,
      showLayoutIndicator:
        partial.settings?.showLayoutIndicator ??
        INITIAL_TALGOL_STATE.settings.showLayoutIndicator,
      layoutIndicatorColors: {
        ...(INITIAL_TALGOL_STATE.settings.layoutIndicatorColors ?? {}),
        ...(partial.settings?.layoutIndicatorColors ?? {}),
      },
      spacebarCursorSwipe: spacebarSwipeEnabled,
      spacebarSwipeEnabled,
      spacebarSwipeAction:
        partial.settings?.spacebarSwipeAction ?? INITIAL_TALGOL_STATE.settings.spacebarSwipeAction,
      spacebarSwipeLeftAction:
        partial.settings?.spacebarSwipeLeftAction ??
        (partial.settings?.spacebarSwipeAction === 'other'
          ? 'SWITCH_NEXT_LANG'
          : partial.settings?.spacebarSwipeAction) ??
        INITIAL_TALGOL_STATE.settings.spacebarSwipeLeftAction,
      spacebarSwipeRightAction:
        partial.settings?.spacebarSwipeRightAction ??
        (partial.settings?.spacebarSwipeAction === 'other'
          ? 'SWITCH_NEXT_LANG'
          : partial.settings?.spacebarSwipeAction) ??
        INITIAL_TALGOL_STATE.settings.spacebarSwipeRightAction,
      spacebarLongPressSwipeEnabled:
        partial.settings?.spacebarLongPressSwipeEnabled ??
        INITIAL_TALGOL_STATE.settings.spacebarLongPressSwipeEnabled,
      spacebarLongPressSwipeAction:
        partial.settings?.spacebarLongPressSwipeAction ??
        INITIAL_TALGOL_STATE.settings.spacebarLongPressSwipeAction,
      spacebarLongPressSwipeLeftAction:
        partial.settings?.spacebarLongPressSwipeLeftAction ??
        (partial.settings?.spacebarLongPressSwipeAction === 'other'
          ? 'SWITCH_NEXT_LANG'
          : partial.settings?.spacebarLongPressSwipeAction) ??
        INITIAL_TALGOL_STATE.settings.spacebarLongPressSwipeLeftAction,
      spacebarLongPressSwipeRightAction:
        partial.settings?.spacebarLongPressSwipeRightAction ??
        (partial.settings?.spacebarLongPressSwipeAction === 'other'
          ? 'SWITCH_NEXT_LANG'
          : partial.settings?.spacebarLongPressSwipeAction) ??
        INITIAL_TALGOL_STATE.settings.spacebarLongPressSwipeRightAction,
      deskBarCursorGestureEnabled:
        partial.settings?.deskBarCursorGestureEnabled ??
        INITIAL_TALGOL_STATE.settings.deskBarCursorGestureEnabled,
      keyboardGesturesEnabled:
        partial.settings?.keyboardGesturesEnabled ??
        INITIAL_TALGOL_STATE.settings.keyboardGesturesEnabled,
      keyboardGestures:
        partial.settings?.keyboardGestures ?? INITIAL_TALGOL_STATE.settings.keyboardGestures,
      suggestionToolOrder: normalizeSuggestionOrder(partial.settings?.suggestionToolOrder),
      emojiFontPreset:
        partial.settings?.emojiFontPreset ?? INITIAL_TALGOL_STATE.settings.emojiFontPreset,
      customEmojiFontId:
        partial.settings?.customEmojiFontId ?? INITIAL_TALGOL_STATE.settings.customEmojiFontId,
      aiVoiceHub: mergeAiVoiceHubConfig(partial.settings?.aiVoiceHub),
      numberRowHeightPx:
        partial.settings?.numberRowHeightPx ?? INITIAL_TALGOL_STATE.settings.numberRowHeightPx,
      numberRowKeys:
        partial.settings?.numberRowKeys ?? INITIAL_TALGOL_STATE.settings.numberRowKeys,
      textEditingRowHeightPx:
        partial.settings?.textEditingRowHeightPx ??
        INITIAL_TALGOL_STATE.settings.textEditingRowHeightPx,
      textEditingRowKeys:
        partial.settings?.textEditingRowKeys ?? INITIAL_TALGOL_STATE.settings.textEditingRowKeys,
      guessMissingLetters:
        partial.settings?.guessMissingLetters ?? INITIAL_TALGOL_STATE.settings.guessMissingLetters,
      keyboardShowTransition:
        partial.settings?.keyboardShowTransition ??
        INITIAL_TALGOL_STATE.settings.keyboardShowTransition,
      layoutChangeTransition:
        partial.settings?.layoutChangeTransition ??
        INITIAL_TALGOL_STATE.settings.layoutChangeTransition,
      transitionDurationMs:
        partial.settings?.transitionDurationMs ??
        INITIAL_TALGOL_STATE.settings.transitionDurationMs,
      transitionSound:
        partial.settings?.transitionSound ?? INITIAL_TALGOL_STATE.settings.transitionSound,
      customTransitionSoundId:
        partial.settings?.customTransitionSoundId ??
        INITIAL_TALGOL_STATE.settings.customTransitionSoundId,
      deletedLayoutIds: Array.from(deletedLayoutIdSet),
      defaultLayouts: {
        ...INITIAL_TALGOL_STATE.settings.defaultLayouts,
        ...(partial.settings?.defaultLayouts ?? {}),
      },
    },
    ruleSettings: {
      ...INITIAL_TALGOL_STATE.ruleSettings,
      ...(partial.ruleSettings ?? {}),
    },
    size: {
      ...INITIAL_TALGOL_STATE.size,
      ...(partial.size ?? {}),
      paddingTopPx: partial.size?.paddingTopPx ?? INITIAL_TALGOL_STATE.size.paddingTopPx,
      borderKeyGapLeftPx:
        partial.size?.borderKeyGapLeftPx ?? INITIAL_TALGOL_STATE.size.borderKeyGapLeftPx,
      borderKeyGapRightPx:
        partial.size?.borderKeyGapRightPx ?? INITIAL_TALGOL_STATE.size.borderKeyGapRightPx,
      borderKeyGapTopPx:
        partial.size?.borderKeyGapTopPx ?? INITIAL_TALGOL_STATE.size.borderKeyGapTopPx,
      borderKeyGapBottomPx:
        partial.size?.borderKeyGapBottomPx ?? INITIAL_TALGOL_STATE.size.borderKeyGapBottomPx,
      topRowSuggestionGapPx:
        partial.size?.topRowSuggestionGapPx ?? INITIAL_TALGOL_STATE.size.topRowSuggestionGapPx,
    },
    perLayoutSizes: partial.perLayoutSizes ?? {},
    effect: {
      ...INITIAL_TALGOL_STATE.effect,
      ...(partial.effect ?? {}),
      pressEffectEnabled:
        partial.effect?.pressEffectEnabled ?? INITIAL_TALGOL_STATE.effect.pressEffectEnabled,
      letterPressEffect:
        partial.effect?.letterPressEffect ??
        partial.effect?.pressEffect ??
        INITIAL_TALGOL_STATE.effect.letterPressEffect,
      spacePressEffect:
        partial.effect?.spacePressEffect ?? INITIAL_TALGOL_STATE.effect.spacePressEffect,
      enterPressEffect:
        partial.effect?.enterPressEffect ?? INITIAL_TALGOL_STATE.effect.enterPressEffect,
      backspacePressEffect:
        partial.effect?.backspacePressEffect ?? INITIAL_TALGOL_STATE.effect.backspacePressEffect,
      effectSpeed: partial.effect?.effectSpeed ?? INITIAL_TALGOL_STATE.effect.effectSpeed,
      effectSize: partial.effect?.effectSize ?? INITIAL_TALGOL_STATE.effect.effectSize,
      effectGlowIntensity:
        partial.effect?.effectGlowIntensity ?? INITIAL_TALGOL_STATE.effect.effectGlowIntensity,
      effectParticleAmount:
        partial.effect?.effectParticleAmount ?? INITIAL_TALGOL_STATE.effect.effectParticleAmount,
      effectUseCustomColor:
        partial.effect?.effectUseCustomColor ?? INITIAL_TALGOL_STATE.effect.effectUseCustomColor,
      effectCustomColor:
        partial.effect?.effectCustomColor ?? INITIAL_TALGOL_STATE.effect.effectCustomColor,
      effectSoundEnabled:
        partial.effect?.effectSoundEnabled ?? INITIAL_TALGOL_STATE.effect.effectSoundEnabled,
      keyboardTopShape: (() => {
        const raw = partial.effect?.keyboardTopShape as string | undefined;
        const valid = new Set([
          'default',
          'rounded',
          'pill_gap',
          'crown_arch',
          'twin_pods',
          'bevel_hex',
          'floating_ribbon',
          'stepped_terrace',
          'concave_dip',
          'bracket_wing',
          'scallop_lace',
          'cathedral_arch',
          'chevron_crown',
          'notch_capsule',
          'wave_crest',
          'double_bezel',
          'dual_toolbar_bar',
          'single_dewdrop_bar',
        ]);
        if (raw && valid.has(raw)) {
          return raw as import('../types/keyboard').KeyboardTopShape;
        }
        return INITIAL_TALGOL_STATE.effect.keyboardTopShape;
      })(),
      topShapeGapPx:
        partial.effect?.topShapeGapPx ?? INITIAL_TALGOL_STATE.effect.topShapeGapPx,
      topShapeSideInsetPx:
        partial.effect?.topShapeSideInsetPx ?? INITIAL_TALGOL_STATE.effect.topShapeSideInsetPx,
      topShapeRadiusPx:
        partial.effect?.topShapeRadiusPx ?? INITIAL_TALGOL_STATE.effect.topShapeRadiusPx,
      topShapeGlassTint:
        partial.effect?.topShapeGlassTint ?? INITIAL_TALGOL_STATE.effect.topShapeGlassTint,
      topShapeAccentRim:
        partial.effect?.topShapeAccentRim ?? INITIAL_TALGOL_STATE.effect.topShapeAccentRim,
      topShapeMatrixRadiusPx:
        partial.effect?.topShapeMatrixRadiusPx ??
        INITIAL_TALGOL_STATE.effect.topShapeMatrixRadiusPx,
      popupShapeStyle:
        partial.effect?.popupShapeStyle ?? INITIAL_TALGOL_STATE.effect.popupShapeStyle,
      popupAnimation:
        partial.effect?.popupAnimation ?? INITIAL_TALGOL_STATE.effect.popupAnimation,
      popupPosition:
        partial.effect?.popupPosition ?? INITIAL_TALGOL_STATE.effect.popupPosition,
      popupStickerStyle:
        partial.effect?.popupStickerStyle ?? INITIAL_TALGOL_STATE.effect.popupStickerStyle,
      popupMotionPreset:
        partial.effect?.popupMotionPreset ?? INITIAL_TALGOL_STATE.effect.popupMotionPreset,
      popupOffsetY:
        partial.effect?.popupOffsetY ?? INITIAL_TALGOL_STATE.effect.popupOffsetY,
      randomPopupEnabled:
        partial.effect?.randomPopupEnabled ?? INITIAL_TALGOL_STATE.effect.randomPopupEnabled,
      toolbarOutline: {
        ...INITIAL_TALGOL_STATE.effect.toolbarOutline!,
        ...(partial.effect?.toolbarOutline ?? {}),
      },
      suggestionBarConfig: {
        ...INITIAL_TALGOL_STATE.effect.suggestionBarConfig!,
        ...(partial.effect?.suggestionBarConfig ?? {}),
        buddy:
          partial.effect?.suggestionBarConfig?.buddy === 'rgb_gamer_boy'
            ? 'gamer_boy_rgb'
            : partial.effect?.suggestionBarConfig?.buddy === 'cute_girl_typer'
            ? 'gamer_girl_rgb'
            : partial.effect?.suggestionBarConfig?.buddy === 'cute_cat_typer'
            ? 'gamer_cat_rgb'
            : partial.effect?.suggestionBarConfig?.buddy ??
              INITIAL_TALGOL_STATE.effect.suggestionBarConfig!.buddy,
        buddySlots: (
          partial.effect?.suggestionBarConfig?.buddySlots ??
          INITIAL_TALGOL_STATE.effect.suggestionBarConfig!.buddySlots!
        ).map((slot) =>
          slot.id === 'rgb_gamer_boy'
            ? { ...slot, id: 'gamer_boy_rgb' as const }
            : slot.id === 'cute_girl_typer'
            ? { ...slot, id: 'gamer_girl_rgb' as const }
            : slot.id === 'cute_cat_typer'
            ? { ...slot, id: 'gamer_cat_rgb' as const }
            : slot
        ),
        buddySelectedActivities:
          partial.effect?.suggestionBarConfig?.buddySelectedActivities ??
          INITIAL_TALGOL_STATE.effect.suggestionBarConfig!.buddySelectedActivities,
        buddyUnlockedIds:
          partial.effect?.suggestionBarConfig?.buddyUnlockedIds ??
          INITIAL_TALGOL_STATE.effect.suggestionBarConfig!.buddyUnlockedIds,
        customThemes: partial.effect?.suggestionBarConfig?.customThemes ?? [],
      },
      pandoraAnimated: {
        ...DEFAULT_PANDORA_ANIMATED_CONFIG,
        ...(partial.effect?.pandoraAnimated ?? {}),
      },
      spacebarAquarium: mergeSpacebarAquariumConfig(partial.effect?.spacebarAquarium),
      keyboardSceneEffects: mergeKeyboardSceneEffectsConfig(partial.effect?.keyboardSceneEffects),
      perLayoutPressAnimations: partial.effect?.perLayoutPressAnimations ?? {},
      perKeyPressAnimations: partial.effect?.perKeyPressAnimations ?? {},
      perLayoutPerKeyPressAnimations: partial.effect?.perLayoutPerKeyPressAnimations ?? {},
      perLayoutPressEffects: partial.effect?.perLayoutPressEffects ?? {},
      perKeyPressEffects: partial.effect?.perKeyPressEffects ?? {},
      perLayoutPerKeyPressEffects: partial.effect?.perLayoutPerKeyPressEffects ?? {},
    },
    sound: {
      ...INITIAL_TALGOL_STATE.sound,
      ...(partial.sound ?? {}),
    },
    perLayoutSounds: partial.perLayoutSounds ?? {},
    layouts: mergedLayouts,
    rules: (partial.rules ?? INITIAL_TALGOL_STATE.rules ?? []).filter(
      (r) => !/^rule-[1-8]$/.test(r.id)
    ),
    changeToRules: (partial.changeToRules ?? INITIAL_TALGOL_STATE.changeToRules ?? []).filter(
      (r) => !/^cto-[1-3]$/.test(r.id)
    ),
    activeThemeId: resolvedActiveThemeId,
    themes: mergedThemes,
    customSounds: partial.customSounds ?? INITIAL_TALGOL_STATE.customSounds,
    customFonts: partial.customFonts ?? INITIAL_TALGOL_STATE.customFonts,
    textShortcuts: partial.textShortcuts ?? INITIAL_TALGOL_STATE.textShortcuts,
  };
}

export function downloadJsonFile(data: unknown, filename: string): void {
  const safeName = filename.trim().replace(/[\\/:*?"<>|]+/g, '_') || 'talgol_export';
  const finalName = safeName.toLowerCase().endsWith('.json') ? safeName : `${safeName}.json`;
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = finalName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}
