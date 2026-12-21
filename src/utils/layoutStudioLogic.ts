import {
  CustomSuggestionToolItem,
  DefaultLayoutAssignments,
  KeyboardKey,
  KeyboardLayout,
  KeyBehaviorConfig,
  LayoutCategory,
  LayoutSubCategory,
  SuggestionToolId,
} from '../types/keyboard';
import { resolveStudioCategoryId, StudioFunctionKeyPreset } from '../data/functionKeyCatalog';
import { DEFAULT_SUGGESTION_TOOL_ORDER } from '../data/defaultData';

export type DefaultLayoutTypeId =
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

export interface DefaultLayoutTypeOption {
  id: DefaultLayoutTypeId;
  label: string;
  slotKey: keyof DefaultLayoutAssignments;
  syncSlotKey?: keyof DefaultLayoutAssignments;
  category: LayoutCategory;
  subCategory?: LayoutSubCategory;
  languageTag?: 'bn' | 'en';
  accentGradient: string;
  cardThemeClass: string;
  badgeClass: string;
  badgeText: string;
}

export const DEFAULT_LAYOUT_TYPE_OPTIONS: DefaultLayoutTypeOption[] = [
  {
    id: 'bengali',
    label: 'Bengali',
    slotKey: 'main',
    category: 'custom',
    subCategory: 'main',
    languageTag: 'bn',
    accentGradient: 'from-emerald-500 to-teal-600',
    cardThemeClass: 'bg-gradient-to-r from-emerald-50 to-teal-50/90 border-emerald-200 hover:border-emerald-400',
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    badgeText: 'বাংলা',
  },
  {
    id: 'english',
    label: 'English',
    slotKey: 'english',
    category: 'custom',
    subCategory: 'main',
    languageTag: 'en',
    accentGradient: 'from-sky-500 to-blue-600',
    cardThemeClass: 'bg-gradient-to-r from-sky-50 to-blue-50/90 border-sky-200 hover:border-sky-400',
    badgeClass: 'bg-sky-100 text-sky-800 border-sky-300',
    badgeText: 'English',
  },
  {
    id: 'numpad',
    label: 'Numpad',
    slotKey: 'numpad',
    category: 'numpad',
    subCategory: 'numpad',
    accentGradient: 'from-amber-500 to-orange-600',
    cardThemeClass: 'bg-gradient-to-r from-amber-50 to-yellow-50/90 border-amber-200 hover:border-amber-400',
    badgeClass: 'bg-amber-100 text-amber-900 border-amber-300',
    badgeText: '123',
  },
  {
    id: 'numpad2',
    label: 'Numpad2',
    slotKey: 'numpad2',
    syncSlotKey: 'numpadBengali',
    category: 'numpad',
    subCategory: 'numpad_bengali',
    accentGradient: 'from-orange-500 to-rose-600',
    cardThemeClass: 'bg-gradient-to-r from-orange-50 to-amber-50/90 border-orange-200 hover:border-orange-400',
    badgeClass: 'bg-orange-100 text-orange-900 border-orange-300',
    badgeText: '১২৩',
  },
  {
    id: 'symbol',
    label: 'Symbol',
    slotKey: 'symbol',
    category: 'symbol',
    subCategory: 'symbol_1',
    accentGradient: 'from-violet-500 to-purple-600',
    cardThemeClass: 'bg-gradient-to-r from-violet-50 to-purple-50/90 border-violet-200 hover:border-violet-400',
    badgeClass: 'bg-violet-100 text-violet-900 border-violet-300',
    badgeText: '?123',
  },
  {
    id: 'symbol2',
    label: 'Symbol2',
    slotKey: 'symbol2',
    category: 'symbol',
    subCategory: 'symbol_2',
    accentGradient: 'from-purple-500 to-fuchsia-600',
    cardThemeClass: 'bg-gradient-to-r from-purple-50 to-fuchsia-50/90 border-purple-200 hover:border-purple-400',
    badgeClass: 'bg-purple-100 text-purple-900 border-purple-300',
    badgeText: '=\\<',
  },
  {
    id: 'edit',
    label: 'Edit',
    slotKey: 'edit',
    category: 'edit',
    subCategory: 'edit',
    accentGradient: 'from-indigo-500 to-blue-600',
    cardThemeClass: 'bg-gradient-to-r from-indigo-50 to-blue-50/90 border-indigo-200 hover:border-indigo-400',
    badgeClass: 'bg-indigo-100 text-indigo-900 border-indigo-300',
    badgeText: 'Edit',
  },
  {
    id: 'edit2',
    label: 'Edit2',
    slotKey: 'edit2',
    category: 'edit',
    subCategory: 'edit_2',
    accentGradient: 'from-cyan-500 to-sky-600',
    cardThemeClass: 'bg-gradient-to-r from-cyan-50 to-sky-50/90 border-cyan-200 hover:border-cyan-400',
    badgeClass: 'bg-cyan-100 text-cyan-900 border-cyan-300',
    badgeText: 'Edit 2',
  },
  {
    id: 'phone',
    label: 'Phone',
    slotKey: 'phone',
    category: 'phone',
    accentGradient: 'from-rose-500 to-pink-600',
    cardThemeClass: 'bg-gradient-to-r from-rose-50 to-pink-50/90 border-rose-200 hover:border-rose-400',
    badgeClass: 'bg-rose-100 text-rose-900 border-rose-300',
    badgeText: 'Phone',
  },
  {
    id: 'layout_switcher',
    label: 'Layout Switcher',
    slotKey: 'layoutSwitcher',
    syncSlotKey: 'themeSwitcher',
    category: 'phone',
    subCategory: 'layout_switcher',
    accentGradient: 'from-blue-600 to-indigo-700',
    cardThemeClass: 'bg-gradient-to-r from-blue-50 to-indigo-50/90 border-blue-200 hover:border-blue-400',
    badgeClass: 'bg-blue-100 text-blue-900 border-blue-300',
    badgeText: 'Switcher',
  },
  {
    id: 'calculator',
    label: 'Calculator',
    slotKey: 'calculator',
    category: 'calculator',
    subCategory: 'calculator',
    accentGradient: 'from-teal-500 to-emerald-600',
    cardThemeClass: 'bg-gradient-to-r from-teal-50 to-emerald-50/90 border-teal-200 hover:border-teal-400',
    badgeClass: 'bg-teal-100 text-teal-900 border-teal-300',
    badgeText: 'Calc',
  },
  {
    id: 'macro',
    label: 'Macro',
    slotKey: 'macro',
    category: 'custom',
    subCategory: 'macro',
    accentGradient: 'from-fuchsia-500 to-pink-600',
    cardThemeClass: 'bg-gradient-to-r from-fuchsia-50 to-pink-50/90 border-fuchsia-200 hover:border-fuchsia-400',
    badgeClass: 'bg-fuchsia-100 text-fuchsia-900 border-fuchsia-300',
    badgeText: 'Macro',
  },
];

export const UNIQUE_LAYOUT_NAME_WARNING = 'Please give a unique layout name';

export function resolveLayoutTypeOption(layout: KeyboardLayout): DefaultLayoutTypeOption {
  const id = resolveStudioCategoryId(
    layout.category,
    layout.subCategory,
    layout.languageTag,
    layout.id
  );
  return (
    DEFAULT_LAYOUT_TYPE_OPTIONS.find((opt) => opt.id === id) ??
    DEFAULT_LAYOUT_TYPE_OPTIONS[0]
  );
}

export function applyLayoutTypeToLayout(
  layout: KeyboardLayout,
  typeId: DefaultLayoutTypeId
): KeyboardLayout {
  const opt =
    DEFAULT_LAYOUT_TYPE_OPTIONS.find((o) => o.id === typeId) ??
    DEFAULT_LAYOUT_TYPE_OPTIONS[0];
  return {
    ...layout,
    category: opt.category,
    subCategory: opt.subCategory,
    ...(opt.languageTag ? { languageTag: opt.languageTag } : {}),
  };
}

export function formatSetDefaultMessage(option: DefaultLayoutTypeOption): string {
  return `This will be set as default ${option.label} layout.`;
}

export function validateUniqueLayoutName(
  rawName: string,
  existingLayouts: KeyboardLayout[]
): { ok: true; name: string } | { ok: false; error: string } {
  const trimmed = rawName.trim();
  if (!trimmed) {
    return { ok: false, error: UNIQUE_LAYOUT_NAME_WARNING };
  }
  const lower = trimmed.toLowerCase();
  const duplicate = existingLayouts.some((l) => l.name.trim().toLowerCase() === lower);
  if (duplicate) {
    return { ok: false, error: UNIQUE_LAYOUT_NAME_WARNING };
  }
  return { ok: true, name: trimmed };
}

export function overwriteExistingLayout(
  layouts: KeyboardLayout[],
  layoutId: string,
  updatedName: string
): KeyboardLayout[] {
  const cleanName = updatedName.trim();
  return layouts.map((l) =>
    l.id === layoutId
      ? {
          ...l,
          name: cleanName || l.name,
        }
      : l
  );
}

export function createSaveAsLayout(
  layouts: KeyboardLayout[],
  sourceLayout: KeyboardLayout,
  newName: string,
  uniqueIdSuffix?: string
): { layouts: KeyboardLayout[]; created: KeyboardLayout } {
  const suffix =
    uniqueIdSuffix || `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const clone: KeyboardLayout = {
    ...(JSON.parse(JSON.stringify(sourceLayout)) as KeyboardLayout),
    id: `layout-saveas-${suffix}`,
    name: newName.trim(),
    isBuiltIn: false,
  };
  return {
    layouts: [...layouts, clone],
    created: clone,
  };
}

export function deleteExistingLayout(
  layouts: KeyboardLayout[],
  defaultLayouts: DefaultLayoutAssignments,
  layoutIdToDelete: string,
  currentEditingId: string
): {
  layouts: KeyboardLayout[];
  nextEditingId: string;
  nextDefaults: DefaultLayoutAssignments;
  deleted: boolean;
} {
  if (layouts.length <= 1) {
    return {
      layouts,
      nextEditingId: currentEditingId,
      nextDefaults: defaultLayouts,
      deleted: false,
    };
  }
  const remaining = layouts.filter((l) => l.id !== layoutIdToDelete);
  if (remaining.length === layouts.length) {
    return {
      layouts,
      nextEditingId: currentEditingId,
      nextDefaults: defaultLayouts,
      deleted: false,
    };
  }
  const fallbackId = remaining[0].id;
  const nextEditingId =
    currentEditingId === layoutIdToDelete ? fallbackId : currentEditingId;
  const nextDefaults: DefaultLayoutAssignments = { ...defaultLayouts };
  (Object.keys(nextDefaults) as Array<keyof DefaultLayoutAssignments>).forEach((slot) => {
    if (nextDefaults[slot] === layoutIdToDelete) {
      nextDefaults[slot] = fallbackId;
    }
  });
  return {
    layouts: remaining,
    nextEditingId,
    nextDefaults,
    deleted: true,
  };
}

export function applyDefaultLayoutAssignment(
  defaultLayouts: DefaultLayoutAssignments,
  layoutId: string,
  typeId: DefaultLayoutTypeId
): { nextDefaults: DefaultLayoutAssignments; option: DefaultLayoutTypeOption } {
  const option =
    DEFAULT_LAYOUT_TYPE_OPTIONS.find((opt) => opt.id === typeId) ??
    DEFAULT_LAYOUT_TYPE_OPTIONS[0];
  const nextDefaults: DefaultLayoutAssignments = {
    ...defaultLayouts,
    [option.slotKey]: layoutId,
  };
  if (option.syncSlotKey) {
    nextDefaults[option.syncSlotKey] = layoutId;
  }
  return { nextDefaults, option };
}

export function getAssignedDefaultTypeIdsForLayout(
  defaultLayouts: DefaultLayoutAssignments,
  layoutId: string
): DefaultLayoutTypeOption[] {
  return DEFAULT_LAYOUT_TYPE_OPTIONS.filter(
    (opt) =>
      defaultLayouts[opt.slotKey] === layoutId ||
      (opt.syncSlotKey ? defaultLayouts[opt.syncSlotKey] === layoutId : false)
  );
}

export function parseImportedLayoutsJson(
  rawText: string
): { ok: true; imported: KeyboardLayout[] } | { ok: false; error: string } {
  try {
    const parsed = JSON.parse(rawText) as Record<string, unknown>;
    if (Array.isArray(parsed.layouts) && parsed.layouts.length > 0) {
      const list = (parsed.layouts as KeyboardLayout[])
        .filter((l) => l && Array.isArray(l.rows) && l.rows.length > 0)
        .map((l, idx) => ({
          ...l,
          id: `layout-imp-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 5)}`,
          name: l.name || `Imported Layout ${idx + 1}`,
          isBuiltIn: false,
        }));
      if (list.length === 0) {
        return { ok: false, error: 'ফাইলটি সঠিক TalGol লেআউট ব্যাকআপ নয়' };
      }
      return { ok: true, imported: list };
    }

    const incomingLayout = (parsed.layout ?? parsed) as Partial<KeyboardLayout>;
    if (!incomingLayout || !Array.isArray(incomingLayout.rows) || incomingLayout.rows.length === 0) {
      return { ok: false, error: 'ফাইলটি সঠিক TalGol লেআউট ব্যাকআপ নয়' };
    }
    const single: KeyboardLayout = {
      ...(incomingLayout as KeyboardLayout),
      id: `layout-imp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: `${incomingLayout.name || 'Imported Layout'}`,
      isBuiltIn: false,
    };
    return { ok: true, imported: [single] };
  } catch {
    return { ok: false, error: 'JSON ফাইল পড়া যায়নি' };
  }
}

export type IconStyleLayoutFilterGroup = 'all' | 'main' | 'numeric' | 'symbolic' | 'utility';

export interface IconStyleDefaultLayoutMeta {
  typeId: DefaultLayoutTypeId;
  filterGroup: Exclude<IconStyleLayoutFilterGroup, 'all'>;
  gradientClass: string;
  rowSurfaceClass: string;
}

export const ICON_STYLE_DEFAULT_LAYOUT_ORDER: IconStyleDefaultLayoutMeta[] = [
  {
    typeId: 'bengali',
    filterGroup: 'main',
    gradientClass: 'from-emerald-400 via-green-500 to-emerald-600 shadow-emerald-500/35',
    rowSurfaceClass:
      'bg-gradient-to-r from-emerald-50/95 via-lime-50/90 to-green-50/95 border-emerald-300/90 hover:border-emerald-400',
  },
  {
    typeId: 'english',
    filterGroup: 'main',
    gradientClass: 'from-sky-400 via-blue-500 to-indigo-600 shadow-blue-500/35',
    rowSurfaceClass:
      'bg-gradient-to-r from-sky-50/95 via-blue-50/90 to-indigo-50/95 border-sky-200/90 hover:border-sky-400',
  },
  {
    typeId: 'numpad',
    filterGroup: 'numeric',
    gradientClass: 'from-amber-400 via-orange-400 to-orange-500 shadow-amber-500/35',
    rowSurfaceClass:
      'bg-gradient-to-r from-amber-50/95 via-yellow-50/90 to-orange-50/95 border-amber-200/90 hover:border-amber-400',
  },
  {
    typeId: 'numpad2',
    filterGroup: 'numeric',
    gradientClass: 'from-orange-400 via-red-500 to-rose-600 shadow-orange-500/35',
    rowSurfaceClass:
      'bg-gradient-to-r from-orange-50/95 via-rose-50/90 to-amber-50/95 border-orange-200/90 hover:border-orange-400',
  },
  {
    typeId: 'symbol',
    filterGroup: 'symbolic',
    gradientClass: 'from-violet-500 via-purple-600 to-indigo-700 shadow-violet-500/35',
    rowSurfaceClass:
      'bg-gradient-to-r from-violet-50/95 via-purple-50/90 to-indigo-50/95 border-violet-200/90 hover:border-violet-400',
  },
  {
    typeId: 'symbol2',
    filterGroup: 'symbolic',
    gradientClass: 'from-cyan-400 via-sky-500 to-blue-600 shadow-sky-500/35',
    rowSurfaceClass:
      'bg-gradient-to-r from-cyan-50/95 via-sky-50/90 to-blue-50/95 border-cyan-200/90 hover:border-cyan-400',
  },
  {
    typeId: 'edit',
    filterGroup: 'utility',
    gradientClass: 'from-emerald-400 via-green-500 to-teal-600 shadow-green-500/35',
    rowSurfaceClass:
      'bg-gradient-to-r from-emerald-50/95 via-teal-50/90 to-green-50/95 border-emerald-200/90 hover:border-emerald-400',
  },
  {
    typeId: 'edit2',
    filterGroup: 'utility',
    gradientClass: 'from-pink-400 via-fuchsia-500 to-rose-600 shadow-fuchsia-500/35',
    rowSurfaceClass:
      'bg-gradient-to-r from-pink-50/95 via-fuchsia-50/90 to-rose-50/95 border-pink-200/90 hover:border-pink-400',
  },
  {
    typeId: 'calculator',
    filterGroup: 'numeric',
    gradientClass: 'from-cyan-400 via-teal-500 to-sky-600 shadow-teal-500/35',
    rowSurfaceClass:
      'bg-gradient-to-r from-cyan-50/95 via-teal-50/90 to-sky-50/95 border-teal-200/90 hover:border-teal-400',
  },
  {
    typeId: 'phone',
    filterGroup: 'numeric',
    gradientClass: 'from-lime-400 via-green-500 to-emerald-600 shadow-green-500/35',
    rowSurfaceClass:
      'bg-gradient-to-r from-lime-50/95 via-green-50/90 to-emerald-50/95 border-lime-200/90 hover:border-green-400',
  },
  {
    typeId: 'macro',
    filterGroup: 'utility',
    gradientClass: 'from-rose-400 via-pink-500 to-fuchsia-600 shadow-rose-500/35',
    rowSurfaceClass:
      'bg-gradient-to-r from-rose-50/95 via-pink-50/90 to-fuchsia-50/95 border-rose-200/90 hover:border-rose-400',
  },
  {
    typeId: 'layout_switcher',
    filterGroup: 'utility',
    gradientClass: 'from-indigo-500 via-violet-600 to-blue-700 shadow-indigo-500/35',
    rowSurfaceClass:
      'bg-gradient-to-r from-indigo-50/95 via-blue-50/90 to-violet-50/95 border-indigo-200/90 hover:border-indigo-400',
  },
];

export function resolveAssignedDefaultLayout(
  layouts: KeyboardLayout[],
  defaultLayouts: DefaultLayoutAssignments,
  typeId: DefaultLayoutTypeId
): { option: DefaultLayoutTypeOption; layout: KeyboardLayout | undefined } {
  const option =
    DEFAULT_LAYOUT_TYPE_OPTIONS.find((opt) => opt.id === typeId) ??
    DEFAULT_LAYOUT_TYPE_OPTIONS[0];
  const assignedId =
    defaultLayouts[option.slotKey] ??
    (option.syncSlotKey ? defaultLayouts[option.syncSlotKey] : undefined);
  const layout = layouts.find((l) => l.id === assignedId) ?? layouts[0];
  return { option, layout };
}

// ======================== Multi-Tap Logic ========================

export interface MultiTapHistoryEntry {
  keyId: string;
  time: number;
  count: 1 | 2 | 3;
  insertedLen: number;
  priorContextReplaceCount?: number;
  seqBaseBeforeText?: string;
}

export interface MultiTapBaseResolution {
  output: string;
  replaceCount: number;
  nextTapCount: 1 | 2 | 3;
  priorContextReplaceCount: number;
  hasMultiTap: boolean;
}

export interface ContextualOutputResolution {
  output: string;
  replacePrevChars: number;
}

export interface ResolvedTapResult {
  output: string;
  replaceCount: number;
  nextTapCount: 1 | 2 | 3;
  hasMultiTap: boolean;
  addedContextReplace: number;
  seqBaseBeforeText: string;
  matchedContextual: boolean;
}

export function parseTriggerTokens(raw: string): string[] {
  if (!raw) return [];
  if (raw.includes(',') || raw.includes('|')) {
    return raw
      .split(/[,|]+/)
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [raw];
}

export function resolveContextualKeyOutput(
  key: KeyboardKey,
  beforeCursor: string,
  charClasses?: { consonants: string; vowels: string; karcinho: string },
  tapCount: 1 | 2 | 3 = 1,
  isShiftActive = false
): ContextualOutputResolution | null {
  const b = isShiftActive ? key.shiftBehavior : key.behavior;
  if (!b) return null;

  const tapKey = tapCount === 3 ? 'triple' : tapCount === 2 ? 'double' : 'single';

  // 0. Exact preceding specific characters rule (নির্দিষ্ট বর্ণ বা বর্ণসমষ্টির পরে S/D/T + Keep/Replace Prev)
  if (b.afterCharRules && b.afterCharRules.length > 0 && beforeCursor.length > 0) {
    for (const rule of b.afterCharRules) {
      if (!rule.chars) continue;
      const triggers = parseTriggerTokens(rule.chars).sort((x, y) => y.length - x.length);
      const matchedTrigger = triggers.find((t) => t.length > 0 && beforeCursor.endsWith(t));
      if (!matchedTrigger) continue;

      if (tapCount === 3) {
        if (rule.tripleReplaceOutput) {
          return { output: rule.tripleReplaceOutput, replacePrevChars: matchedTrigger.length };
        }
        if (rule.tripleOutput) {
          return { output: rule.tripleOutput, replacePrevChars: 0 };
        }
      } else if (tapCount === 2) {
        if (rule.doubleReplaceOutput) {
          return { output: rule.doubleReplaceOutput, replacePrevChars: matchedTrigger.length };
        }
        if (rule.doubleOutput) {
          return { output: rule.doubleOutput, replacePrevChars: 0 };
        }
      } else {
        if (rule.replaceOutput) {
          return { output: rule.replaceOutput, replacePrevChars: matchedTrigger.length };
        }
        if (rule.output) {
          return {
            output: rule.output,
            replacePrevChars: rule.replacePrev ? matchedTrigger.length : 0,
          };
        }
      }
    }
  }

  const endsWithSpace = /[ \t]$/.test(beforeCursor);
  const isWordStart =
    beforeCursor.length === 0 ||
    /[\s.,!?;:।'"()[\]{}\-—…/\\@#%&*+=<>~`]$/.test(beforeCursor);

  // 1. Word Start (শব্দের শুরুতে Single / Double / Triple) & Sentence Start
  if (isWordStart) {
    if (tapCount === 3 && b.wordStartTriple) {
      return { output: b.wordStartTriple, replacePrevChars: 0 };
    }
    if (tapCount === 2 && b.wordStartDouble) {
      return { output: b.wordStartDouble, replacePrevChars: 0 };
    }
    if (tapCount === 1 && (b.wordStartSingle || b.atSentenceStart)) {
      return { output: (b.wordStartSingle || b.atSentenceStart)!, replacePrevChars: 0 };
    }
  }

  const isStartOrNewline =
    beforeCursor.length === 0 || /^\s*$/.test(beforeCursor) || /\n[ \t]*$/.test(beforeCursor);
  const isAfterSentenceEndSpace = /[.!?।][ \t]+$/.test(beforeCursor);
  if (isStartOrNewline || isAfterSentenceEndSpace) {
    if (tapCount === 1 && b.atSentenceStart) {
      return { output: b.atSentenceStart, replacePrevChars: 0 };
    }
    if (isAfterSentenceEndSpace && b.afterPunctuation && tapCount === 1) {
      return { output: b.afterPunctuation, replacePrevChars: 0 };
    }
    if (endsWithSpace && b.afterSpace && tapCount === 1) {
      return { output: b.afterSpace, replacePrevChars: 0 };
    }
    return null;
  }

  // 2. After Punctuation
  if (/[.,!?;:।'"()[\]{}\-—…/\\@#%&*+=<>~`][ \t]*$/.test(beforeCursor)) {
    if (tapCount === 1 && b.afterPunctuation) {
      return { output: b.afterPunctuation, replacePrevChars: 0 };
    }
    if (endsWithSpace && b.afterSpace && tapCount === 1) {
      return { output: b.afterSpace, replacePrevChars: 0 };
    }
    return null;
  }

  const lastChar = beforeCursor.slice(-1);
  if (!lastChar) return null;

  // 2b. Directly After Spacebar
  if (lastChar === ' ' || lastChar === '\t') {
    return tapCount === 1 && b.afterSpace ? { output: b.afterSpace, replacePrevChars: 0 } : null;
  }
  if (/\s/.test(lastChar)) {
    return null;
  }

  const isCustomKar = charClasses?.karcinho ? charClasses.karcinho.includes(lastChar) : false;
  const isCustomVowel = charClasses?.vowels ? charClasses.vowels.includes(lastChar) : false;
  const isCustomConsonant = charClasses?.consonants
    ? charClasses.consonants.includes(lastChar)
    : false;

  const isKar = isCustomKar || (!charClasses?.karcinho && /[\u09BE-\u09CC\u09D7]/.test(lastChar));
  const isVowel =
    isCustomVowel ||
    (!charClasses?.vowels && /[\u0985-\u0994\u098C\u09E0\u09E1aeiouAEIOU]/.test(lastChar));
  const isConsonant =
    isCustomConsonant ||
    (!charClasses?.consonants &&
      /[\u0995-\u09B9\u09CE\u09DC-\u09DF\u0981-\u0983\u09CDbcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ]/.test(
        lastChar
      ));

  // 3. After Karcinho (Single / Double / Triple)
  if (isKar) {
    if (tapCount === 3 && b.afterKarcinhoTriple) {
      return { output: b.afterKarcinhoTriple, replacePrevChars: 0 };
    }
    if (tapCount === 2 && b.afterKarcinhoDouble) {
      return { output: b.afterKarcinhoDouble, replacePrevChars: 0 };
    }
    if (tapCount === 1) {
      const out = b.afterKarcinhoSingle || b.afterKarcinho || b.afterVowelOrKar;
      return out ? { output: out, replacePrevChars: 0 } : null;
    }
    return null;
  }

  // 4. After Vowel (Single / Double / Triple + Keep Prev vs Replace Prev)
  if (isVowel) {
    const cond = b.afterVowelCond?.[tapKey];
    if (cond?.replacePrevOutput) {
      return { output: cond.replacePrevOutput, replacePrevChars: lastChar.length };
    }
    if (cond?.output) {
      return { output: cond.output, replacePrevChars: 0 };
    }
    if (tapCount === 3 && b.afterVowelTriple) {
      return { output: b.afterVowelTriple, replacePrevChars: 0 };
    }
    if (tapCount === 2 && b.afterVowelDouble) {
      return { output: b.afterVowelDouble, replacePrevChars: 0 };
    }
    if (tapCount === 1) {
      const out = b.afterVowel || b.afterVowelOrKar;
      return out ? { output: out, replacePrevChars: 0 } : null;
    }
    return null;
  }

  // 5. After Consonant (Single / Double / Triple + Keep Prev vs Replace Prev)
  if (isConsonant) {
    const cond = b.afterConsonantCond?.[tapKey];
    if (cond?.replacePrevOutput) {
      return { output: cond.replacePrevOutput, replacePrevChars: lastChar.length };
    }
    if (cond?.output) {
      return { output: cond.output, replacePrevChars: 0 };
    }
    if (tapCount === 3 && b.afterConsonantTriple) {
      return { output: b.afterConsonantTriple, replacePrevChars: 0 };
    }
    if (tapCount === 2 && b.afterConsonantDouble) {
      return { output: b.afterConsonantDouble, replacePrevChars: 0 };
    }
    if (tapCount === 1 && b.afterConsonant) {
      return { output: b.afterConsonant, replacePrevChars: 0 };
    }
    return null;
  }

  return null;
}

function behaviorHasMultiTap(b?: KeyBehaviorConfig): boolean {
  if (!b) return false;
  if (
    b.wordStartDouble ||
    b.wordStartTriple ||
    b.afterVowelDouble ||
    b.afterVowelTriple ||
    b.afterKarcinhoDouble ||
    b.afterKarcinhoTriple ||
    b.afterConsonantDouble ||
    b.afterConsonantTriple ||
    b.afterVowelCond?.double?.output ||
    b.afterVowelCond?.double?.replacePrevOutput ||
    b.afterVowelCond?.triple?.output ||
    b.afterVowelCond?.triple?.replacePrevOutput ||
    b.afterConsonantCond?.double?.output ||
    b.afterConsonantCond?.double?.replacePrevOutput ||
    b.afterConsonantCond?.triple?.output ||
    b.afterConsonantCond?.triple?.replacePrevOutput
  ) {
    return true;
  }
  return Boolean(
    b.afterCharRules?.some(
      (r) => r.doubleOutput || r.doubleReplaceOutput || r.tripleOutput || r.tripleReplaceOutput
    )
  );
}

export function hasKeyMultiTapCapability(key: KeyboardKey, isShiftActive: boolean): boolean {
  if (isShiftActive) {
    return Boolean(
      key.shiftDoublePress ||
        key.shiftTriplePress ||
        key.doublePress ||
        key.triplePress ||
        behaviorHasMultiTap(key.shiftBehavior)
    );
  }
  return Boolean(key.doublePress || key.triplePress || behaviorHasMultiTap(key.behavior));
}

export function resolveMultiTapBaseOutput(
  key: KeyboardKey,
  prev: MultiTapHistoryEntry | null,
  now: number,
  windowMs: number,
  isShiftActive: boolean
): MultiTapBaseResolution {
  const hasMultiTap = hasKeyMultiTapCapability(key, isShiftActive);
  let output = isShiftActive
    ? key.shiftOutput || (key.shiftDoublePress || key.shiftTriplePress ? '' : key.singlePress)
    : key.singlePress;
  let replaceCount = 0;
  let nextTapCount: 1 | 2 | 3 = 1;
  let priorContextReplaceCount = 0;

  if (prev && prev.keyId === key.id && now - prev.time <= windowMs) {
    if (prev.count === 1) {
      const dbl = isShiftActive ? key.shiftDoublePress || key.doublePress : key.doublePress;
      if (dbl) {
        output = dbl;
        replaceCount = prev.insertedLen;
      } else {
        // Double press input field is empty -> keep previous char and append again
        replaceCount = 0;
      }
      nextTapCount = 2;
      priorContextReplaceCount = prev.priorContextReplaceCount ?? 0;
    } else if (prev.count === 2) {
      const trp = isShiftActive ? key.shiftTriplePress || key.triplePress : key.triplePress;
      if (trp) {
        output = trp;
        replaceCount = prev.insertedLen;
      } else {
        // Triple press input field is empty -> keep previous chars and append again
        replaceCount = 0;
      }
      nextTapCount = 3;
      priorContextReplaceCount = prev.priorContextReplaceCount ?? 0;
    }
  }

  return {
    output,
    replaceCount,
    nextTapCount,
    priorContextReplaceCount,
    hasMultiTap,
  };
}

/**
 * Resolves a key tap with Condition outputs (After Consonant / After Vowel / After Karcinho /
 * Word Start / After Specific Char / After Space / After Punctuation) ALWAYS prioritized over
 * Normal single / double / triple press outputs across any layout.
 */
export function resolveTapWithConditionPriority(params: {
  key: KeyboardKey;
  prev: MultiTapHistoryEntry | null;
  now: number;
  windowMs: number;
  isShiftActive: boolean;
  beforeTextForRules: string;
  charClasses?: { consonants: string; vowels: string; karcinho: string };
}): ResolvedTapResult {
  const { key, prev, now, windowMs, isShiftActive, beforeTextForRules, charClasses } = params;
  const base = resolveMultiTapBaseOutput(key, prev, now, windowMs, isShiftActive);
  const { nextTapCount, priorContextReplaceCount, hasMultiTap } = base;

  const prevInserted = prev?.insertedLen ?? 0;
  const seqBaseBeforeText =
    nextTapCount === 1
      ? beforeTextForRules
      : prev?.seqBaseBeforeText !== undefined
      ? prev.seqBaseBeforeText
      : beforeTextForRules.slice(0, Math.max(0, beforeTextForRules.length - prevInserted));

  const contextual = resolveContextualKeyOutput(
    key,
    seqBaseBeforeText,
    charClasses,
    nextTapCount,
    isShiftActive
  );

  let output = base.output;
  let replaceCount = base.replaceCount;
  let addedContextReplace = 0;
  let matchedContextual = false;

  if (contextual) {
    matchedContextual = true;
    output = contextual.output;
    if (nextTapCount === 1) {
      replaceCount = contextual.replacePrevChars;
      addedContextReplace = contextual.replacePrevChars;
    } else if (contextual.replacePrevChars > 0) {
      if (priorContextReplaceCount === 0) {
        replaceCount = prevInserted + contextual.replacePrevChars;
        addedContextReplace = contextual.replacePrevChars;
      } else {
        replaceCount = prevInserted;
        addedContextReplace = priorContextReplaceCount;
      }
    } else if (priorContextReplaceCount > 0) {
      const restoredPrefix = seqBaseBeforeText.slice(-priorContextReplaceCount);
      output = `${restoredPrefix}${contextual.output}`;
      replaceCount = prevInserted;
      addedContextReplace = 0;
    } else {
      replaceCount = prevInserted;
      addedContextReplace = 0;
    }
  } else if (nextTapCount > 1 && base.replaceCount === 0) {
    // Neither conditional double/triple nor normal double/triple matched:
    // this tap appends after current text rather than replacing the previous tap.
    const appendContextual = resolveContextualKeyOutput(
      key,
      beforeTextForRules,
      charClasses,
      1,
      isShiftActive
    );
    if (appendContextual) {
      matchedContextual = true;
      output = appendContextual.output;
      replaceCount = appendContextual.replacePrevChars;
      addedContextReplace = appendContextual.replacePrevChars;
    }
  } else if (nextTapCount > 1 && base.replaceCount > 0 && priorContextReplaceCount > 0) {
    const restoredPrefix = seqBaseBeforeText.slice(-priorContextReplaceCount);
    output = `${restoredPrefix}${base.output}`;
    replaceCount = prevInserted;
    addedContextReplace = 0;
  }

  return {
    output,
    replaceCount,
    nextTapCount,
    hasMultiTap,
    addedContextReplace,
    seqBaseBeforeText,
    matchedContextual,
  };
}

export function createNextTapState(params: {
  keyId: string;
  now: number;
  nextTapCount: 1 | 2 | 3;
  outputLength: number;
  fusedFromPrevRule: boolean;
  addedContextReplace: number;
  seqBaseBeforeText?: string;
}): MultiTapHistoryEntry | null {
  if (params.fusedFromPrevRule) return null;
  return {
    keyId: params.keyId,
    time: params.now,
    count: params.nextTapCount,
    insertedLen: params.outputLength,
    priorContextReplaceCount: params.addedContextReplace,
    ...(params.seqBaseBeforeText !== undefined
      ? { seqBaseBeforeText: params.seqBaseBeforeText }
      : {}),
  };
}

// ======================== Suggestion Tool Logic ========================

export function getEffectiveSuggestionToolOrder(
  order?: SuggestionToolId[],
  customTools?: CustomSuggestionToolItem[]
): SuggestionToolId[] {
  const baseOrder = order?.length ? order : DEFAULT_SUGGESTION_TOOL_ORDER;
  const customIds = (customTools ?? []).map((c) => c.id);
  const validSet = new Set<string>([...DEFAULT_SUGGESTION_TOOL_ORDER, ...customIds]);
  const seen = new Set<string>();
  const result: SuggestionToolId[] = [];

  for (const id of baseOrder) {
    if (validSet.has(id) && !seen.has(id)) {
      seen.add(id);
      result.push(id);
    }
  }
  for (const id of DEFAULT_SUGGESTION_TOOL_ORDER) {
    if (!seen.has(id)) {
      seen.add(id);
      result.push(id);
    }
  }
  for (const id of customIds) {
    if (!seen.has(id)) {
      seen.add(id);
      result.push(id);
    }
  }
  return result;
}

export function isSuggestionToolVisible(
  toolId: SuggestionToolId,
  hiddenTools?: string[]
): boolean {
  if (!hiddenTools || hiddenTools.length === 0) return true;
  return !hiddenTools.includes(toolId);
}

export function toggleSuggestionToolVisibility(
  hiddenTools: string[] | undefined,
  toolId: SuggestionToolId
): string[] {
  const current = hiddenTools ?? [];
  if (current.includes(toolId)) {
    return current.filter((id) => id !== toolId);
  }
  return [...current, toolId];
}

export function reorderSuggestionToolIds(
  order: SuggestionToolId[],
  fromIndex: number,
  toIndex: number
): SuggestionToolId[] {
  if (
    fromIndex < 0 ||
    toIndex < 0 ||
    fromIndex >= order.length ||
    toIndex >= order.length ||
    fromIndex === toIndex
  ) {
    return order;
  }
  const next = [...order];
  const [moved] = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, moved);
  return next;
}

export function addFunctionKeyToSuggestionBar(params: {
  order?: SuggestionToolId[];
  customTools?: CustomSuggestionToolItem[];
  hiddenTools?: string[];
  preset: StudioFunctionKeyPreset;
  iconId: string;
  customId?: string;
}): {
  nextOrder: SuggestionToolId[];
  nextCustomTools: CustomSuggestionToolItem[];
  nextHiddenTools: string[];
  addedItem: CustomSuggestionToolItem;
} {
  const id = params.customId || `fn-${params.preset.id}-${Date.now()}`;
  const cleanTitle = params.preset.title.replace(/^\d+\.\s*/, '');
  const addedItem: CustomSuggestionToolItem = {
    id,
    functionKeyId: params.preset.id,
    label: cleanTitle,
    iconId: params.iconId,
    role: params.preset.role,
    tapAction: params.preset.tapAction,
    singlePress: params.preset.singlePress,
  };
  const nextCustomTools = [...(params.customTools ?? []), addedItem];
  const baseOrder = getEffectiveSuggestionToolOrder(params.order, params.customTools);
  const nextOrder = [...baseOrder, addedItem.id];
  const nextHiddenTools = (params.hiddenTools ?? []).filter((h) => h !== addedItem.id);
  return { nextOrder, nextCustomTools, nextHiddenTools, addedItem };
}

export function removeCustomSuggestionTool(params: {
  order?: SuggestionToolId[];
  customTools?: CustomSuggestionToolItem[];
  hiddenTools?: string[];
  toolId: string;
}): {
  nextOrder: SuggestionToolId[];
  nextCustomTools: CustomSuggestionToolItem[];
  nextHiddenTools: string[];
} {
  const nextCustomTools = (params.customTools ?? []).filter((c) => c.id !== params.toolId);
  const nextOrder = getEffectiveSuggestionToolOrder(params.order, nextCustomTools).filter(
    (id) => id !== params.toolId
  );
  const nextHiddenTools = (params.hiddenTools ?? []).filter((id) => id !== params.toolId);
  return { nextOrder, nextCustomTools, nextHiddenTools };
}
