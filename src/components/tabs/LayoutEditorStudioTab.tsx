import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  CopyPlus,
  Download,
  FileUp,
  GripHorizontal,
  Image as ImageIcon,
  Layers,
  Palette,
  Plus,
  RotateCcw,
  Save,
  Settings2,
  Sliders,
  Sparkles,
  Star,
  Trash2,
  Type,
  Upload,
  X,
} from 'lucide-react';
import {
  findFunctionKeyPresetById,
  formatLongPressActionLabel,
  getLongPressActionGroup,
  inferFunctionKeyPresetId,
  LongPressActionGroup,
  resolveStudioCategoryId,
  STUDIO_FUNCTION_KEYS,
  STUDIO_LAYOUT_CATEGORIES,
  StudioCategoryDef,
  StudioFunctionKeyPreset,
} from '../../data/functionKeyCatalog';
import {
  LP_GROUP_STYLE,
  ThematicLongPressActionPicker,
} from '../ui/ThematicLongPressActionPicker';
import {
  ContextualConditionOutput,
  ContextualTapTripletCond,
  KeyAfterCharRule,
  KeyBeforeNextCharRule,
  KeyBehaviorConfig,
  KeyboardKey,
  KeyboardLayout,
  KeyboardRow,
  KeyDesignMode,
  KeyIconFormat,
  KeyImageScaleType,
  LONG_PRESS_ACTIONS,
  LongPressAction,
  TalGolState,
} from '../../types/keyboard';
import {
  requestNativeSafExport,
  requestNativeSafImport,
  saveNativeBackupFile,
} from '../../utils/androidBridge';
import {
  BUILT_IN_KEY_FONT_OPTIONS,
  parseFontUploadFiles,
  resolveKeyFontFamily,
} from '../../utils/fontManager';
import { getKeyImageObjectStyle } from '../../utils/keyImageScale';
import { getKeyShapeStylePatch } from '../../utils/keyShapes';
import {
  DEFAULT_KEY_CSS_TEMPLATE,
  DEFAULT_KEY_XML_TEMPLATE,
  KEY_DESIGN_PRESETS,
  resolveKeyCustomDesignStyle,
} from '../../utils/keyXmlParser';
import {
  applyDefaultLayoutAssignment,
  applyLayoutTypeToLayout,
  createSaveAsLayout,
  DEFAULT_LAYOUT_TYPE_OPTIONS,
  deleteExistingLayout,
  formatSetDefaultMessage,
  getAssignedDefaultTypeIdsForLayout,
  parseImportedLayoutsJson,
  resolveLayoutTypeOption,
  validateUniqueLayoutName,
} from '../../utils/layoutStudioLogic';
import {
  countReplacingModuleRules,
  parseKeyModifyingRules,
  REPLACING_CONDITION_META,
  ReplacingConditionKey,
} from '../../utils/layoutRules';
import { downloadJsonFile, fileToDataUrl } from '../../utils/storage';
import {
  ANIMATED_SVG_STYLE_PRESETS,
  BUILTIN_LOTTIE_ICON_PRESETS,
  generateStylizedPngOrWebpDataUrl,
  KeyIconRenderer,
  PNG_ICON_STYLE_PRESETS,
  SVG_ICON_STYLE_PRESETS,
  WEBP_ICON_STYLE_PRESETS,
} from '../KeyIconRenderer';
import { ThemeBackgroundLayer } from '../ThemeBackgroundLayer';

interface LayoutEditorStudioTabProps {
  state: TalGolState;
  activePreviewLayoutId: string;
  onSelectPreviewLayout: (layoutId: string) => void;
  onSelectKeyForSizing?: (keyId: string | null) => void;
  onUpdateState: (updater: (prev: TalGolState) => TalGolState) => void;
}

const DEFAULT_BN_CONSONANTS = 'কখগঘঙচছজঝঞটঠডঢণতথদধনপফবভমযরলশষসহড়ঢ়য়ৎংঃঁ';
const DEFAULT_BN_VOWELS = 'অআইঈউঊঋএঐওঔ';
const DEFAULT_BN_KARCINHO = 'ািীুূৃেৈোৌ';

const SCALE_OPTIONS: Array<{ id: KeyImageScaleType; label: string }> = [
  { id: 'full_cover', label: 'Full Cover (পুরো কী জুড়ে)' },
  { id: 'center_crop', label: 'Center Crop' },
  { id: 'fit_center', label: 'Fit Center' },
  { id: 'fit_xy', label: 'Stretch (Fit XY)' },
  { id: 'center_inside', label: 'Center Inside' },
  { id: 'center', label: 'Center' },
  { id: 'fit_start', label: 'Fit Start' },
  { id: 'fit_end', label: 'Fit End' },
];

const GLASS_CARD =
  'rounded-2xl bg-white/95 border border-white/95 shadow-[0_6px_22px_rgba(30,41,59,0.08),inset_0_1px_1px_rgba(255,255,255,0.98)]';

const GLASS_SUBCARD =
  'rounded-xl bg-white/92 border border-sky-200/75 shadow-[0_3px_12px_rgba(15,23,42,0.04),inset_0_1px_1px_rgba(255,255,255,0.9)]';

const STUDIO_INPUT_BASE =
  'w-full min-h-[40px] rounded-2xl border-2 bg-white/95 px-3 py-1.5 text-xs sm:text-sm font-medium text-slate-900 shadow-sm focus:outline-none focus:ring-2 transition-colors';

const STUDIO_COMPACT_BASE =
  'w-full min-h-[36px] rounded-xl border-2 bg-white/95 px-2.5 py-1 text-xs font-medium text-slate-900 shadow-sm focus:outline-none focus:ring-2 transition-colors';

const INPUT_BORDER_THEMES = {
  sky: 'border-sky-400/85 focus:border-sky-600 focus:ring-sky-400/25',
  emerald: 'border-emerald-400/85 focus:border-emerald-600 focus:ring-emerald-400/25',
  violet: 'border-violet-400/85 focus:border-violet-600 focus:ring-violet-400/25',
  amber: 'border-amber-400/85 focus:border-amber-600 focus:ring-amber-400/25',
  rose: 'border-rose-400/85 focus:border-rose-600 focus:ring-rose-400/25',
  indigo: 'border-indigo-400/85 focus:border-indigo-600 focus:ring-indigo-400/25',
  cyan: 'border-cyan-400/85 focus:border-cyan-600 focus:ring-cyan-400/25',
  fuchsia: 'border-fuchsia-400/85 focus:border-fuchsia-600 focus:ring-fuchsia-400/25',
  teal: 'border-teal-400/85 focus:border-teal-600 focus:ring-teal-400/25',
  orange: 'border-orange-400/85 focus:border-orange-600 focus:ring-orange-400/25',
} as const;

type InputBorderTone = keyof typeof INPUT_BORDER_THEMES;
const studioInput = (tone: InputBorderTone = 'sky') =>
  `${STUDIO_INPUT_BASE} ${INPUT_BORDER_THEMES[tone]}`;
const studioCompact = (tone: InputBorderTone = 'sky') =>
  `${STUDIO_COMPACT_BASE} ${INPUT_BORDER_THEMES[tone]}`;

const STUDIO_INPUT_CLS = studioInput('sky');
const STUDIO_COMPACT_INPUT_CLS = studioCompact('teal');

const GLOSS_BTN_BLUE =
  'min-h-[28px] px-2 py-0.5 rounded-xl text-white font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 border border-blue-600 bg-blue-600 hover:bg-blue-700 active:scale-[0.98] transition-colors';

const GLOSS_BTN_EMERALD =
  'min-h-[28px] px-2 py-0.5 rounded-xl text-white font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 border border-emerald-600 bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] transition-colors';

const GLOSS_BTN_AMBER =
  'min-h-[28px] px-2 py-0.5 rounded-xl text-slate-950 font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 border border-amber-500 bg-amber-400 hover:bg-amber-500 active:scale-[0.98] transition-colors';

const GLOSS_BTN_ROSE =
  'min-h-[28px] px-2 py-0.5 rounded-xl text-white font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 border border-rose-600 bg-rose-600 hover:bg-rose-700 active:scale-[0.98] transition-colors';

const GLOSS_BTN_VIOLET =
  'min-h-[28px] px-2 py-0.5 rounded-xl text-white font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 border border-violet-600 bg-violet-600 hover:bg-violet-700 active:scale-[0.98] transition-colors';

const GLOSS_BTN_ORANGE =
  'min-h-[28px] px-2 py-0.5 rounded-xl text-white font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 border border-orange-500 bg-orange-500 hover:bg-orange-600 active:scale-[0.98] transition-colors';

const GLOSS_BTN_GLASS =
  'min-h-[28px] px-2 py-0.5 rounded-xl text-slate-800 font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 border border-slate-300 bg-white hover:bg-slate-50 active:scale-[0.98] transition-colors';

function sanitizeSlug(raw: string, fallback: string): string {
  const cleaned = raw
    .trim()
    .replace(/[\\/:*?"<>|\s]+/g, '_')
    .replace(/^_+|_+$/g, '');
  return cleaned || fallback;
}

const ThematicFunctionKeyPicker: React.FC<{
  value: string;
  onChange: (id: string) => void;
}> = React.memo(({ value, onChange }) => {
  const [open, setOpen] = useState(false);
  const selectedPreset = useMemo(() => findFunctionKeyPresetById(value), [value]);
  const activeStyle = selectedPreset
    ? LP_GROUP_STYLE[selectedPreset.group]
    : LP_GROUP_STYLE.Basic;

  return (
    <div data-testid="thematic-function-key-picker" className="relative">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="w-full min-h-[34px] rounded-xl border-2 border-indigo-400/85 bg-gradient-to-r from-white via-indigo-50/80 to-violet-50/80 px-2.5 py-1 text-[11px] font-bold text-slate-900 shadow-xs flex items-center justify-between gap-2 hover:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-400/30 transition-colors"
      >
        <span className="flex items-center gap-1.5 min-w-0 whitespace-nowrap truncate">
          <span
            className={`w-2 h-2 rounded-full shrink-0 ${
              selectedPreset ? activeStyle.dot : 'bg-slate-400'
            }`}
          />
          <span className="truncate whitespace-nowrap">
            {selectedPreset ? selectedPreset.title : '— Select Function Key —'}
          </span>
        </span>
        <span className="flex items-center gap-1 shrink-0">
          {selectedPreset && (
            <span
              className={`px-1.5 py-0.5 rounded-md text-[9px] font-extrabold border whitespace-nowrap ${activeStyle.pill}`}
            >
              {selectedPreset.group}
            </span>
          )}
          {open ? (
            <ChevronUp className="w-3.5 h-3.5 text-indigo-700 shrink-0" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5 text-indigo-700 shrink-0" />
          )}
        </span>
      </button>

      {open && typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[120] bg-slate-900/45 flex items-center justify-center p-3"
            onClick={() => setOpen(false)}
          >
            <div
              data-testid="thematic-function-key-list"
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl border-2 border-indigo-300/95 bg-gradient-to-br from-white via-sky-50/95 to-violet-50/95 p-3 shadow-2xl max-h-[75vh] overflow-y-auto thin-scrollbar space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-indigo-200/80">
                <span className="text-xs font-extrabold text-slate-900">
                  Select Function Key
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close Function Key picker"
                  className="w-6 h-6 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-slate-900 flex items-center justify-center"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              {(['Basic', 'Editing', 'Navigation', 'Panels', 'System'] as const).map((grp) => {
                const grpStyle = LP_GROUP_STYLE[grp];
                const items = STUDIO_FUNCTION_KEYS.filter((f) => f.group === grp);
                if (items.length === 0) return null;
                return (
                  <div key={grp} className="space-y-1">
                    <div className="flex items-center gap-1.5 px-1">
                      <span
                        className={`px-1.5 py-0.5 rounded-md text-[9px] font-extrabold uppercase tracking-wider border whitespace-nowrap ${grpStyle.pill}`}
                      >
                        {grp}
                      </span>
                      <div className="h-px flex-1 bg-indigo-200/70" />
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-1">
                      {items.map((fn) => {
                        const isSelected = fn.id === value;
                        return (
                          <button
                            key={fn.id}
                            type="button"
                            onClick={() => {
                              onChange(fn.id);
                              setOpen(false);
                            }}
                            className={`min-h-[26px] px-2 py-1 rounded-lg border text-[11px] font-bold leading-none flex items-center justify-between gap-1 whitespace-nowrap transition-colors ${
                              isSelected ? grpStyle.activeRow : grpStyle.row
                            }`}
                          >
                            <span className="truncate whitespace-nowrap">{fn.title}</span>
                            {isSelected && <Check className="w-3 h-3 shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
});

export const LayoutEditorStudioTab: React.FC<LayoutEditorStudioTabProps> = ({
  state,
  activePreviewLayoutId,
  onSelectPreviewLayout,
  onSelectKeyForSizing,
  onUpdateState,
}) => {
  const [editingLayoutId, setEditingLayoutId] = useState<string>(
    activePreviewLayoutId || state.layouts[0]?.id
  );
  const [selectedRowId, setSelectedRowId] = useState<string | null>(null);
  const [selectedKeyId, setSelectedKeyId] = useState<string | null>(null);

  const [notice, setNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const [showEditExistingModal, setShowEditExistingModal] = useState(false);
  const [pendingDeleteLayout, setPendingDeleteLayout] = useState<KeyboardLayout | null>(null);
  const [saveFeedback, setSaveFeedback] = useState<{ key: number; label: string } | null>(null);

  // Save As modal state
  const [showSaveAsModal, setShowSaveAsModal] = useState(false);
  const [saveAsName, setSaveAsName] = useState('');
  const [saveAsError, setSaveAsError] = useState<string | null>(null);
  const [saveAsShakeKey, setSaveAsShakeKey] = useState(0);

  // Set Default cartoon confirmation modal state
  const [showSetDefaultModal, setShowSetDefaultModal] = useState(false);

  // Create New Layout cartoon modal state
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newName, setNewName] = useState('');
  const [newLang, setNewLang] = useState<'bn' | 'en' | 'universal'>('bn');
  const [newCategoryId, setNewCategoryId] = useState<StudioCategoryDef['id']>('bengali');

  // Add Key Modal (Character Key vs Function Key)
  const [showAddKeyModal, setShowAddKeyModal] = useState(false);

  // Selected Key Switch: 'view' (Label & Action) vs 'property' (Sliders)
  const [keyEditorMode, setKeyEditorMode] = useState<'view' | 'property'>('view');
  const [labelActionExpanded, setLabelActionExpanded] = useState(false);
  const [charBehaviorMode, setCharBehaviorMode] = useState<'normal' | 'shift'>('normal');
  const [showKeyModifyingRules, setShowKeyModifyingRules] = useState(false);
  const [showReplacingModule, setShowReplacingModule] = useState(false);

  // Drag-and-drop state inside preview
  const [dragState, setDragState] = useState<{
    key: KeyboardKey;
    sourceRowId: string;
    sourceIndex: number;
    x: number;
    y: number;
    width: number;
  } | null>(null);
  const [dropTarget, setDropTarget] = useState<{ rowId: string; index: number } | null>(null);
  const matrixRef = useRef<HTMLDivElement | null>(null);
  const suppressNextClickRef = useRef(false);

  const importFileRef = useRef<HTMLInputElement | null>(null);
  const fontFileRef = useRef<HTMLInputElement | null>(null);
  const iconFileRef = useRef<HTMLInputElement | null>(null);
  const keyImageFileRef = useRef<HTMLInputElement | null>(null);

  const editingLayout =
    state.layouts.find((l) => l.id === editingLayoutId) || state.layouts[0];

  const activeTheme = useMemo(() => {
    const layoutThemeId =
      state.settings.layoutThemeMap?.[editingLayout.id] ||
      editingLayout.themeId ||
      state.activeThemeId;
    return (
      state.themes.find((t) => t.id === layoutThemeId) ||
      state.themes.find((t) => t.id === state.activeThemeId) ||
      state.themes[0]
    );
  }, [
    state.settings.layoutThemeMap,
    editingLayout.id,
    editingLayout.themeId,
    state.activeThemeId,
    state.themes,
  ]);

  const activeCategoryDef = useMemo(() => {
    const cid = resolveStudioCategoryId(
      editingLayout.category,
      editingLayout.subCategory,
      editingLayout.languageTag,
      editingLayout.id
    );
    return STUDIO_LAYOUT_CATEGORIES.find((c) => c.id === cid) || STUDIO_LAYOUT_CATEGORIES[0];
  }, [editingLayout.category, editingLayout.subCategory, editingLayout.languageTag, editingLayout.id]);

  const activeLayoutTypeOption = useMemo(
    () => resolveLayoutTypeOption(editingLayout),
    [editingLayout]
  );

  const selectedRow: KeyboardRow | undefined =
    editingLayout.rows.find((r) => r.id === selectedRowId) || editingLayout.rows[0];

  const selectedKey: KeyboardKey | undefined = (() => {
    for (const r of editingLayout.rows) {
      const k = r.keys.find((x) => x.id === selectedKeyId);
      if (k) return k;
    }
    return selectedRow?.keys[0];
  })();

  const selectedKeyRow: KeyboardRow | undefined =
    editingLayout.rows.find((r) => r.keys.some((k) => k.id === selectedKey?.id)) || selectedRow;

  const flatKeys = useMemo(
    () =>
      editingLayout.rows.flatMap((r) =>
        r.keys.map((k) => ({ rowId: r.id, key: k }))
      ),
    [editingLayout.rows]
  );

  const currentFlatKeyIndex = useMemo(() => {
    if (!selectedKey) return flatKeys.length > 0 ? 0 : -1;
    const idx = flatKeys.findIndex((item) => item.key.id === selectedKey.id);
    return idx >= 0 ? idx : 0;
  }, [flatKeys, selectedKey]);

  const handleStepKey = (delta: -1 | 1) => {
    if (flatKeys.length === 0) return;
    const baseIdx = currentFlatKeyIndex >= 0 ? currentFlatKeyIndex : 0;
    const nextIdx = (baseIdx + delta + flatKeys.length) % flatKeys.length;
    const target = flatKeys[nextIdx];
    if (!target) return;
    setSelectedRowId(target.rowId);
    setSelectedKeyId(target.key.id);
    onSelectKeyForSizing?.(target.key.id);
  };

  const isCharKey = !selectedKey || !selectedKey.role || selectedKey.role === 'char';
  const resolvedFuncId = useMemo(
    () => inferFunctionKeyPresetId(selectedKey),
    [selectedKey]
  );

  const showNotice = (type: 'ok' | 'err', text: string) => {
    setNotice({ type, text });
    window.setTimeout(() => {
      setNotice((cur) => (cur?.text === text ? null : cur));
    }, 3600);
  };

  const triggerSaveFeedback = (label: string) => {
    const stamp = Date.now();
    setSaveFeedback({ key: stamp, label });
    window.setTimeout(() => {
      setSaveFeedback((cur) => (cur?.key === stamp ? null : cur));
    }, 2400);
  };

  const selectLayout = (layout: KeyboardLayout) => {
    setEditingLayoutId(layout.id);
    onSelectPreviewLayout(layout.id);
    const firstRow = layout.rows[0];
    setSelectedRowId(firstRow?.id || null);
    const firstKey = firstRow?.keys[0] || null;
    setSelectedKeyId(firstKey?.id || null);
    onSelectKeyForSizing?.(firstKey?.id || null);
  };

  const mutateLayout = (updater: (layout: KeyboardLayout) => KeyboardLayout) => {
    onUpdateState((prev) => ({
      ...prev,
      layouts: prev.layouts.map((l) => (l.id === editingLayout.id ? updater(l) : l)),
    }));
  };

  const mutateSelectedKey = (updater: (key: KeyboardKey) => KeyboardKey) => {
    if (!selectedKey) return;
    mutateLayout((layout) => ({
      ...layout,
      rows: layout.rows.map((r) => ({
        ...r,
        keys: r.keys.map((k) => (k.id === selectedKey.id ? updater(k) : k)),
      })),
    }));
  };

  // ======================== SAF Backup & Import ========================
  const resolvedBackupFolder = activeCategoryDef.defaultFolder;

  const handleSafBackup = async () => {
    const resolvedName = editingLayout.name;
    const layoutSnapshot: KeyboardLayout = {
      ...editingLayout,
      name: resolvedName,
    };
    const fileBase = sanitizeSlug(`layout_${resolvedName}`, 'talgol_layout');
    const finalFileName = fileBase.toLowerCase().endsWith('.json') ? fileBase : `${fileBase}.json`;
    const payload = {
      type: 'talgol-layout-studio-backup',
      exportedAt: new Date().toISOString(),
      folder: `TalGol/${resolvedBackupFolder}`,
      layout: layoutSnapshot,
    };

    const nativeSaf = requestNativeSafExport({
      fileName: finalFileName,
      folderHint: resolvedBackupFolder,
      data: payload,
    });
    if (nativeSaf) {
      const res = await nativeSaf;
      if (res.ok) {
        showNotice('ok', `SAF ব্যাকআপ সম্পন্ন: ${res.name || finalFileName}`);
      } else if (!res.cancelled) {
        const directRes = saveNativeBackupFile(resolvedBackupFolder, finalFileName, payload);
        if (directRes?.ok) {
          showNotice('ok', `সেভ হয়েছে: ${directRes.path || finalFileName}`);
        } else {
          showNotice('err', res.error || 'SAF ব্যাকআপ ব্যর্থ হয়েছে');
        }
      }
      return;
    }

    const winWithPicker = window as unknown as {
      showSaveFilePicker?: (opts: {
        suggestedName?: string;
        types?: Array<{ description: string; accept: Record<string, string[]> }>;
      }) => Promise<{
        name: string;
        createWritable: () => Promise<{
          write: (data: string) => Promise<void>;
          close: () => Promise<void>;
        }>;
      }>;
    };
    if (typeof winWithPicker.showSaveFilePicker === 'function') {
      try {
        const handle = await winWithPicker.showSaveFilePicker({
          suggestedName: finalFileName,
          types: [{ description: 'TalGol JSON Backup', accept: { 'application/json': ['.json'] } }],
        });
        const writable = await handle.createWritable();
        await writable.write(JSON.stringify(payload, null, 2));
        await writable.close();
        showNotice('ok', `সংরক্ষিত হয়েছে: ${handle.name}`);
        return;
      } catch (err) {
        if ((err as Error)?.name === 'AbortError') return;
      }
    }

    downloadJsonFile(payload, finalFileName);
    showNotice('ok', `ব্যাকআপ ডাউনলোড হয়েছে: ${finalFileName}`);
  };

  const applyImportedLayoutJson = (rawText: string, sourceLabel: string) => {
    const result = parseImportedLayoutsJson(rawText);
    if (!result.ok) {
      showNotice('err', result.error);
      return;
    }
    const importedList = result.imported;
    onUpdateState((prev) => ({
      ...prev,
      layouts: [...prev.layouts, ...importedList],
    }));
    const target = importedList[0];
    if (target) {
      selectLayout(target);
    }
    if (importedList.length > 1) {
      showNotice('ok', `${importedList.length}টি লেআউট Existing list-এ যুক্ত হয়েছে (${sourceLabel})`);
    } else if (target) {
      showNotice('ok', `ইম্পোর্ট সম্পন্ন: "${target.name}" Existing layouts-এ যুক্ত হয়েছে`);
    }
  };

  const handleSafImport = async () => {
    const nativeSaf = requestNativeSafImport();
    if (nativeSaf) {
      const res = await nativeSaf;
      if (res.ok && res.content) {
        applyImportedLayoutJson(res.content, res.name || 'Android SAF');
      } else if (!res.cancelled) {
        showNotice('err', res.error || 'SAF ইম্পোর্ট ব্যর্থ হয়েছে');
      }
      return;
    }
    importFileRef.current?.click();
  };

  const handleSaveOverwrite = () => {
    const finalName = editingLayout.name;
    onUpdateState((prev) => ({
      ...prev,
      layouts: prev.layouts.map((l) => (l.id === editingLayout.id ? { ...editingLayout } : l)),
    }));
    triggerSaveFeedback(`Saved "${finalName}"`);
    showNotice('ok', `"${finalName}" লেআউট overwrite হয়ে সংরক্ষিত হয়েছে`);
  };

  const handleOpenSaveAsModal = () => {
    setSaveAsName('');
    setSaveAsError(null);
    setShowSaveAsModal(true);
  };

  const handleConfirmSaveAs = () => {
    const validation = validateUniqueLayoutName(saveAsName, state.layouts);
    if (!validation.ok) {
      setSaveAsError(validation.error);
      setSaveAsShakeKey((k) => k + 1);
      return;
    }
    const { created } = createSaveAsLayout(state.layouts, editingLayout, validation.name);
    onUpdateState((prev) => ({
      ...prev,
      layouts: [...prev.layouts, created],
    }));
    selectLayout(created);
    setShowSaveAsModal(false);
    setSaveAsError(null);
    triggerSaveFeedback(`Saved as "${created.name}"`);
    showNotice('ok', `নতুন লেআউট "${created.name}" সংরক্ষিত হয়েছে`);
  };

  const handleOpenSetDefaultModal = () => {
    setShowSetDefaultModal(true);
  };

  const handleConfirmSetDefault = () => {
    const { nextDefaults, option } = applyDefaultLayoutAssignment(
      state.settings.defaultLayouts,
      editingLayout.id,
      activeLayoutTypeOption.id
    );
    onUpdateState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        defaultLayouts: nextDefaults,
      },
    }));
    onSelectPreviewLayout(editingLayout.id);
    setShowSetDefaultModal(false);
    triggerSaveFeedback(`Default: ${option.label}`);
    showNotice(
      'ok',
      `"${editingLayout.name}" কে ${option.label}-এর ডিফল্ট লেআউট হিসেবে সেট করা হয়েছে`
    );
  };

  const handleConfirmDeleteLayout = () => {
    if (!pendingDeleteLayout) return;
    const target = pendingDeleteLayout;
    const result = deleteExistingLayout(
      state.layouts,
      state.settings.defaultLayouts,
      target.id,
      editingLayout.id
    );
    if (!result.deleted) {
      setPendingDeleteLayout(null);
      showNotice('err', 'কমপক্ষে একটি লেআউট থাকতে হবে, শেষ লেআউট ডিলিট করা যাবে না');
      return;
    }
    onUpdateState((prev) => ({
      ...prev,
      layouts: result.layouts,
      settings: {
        ...prev.settings,
        defaultLayouts: result.nextDefaults,
        deletedLayoutIds: Array.from(
          new Set([...(prev.settings.deletedLayoutIds ?? []), target.id])
        ),
      },
    }));
    if (result.nextEditingId !== editingLayout.id) {
      const nextLayout = result.layouts.find((l) => l.id === result.nextEditingId) || result.layouts[0];
      if (nextLayout) {
        selectLayout(nextLayout);
      }
    }
    setPendingDeleteLayout(null);
    showNotice('ok', `"${target.name}" লেআউট ডিলিট করা হয়েছে`);
  };

  // ======================== Create New Layout ========================
  const handleCreateLayout = () => {
    const cleanName = newName.trim() || `Custom ${state.layouts.length + 1}`;
    const catDef =
      STUDIO_LAYOUT_CATEGORIES.find((c) => c.id === newCategoryId) || STUDIO_LAYOUT_CATEGORIES[0];
    const id = `layout-${Date.now()}`;
    const makeChar = (lbl: string, idx: number): KeyboardKey => ({
      id: `${id}-k-${idx}`,
      label: lbl,
      role: 'char',
      singlePress: lbl,
      doublePress: '',
      triplePress: '',
      shiftOutput: lbl.toUpperCase(),
      longPressAction: 'None',
      width: 1,
    });
    const created: KeyboardLayout = {
      id,
      name: cleanName,
      category: catDef.category,
      subCategory: catDef.subCategory,
      languageTag: newLang,
      inputMode: newLang === 'bn' ? 'phonetic' : 'normal',
      isBuiltIn: false,
      charClasses:
        newLang === 'bn'
          ? {
              consonants: DEFAULT_BN_CONSONANTS,
              vowels: DEFAULT_BN_VOWELS,
              karcinho: DEFAULT_BN_KARCINHO,
            }
          : {
              consonants: 'bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ',
              vowels: 'aeiouAEIOU',
              karcinho: '',
            },
      rows: [
        {
          id: `${id}-r1`,
          keys: (newLang === 'bn'
            ? ['ক', 'খ', 'গ', 'ঘ', 'চ', 'জ', 'ট', 'ত', 'দ', 'ন']
            : ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p']
          ).map(makeChar),
        },
        {
          id: `${id}-r2`,
          keys: (newLang === 'bn'
            ? ['প', 'ব', 'ভ', 'ম', 'য', 'র', 'ল', 'শ', 'স']
            : ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l']
          ).map(makeChar),
        },
        {
          id: `${id}-r3`,
          keys: [
            {
              id: `${id}-shift`,
              label: '⇧',
              role: 'shift',
              functionKeyId: 'shift',
              singlePress: '',
              doublePress: '',
              triplePress: '',
              shiftOutput: '',
              longPressAction: 'None',
              width: 1.4,
            },
            ...(newLang === 'bn' ? ['া', 'ি', 'ু', 'ে', 'ো', 'য়'] : ['z', 'x', 'c', 'v', 'b', 'n', 'm']).map(
              (c, i) => makeChar(c, 50 + i)
            ),
            {
              id: `${id}-bs`,
              label: '⌫',
              role: 'backspace',
              functionKeyId: 'backspace',
              singlePress: '',
              doublePress: '',
              triplePress: '',
              shiftOutput: '',
              longPressAction: 'delete all',
              longPressRepeat: true,
              width: 1.4,
            },
          ],
        },
        {
          id: `${id}-r4`,
          keys: [
            {
              id: `${id}-sym`,
              label: '?123',
              role: 'symbol',
              functionKeyId: 'symbol_switch',
              singlePress: '',
              doublePress: '',
              triplePress: '',
              shiftOutput: '',
              longPressAction: 'Open symbol 2',
              width: 1.3,
            },
            {
              id: `${id}-space`,
              label: cleanName,
              role: 'space',
              functionKeyId: 'space',
              singlePress: ' ',
              doublePress: '',
              triplePress: '',
              shiftOutput: ' ',
              longPressAction: 'IME picker',
              width: 4.0,
            },
            {
              id: `${id}-enter`,
              label: '↵',
              role: 'enter',
              functionKeyId: 'enter',
              singlePress: '\n',
              doublePress: '',
              triplePress: '',
              shiftOutput: '\n',
              longPressAction: 'None',
              width: 1.5,
            },
          ],
        },
      ],
    };
    onUpdateState((prev) => ({
      ...prev,
      layouts: [...prev.layouts, created],
    }));
    selectLayout(created);
    setNewName('');
    setShowCreateModal(false);
    showNotice('ok', `নতুন লেআউট "${created.name}" তৈরি হয়েছে`);
  };

  // ======================== Font Set Upload (.ttf .otf .zip) ========================
  const handleLayoutFontUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    try {
      const assets = await parseFontUploadFiles(files);
      if (assets.length === 0) {
        showNotice('err', 'ফাইলে .ttf বা .otf ফন্ট পাওয়া যায়নি');
        return;
      }
      onUpdateState((prev) => ({
        ...prev,
        customFonts: [...assets, ...(prev.customFonts ?? [])],
        layouts: prev.layouts.map((l) =>
          l.id === editingLayout.id
            ? { ...l, customFontId: assets[0].id, customFontName: assets[0].name }
            : l
        ),
      }));
      showNotice('ok', `ফন্ট যুক্ত হয়েছে: ${assets[0].name}`);
    } catch {
      showNotice('err', 'ফন্ট ফাইল ইমপোর্ট করা যায়নি');
    } finally {
      e.target.value = '';
    }
  };

  // ======================== Row & Key Manipulation ========================
  const handleAddCharacterKey = () => {
    const rowId = selectedRow?.id;
    if (!rowId) return;
    const newKey: KeyboardKey = {
      id: `k-${Date.now()}`,
      label: editingLayout.languageTag === 'bn' ? 'ক' : 'a',
      shiftLabel: editingLayout.languageTag === 'bn' ? 'খ' : 'A',
      role: 'char',
      singlePress: editingLayout.languageTag === 'bn' ? 'ক' : 'a',
      doublePress: '',
      triplePress: '',
      shiftOutput: editingLayout.languageTag === 'bn' ? 'খ' : 'A',
      longPressAction: 'None',
      width: 1,
    };
    mutateLayout((layout) => ({
      ...layout,
      rows: layout.rows.map((r) =>
        r.id === rowId ? { ...r, keys: [...r.keys, newKey] } : r
      ),
    }));
    setSelectedKeyId(newKey.id);
    onSelectKeyForSizing?.(newKey.id);
    setKeyEditorMode('view');
    setLabelActionExpanded(true);
    setShowAddKeyModal(false);
  };

  const handleAddEmptyFunctionKey = () => {
    const rowId = selectedRow?.id;
    if (!rowId) return;
    const newKey: KeyboardKey = {
      id: `fn-${Date.now()}`,
      label: 'Func',
      role: 'action',
      functionKeyId: '', // Unselected until user picks in "Select Option"
      singlePress: '',
      doublePress: '',
      triplePress: '',
      shiftOutput: '',
      tapAction: 'None',
      longPressAction: 'None',
      width: 1.25,
    };
    mutateLayout((layout) => ({
      ...layout,
      rows: layout.rows.map((r) =>
        r.id === rowId ? { ...r, keys: [...r.keys, newKey] } : r
      ),
    }));
    setSelectedKeyId(newKey.id);
    onSelectKeyForSizing?.(newKey.id);
    setKeyEditorMode('view');
    setLabelActionExpanded(true);
    setShowAddKeyModal(false);
  };

  const handleDeleteSelectedKey = () => {
    if (!selectedKey || !selectedKeyRow) return;
    const idx = selectedKeyRow.keys.findIndex((k) => k.id === selectedKey.id);
    const remaining = selectedKeyRow.keys.filter((k) => k.id !== selectedKey.id);
    mutateLayout((layout) => ({
      ...layout,
      rows: layout.rows.map((r) =>
        r.id === selectedKeyRow.id ? { ...r, keys: remaining } : r
      ),
    }));
    const nextFocus = remaining[Math.max(0, idx - 1)] || null;
    setSelectedKeyId(nextFocus?.id || null);
    onSelectKeyForSizing?.(nextFocus?.id || null);
  };

  const handleDuplicateSelectedKey = () => {
    if (!selectedKey || !selectedKeyRow) return;
    const idx = selectedKeyRow.keys.findIndex((k) => k.id === selectedKey.id);
    const clone: KeyboardKey = {
      ...JSON.parse(JSON.stringify(selectedKey)),
      id: `dup-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
    };
    mutateLayout((layout) => ({
      ...layout,
      rows: layout.rows.map((r) => {
        if (r.id !== selectedKeyRow.id) return r;
        const copy = [...r.keys];
        copy.splice(idx + 1, 0, clone);
        return { ...r, keys: copy };
      }),
    }));
    setSelectedKeyId(clone.id);
    onSelectKeyForSizing?.(clone.id);
  };

  const handleAddRow = () => {
    const newRowId = `row-${Date.now()}`;
    const starter: KeyboardKey = {
      id: `k-${Date.now()}`,
      label: editingLayout.languageTag === 'bn' ? 'অ' : 'x',
      shiftLabel: editingLayout.languageTag === 'bn' ? 'আ' : 'X',
      role: 'char',
      singlePress: editingLayout.languageTag === 'bn' ? 'অ' : 'x',
      doublePress: '',
      triplePress: '',
      shiftOutput: editingLayout.languageTag === 'bn' ? 'আ' : 'X',
      longPressAction: 'None',
      width: 1,
    };
    mutateLayout((layout) => ({
      ...layout,
      rows: [...layout.rows, { id: newRowId, heightPx: state.size.rowHeightPx, keys: [starter] }],
    }));
    setSelectedRowId(newRowId);
    setSelectedKeyId(starter.id);
  };

  const handleRemoveRow = () => {
    if (editingLayout.rows.length <= 1 || !selectedRow) return;
    const filtered = editingLayout.rows.filter((r) => r.id !== selectedRow.id);
    mutateLayout((layout) => ({ ...layout, rows: filtered }));
    const nextRow = filtered[0];
    setSelectedRowId(nextRow?.id || null);
    setSelectedKeyId(nextRow?.keys[0]?.id || null);
  };

  const handleMoveKey = (dir: -1 | 1) => {
    if (!selectedKey || !selectedKeyRow) return;
    const idx = selectedKeyRow.keys.findIndex((k) => k.id === selectedKey.id);
    const targetIdx = idx + dir;
    if (targetIdx < 0 || targetIdx >= selectedKeyRow.keys.length) return;
    mutateLayout((layout) => ({
      ...layout,
      rows: layout.rows.map((r) => {
        if (r.id !== selectedKeyRow.id) return r;
        const arr = [...r.keys];
        const [item] = arr.splice(idx, 1);
        arr.splice(targetIdx, 0, item);
        return { ...r, keys: arr };
      }),
    }));
  };

  const handleMoveRow = (dir: -1 | 1) => {
    if (!selectedKeyRow) return;
    const idx = editingLayout.rows.findIndex((r) => r.id === selectedKeyRow.id);
    const target = idx + dir;
    if (target < 0 || target >= editingLayout.rows.length) return;
    mutateLayout((layout) => {
      const arr = [...layout.rows];
      const [item] = arr.splice(idx, 1);
      arr.splice(target, 0, item);
      return { ...layout, rows: arr };
    });
  };

  // ======================== Drag & Drop Keys Inside Preview ========================
  const computeDropTarget = (clientX: number, clientY: number): { rowId: string; index: number } | null => {
    const matrix = matrixRef.current;
    if (!matrix) return null;
    const rowEls = Array.from(matrix.querySelectorAll<HTMLElement>('[data-studio-row-id]'));
    if (rowEls.length === 0) return null;

    let closestRowEl = rowEls[0];
    let bestDist = Infinity;
    for (const el of rowEls) {
      const rect = el.getBoundingClientRect();
      const dist =
        clientY < rect.top ? rect.top - clientY : clientY > rect.bottom ? clientY - rect.bottom : 0;
      if (dist < bestDist) {
        bestDist = dist;
        closestRowEl = el;
      }
    }
    const targetRowId = closestRowEl.getAttribute('data-studio-row-id') || '';
    const keyEls = Array.from(closestRowEl.querySelectorAll<HTMLElement>('[data-studio-key-id]'));
    let insertIdx = keyEls.length;
    for (let i = 0; i < keyEls.length; i += 1) {
      const kRect = keyEls[i].getBoundingClientRect();
      if (clientX < kRect.left + kRect.width / 2) {
        insertIdx = i;
        break;
      }
    }
    return { rowId: targetRowId, index: insertIdx };
  };

  const handlePreviewKeyPointerDown = (
    key: KeyboardKey,
    rowId: string,
    index: number,
    e: React.PointerEvent<HTMLButtonElement>
  ) => {
    const startX = e.clientX;
    const startY = e.clientY;
    const downTime = Date.now();
    const isTouch = e.pointerType === 'touch';
    const width = e.currentTarget.getBoundingClientRect().width;
    let dragging = false;
    let abortedForScroll = false;

    const cleanupListeners = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };

    const onMove = (ev: PointerEvent) => {
      if (abortedForScroll) return;
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      if (!dragging) {
        if (isTouch && Date.now() - downTime < 220 && Math.abs(dy) > 8 && Math.abs(dy) >= Math.abs(dx)) {
          abortedForScroll = true;
          cleanupListeners();
          return;
        }
        if (Math.abs(dx) > 7 || Math.abs(dy) > 7) {
          dragging = true;
          suppressNextClickRef.current = true;
        }
      }
      if (!dragging) return;
      setDragState({
        key,
        sourceRowId: rowId,
        sourceIndex: index,
        x: ev.clientX,
        y: ev.clientY,
        width,
      });
      setDropTarget(computeDropTarget(ev.clientX, ev.clientY));
    };

    const onUp = (ev: PointerEvent) => {
      cleanupListeners();

      if (dragging) {
        const dest = computeDropTarget(ev.clientX, ev.clientY);
        if (dest) {
          mutateLayout((layout) => {
            const removedRows = layout.rows.map((r) =>
              r.id === rowId ? { ...r, keys: r.keys.filter((k) => k.id !== key.id) } : r
            );
            const targetRow = removedRows.find((r) => r.id === dest.rowId);
            if (!targetRow) return layout;
            let insertAt = dest.index;
            if (dest.rowId === rowId && index < dest.index) {
              insertAt = Math.max(0, dest.index - 1);
            }
            const nextKeys = [...targetRow.keys];
            nextKeys.splice(Math.min(nextKeys.length, Math.max(0, insertAt)), 0, key);
            return {
              ...layout,
              rows: removedRows.map((r) => (r.id === dest.rowId ? { ...r, keys: nextKeys } : r)),
            };
          });
          setSelectedRowId(dest.rowId);
          setSelectedKeyId(key.id);
        }
        setDragState(null);
        setDropTarget(null);
      }
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  };

  // ======================== Behavior Mutators (Normal & Shift) ========================
  const activeBehavior: KeyBehaviorConfig = useMemo(() => {
    if (!selectedKey) return {};
    return charBehaviorMode === 'shift' ? selectedKey.shiftBehavior ?? {} : selectedKey.behavior ?? {};
  }, [selectedKey, charBehaviorMode]);

  const updateActiveBehavior = (patch: Partial<KeyBehaviorConfig>) => {
    mutateSelectedKey((k) => {
      if (charBehaviorMode === 'shift') {
        return {
          ...k,
          shiftBehavior: { ...(k.shiftBehavior ?? {}), ...patch },
        };
      }
      return {
        ...k,
        behavior: { ...(k.behavior ?? {}), ...patch },
      };
    });
  };

  const updateTripletField = (
    group: 'afterConsonantCond' | 'afterVowelCond',
    tap: 'single' | 'double' | 'triple',
    field: keyof ContextualConditionOutput,
    value: string
  ) => {
    const curGroup: ContextualTapTripletCond = activeBehavior[group] ?? {};
    const curTap: ContextualConditionOutput = curGroup[tap] ?? {};
    const nextTap = { ...curTap, [field]: value };
    const patch: Partial<KeyBehaviorConfig> = {
      [group]: { ...curGroup, [tap]: nextTap },
    };
    // Keep legacy scalar fields synced cleanly for backwards compatibility
    if (group === 'afterConsonantCond' && field === 'output') {
      if (tap === 'single') patch.afterConsonant = value;
      if (tap === 'double') patch.afterConsonantDouble = value;
      if (tap === 'triple') patch.afterConsonantTriple = value;
    }
    if (group === 'afterVowelCond' && field === 'output') {
      if (tap === 'single') patch.afterVowel = value;
      if (tap === 'double') patch.afterVowelDouble = value;
      if (tap === 'triple') patch.afterVowelTriple = value;
    }
    updateActiveBehavior(patch);
  };

  // ======================== Function Key Helpers ========================
  const handleSelectFunctionPreset = (presetId: string) => {
    if (!presetId) {
      mutateSelectedKey((k) => ({
        ...k,
        functionKeyId: '',
        tapAction: 'None',
      }));
      return;
    }
    const preset: StudioFunctionKeyPreset | null = findFunctionKeyPresetById(presetId);
    if (!preset) return;
    mutateSelectedKey((k) => ({
      ...k,
      functionKeyId: preset.id,
      role: preset.role,
      label: preset.label,
      width: preset.width,
      singlePress: preset.singlePress,
      tapAction: preset.tapAction ?? 'None',
      longPressAction: preset.longPressAction,
      iconName: preset.iconName,
      iconFormat: k.iconFormat || 'svg',
      iconStyleId: k.iconStyleId || 'svg_minimal',
    }));
  };

  const handleApplyIconFormatAndStyle = (
    format: KeyIconFormat,
    styleId: string,
    customIconData?: string
  ) => {
    const iconName =
      selectedKey?.iconName ||
      findFunctionKeyPresetById(resolvedFuncId)?.iconName ||
      'sparkle';

    let nextData = customIconData;
    if (!nextData) {
      if (format === 'png' || format === 'webp') {
        nextData = generateStylizedPngOrWebpDataUrl(iconName, format, styleId);
      } else if (format === 'lottie_json') {
        const lottiePreset =
          BUILTIN_LOTTIE_ICON_PRESETS.find((p) => p.id === styleId) ||
          BUILTIN_LOTTIE_ICON_PRESETS[0];
        nextData = lottiePreset.json;
      } else {
        nextData = undefined;
      }
    }

    mutateSelectedKey((k) => ({
      ...k,
      iconFormat: format,
      iconStyleId: styleId,
      iconName,
      iconData: nextData,
    }));
  };

  const handleCustomIconFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const lower = file.name.toLowerCase();
      if (lower.endsWith('.json')) {
        const text = await file.text();
        mutateSelectedKey((k) => ({
          ...k,
          iconFormat: 'lottie_json',
          iconStyleId: 'custom_lottie',
          iconData: text,
        }));
      } else if (lower.endsWith('.svg')) {
        const svg = await file.text();
        mutateSelectedKey((k) => ({
          ...k,
          iconFormat: 'svg',
          iconStyleId: 'custom_svg',
          iconData: svg,
        }));
      } else if (lower.endsWith('.webp')) {
        const url = await fileToDataUrl(file);
        mutateSelectedKey((k) => ({
          ...k,
          iconFormat: 'webp',
          iconStyleId: 'custom_webp',
          iconData: url,
        }));
      } else {
        const url = await fileToDataUrl(file);
        mutateSelectedKey((k) => ({
          ...k,
          iconFormat: 'png',
          iconStyleId: 'custom_png',
          iconData: url,
        }));
      }
      showNotice('ok', `কাস্টম আইকন যুক্ত হয়েছে: ${file.name}`);
    } catch {
      showNotice('err', 'আইকন ফাইল আপলোড ব্যর্থ হয়েছে');
    } finally {
      e.target.value = '';
    }
  };

  const handleKeyImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const url = await fileToDataUrl(file);
      mutateSelectedKey((k) => ({
        ...k,
        keyImageUrl: url,
        keyImageScale: k.keyImageScale || 'center_crop',
      }));
      showNotice('ok', `কী ইমেজ সেট হয়েছে: ${file.name}`);
    } catch {
      showNotice('err', 'ইমেজ পড়া যায়নি');
    } finally {
      e.target.value = '';
    }
  };

  const layoutFontFamily = useMemo(() => {
    if (editingLayout.customFontId) {
      const asset = (state.customFonts ?? []).find((f) => f.id === editingLayout.customFontId);
      if (asset) return `'${asset.family}', 'Plus Jakarta Sans', 'Hind Siliguri', sans-serif`;
    }
    return editingLayout.fontFamily || resolveKeyFontFamily(activeTheme.keyStyle, state.customFonts ?? []);
  }, [editingLayout.customFontId, editingLayout.fontFamily, activeTheme.keyStyle, state.customFonts]);

  const shapePatch = useMemo(
    () =>
      getKeyShapeStylePatch(
        activeTheme.keyShape,
        activeTheme.keyStyle,
        activeTheme.accentColor
      ),
    [activeTheme.keyShape, activeTheme.keyStyle, activeTheme.accentColor]
  );

  // Assigned default layout types for the active layout
  const assignedDefaultTypes = useMemo(
    () => getAssignedDefaultTypeIdsForLayout(state.settings.defaultLayouts, editingLayout.id),
    [state.settings.defaultLayouts, editingLayout.id]
  );

  const afterCharRules: KeyAfterCharRule[] = activeBehavior.afterCharRules ?? [];
  const beforeNextCharRules: KeyBeforeNextCharRule[] = activeBehavior.beforeNextCharRules ?? [];

  const selectedIconFormat: KeyIconFormat = selectedKey?.iconFormat || 'svg';
  const formatStyleList =
    selectedIconFormat === 'png'
      ? PNG_ICON_STYLE_PRESETS
      : selectedIconFormat === 'webp'
      ? WEBP_ICON_STYLE_PRESETS
      : selectedIconFormat === 'animated_svg'
      ? ANIMATED_SVG_STYLE_PRESETS
      : selectedIconFormat === 'svg'
      ? SVG_ICON_STYLE_PRESETS
      : [];

  return (
    <div
      className="m-0 p-0 pb-20 rounded-none border-0 space-y-2"
      style={{
        background:
          'linear-gradient(155deg, #e0f2fe 0%, #e0e7ff 38%, #f3e8ff 72%, #fef3c7 100%)',
      }}
    >
      {/* Hidden File Inputs */}
      <input
        ref={importFileRef}
        type="file"
        accept=".json,application/json"
        className="hidden"
        onChange={async (e) => {
          const f = e.target.files?.[0];
          if (!f) return;
          const text = await f.text();
          applyImportedLayoutJson(text, f.name);
          e.target.value = '';
        }}
      />
      <input
        ref={fontFileRef}
        type="file"
        accept=".ttf,.otf,.woff,.woff2,.zip"
        multiple
        className="hidden"
        onChange={handleLayoutFontUpload}
      />
      <input
        ref={iconFileRef}
        type="file"
        accept=".svg,.png,.webp,.jpg,.jpeg,.json,image/svg+xml,image/png,image/webp,application/json"
        className="hidden"
        onChange={handleCustomIconFileUpload}
      />
      <input
        ref={keyImageFileRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleKeyImageUpload}
      />

      {/* Status Notice Toast */}
      {notice && (
        <div
          className={`rounded-2xl px-4 py-3 text-xs sm:text-sm font-semibold flex items-center justify-between gap-2 border shadow-sm ${
            notice.type === 'ok'
              ? 'bg-emerald-50/95 border-emerald-300 text-emerald-900'
              : 'bg-rose-50/95 border-rose-300 text-rose-900'
          }`}
        >
          <span>{notice.text}</span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            className="min-w-[32px] min-h-[32px] flex items-center justify-center rounded-lg hover:bg-black/5"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* 1. HERO IMAGE BANNER (always visible) + CREATE/IMPORT/BACKUP + SAVE/SAVE AS/SET DEFAULT */}
      <div className={`${GLASS_CARD} p-2.5 sm:p-3 space-y-2.5 bg-gradient-to-b from-slate-900/5 via-sky-50/85 to-indigo-50/90 border-sky-200 overflow-hidden`}>
        <div
          data-testid="layout-studio-hero-banner"
          className="relative rounded-2xl overflow-hidden border border-indigo-300/60 shadow-[0_10px_28px_rgba(30,58,138,0.22)] transition-all duration-300 bg-gradient-to-br from-[#0c1445] via-[#101b5c] to-[#0a0f33] select-none"
        >
            <svg
              viewBox="0 0 900 480"
              className="w-full h-auto block"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="TalGol Layout Editor Studio"
            >
              <defs>
                <linearGradient id="lsBgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#0B1340" />
                  <stop offset="50%" stopColor="#121F6B" />
                  <stop offset="100%" stopColor="#080D2D" />
                </linearGradient>
                <linearGradient id="lsHeaderGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#3B82F6" />
                  <stop offset="50%" stopColor="#8B5CF6" />
                  <stop offset="100%" stopColor="#EC4899" />
                </linearGradient>
                <linearGradient id="lsGoldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FDE047" />
                  <stop offset="50%" stopColor="#F59E0B" />
                  <stop offset="100%" stopColor="#EF4444" />
                </linearGradient>
                <linearGradient id="lsCyanKey" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#38BDF8" />
                  <stop offset="100%" stopColor="#0284C7" />
                </linearGradient>
                <linearGradient id="lsGreenKey" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#4ADE80" />
                  <stop offset="100%" stopColor="#16A34A" />
                </linearGradient>
                <linearGradient id="lsAmberKey" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FBBF24" />
                  <stop offset="100%" stopColor="#D97706" />
                </linearGradient>
                <linearGradient id="lsPurpleKey" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#C084FC" />
                  <stop offset="100%" stopColor="#7C3AED" />
                </linearGradient>
                <linearGradient id="lsBlueKey" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#60A5FA" />
                  <stop offset="100%" stopColor="#2563EB" />
                </linearGradient>
                <filter id="lsGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="8" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Background gradient with ambient glow dots */}
              <rect width="900" height="480" fill="url(#lsBgGrad)" />
              <circle cx="120" cy="80" r="140" fill="#38BDF8" opacity="0.12" filter="url(#lsGlow)" />
              <circle cx="820" cy="120" r="160" fill="#EC4899" opacity="0.1" filter="url(#lsGlow)" />
              <circle cx="450" cy="30" r="120" fill="#F59E0B" opacity="0.1" filter="url(#lsGlow)" />

              {/* Stars & sparkle accents */}
              <g fill="#FDE047" opacity="0.8">
                <path d="M 80 50 Q 80 60 70 60 Q 80 60 80 70 Q 80 60 90 60 Q 80 60 80 50 Z" />
                <path d="M 840 40 Q 840 50 830 50 Q 840 50 840 60 Q 840 50 850 50 Q 840 50 840 40 Z" />
                <path d="M 320 25 Q 320 32 313 32 Q 320 32 320 39 Q 320 32 327 32 Q 320 32 320 25 Z" />
                <path d="M 750 90 Q 750 96 744 96 Q 750 96 750 102 Q 750 96 756 96 Q 750 96 750 90 Z" />
              </g>

              {/* Top Banner Mascot & Title */}
              {/* Cute Robot Mascot */}
              <g transform="translate(45, 18)">
                {/* Robot Head with curved ears/headphones */}
                <ellipse cx="65" cy="55" rx="42" ry="34" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="4" />
                {/* Headphones */}
                <path d="M 22 55 A 44 44 0 0 1 108 55" fill="none" stroke="#2563EB" strokeWidth="8" strokeLinecap="round" />
                <rect x="14" y="42" width="12" height="26" rx="6" fill="#1D4ED8" stroke="#60A5FA" strokeWidth="2" />
                <rect x="104" y="42" width="12" height="26" rx="6" fill="#1D4ED8" stroke="#60A5FA" strokeWidth="2" />
                {/* Robot Visor */}
                <rect x="36" y="38" width="58" height="28" rx="12" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
                {/* Glowing cyan eyes */}
                <path d="M 46 52 Q 52 45 58 52" fill="none" stroke="#38BDF8" strokeWidth="3.5" strokeLinecap="round" />
                <path d="M 72 52 Q 78 45 84 52" fill="none" stroke="#38BDF8" strokeWidth="3.5" strokeLinecap="round" />
                {/* Robot body preview with thumbs-up */}
                <path d="M 38 88 Q 65 80 92 88 L 98 106 Q 65 110 32 106 Z" fill="#E2E8F0" stroke="#3B82F6" strokeWidth="3" />
                <circle cx="28" cy="94" r="10" fill="#3B82F6" stroke="#FFFFFF" strokeWidth="2" />
                <circle cx="28" cy="84" r="6" fill="#60A5FA" />
              </g>

              {/* Title Crest */}
              <g transform="translate(190, 16)">
                {/* Paint palette icon */}
                <g transform="translate(50, 0)">
                  <circle cx="20" cy="22" r="18" fill="#FBBF24" stroke="#F59E0B" strokeWidth="2.5" />
                  <circle cx="12" cy="16" r="3.5" fill="#EF4444" />
                  <circle cx="22" cy="12" r="3.5" fill="#3B82F6" />
                  <circle cx="28" cy="20" r="3.5" fill="#10B981" />
                  <circle cx="18" cy="28" r="3" fill="#8B5CF6" />
                  <circle cx="28" cy="30" r="4" fill="#0B1340" />
                </g>

                {/* Big TalGol Badge */}
                <rect x="105" y="0" width="220" height="38" rx="19" fill="#1E1B4B" stroke="#6366F1" strokeWidth="2.5" />
                <text x="215" y="27" textAnchor="middle" fill="#FACC15" fontFamily="system-ui, -apple-system, sans-serif" fontSize="26" fontWeight="900" letterSpacing="1">
                  TalGol
                </text>

                {/* Pencil icon */}
                <g transform="translate(345, -2) rotate(25)">
                  <rect x="0" y="0" width="10" height="34" rx="2" fill="#FBBF24" stroke="#D97706" strokeWidth="2" />
                  <polygon points="0,34 5,44 10,34" fill="#FDE68A" stroke="#D97706" strokeWidth="1" />
                  <polygon points="3,41 5,44 7,41" fill="#1E293B" />
                  <rect x="0" y="0" width="10" height="8" rx="2" fill="#F43F5E" />
                </g>

                {/* Main Heading Text */}
                <text x="250" y="68" textAnchor="middle" fill="#FFFFFF" fontFamily="system-ui, -apple-system, sans-serif" fontSize="32" fontWeight="900" letterSpacing="0.5">
                  Layout Editor Studio
                </text>

                {/* Pill Subtitle */}
                <rect x="18" y="78" width="464" height="24" rx="12" fill="#1E1B4B" stroke="#4338CA" strokeWidth="1.5" />
                <text x="250" y="94" textAnchor="middle" fill="#E0E7FF" fontFamily="system-ui, -apple-system, sans-serif" fontSize="12" fontWeight="700">
                  Design • Customize • Create Your Own Keyboard Layout
                </text>
              </g>

              {/* Center Studio Mockup Window */}
              <g transform="translate(70, 130)">
                {/* Main Window Frame */}
                <rect width="760" height="270" rx="18" fill="#1E293B" stroke="#60A5FA" strokeWidth="3" opacity="0.96" />
                {/* Window Titlebar */}
                <path d="M 0 18 A 18 18 0 0 1 18 0 L 742 0 A 18 18 0 0 1 760 18 L 760 38 L 0 38 Z" fill="#2563EB" />
                {/* Window action buttons (red, yellow, green) */}
                <circle cx="735" cy="19" r="6" fill="#EF4444" />
                <circle cx="715" cy="19" r="6" fill="#F59E0B" />
                <circle cx="695" cy="19" r="6" fill="#10B981" />
                {/* Titlebar label */}
                <text x="35" y="24" fill="#FFFFFF" fontFamily="system-ui, -apple-system, sans-serif" fontSize="13" fontWeight="800">
                  ⌨ Layout Editor Studio
                </text>

                {/* Left Mini Sidebar */}
                <rect x="12" y="48" width="140" height="210" rx="12" fill="#0F172A" stroke="#334155" strokeWidth="1.5" />
                <g fill="#94A3B8" fontFamily="system-ui, -apple-system, sans-serif" fontSize="11" fontWeight="700">
                  <rect x="18" y="56" width="128" height="28" rx="8" fill="#2563EB" />
                  <text x="30" y="74" fill="#FFFFFF">⊞ Key Layout</text>
                  <rect x="18" y="90" width="128" height="26" rx="8" fill="#1E293B" />
                  <text x="30" y="107" fill="#CBD5E1">⚙ Properties</text>
                  <rect x="18" y="122" width="128" height="26" rx="8" fill="#1E293B" />
                  <text x="30" y="139" fill="#CBD5E1">🎨 Theme & Color</text>
                  <rect x="18" y="154" width="128" height="26" rx="8" fill="#1E293B" />
                  <text x="30" y="171" fill="#CBD5E1">⌁ Live Preview</text>
                  <rect x="18" y="186" width="128" height="26" rx="8" fill="#1E293B" />
                  <text x="30" y="203" fill="#CBD5E1">⎘ Export Layout</text>
                </g>

                {/* Center Keyboard Grid Preview */}
                <rect x="162" y="48" width="410" height="210" rx="14" fill="#0B132B" stroke="#3B82F6" strokeWidth="2" />

                {/* Row 1 (Cyan Keys) */}
                <g fill="#FFFFFF" fontFamily="system-ui, -apple-system, sans-serif" fontSize="13" fontWeight="800" textAnchor="middle">
                  {['অ','আ','ই','ঈ','উ','ঊ','এ','ঐ','ও','ঔ'].map((char, i) => (
                    <g key={`r1-${i}`} transform={`translate(${172 + i * 39}, 56)`}>
                      <rect width="35" height="34" rx="8" fill="url(#lsCyanKey)" stroke="#7DD3FC" strokeWidth="1" />
                      <text x="17.5" y="22">{char}</text>
                    </g>
                  ))}
                </g>

                {/* Row 2 (Green Keys) */}
                <g fill="#FFFFFF" fontFamily="system-ui, -apple-system, sans-serif" fontSize="13" fontWeight="800" textAnchor="middle">
                  {['ক','খ','গ','ঘ','ঙ','চ','ছ','জ','ঝ','ঞ'].map((char, i) => (
                    <g key={`r2-${i}`} transform={`translate(${172 + i * 39}, 96)`}>
                      <rect width="35" height="34" rx="8" fill="url(#lsGreenKey)" stroke="#86EFAC" strokeWidth="1" />
                      <text x="17.5" y="22">{char}</text>
                    </g>
                  ))}
                </g>

                {/* Row 3 (Orange/Amber Keys) */}
                <g fill="#FFFFFF" fontFamily="system-ui, -apple-system, sans-serif" fontSize="13" fontWeight="800" textAnchor="middle">
                  {['ট','ঠ','ড','ঢ','ণ','ত','থ','দ','ধ','ন'].map((char, i) => (
                    <g key={`r3-${i}`} transform={`translate(${172 + i * 39}, 136)`}>
                      <rect width="35" height="34" rx="8" fill="url(#lsAmberKey)" stroke="#FDE68A" strokeWidth="1" />
                      <text x="17.5" y="22">{char}</text>
                    </g>
                  ))}
                </g>

                {/* Row 4 (Purple Keys) */}
                <g fill="#FFFFFF" fontFamily="system-ui, -apple-system, sans-serif" fontSize="13" fontWeight="800" textAnchor="middle">
                  <g transform="translate(172, 176)">
                    <rect width="42" height="34" rx="8" fill="url(#lsPurpleKey)" stroke="#E9D5FF" strokeWidth="1" />
                    <text x="21" y="22">⇧</text>
                  </g>
                  {['প','ফ','ব','ভ','ম','য','র','ল'].map((char, i) => (
                    <g key={`r4-${i}`} transform={`translate(${218 + i * 39}, 176)`}>
                      <rect width="35" height="34" rx="8" fill="url(#lsPurpleKey)" stroke="#E9D5FF" strokeWidth="1" />
                      <text x="17.5" y="22">{char}</text>
                    </g>
                  ))}
                  <g transform="translate(530, 176)">
                    <rect width="42" height="34" rx="8" fill="url(#lsPurpleKey)" stroke="#E9D5FF" strokeWidth="1" />
                    <text x="21" y="22">⌫</text>
                  </g>
                </g>

                {/* Row 5 (Bottom Controls + Wide Space) */}
                <g fill="#FFFFFF" fontFamily="system-ui, -apple-system, sans-serif" fontSize="12" fontWeight="800" textAnchor="middle">
                  <g transform="translate(172, 216)">
                    <rect width="44" height="34" rx="8" fill="url(#lsBlueKey)" stroke="#BFDBFE" strokeWidth="1" />
                    <text x="22" y="22">123</text>
                  </g>
                  <g transform="translate(220, 216)">
                    <rect width="35" height="34" rx="8" fill="url(#lsBlueKey)" stroke="#BFDBFE" strokeWidth="1" />
                    <text x="17.5" y="22">🌐</text>
                  </g>
                  <g transform="translate(259, 216)">
                    <rect width="216" height="34" rx="10" fill="url(#lsBlueKey)" stroke="#BFDBFE" strokeWidth="1.5" />
                    <text x="108" y="22" letterSpacing="2">Space</text>
                  </g>
                  <g transform="translate(479, 216)">
                    <rect width="44" height="34" rx="8" fill="url(#lsBlueKey)" stroke="#BFDBFE" strokeWidth="1" />
                    <text x="22" y="22">✕</text>
                  </g>
                  <g transform="translate(527, 216)">
                    <rect width="45" height="34" rx="8" fill="#10B981" stroke="#86EFAC" strokeWidth="1" />
                    <text x="22.5" y="22">↵</text>
                  </g>
                </g>

                {/* Right Mini Key Properties Panel */}
                <rect x="582" y="48" width="166" height="210" rx="12" fill="#0F172A" stroke="#334155" strokeWidth="1.5" />
                <g fill="#F8FAFC" fontFamily="system-ui, -apple-system, sans-serif" fontSize="11" fontWeight="700">
                  <text x="594" y="68" fill="#38BDF8">Key Settings</text>
                  <text x="594" y="90" fill="#94A3B8" fontSize="10">Key Text:</text>
                  <rect x="650" y="78" width="88" height="18" rx="5" fill="#1E293B" stroke="#475569" />
                  <text x="694" y="91" textAnchor="middle" fill="#FFFFFF">অ</text>

                  <text x="594" y="116" fill="#94A3B8" fontSize="10">Key Color:</text>
                  <rect x="650" y="104" width="88" height="18" rx="5" fill="#2563EB" stroke="#60A5FA" />

                  <text x="594" y="142" fill="#94A3B8" fontSize="10">Key Height:</text>
                  <rect x="650" y="136" width="88" height="6" rx="3" fill="#334155" />
                  <circle cx="700" cy="139" r="6" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.5" />

                  <text x="594" y="168" fill="#94A3B8" fontSize="10">Key Width:</text>
                  <rect x="650" y="162" width="88" height="6" rx="3" fill="#334155" />
                  <circle cx="715" cy="165" r="6" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1.5" />

                  {/* Apply Button */}
                  <rect x="594" y="196" width="144" height="28" rx="8" fill="#2563EB" stroke="#60A5FA" strokeWidth="1.5" />
                  <text x="666" y="214" textAnchor="middle" fill="#FFFFFF" fontWeight="800">✓ Apply</text>
                </g>
              </g>

              {/* Bottom Feature Badges */}
              <g transform="translate(50, 418)" fontFamily="system-ui, -apple-system, sans-serif" fontSize="11" fontWeight="800" textAnchor="middle" fill="#FFFFFF">
                {/* 1. Custom Layout */}
                <g transform="translate(40, 0)">
                  <rect x="-35" y="0" width="76" height="34" rx="10" fill="#DC2626" stroke="#F87171" strokeWidth="1.5" />
                  <text x="3" y="16" fontSize="10">🎨 Layout</text>
                  <text x="3" y="28" fontSize="8" fill="#FEE2E2">Custom</text>
                </g>
                {/* 2. Color */}
                <g transform="translate(130, 0)">
                  <rect x="-35" y="0" width="76" height="34" rx="10" fill="#EA580C" stroke="#FB923C" strokeWidth="1.5" />
                  <text x="3" y="16" fontSize="10">🎯 Colors</text>
                  <text x="3" y="28" fontSize="8" fill="#FFEDD5">Per Key</text>
                </g>
                {/* 3. Font */}
                <g transform="translate(220, 0)">
                  <rect x="-35" y="0" width="76" height="34" rx="10" fill="#CA8A04" stroke="#FACC15" strokeWidth="1.5" />
                  <text x="3" y="16" fontSize="10">Aa Font</text>
                  <text x="3" y="28" fontSize="8" fill="#FEF9C3">&amp; Style</text>
                </g>
                {/* 4. Sound */}
                <g transform="translate(310, 0)">
                  <rect x="-35" y="0" width="76" height="34" rx="10" fill="#DB2777" stroke="#F472B6" strokeWidth="1.5" />
                  <text x="3" y="16" fontSize="10">♫ Sound</text>
                  <text x="3" y="28" fontSize="8" fill="#FCE7F3">Per Key</text>
                </g>
                {/* 5. Animation */}
                <g transform="translate(400, 0)">
                  <rect x="-35" y="0" width="76" height="34" rx="10" fill="#D97706" stroke="#FBBF24" strokeWidth="1.5" />
                  <text x="3" y="16" fontSize="10">✨ Effects</text>
                  <text x="3" y="28" fontSize="8" fill="#FEF3C7">3D Anim</text>
                </g>
                {/* 6. Live BG */}
                <g transform="translate(490, 0)">
                  <rect x="-35" y="0" width="76" height="34" rx="10" fill="#7C3AED" stroke="#C084FC" strokeWidth="1.5" />
                  <text x="3" y="16" fontSize="10">▶ Live BG</text>
                  <text x="3" y="28" fontSize="8" fill="#F3E8FF">Video/GIF</text>
                </g>
                {/* 7. Export */}
                <g transform="translate(580, 0)">
                  <rect x="-35" y="0" width="76" height="34" rx="10" fill="#16A34A" stroke="#4ADE80" strokeWidth="1.5" />
                  <text x="3" y="16" fontSize="10">⎘ Export</text>
                  <text x="3" y="28" fontSize="8" fill="#DCFCE7">Backup</text>
                </g>
              </g>

              {/* Bottom Right Golden Crown & Studio Signature */}
              <g transform="translate(710, 420)">
                <text x="80" y="32" textAnchor="end" fill="#FDE047" fontFamily="system-ui, -apple-system, sans-serif" fontSize="12" fontWeight="900" letterSpacing="0.5">
                  👑 TalGol Studio
                </text>
              </g>
            </svg>
        </div>

        <div
          data-testid="top-action-buttons-row"
          className="flex flex-nowrap items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5"
        >
          <button
            type="button"
            onClick={() => {
              setNewName('');
              setNewCategoryId(activeLayoutTypeOption.id);
              setShowCreateModal(true);
            }}
            className="min-h-[30px] px-2.5 py-1 rounded-xl text-slate-950 font-semibold text-xs inline-flex flex-row items-center justify-center gap-1.5 whitespace-nowrap shrink-0 leading-none shadow-[0_4px_12px_rgba(217,119,6,0.26),inset_0_1.5px_2px_rgba(255,255,255,0.75)] border border-amber-200/80 bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 hover:brightness-105 active:scale-[0.98] transition-colors"
          >
            <Plus className="w-3.5 h-3.5 shrink-0" />
            <span>Create</span>
          </button>

          <button
            type="button"
            onClick={handleSafImport}
            className="min-h-[30px] px-2.5 py-1 rounded-xl text-white font-semibold text-xs inline-flex flex-row items-center justify-center gap-1.5 whitespace-nowrap shrink-0 leading-none shadow-[0_4px_12px_rgba(5,150,105,0.25),inset_0_1.5px_2px_rgba(255,255,255,0.65)] border border-emerald-300/70 bg-gradient-to-b from-emerald-400 via-emerald-500 to-emerald-700 hover:brightness-105 active:scale-[0.98] transition-colors"
          >
            <Upload className="w-3.5 h-3.5 shrink-0" />
            <span>Import</span>
          </button>

          <button
            type="button"
            onClick={handleSafBackup}
            className="min-h-[30px] px-2.5 py-1 rounded-xl text-white font-semibold text-xs inline-flex flex-row items-center justify-center gap-1.5 whitespace-nowrap shrink-0 leading-none shadow-[0_4px_12px_rgba(37,99,235,0.25),inset_0_1.5px_2px_rgba(255,255,255,0.65)] border border-blue-300/70 bg-gradient-to-b from-blue-400 via-blue-500 to-blue-700 hover:brightness-105 active:scale-[0.98] transition-colors"
          >
            <Download className="w-3.5 h-3.5 shrink-0" />
            <span>Backup</span>
          </button>

          <button
            type="button"
            onClick={handleSaveOverwrite}
            className={`min-h-[30px] px-2.5 py-1 rounded-xl text-white font-semibold text-xs inline-flex flex-row items-center justify-center gap-1.5 whitespace-nowrap shrink-0 leading-none active:scale-[0.98] transition-colors ${
              saveFeedback
                ? 'shadow-[0_4px_12px_rgba(5,150,105,0.25),inset_0_1.5px_2px_rgba(255,255,255,0.65)] border border-emerald-300/70 bg-gradient-to-b from-emerald-400 via-emerald-500 to-emerald-700'
                : 'shadow-[0_4px_12px_rgba(37,99,235,0.25),inset_0_1.5px_2px_rgba(255,255,255,0.65)] border border-blue-300/70 bg-gradient-to-b from-blue-400 via-blue-500 to-blue-700 hover:brightness-105'
            }`}
          >
            {saveFeedback ? (
              <Check className="w-3.5 h-3.5 shrink-0" />
            ) : (
              <Save className="w-3.5 h-3.5 shrink-0" />
            )}
            <span>Save</span>
          </button>

          <button
            type="button"
            onClick={handleOpenSaveAsModal}
            className="min-h-[30px] px-2.5 py-1 rounded-xl text-white font-semibold text-xs inline-flex flex-row items-center justify-center gap-1.5 whitespace-nowrap shrink-0 leading-none shadow-[0_4px_12px_rgba(124,58,237,0.25),inset_0_1.5px_2px_rgba(255,255,255,0.65)] border border-violet-300/70 bg-gradient-to-b from-violet-400 via-violet-500 to-violet-700 hover:brightness-105 active:scale-[0.98] transition-colors"
          >
            <CopyPlus className="w-3.5 h-3.5 shrink-0" />
            <span>Save As</span>
          </button>

          <button
            type="button"
            onClick={handleOpenSetDefaultModal}
            className="min-h-[30px] px-2.5 py-1 rounded-xl text-white font-semibold text-xs inline-flex flex-row items-center justify-center gap-1.5 whitespace-nowrap shrink-0 leading-none shadow-[0_4px_12px_rgba(13,148,136,0.25),inset_0_1.5px_2px_rgba(255,255,255,0.65)] border border-teal-300/70 bg-gradient-to-b from-teal-400 via-teal-500 to-teal-700 hover:brightness-105 active:scale-[0.98] transition-colors"
          >
            <Star className="w-3.5 h-3.5 shrink-0 fill-amber-300 text-amber-200" />
            <span>Set Default</span>
          </button>
        </div>

        {saveFeedback && (
          <div
            key={saveFeedback.key}
            role="status"
            className="animate-talgol-studio-save-pop rounded-2xl px-4 py-2 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white shadow-[0_8px_22px_rgba(16,185,129,0.34)] flex items-center justify-center gap-2 text-xs sm:text-sm font-extrabold"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0 animate-bounce" />
            <span>{saveFeedback.label}</span>
          </div>
        )}
      </div>

      {/* 2. EDIT EXISTING LAYOUT + LAYOUT NAME TEXTVIEW + LANGUAGE + LAYOUT MODE + LAYOUT TYPE + FONT */}
      <div className={`${GLASS_CARD} p-2.5 sm:p-3 space-y-2.5 bg-emerald-50/45 border-emerald-200`}>
        {/* Edit Existing Layout Button (styled like Layout Name textview) */}
        <div className="flex flex-col sm:flex-row gap-2 sm:items-center justify-between">
          <button
            type="button"
            data-testid="edit-existing-layout-btn"
            onClick={() => setShowEditExistingModal(true)}
            className="group relative overflow-hidden w-full sm:w-auto flex-1 min-h-[28px] px-2 py-0.5 rounded-xl border-2 border-indigo-300 bg-white hover:bg-sky-50/70 active:scale-[0.995] transition-colors inline-flex items-center justify-between gap-2"
          >
            <span className="inline-flex items-center gap-2 whitespace-nowrap">
              <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 shrink-0 shadow-xs" />
              <span className="text-xs sm:text-sm font-extrabold text-slate-900">
                Edit Existing Layout
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5 min-w-0 max-w-[58%]">
              <span className="text-xs font-extrabold text-indigo-800 truncate">
                {editingLayout.name}
              </span>
              <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-lg bg-indigo-100 text-indigo-800 border border-indigo-200 tabular-nums shrink-0">
                {state.layouts.length}
              </span>
              <ChevronDown className="w-4 h-4 text-indigo-600 shrink-0 group-hover:translate-y-0.5 transition-transform" />
            </span>
          </button>
        </div>

        {/* Stylish Non-Editable Layout Name TextView */}
        <div>
          <span className="text-[11px] font-bold text-slate-700 block mb-0.5">
            Layout Name
          </span>
          <div
            data-testid="layout-name-textview"
            className="min-h-[40px] px-3.5 py-2 rounded-2xl border-2 border-indigo-300/90 bg-gradient-to-r from-white via-sky-50/90 to-indigo-50/90 shadow-[inset_0_1px_2px_rgba(255,255,255,0.95),0_4px_12px_rgba(79,70,229,0.12)] flex items-center justify-between gap-2"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 shrink-0 shadow-xs" />
              <span className="text-xs sm:text-sm font-extrabold text-slate-900 truncate">
                {editingLayout.name}
              </span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <span
                className={`text-[10px] font-extrabold px-2 py-0.5 rounded-lg border ${activeLayoutTypeOption.badgeClass}`}
              >
                {activeLayoutTypeOption.label}
              </span>
              {assignedDefaultTypes.length > 0 && (
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-lg bg-amber-100 text-amber-900 border border-amber-300 inline-flex items-center gap-0.5">
                  <Star className="w-2.5 h-2.5 fill-amber-500 text-amber-700" />
                  Default
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Compact Single-Line Language & Layout Mode */}
        <div
          data-testid="language-and-layout-mode-row"
          className="flex flex-nowrap items-end gap-1.5 overflow-x-auto no-scrollbar"
        >
          <div className="min-w-0 flex-[3]">
            <span className="text-[11px] font-bold text-slate-700 block mb-0.5 whitespace-nowrap">
              Language
            </span>
            <div className="grid grid-cols-3 gap-1">
              <button
                type="button"
                data-testid="layout-lang-bn-btn"
                onClick={() => mutateLayout((l) => ({ ...l, languageTag: 'bn' }))}
                className={`min-h-[26px] px-1.5 py-1 rounded-xl text-[10px] sm:text-[11px] font-bold inline-flex items-center justify-center border whitespace-nowrap active:scale-[0.98] transition-colors ${
                  editingLayout.languageTag === 'bn'
                    ? 'text-white bg-blue-600 hover:bg-blue-700 border-blue-600'
                    : 'text-slate-800 bg-white hover:bg-slate-50 border-slate-300'
                }`}
              >
                বাংলা
              </button>
              <button
                type="button"
                data-testid="layout-lang-en-btn"
                onClick={() => mutateLayout((l) => ({ ...l, languageTag: 'en' }))}
                className={`min-h-[26px] px-1.5 py-1 rounded-xl text-[10px] sm:text-[11px] font-bold inline-flex items-center justify-center border whitespace-nowrap active:scale-[0.98] transition-colors ${
                  editingLayout.languageTag === 'en' || !editingLayout.languageTag
                    ? 'text-white bg-blue-600 hover:bg-blue-700 border-blue-600'
                    : 'text-slate-800 bg-white hover:bg-slate-50 border-slate-300'
                }`}
              >
                English
              </button>
              <button
                type="button"
                data-testid="layout-lang-universal-btn"
                onClick={() => mutateLayout((l) => ({ ...l, languageTag: 'universal' }))}
                className={`min-h-[26px] px-1.5 py-1 rounded-xl text-[10px] sm:text-[11px] font-bold inline-flex items-center justify-center border whitespace-nowrap active:scale-[0.98] transition-colors ${
                  editingLayout.languageTag === 'universal'
                    ? 'text-white bg-indigo-600 hover:bg-indigo-700 border-indigo-600'
                    : 'text-slate-800 bg-white hover:bg-slate-50 border-slate-300'
                }`}
              >
                Universal
              </button>
            </div>
          </div>

          <div className="min-w-0 flex-[2]">
            <span className="text-[11px] font-bold text-slate-700 block mb-0.5 whitespace-nowrap">
              Layout Mode
            </span>
            <div className="grid grid-cols-2 gap-1">
              <button
                type="button"
                data-testid="layout-mode-normal-btn"
                title="Normal Layout"
                onClick={() => mutateLayout((l) => ({ ...l, inputMode: 'normal' }))}
                className={`min-h-[26px] px-1.5 py-1 rounded-xl text-[10px] sm:text-[11px] font-bold inline-flex items-center justify-center border whitespace-nowrap active:scale-[0.98] transition-colors ${
                  (editingLayout.inputMode ?? 'normal') === 'normal'
                    ? 'text-white bg-emerald-600 hover:bg-emerald-700 border-emerald-600'
                    : 'text-slate-800 bg-white hover:bg-slate-50 border-slate-300'
                }`}
              >
                Normal
              </button>
              <button
                type="button"
                data-testid="layout-mode-phonetic-btn"
                onClick={() => mutateLayout((l) => ({ ...l, inputMode: 'phonetic' }))}
                className={`min-h-[26px] px-1.5 py-1 rounded-xl text-[10px] sm:text-[11px] font-bold inline-flex items-center justify-center border whitespace-nowrap active:scale-[0.98] transition-colors ${
                  editingLayout.inputMode === 'phonetic'
                    ? 'text-white bg-emerald-600 hover:bg-emerald-700 border-emerald-600'
                    : 'text-slate-800 bg-white hover:bg-slate-50 border-slate-300'
                }`}
              >
                Phonetic
              </button>
            </div>
          </div>
        </div>

        {/* Layout Type (Horizontally Scrollable 12 Items) */}
        <div>
          <span className="text-[11px] font-bold text-slate-700 block mb-1">
            Layout Type
          </span>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {DEFAULT_LAYOUT_TYPE_OPTIONS.map((typeOpt) => {
              const selected = activeLayoutTypeOption.id === typeOpt.id;
              return (
                <button
                  key={typeOpt.id}
                  type="button"
                  onClick={() => {
                    mutateLayout((l) => applyLayoutTypeToLayout(l, typeOpt.id));
                  }}
                  className={`shrink-0 whitespace-nowrap min-h-[28px] px-2 py-0.5 rounded-xl text-xs font-bold transition-colors ${
                    selected
                      ? `text-white bg-gradient-to-r ${typeOpt.accentGradient} border border-indigo-400`
                      : 'text-slate-800 bg-white hover:bg-slate-50 border border-slate-300'
                  }`}
                >
                  {typeOpt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Layout Font Set (.ttf / .otf / .zip) */}
        <div>
          <span className="text-[11px] font-bold text-slate-700 block mb-0.5">
            Layout Font Set
          </span>
          <div className="flex gap-1.5">
            <select
              value={
                editingLayout.customFontId
                  ? `custom:${editingLayout.customFontId}`
                  : editingLayout.fontFamily || ''
              }
              onChange={(e) => {
                const val = e.target.value;
                if (val.startsWith('custom:')) {
                  const id = val.slice('custom:'.length);
                  const asset = (state.customFonts ?? []).find((f) => f.id === id);
                  mutateLayout((l) => ({
                    ...l,
                    customFontId: id,
                    customFontName: asset?.name,
                    fontFamily: undefined,
                  }));
                } else {
                  mutateLayout((l) => ({
                    ...l,
                    customFontId: undefined,
                    customFontName: undefined,
                    fontFamily: val || undefined,
                  }));
                }
              }}
              className={`flex-1 ${studioInput('teal')}`}
            >
              <optgroup label="Built-in Fonts">
                {BUILT_IN_KEY_FONT_OPTIONS.map((f) => (
                  <option key={f.label} value={f.value}>
                    {f.label}
                  </option>
                ))}
              </optgroup>
              {(state.customFonts ?? []).length > 0 && (
                <optgroup label="Imported (.ttf/.otf/.zip)">
                  {(state.customFonts ?? []).map((cf) => (
                    <option key={cf.id} value={`custom:${cf.id}`}>
                      {cf.name} (.{cf.format})
                    </option>
                  ))}
                </optgroup>
              )}
            </select>
            <button
              type="button"
              onClick={() => fontFileRef.current?.click()}
              className={GLOSS_BTN_GLASS}
              title="Import .ttf, .otf, or .zip font"
            >
              <FileUp className="w-4 h-4 text-blue-600" />
              Font
            </button>
          </div>
        </div>

        {/* Consonant / Vowel / Karcinho Definitions */}
        <div className={`${GLASS_SUBCARD} p-2.5 space-y-2`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-800">
              Consonant / Vowel / Karcinho
            </span>
            <button
              type="button"
              onClick={() =>
                mutateLayout((l) => ({
                  ...l,
                  charClasses:
                    l.languageTag === 'bn'
                      ? {
                          consonants: DEFAULT_BN_CONSONANTS,
                          vowels: DEFAULT_BN_VOWELS,
                          karcinho: DEFAULT_BN_KARCINHO,
                        }
                      : {
                          consonants: 'bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ',
                          vowels: 'aeiouAEIOU',
                          karcinho: '',
                        },
                }))
              }
              className="text-xs font-semibold text-blue-700 hover:underline px-2 py-0.5 rounded-xl bg-blue-50/80 border border-blue-200/70"
            >
              Auto-fill Defaults
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <label className="block">
              <span className="text-[11px] font-semibold text-slate-600 block mb-0.5">
                Consonants
              </span>
              <input
                type="text"
                value={editingLayout.charClasses?.consonants ?? ''}
                onChange={(e) =>
                  mutateLayout((l) => ({
                    ...l,
                    charClasses: {
                      consonants: e.target.value,
                      vowels: l.charClasses?.vowels ?? '',
                      karcinho: l.charClasses?.karcinho ?? '',
                    },
                  }))
                }
                placeholder="যেমন: কখগঘ..."
                className={studioCompact('orange')}
              />
            </label>
            <label className="block">
              <span className="text-[11px] font-semibold text-slate-600 block mb-0.5">
                Vowels
              </span>
              <input
                type="text"
                value={editingLayout.charClasses?.vowels ?? ''}
                onChange={(e) =>
                  mutateLayout((l) => ({
                    ...l,
                    charClasses: {
                      consonants: l.charClasses?.consonants ?? '',
                      vowels: e.target.value,
                      karcinho: l.charClasses?.karcinho ?? '',
                    },
                  }))
                }
                placeholder="যেমন: অআইঈ..."
                className={studioCompact('violet')}
              />
            </label>
            <label className="block">
              <span className="text-[11px] font-semibold text-slate-600 block mb-0.5">
                Karcinho
              </span>
              <input
                type="text"
                value={editingLayout.charClasses?.karcinho ?? ''}
                onChange={(e) =>
                  mutateLayout((l) => ({
                    ...l,
                    charClasses: {
                      consonants: l.charClasses?.consonants ?? '',
                      vowels: l.charClasses?.vowels ?? '',
                      karcinho: e.target.value,
                    },
                  }))
                }
                placeholder="যেমন: ািীুূৃেৈোৌ"
                className={studioCompact('emerald')}
              />
            </label>
          </div>
        </div>
      </div>

      {/* 3. KEYBOARD PREVIEW SECTION (Themed, Interactive Selection & Drag-and-Drop) */}
      <div className={`${GLASS_CARD} p-2.5 sm:p-3 space-y-2.5 bg-indigo-50/45 border-indigo-200`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-extrabold text-slate-900">
            Keyboard Preview ({editingLayout.name})
          </h3>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-xl bg-sky-50/90 border border-sky-200 text-sky-900">
            Selected: {selectedKey?.label || selectedKey?.tapAction || 'None'}
          </span>
        </div>

        {/* Themed Preview Surface */}
        <div className="relative rounded-2xl overflow-hidden border border-slate-900/15 shadow-xl">
          <ThemeBackgroundLayer
            config={
              activeTheme.perLayoutBackgrounds[editingLayout.id] ||
              activeTheme.perLayoutBackgrounds[editingLayout.category] ||
              activeTheme.defaultBackground
            }
          />
          <div
            ref={matrixRef}
            className={`relative z-10 p-2 sm:p-3 space-y-1.5 select-none ${
              dragState ? 'touch-none' : 'touch-pan-y'
            }`}
            style={{
              paddingLeft: `${state.size.borderKeyGapLeftPx ?? 4}px`,
              paddingRight: `${state.size.borderKeyGapRightPx ?? 4}px`,
              paddingTop: `${state.size.borderKeyGapTopPx ?? 6}px`,
              paddingBottom: `${state.size.borderKeyGapBottomPx ?? 6}px`,
            }}
          >
            {editingLayout.rows.map((row) => {
              const rowSelected = row.id === selectedKeyRow?.id;
              const rowHeight = row.heightPx ?? state.size.rowHeightPx;
              return (
                <div
                  key={row.id}
                  data-studio-row-id={row.id}
                  onClick={() => setSelectedRowId(row.id)}
                  className={`flex items-center w-full rounded-xl transition-all ${
                    rowSelected ? 'ring-1 ring-sky-300/60 bg-white/5' : ''
                  }`}
                  style={{
                    gap: `${row.horizontalGap ?? state.size.horizontalGapPx}px`,
                    minHeight: `${rowHeight}px`,
                    padding: '1px',
                  }}
                >
                  {row.keys.map((key, kIdx) => {
                    const isSelected = key.id === selectedKey?.id;
                    const isSpecial = key.role && key.role !== 'char';
                    const isDropHere =
                      dropTarget?.rowId === row.id && dropTarget?.index === kIdx;
                    const customStyle = resolveKeyCustomDesignStyle(
                      key.designMode,
                      key.customCss,
                      key.customXml
                    );
                    const perThemeKey = activeTheme.perKeyStyles?.[key.id];
                    const mergedThemeStyle = {
                      ...activeTheme.keyStyle,
                      ...(perThemeKey ?? {}),
                    };
                    const keyShapePatch = getKeyShapeStylePatch(
                      activeTheme.keyShape,
                      mergedThemeStyle,
                      activeTheme.accentColor,
                      key,
                      false
                    );
                    const flexGrowVal = key.widthPx ? undefined : key.width ?? 1;

                    return (
                      <button
                        key={key.id}
                        type="button"
                        data-studio-key-id={key.id}
                        onPointerDown={(e) => handlePreviewKeyPointerDown(key, row.id, kIdx, e)}
                        onClick={() => {
                          if (suppressNextClickRef.current) {
                            suppressNextClickRef.current = false;
                            return;
                          }
                          setSelectedRowId(row.id);
                          setSelectedKeyId(key.id);
                          onSelectKeyForSizing?.(key.id);
                        }}
                        style={{
                          flex: flexGrowVal ? `${flexGrowVal} 1 0%` : '0 0 auto',
                          width: key.widthPx ? `${key.widthPx}px` : undefined,
                          height: `${key.heightPx ?? rowHeight}px`,
                          marginLeft: key.marginLeft ? `${key.marginLeft}px` : undefined,
                          marginRight: key.marginRight ? `${key.marginRight}px` : undefined,
                          fontFamily: layoutFontFamily,
                          fontSize: `${key.fontSizePx ?? mergedThemeStyle.fontSize ?? state.size.fontSizePx}px`,
                          fontWeight: key.fontWeight ?? mergedThemeStyle.fontWeight ?? 600,
                          backgroundColor: isSpecial
                            ? perThemeKey?.backgroundColor || activeTheme.specialKeyBgColor
                            : mergedThemeStyle.backgroundColor,
                          color: isSpecial
                            ? perThemeKey?.textColor || activeTheme.specialKeyTextColor
                            : mergedThemeStyle.textColor,
                          backgroundImage: keyShapePatch.backgroundOverlay,
                          backgroundSize: keyShapePatch.backgroundSizeExtra,
                          border: mergedThemeStyle.borderWidth
                            ? `${mergedThemeStyle.borderWidth}px solid ${
                                mergedThemeStyle.borderColor || 'rgba(255,255,255,0.22)'
                              }`
                            : keyShapePatch.borderOverride,
                          boxShadow: keyShapePatch.boxShadowExtra,
                          ...customStyle,
                          borderRadius: keyShapePatch.borderRadius,
                          ...(keyShapePatch.clipPath
                            ? { clipPath: keyShapePatch.clipPath, border: 'none' }
                            : {}),
                        }}
                        className={`relative overflow-hidden flex items-center justify-center px-1 transition-all cursor-grab active:cursor-grabbing ${
                          isSelected
                            ? 'ring-2 ring-cyan-300 ring-offset-1 ring-offset-slate-900 scale-[1.03] z-10'
                            : 'hover:brightness-110'
                        } ${isDropHere ? 'border-l-4 border-l-amber-400' : ''}`}
                      >
                        {keyShapePatch.polygonOutlinePoints && (
                          <svg
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            className="absolute inset-0 w-full h-full pointer-events-none z-[1]"
                            aria-hidden="true"
                          >
                            <polygon
                              points={keyShapePatch.polygonOutlinePoints}
                              fill="none"
                              stroke={keyShapePatch.polygonOutlineStroke || 'rgba(148,163,184,0.65)'}
                              strokeWidth={Math.max(1.2, mergedThemeStyle.borderWidth || 1.4)}
                              vectorEffect="non-scaling-stroke"
                              strokeLinejoin="round"
                            />
                          </svg>
                        )}
                        {key.keyImageUrl && (
                          <img
                            src={key.keyImageUrl}
                            alt=""
                            className="absolute inset-0 w-full h-full pointer-events-none"
                            style={getKeyImageObjectStyle(key.keyImageScale)}
                          />
                        )}
                        {(key.iconName || key.iconData || key.iconStyleId) &&
                          key.iconScale === 'full_cover' && (
                            <span className="absolute inset-0 z-[5] w-full h-full flex items-center justify-center pointer-events-none overflow-hidden">
                              <KeyIconRenderer
                                iconFormat={key.iconFormat}
                                iconStyleId={key.iconStyleId}
                                iconName={key.iconName}
                                iconData={key.iconData}
                                iconScale={key.iconScale}
                                iconSizeScale={key.iconSizeScale}
                                iconOffsetX={key.iconOffsetX}
                                iconOffsetY={key.iconOffsetY}
                                iconAlpha={key.iconAlpha}
                                className="w-full h-full"
                              />
                            </span>
                          )}
                        <span className="relative z-10 flex items-center justify-center gap-1 truncate max-w-full">
                          {(key.iconName || key.iconData || key.iconStyleId) &&
                            key.iconScale !== 'full_cover' && (
                              <KeyIconRenderer
                                iconFormat={key.iconFormat}
                                iconStyleId={key.iconStyleId}
                                iconName={key.iconName}
                                iconData={key.iconData}
                                iconScale={key.iconScale}
                                iconSizeScale={key.iconSizeScale}
                                iconOffsetX={key.iconOffsetX}
                                iconOffsetY={key.iconOffsetY}
                                iconAlpha={key.iconAlpha}
                                className="w-4 h-4 shrink-0"
                              />
                            )}
                          {(key.label || (!key.iconName && !key.iconData)) && (
                            <span className="truncate">
                              {key.label || (key.role === 'char' ? '?' : 'Select')}
                            </span>
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>

        {/* Floating drag ghost */}
        {dragState && (
          <div
            className="fixed z-50 pointer-events-none px-3 py-2 rounded-xl bg-sky-500 text-white font-bold text-xs shadow-2xl border border-white/70"
            style={{
              left: dragState.x - dragState.width / 2,
              top: dragState.y - 24,
              minWidth: Math.max(44, dragState.width),
              textAlign: 'center',
            }}
          >
            {dragState.key.label || dragState.key.tapAction || 'Key'}
          </div>
        )}

        {/* Toolbar Below Preview: Single Horizontal Scroll Line for Add Key, Delete Key, Duplicate Key, Add Row, Remove Row */}
        <div
          data-testid="key-row-actions-bar"
          className="flex flex-nowrap items-center gap-1.5 pt-0.5 overflow-x-auto no-scrollbar pb-1"
        >
          <button
            type="button"
            onClick={() => setShowAddKeyModal(true)}
            className={`${GLOSS_BTN_BLUE} shrink-0 whitespace-nowrap`}
          >
            <Plus className="w-4 h-4" />
            Add Key
          </button>
          <button
            type="button"
            disabled={!selectedKey}
            onClick={handleDeleteSelectedKey}
            className={`${GLOSS_BTN_ROSE} shrink-0 whitespace-nowrap disabled:opacity-45`}
          >
            <Trash2 className="w-4 h-4" />
            Delete Key
          </button>
          <button
            type="button"
            disabled={!selectedKey}
            onClick={handleDuplicateSelectedKey}
            className={`${GLOSS_BTN_VIOLET} shrink-0 whitespace-nowrap disabled:opacity-45`}
          >
            <CopyPlus className="w-4 h-4" />
            Duplicate Key
          </button>
          <button
            type="button"
            onClick={handleAddRow}
            className={`${GLOSS_BTN_EMERALD} shrink-0 whitespace-nowrap`}
          >
            <Plus className="w-4 h-4" />
            Add Row
          </button>
          <button
            type="button"
            disabled={editingLayout.rows.length <= 1}
            onClick={handleRemoveRow}
            className={`${GLOSS_BTN_ORANGE} shrink-0 whitespace-nowrap disabled:opacity-45`}
          >
            <Trash2 className="w-4 h-4" />
            Remove Row
          </button>
        </div>

        {/* Key Left/Right & Row Up/Down Move + Live Key Width (Weight & px) & Row Height Sliders */}
        <div className={`${GLASS_SUBCARD} p-2.5 space-y-2`}>
          <div
            data-testid="key-row-move-bar"
            className="flex flex-nowrap items-center gap-1 sm:gap-1.5"
          >
            <span className="hidden sm:inline-flex p-1 rounded-lg bg-sky-50 text-sky-600 border border-sky-100 shrink-0" title="Move Key / Row">
              <GripHorizontal className="w-4 h-4" />
            </span>
            <button
              type="button"
              disabled={!selectedKey}
              onClick={() => handleMoveKey(-1)}
              className={`${GLOSS_BTN_GLASS} flex-1 min-w-0 !px-1.5 sm:!px-1.5 !py-0.5 !gap-1 !text-[10.5px] sm:!text-xs whitespace-nowrap`}
            >
              <ArrowLeft className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
              <span>Key Left</span>
            </button>
            <button
              type="button"
              disabled={!selectedKey}
              onClick={() => handleMoveKey(1)}
              className={`${GLOSS_BTN_GLASS} flex-1 min-w-0 !px-1.5 sm:!px-1.5 !py-0.5 !gap-1 !text-[10.5px] sm:!text-xs whitespace-nowrap`}
            >
              <span>Key Right</span>
              <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
            </button>
            <button
              type="button"
              disabled={!selectedKeyRow}
              onClick={() => handleMoveRow(-1)}
              className={`${GLOSS_BTN_GLASS} flex-1 min-w-0 !px-1.5 sm:!px-1.5 !py-0.5 !gap-1 !text-[10.5px] sm:!text-xs whitespace-nowrap`}
            >
              <ArrowUp className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
              <span>Row Up</span>
            </button>
            <button
              type="button"
              disabled={!selectedKeyRow}
              onClick={() => handleMoveRow(1)}
              className={`${GLOSS_BTN_GLASS} flex-1 min-w-0 !px-1.5 sm:!px-1.5 !py-0.5 !gap-1 !text-[10.5px] sm:!text-xs whitespace-nowrap`}
            >
              <ArrowDown className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
              <span>Row Down</span>
            </button>
          </div>

          {(() => {
            const isPxWidth = Boolean(
              selectedKey && selectedKey.widthPx !== undefined && selectedKey.widthPx > 0
            );
            const isWeightWidth = !isPxWidth;

            return (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {/* Column 1: Key Width Sliders (Weight on top, px directly below) */}
                <div className="space-y-2">
                  {/* 1. Key Width (Weight) Slider */}
                  <div
                    className={`rounded-xl p-2 space-y-1 transition-all ${
                      isWeightWidth
                        ? 'bg-white/90 border border-blue-300 ring-1 ring-blue-400/20 shadow-xs'
                        : 'bg-slate-100/70 border border-slate-200/80 opacity-55'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        disabled={!selectedKey}
                        onClick={() => {
                          if (!selectedKey) return;
                          mutateSelectedKey((k) => ({
                            ...k,
                            width: k.width ?? 1,
                            widthPx: undefined,
                          }));
                        }}
                        className="flex items-center gap-1.5 text-left text-xs font-bold text-slate-800 disabled:opacity-50"
                        title="Click to use Width (Weight)"
                      >
                        <span
                          className={`w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                            isWeightWidth
                              ? 'border-blue-600 bg-blue-600'
                              : 'border-slate-400 bg-white'
                          }`}
                        >
                          {isWeightWidth && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                        </span>
                        <span>Key Width (Weight)</span>
                        <span
                          className={`text-[10px] px-1.5 py-0.2 rounded font-semibold ${
                            isWeightWidth
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-slate-200 text-slate-600'
                          }`}
                        >
                          {isWeightWidth ? 'Active' : 'Deactivated'}
                        </span>
                      </button>

                      <input
                        type="number"
                        min={0.4}
                        max={6}
                        step={0.05}
                        disabled={!selectedKey || !isWeightWidth}
                        value={Number((selectedKey?.width ?? 1).toFixed(2))}
                        onChange={(e) => {
                          const val = Math.max(0.4, Math.min(6, Number(e.target.value) || 1));
                          mutateSelectedKey((k) => ({ ...k, width: val, widthPx: undefined }));
                        }}
                        className={`w-20 rounded-xl border-2 px-2 py-0.5 text-xs font-mono-tabular text-right font-bold focus:outline-none ${
                          isWeightWidth
                            ? 'border-sky-300/80 bg-white text-slate-900 focus:border-blue-500'
                            : 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed'
                        }`}
                      />
                    </div>
                    <input
                      type="range"
                      min={0.4}
                      max={6}
                      step={0.05}
                      disabled={!selectedKey || !isWeightWidth}
                      value={selectedKey?.width ?? 1}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        mutateSelectedKey((k) => ({ ...k, width: val, widthPx: undefined }));
                      }}
                      className={`w-full ${
                        isWeightWidth ? 'accent-blue-600 cursor-pointer' : 'accent-slate-400 cursor-not-allowed'
                      }`}
                    />
                  </div>

                  {/* 2. Key Width (px) Slider (Directly below Key Width (Weight)) */}
                  <div
                    className={`rounded-xl p-2 space-y-1 transition-all ${
                      isPxWidth
                        ? 'bg-white/90 border border-emerald-300 ring-1 ring-emerald-400/20 shadow-xs'
                        : 'bg-slate-100/70 border border-slate-200/80 opacity-55'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        disabled={!selectedKey}
                        onClick={() => {
                          if (!selectedKey) return;
                          const initialPx =
                            selectedKey.widthPx ??
                            Math.max(20, Math.min(240, Math.round((selectedKey.width ?? 1) * 36)));
                          mutateSelectedKey((k) => ({
                            ...k,
                            widthPx: initialPx,
                          }));
                        }}
                        className="flex items-center gap-1.5 text-left text-xs font-bold text-slate-800 disabled:opacity-50"
                        title="Click to use Width (px)"
                      >
                        <span
                          className={`w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                            isPxWidth
                              ? 'border-emerald-600 bg-emerald-600'
                              : 'border-slate-400 bg-white'
                          }`}
                        >
                          {isPxWidth && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                        </span>
                        <span>Key Width (px)</span>
                        <span
                          className={`text-[10px] px-1.5 py-0.2 rounded font-semibold ${
                            isPxWidth
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-slate-200 text-slate-600'
                          }`}
                        >
                          {isPxWidth ? 'Active' : 'Deactivated'}
                        </span>
                      </button>

                      <input
                        type="number"
                        min={20}
                        max={240}
                        step={1}
                        disabled={!selectedKey || !isPxWidth}
                        value={
                          isPxWidth
                            ? selectedKey?.widthPx ?? 36
                            : Math.max(20, Math.min(240, Math.round((selectedKey?.width ?? 1) * 36)))
                        }
                        onChange={(e) => {
                          const val = Math.max(20, Math.min(240, Number(e.target.value) || 36));
                          mutateSelectedKey((k) => ({ ...k, widthPx: val }));
                        }}
                        className={`w-20 rounded-xl border-2 px-2 py-0.5 text-xs font-mono-tabular text-right font-bold focus:outline-none ${
                          isPxWidth
                            ? 'border-emerald-300/80 bg-white text-slate-900 focus:border-emerald-500'
                            : 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed'
                        }`}
                      />
                    </div>
                    <input
                      type="range"
                      min={20}
                      max={240}
                      step={1}
                      disabled={!selectedKey || !isPxWidth}
                      value={
                        isPxWidth
                          ? selectedKey?.widthPx ?? 36
                          : Math.max(20, Math.min(240, Math.round((selectedKey?.width ?? 1) * 36)))
                      }
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        mutateSelectedKey((k) => ({ ...k, widthPx: val }));
                      }}
                      className={`w-full ${
                        isPxWidth ? 'accent-emerald-600 cursor-pointer' : 'accent-slate-400 cursor-not-allowed'
                      }`}
                    />
                  </div>
                </div>

                {/* Column 2: Row Height Slider + Input */}
                <div className="rounded-xl bg-white/80 border border-sky-200/75 p-2 space-y-1 h-fit">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-800">Row Height (px)</span>
                    <input
                      type="number"
                      min={28}
                      max={96}
                      step={1}
                      disabled={!selectedKeyRow}
                      value={selectedKeyRow?.heightPx ?? state.size.rowHeightPx}
                      onChange={(e) => {
                        const val = Math.max(28, Math.min(96, Number(e.target.value) || state.size.rowHeightPx));
                        if (!selectedKeyRow) return;
                        mutateLayout((l) => ({
                          ...l,
                          rows: l.rows.map((r) =>
                            r.id === selectedKeyRow.id ? { ...r, heightPx: val } : r
                          ),
                        }));
                      }}
                      className="w-20 rounded-xl border-2 border-sky-300/80 bg-white px-2 py-0.5 text-xs font-mono-tabular text-right font-bold focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <input
                    type="range"
                    min={28}
                    max={96}
                    step={1}
                    disabled={!selectedKeyRow}
                    value={selectedKeyRow?.heightPx ?? state.size.rowHeightPx}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      if (!selectedKeyRow) return;
                      mutateLayout((l) => ({
                        ...l,
                        rows: l.rows.map((r) =>
                          r.id === selectedKeyRow.id ? { ...r, heightPx: val } : r
                        ),
                      }));
                    }}
                    className="w-full accent-emerald-600"
                  />
                </div>
              </div>
            );
          })()}
        </div>
      </div>

      {/* 4. SELECTED KEY INSPECTOR: SWITCH (Key View | Key Property) + LABEL & ACTION */}
      {selectedKey && (
        <div className={`${GLASS_CARD} p-2.5 sm:p-3 space-y-2.5 bg-violet-50/45 border-violet-200`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
              Key: {selectedKey.label || selectedKey.tapAction || 'Unassigned'}
            </h3>

            {/* Switch Button: Key View vs Key Property */}
            <div className="inline-flex p-1 rounded-2xl bg-slate-200/75 border border-sky-200/80">
              <button
                type="button"
                onClick={() => setKeyEditorMode('view')}
                className={`min-h-[28px] px-2 py-1 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-colors ${
                  keyEditorMode === 'view'
                    ? 'text-white bg-blue-600'
                    : 'text-slate-700 hover:text-slate-900'
                }`}
              >
                <Type className="w-3.5 h-3.5" />
                Key View
              </button>
              <button
                type="button"
                onClick={() => setKeyEditorMode('property')}
                className={`min-h-[28px] px-2 py-1 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-colors ${
                  keyEditorMode === 'property'
                    ? 'text-white bg-indigo-600'
                    : 'text-slate-700 hover:text-slate-900'
                }`}
              >
                <Sliders className="w-3.5 h-3.5" />
                Key Property
              </button>
            </div>
          </div>

          {/* MODE B: KEY PROPERTY (6 Sliders + Inputs; hides Label & Action) */}
          {keyEditorMode === 'property' && (
            <div className="space-y-2 pt-0.5">
              <div className="flex items-center justify-end">
                <button
                  type="button"
                  onClick={() =>
                    mutateSelectedKey((k) => ({
                      ...k,
                      widthPx: undefined,
                      heightPx: undefined,
                      marginLeft: undefined,
                      marginRight: undefined,
                      fontSizePx: undefined,
                      fontWeight: undefined,
                    }))
                  }
                  className="text-xs font-semibold text-rose-700 hover:underline inline-flex items-center gap-1 px-1.5 py-1 rounded-xl bg-rose-50"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset Key Properties
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  {
                    label: 'Key Width (px)',
                    value: selectedKey.widthPx ?? 36,
                    min: 20,
                    max: 240,
                    step: 1,
                    onChange: (v: number) => mutateSelectedKey((k) => ({ ...k, widthPx: v })),
                  },
                  {
                    label: 'Key Height (px)',
                    value: selectedKey.heightPx ?? (selectedKeyRow?.heightPx ?? state.size.rowHeightPx),
                    min: 24,
                    max: 120,
                    step: 1,
                    onChange: (v: number) => mutateSelectedKey((k) => ({ ...k, heightPx: v })),
                  },
                  {
                    label: 'Left Margin (px)',
                    value: selectedKey.marginLeft ?? 0,
                    min: 0,
                    max: 36,
                    step: 1,
                    onChange: (v: number) => mutateSelectedKey((k) => ({ ...k, marginLeft: v })),
                  },
                  {
                    label: 'Right Margin (px)',
                    value: selectedKey.marginRight ?? 0,
                    min: 0,
                    max: 36,
                    step: 1,
                    onChange: (v: number) => mutateSelectedKey((k) => ({ ...k, marginRight: v })),
                  },
                  {
                    label: 'Font Size (px)',
                    value: selectedKey.fontSizePx ?? state.size.fontSizePx,
                    min: 9,
                    max: 34,
                    step: 1,
                    onChange: (v: number) => mutateSelectedKey((k) => ({ ...k, fontSizePx: v })),
                  },
                  {
                    label: 'Font Weight',
                    value: selectedKey.fontWeight ?? activeTheme.keyStyle.fontWeight ?? 600,
                    min: 300,
                    max: 900,
                    step: 100,
                    onChange: (v: number) => mutateSelectedKey((k) => ({ ...k, fontWeight: v })),
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className={`${GLASS_SUBCARD} p-3 space-y-1.5`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-800">{item.label}</span>
                      <input
                        type="number"
                        min={item.min}
                        max={item.max}
                        step={item.step}
                        value={item.value}
                        onChange={(e) => {
                          const n = Number(e.target.value);
                          if (!Number.isNaN(n)) {
                            item.onChange(Math.max(item.min, Math.min(item.max, n)));
                          }
                        }}
                        className="w-20 rounded-xl border-2 border-sky-300/80 bg-white px-2 py-0.5 text-xs font-mono-tabular text-right font-bold focus:outline-none focus:border-blue-500"
                      />
                    </div>
                    <input
                      type="range"
                      min={item.min}
                      max={item.max}
                      step={item.step}
                      value={item.value}
                      onChange={(e) => item.onChange(Number(e.target.value))}
                      className="w-full accent-indigo-600"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* MODE A: KEY VIEW -> LABEL & ACTION (Collapsible) */}
          {keyEditorMode === 'view' && (
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => setLabelActionExpanded((v) => !v)}
                className="w-full min-h-[28px] px-2 py-0.5 rounded-xl bg-gradient-to-r from-white/95 via-sky-50/85 to-indigo-50/85 border border-sky-200/80 shadow-sm flex items-center justify-between text-xs sm:text-sm font-extrabold text-slate-900"
              >
                <span className="flex items-center gap-2">
                  <Settings2 className="w-4 h-4 text-blue-600" />
                  Label & Action
                </span>
                {labelActionExpanded ? (
                  <ChevronUp className="w-4 h-4 text-slate-600" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-600" />
                )}
              </button>

              {labelActionExpanded && (
                <div className="space-y-2.5 pt-0.5">
                  {/* ================== CHARACTER KEY LABEL & ACTION ================== */}
                  {isCharKey ? (
                    <div className="space-y-2.5">
                      {/* Normal Key Label & Shift Key Label */}
                      <div
                        data-testid="normal-shift-key-labels-row"
                        className="grid grid-cols-2 gap-2"
                      >
                        <label className="block min-w-0">
                          <span className="text-[11px] font-bold text-slate-700 block mb-0.5 truncate">
                            Normal Key Label
                          </span>
                          <input
                            type="text"
                            value={selectedKey.label}
                            onChange={(e) =>
                              mutateSelectedKey((k) => ({ ...k, label: e.target.value }))
                            }
                            className={`${studioInput('cyan')} font-bold`}
                          />
                        </label>
                        <label className="block min-w-0">
                          <span className="text-[11px] font-bold text-slate-700 block mb-0.5 truncate">
                            Shift Key Label
                          </span>
                          <input
                            type="text"
                            value={selectedKey.shiftLabel ?? ''}
                            onChange={(e) =>
                              mutateSelectedKey((k) => ({ ...k, shiftLabel: e.target.value }))
                            }
                            placeholder={selectedKey.shiftOutput || 'Shift label'}
                            className={`${studioInput('fuchsia')} font-bold`}
                          />
                        </label>
                      </div>

                      {/* Normal vs Shift Mode Selector */}
                      <div className="flex flex-wrap items-center justify-between gap-2 p-2 rounded-2xl bg-slate-900/5 border border-sky-200/75">
                        <span className="text-xs font-bold text-slate-800 px-1">
                          Output & Condition Mode:
                        </span>
                        <div className="grid grid-cols-2 gap-1.5">
                          <button
                            type="button"
                            onClick={() => setCharBehaviorMode('normal')}
                            className={
                              charBehaviorMode === 'normal' ? GLOSS_BTN_BLUE : GLOSS_BTN_GLASS
                            }
                          >
                            Normal Mode
                          </button>
                          <button
                            type="button"
                            onClick={() => setCharBehaviorMode('shift')}
                            className={
                              charBehaviorMode === 'shift' ? GLOSS_BTN_AMBER : GLOSS_BTN_GLASS
                            }
                          >
                            Shift Mode
                          </button>
                        </div>
                      </div>

                      {/* Base Outputs (left) & Before Next Char + Long Press (right) side-by-side */}
                      <div
                        data-testid="base-outputs-and-before-next-row"
                        className="grid grid-cols-2 gap-1.5 sm:gap-2.5 items-stretch"
                      >
                        {/* Left: Base Outputs (Single / Double / Triple Press for Normal or Shift) */}
                        <div className={`${GLASS_SUBCARD} p-2 sm:p-2.5 flex flex-col justify-start gap-1.5 sm:gap-2 h-full min-w-0`}>
                          <span className="text-[10px] sm:text-xs tracking-tight sm:tracking-normal font-extrabold text-slate-900 block leading-tight truncate">
                            {charBehaviorMode === 'shift'
                              ? 'Shift Base Press Outputs'
                              : 'Normal Base Press Outputs'}
                          </span>
                          <div className="grid grid-cols-1 lg:grid-cols-3 gap-1.5">
                            <label className="block min-w-0">
                              <span className="text-[10px] tracking-tight font-semibold text-slate-600 block mb-0.5 leading-tight truncate">
                                Single Press
                              </span>
                              <input
                                type="text"
                                value={
                                  charBehaviorMode === 'shift'
                                    ? selectedKey.shiftOutput
                                    : selectedKey.singlePress
                                }
                                onChange={(e) =>
                                  mutateSelectedKey((k) =>
                                    charBehaviorMode === 'shift'
                                      ? { ...k, shiftOutput: e.target.value }
                                      : { ...k, singlePress: e.target.value }
                                  )
                                }
                                className={studioCompact('emerald')}
                              />
                            </label>
                            <label className="block min-w-0">
                              <span className="text-[10px] tracking-tight font-semibold text-slate-600 block mb-0.5 leading-tight truncate">
                                Double Press
                              </span>
                              <input
                                type="text"
                                value={
                                  charBehaviorMode === 'shift'
                                    ? selectedKey.shiftDoublePress ?? ''
                                    : selectedKey.doublePress
                                }
                                onChange={(e) =>
                                  mutateSelectedKey((k) =>
                                    charBehaviorMode === 'shift'
                                      ? { ...k, shiftDoublePress: e.target.value }
                                      : { ...k, doublePress: e.target.value }
                                  )
                                }
                                className={studioCompact('violet')}
                              />
                            </label>
                            <label className="block min-w-0">
                              <span className="text-[10px] tracking-tight font-semibold text-slate-600 block mb-0.5 leading-tight truncate">
                                Triple Press
                              </span>
                              <input
                                type="text"
                                value={
                                  charBehaviorMode === 'shift'
                                    ? selectedKey.shiftTriplePress ?? ''
                                    : selectedKey.triplePress
                                }
                                onChange={(e) =>
                                  mutateSelectedKey((k) =>
                                    charBehaviorMode === 'shift'
                                      ? { ...k, shiftTriplePress: e.target.value }
                                      : { ...k, triplePress: e.target.value }
                                  )
                                }
                                className={studioCompact('rose')}
                              />
                            </label>
                          </div>
                        </div>

                        {/* Right: Before Next Char + Long Press Output & Action */}
                        <div className={`${GLASS_SUBCARD} p-2 sm:p-2.5 flex flex-col justify-start gap-1.5 sm:gap-2 h-full min-w-0`}>
                          <span
                            title="Before Next Char & Long Press"
                            className="text-[10px] sm:text-xs tracking-tight sm:tracking-normal font-extrabold text-slate-900 block leading-tight truncate"
                          >
                            Before Next Char &amp; Long Press
                          </span>

                          <div className="grid grid-cols-1 lg:grid-cols-3 gap-1.5">
                            <label className="block min-w-0">
                              <span
                                title="Long Press (Keep Prev)"
                                className="text-[10px] tracking-tight font-semibold text-slate-600 block mb-0.5 leading-tight truncate"
                              >
                                Long Press (Keep Prev)
                              </span>
                              <input
                                type="text"
                                value={
                                  activeBehavior.longPressKeepOutput ??
                                  selectedKey.longPressOutput ??
                                  ''
                                }
                                onChange={(e) => {
                                  const v = e.target.value;
                                  updateActiveBehavior({ longPressKeepOutput: v });
                                  if (charBehaviorMode === 'normal') {
                                    mutateSelectedKey((k) => ({ ...k, longPressOutput: v }));
                                  }
                                }}
                                placeholder="যেমন: ঁ বা @"
                                className={STUDIO_COMPACT_INPUT_CLS}
                              />
                            </label>
                            <label className="block min-w-0">
                              <span
                                title="Long Press (Replace Prev)"
                                className="text-[10px] tracking-tight font-semibold text-slate-600 block mb-0.5 leading-tight truncate"
                              >
                                Long Press (Replace Prev)
                              </span>
                              <input
                                type="text"
                                value={
                                  activeBehavior.longPressReplacePrevOutput ??
                                  selectedKey.longPressReplacePrevOutput ??
                                  ''
                                }
                                onChange={(e) => {
                                  const v = e.target.value;
                                  updateActiveBehavior({ longPressReplacePrevOutput: v });
                                  if (charBehaviorMode === 'normal') {
                                    mutateSelectedKey((k) => ({
                                      ...k,
                                      longPressReplacePrevOutput: v,
                                    }));
                                  }
                                }}
                                placeholder="যেমন: ক্র"
                                className="w-full min-h-[36px] rounded-xl border-2 border-amber-300/85 bg-amber-50/50 px-2.5 py-1 text-xs focus:outline-none focus:border-amber-500"
                              />
                            </label>
                            <div className="block min-w-0">
                              <span
                                title="Long Press Action"
                                className="text-[10px] tracking-tight font-semibold text-slate-600 block mb-0.5 leading-tight truncate"
                              >
                                Long Press Action
                              </span>
                              <ThematicLongPressActionPicker
                                compact
                                value={selectedKey.longPressAction}
                                onChange={(action) =>
                                  mutateSelectedKey((k) => ({
                                    ...k,
                                    longPressAction: action,
                                  }))
                                }
                              />
                            </div>
                          </div>

                          {beforeNextCharRules.length > 0 && (
                            <div className="space-y-1.5">
                              {beforeNextCharRules.map((rule, idx) => (
                                <div key={idx} className="grid grid-cols-1 lg:grid-cols-[1fr_1fr_auto] gap-1.5 bg-white/85 p-1.5 rounded-xl">
                                  <input
                                    type="text"
                                    value={rule.nextChars}
                                    onChange={(e) => {
                                      const next = [...beforeNextCharRules];
                                      next[idx] = { ...next[idx], nextChars: e.target.value };
                                      updateActiveBehavior({ beforeNextCharRules: next });
                                    }}
                                    placeholder="পরের টাইপ করা বর্ণ (যেমন: ষ)"
                                    className={STUDIO_COMPACT_INPUT_CLS}
                                  />
                                  <input
                                    type="text"
                                    value={rule.output}
                                    onChange={(e) => {
                                      const next = [...beforeNextCharRules];
                                      next[idx] = { ...next[idx], output: e.target.value };
                                      updateActiveBehavior({ beforeNextCharRules: next });
                                    }}
                                    placeholder="সম্মিলিত আউটপুট (যেমন: ক্ষ)"
                                    className={STUDIO_COMPACT_INPUT_CLS}
                                  />
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateActiveBehavior({
                                        beforeNextCharRules: beforeNextCharRules.filter((_, i) => i !== idx),
                                      })
                                    }
                                    className="min-w-[32px] min-h-[32px] rounded-xl text-rose-600 hover:bg-rose-50 flex items-center justify-center"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              ))}
                            </div>
                          )}

                          <div className="flex justify-end pt-0.5">
                            <button
                              type="button"
                              onClick={() =>
                                updateActiveBehavior({
                                  beforeNextCharRules: [
                                    ...beforeNextCharRules,
                                    { nextChars: '', output: '' },
                                  ],
                                })
                              }
                              className="min-h-[28px] sm:min-h-[26px] px-1.5 py-0.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] sm:text-[11px] font-bold inline-flex items-center gap-1 whitespace-nowrap"
                            >
                              <Plus className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                              Next-Char Rule
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* 1 & 2. Word Start (left) & After Karcinho (right) side-by-side */}
                      <div
                        data-testid="word-start-after-karcinho-row"
                        className="grid grid-cols-2 gap-1.5 sm:gap-2.5 items-stretch"
                      >
                        {/* 1. শব্দের শুরুতে Single / Double / Triple */}
                        <div className={`${GLASS_SUBCARD} p-2 sm:p-2.5 space-y-1.5 sm:space-y-2 h-full min-w-0`}>
                          <span className="text-[11px] sm:text-xs font-extrabold text-slate-900 block">
                            Word Start
                          </span>
                          <div className="grid grid-cols-1 lg:grid-cols-3 gap-1.5">
                            <label className="block min-w-0">
                              <span className="text-[10px] sm:text-[11px] font-semibold text-slate-600 block mb-0.5 truncate">
                                Single Press
                              </span>
                              <input
                                type="text"
                                value={
                                  activeBehavior.wordStartSingle ??
                                  activeBehavior.atSentenceStart ??
                                  ''
                                }
                                onChange={(e) =>
                                  updateActiveBehavior({
                                    wordStartSingle: e.target.value,
                                    atSentenceStart: e.target.value,
                                  })
                                }
                                placeholder="যেমন: অ"
                                className={studioCompact('sky')}
                              />
                            </label>
                            <label className="block min-w-0">
                              <span className="text-[10px] sm:text-[11px] font-semibold text-slate-600 block mb-0.5 truncate">
                                Double Press
                              </span>
                              <input
                                type="text"
                                value={activeBehavior.wordStartDouble ?? ''}
                                onChange={(e) =>
                                  updateActiveBehavior({ wordStartDouble: e.target.value })
                                }
                                placeholder="যেমন: আ"
                                className={studioCompact('indigo')}
                              />
                            </label>
                            <label className="block min-w-0">
                              <span className="text-[10px] sm:text-[11px] font-semibold text-slate-600 block mb-0.5 truncate">
                                Triple Press
                              </span>
                              <input
                                type="text"
                                value={activeBehavior.wordStartTriple ?? ''}
                                onChange={(e) =>
                                  updateActiveBehavior({ wordStartTriple: e.target.value })
                                }
                                placeholder="যেমন: অ্যা"
                                className={studioCompact('amber')}
                              />
                            </label>
                          </div>
                        </div>

                        {/* 2. After Karcinho Single / Double / Triple */}
                        <div className={`${GLASS_SUBCARD} p-2 sm:p-2.5 space-y-1.5 sm:space-y-2 h-full min-w-0`}>
                          <span className="text-[11px] sm:text-xs font-extrabold text-slate-900 block">
                            After Karcinho
                          </span>
                          <div className="grid grid-cols-1 lg:grid-cols-3 gap-1.5">
                            <label className="block min-w-0">
                              <span className="text-[10px] sm:text-[11px] font-semibold text-slate-600 block mb-0.5 truncate">
                                Single Press
                              </span>
                              <input
                                type="text"
                                value={
                                  activeBehavior.afterKarcinhoSingle ??
                                  activeBehavior.afterKarcinho ??
                                  ''
                                }
                                onChange={(e) =>
                                  updateActiveBehavior({
                                    afterKarcinhoSingle: e.target.value,
                                    afterKarcinho: e.target.value,
                                  })
                                }
                                className={studioCompact('teal')}
                              />
                            </label>
                            <label className="block min-w-0">
                              <span className="text-[10px] sm:text-[11px] font-semibold text-slate-600 block mb-0.5 truncate">
                                Double Press
                              </span>
                              <input
                                type="text"
                                value={activeBehavior.afterKarcinhoDouble ?? ''}
                                onChange={(e) =>
                                  updateActiveBehavior({ afterKarcinhoDouble: e.target.value })
                                }
                                className={studioCompact('fuchsia')}
                              />
                            </label>
                            <label className="block min-w-0">
                              <span className="text-[10px] sm:text-[11px] font-semibold text-slate-600 block mb-0.5 truncate">
                                Triple Press
                              </span>
                              <input
                                type="text"
                                value={activeBehavior.afterKarcinhoTriple ?? ''}
                                onChange={(e) =>
                                  updateActiveBehavior({ afterKarcinhoTriple: e.target.value })
                                }
                                className={studioCompact('orange')}
                              />
                            </label>
                          </div>
                        </div>
                      </div>

                      {/* 3 & 4. After Consonant (left) & After Vowel (right) side-by-side */}
                      <div
                        data-testid="after-consonant-after-vowel-row"
                        className="grid grid-cols-2 gap-1.5 sm:gap-2.5 items-stretch"
                      >
                        {/* 3. After Consonant (S/D/T x Keep Prev vs Replace Prev) */}
                        <div className={`${GLASS_SUBCARD} p-2 sm:p-2.5 space-y-1.5 sm:space-y-2 h-full min-w-0`}>
                          <span className="text-[11px] sm:text-xs font-extrabold text-slate-900 block">
                            After Consonant
                          </span>
                          {(['single', 'double', 'triple'] as const).map((tap) => {
                            const cond = activeBehavior.afterConsonantCond?.[tap];
                            const fallbackOut =
                              tap === 'single'
                                ? activeBehavior.afterConsonant
                                : tap === 'double'
                                ? activeBehavior.afterConsonantDouble
                                : activeBehavior.afterConsonantTriple;
                            return (
                              <div
                                key={tap}
                                className="grid grid-cols-1 lg:grid-cols-[78px_1fr_1fr] gap-1 sm:gap-1.5 items-center bg-white/80 rounded-xl p-1.5 border border-sky-200/70"
                              >
                                <span className="text-[10px] sm:text-[11px] font-bold capitalize text-sky-800 px-0.5 whitespace-nowrap">
                                  {tap} Press
                                </span>
                                <input
                                  type="text"
                                  value={cond?.output ?? fallbackOut ?? ''}
                                  onChange={(e) =>
                                    updateTripletField(
                                      'afterConsonantCond',
                                      tap,
                                      'output',
                                      e.target.value
                                    )
                                  }
                                  title="আগের বর্ণ ঠিক রেখে output (যেমন: া)"
                                  placeholder="আগের বর্ণ রেখে (যেমন: া)"
                                  className={STUDIO_COMPACT_INPUT_CLS}
                                />
                                <input
                                  type="text"
                                  value={cond?.replacePrevOutput ?? ''}
                                  onChange={(e) =>
                                    updateTripletField(
                                      'afterConsonantCond',
                                      tap,
                                      'replacePrevOutput',
                                      e.target.value
                                    )
                                  }
                                  title="আগের বর্ণসহ পরিবর্তন হয়ে output"
                                  placeholder="আগের বর্ণসহ পরিবর্তন"
                                  className="w-full min-h-[36px] rounded-xl border-2 border-amber-300/85 bg-amber-50/50 px-2.5 py-1 text-xs focus:outline-none focus:border-amber-500"
                                />
                              </div>
                            );
                          })}
                        </div>

                        {/* 4. After Vowel (S/D/T x Keep Prev vs Replace Prev) */}
                        <div className={`${GLASS_SUBCARD} p-2 sm:p-2.5 space-y-1.5 sm:space-y-2 h-full min-w-0`}>
                          <span className="text-[11px] sm:text-xs font-extrabold text-slate-900 block">
                            After Vowel
                          </span>
                          {(['single', 'double', 'triple'] as const).map((tap) => {
                            const cond = activeBehavior.afterVowelCond?.[tap];
                            const fallbackOut =
                              tap === 'single'
                                ? activeBehavior.afterVowel
                                : tap === 'double'
                                ? activeBehavior.afterVowelDouble
                                : activeBehavior.afterVowelTriple;
                            return (
                              <div
                                key={tap}
                                className="grid grid-cols-1 lg:grid-cols-[78px_1fr_1fr] gap-1 sm:gap-1.5 items-center bg-white/80 rounded-xl p-1.5 border border-sky-200/70"
                              >
                                <span className="text-[10px] sm:text-[11px] font-bold capitalize text-emerald-800 px-0.5 whitespace-nowrap">
                                  {tap} Press
                                </span>
                                <input
                                  type="text"
                                  value={cond?.output ?? fallbackOut ?? ''}
                                  onChange={(e) =>
                                    updateTripletField('afterVowelCond', tap, 'output', e.target.value)
                                  }
                                  title="আগের বর্ণ ঠিক রেখে output"
                                  placeholder="আগের বর্ণ রেখে output"
                                  className={STUDIO_COMPACT_INPUT_CLS}
                                />
                                <input
                                  type="text"
                                  value={cond?.replacePrevOutput ?? ''}
                                  onChange={(e) =>
                                    updateTripletField(
                                      'afterVowelCond',
                                      tap,
                                      'replacePrevOutput',
                                      e.target.value
                                    )
                                  }
                                  title="আগের বর্ণসহ পরিবর্তন হয়ে output"
                                  placeholder="আগের বর্ণসহ পরিবর্তন"
                                  className="w-full min-h-[36px] rounded-xl border-2 border-amber-300/85 bg-amber-50/50 px-2.5 py-1 text-xs focus:outline-none focus:border-amber-500"
                                />
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* 5. After Specific Char / String (S/D/T x Keep Prev vs Replace Prev) */}
                      <div className={`${GLASS_SUBCARD} p-2.5 space-y-2`}>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-extrabold text-slate-900">
                            After Specific Char
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateActiveBehavior({
                                afterCharRules: [
                                  ...afterCharRules,
                                  { chars: '', output: '', replaceOutput: '' },
                                ],
                              })
                            }
                            className="min-h-[26px] px-2 py-1 rounded-xl bg-blue-600 text-white text-xs font-bold inline-flex items-center gap-1"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            Add Rule
                          </button>
                        </div>

                        {afterCharRules.length > 0 && (
                          <div className="space-y-2">
                            {afterCharRules.map((rule, rIdx) => {
                              const updateRule = (patch: Partial<KeyAfterCharRule>) => {
                                const next = [...afterCharRules];
                                next[rIdx] = { ...next[rIdx], ...patch };
                                updateActiveBehavior({ afterCharRules: next });
                              };
                              return (
                                <div
                                  key={rIdx}
                                  className="rounded-xl bg-white/85 border border-sky-200/70 p-2 space-y-1.5 shadow-sm"
                                >
                                  <div className="flex items-center gap-2">
                                    <input
                                      type="text"
                                      value={rule.chars}
                                      onChange={(e) => updateRule({ chars: e.target.value })}
                                      placeholder="নির্দিষ্ট পূর্বের বর্ণ বা বর্ণসমষ্টি (যেমন: ক,গ বা অ)"
                                      className={`${STUDIO_COMPACT_INPUT_CLS} flex-1 font-semibold`}
                                    />
                                    <button
                                      type="button"
                                      onClick={() =>
                                        updateActiveBehavior({
                                          afterCharRules: afterCharRules.filter((_, i) => i !== rIdx),
                                        })
                                      }
                                      className="min-w-[36px] min-h-[36px] rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                  </div>
                                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
                                    <div className="space-y-1 bg-slate-50 p-1.5 rounded-xl">
                                      <span className="text-[10px] font-bold text-slate-600 uppercase">
                                        Single
                                      </span>
                                      <input
                                        type="text"
                                        value={rule.replacePrev ? '' : rule.output}
                                        onChange={(e) =>
                                          updateRule({ output: e.target.value, replacePrev: false })
                                        }
                                        placeholder="আগেরটি রেখে"
                                        className={STUDIO_COMPACT_INPUT_CLS}
                                      />
                                      <input
                                        type="text"
                                        value={
                                          rule.replaceOutput ?? (rule.replacePrev ? rule.output : '')
                                        }
                                        onChange={(e) => updateRule({ replaceOutput: e.target.value })}
                                        placeholder="আগেরটিসহ বদলে"
                                        className="w-full min-h-[34px] rounded-xl border-2 border-amber-300/85 bg-amber-50/50 px-2.5 py-1 text-xs focus:outline-none focus:border-amber-500"
                                      />
                                    </div>
                                    <div className="space-y-1 bg-slate-50 p-1.5 rounded-xl">
                                      <span className="text-[10px] font-bold text-slate-600 uppercase">
                                        Double
                                      </span>
                                      <input
                                        type="text"
                                        value={rule.doubleOutput ?? ''}
                                        onChange={(e) => updateRule({ doubleOutput: e.target.value })}
                                        placeholder="আগেরটি রেখে"
                                        className={STUDIO_COMPACT_INPUT_CLS}
                                      />
                                      <input
                                        type="text"
                                        value={rule.doubleReplaceOutput ?? ''}
                                        onChange={(e) =>
                                          updateRule({ doubleReplaceOutput: e.target.value })
                                        }
                                        placeholder="আগেরটিসহ বদলে"
                                        className="w-full min-h-[34px] rounded-xl border-2 border-amber-300/85 bg-amber-50/50 px-2.5 py-1 text-xs focus:outline-none focus:border-amber-500"
                                      />
                                    </div>
                                    <div className="space-y-1 bg-slate-50 p-1.5 rounded-xl">
                                      <span className="text-[10px] font-bold text-slate-600 uppercase">
                                        Triple
                                      </span>
                                      <input
                                        type="text"
                                        value={rule.tripleOutput ?? ''}
                                        onChange={(e) => updateRule({ tripleOutput: e.target.value })}
                                        placeholder="আগেরটি রেখে"
                                        className={STUDIO_COMPACT_INPUT_CLS}
                                      />
                                      <input
                                        type="text"
                                        value={rule.tripleReplaceOutput ?? ''}
                                        onChange={(e) =>
                                          updateRule({ tripleReplaceOutput: e.target.value })
                                        }
                                        placeholder="আগেরটিসহ বদলে"
                                        className="w-full min-h-[34px] rounded-xl border-2 border-amber-300/85 bg-amber-50/50 px-2.5 py-1 text-xs focus:outline-none focus:border-amber-500"
                                      />
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    /* ================== FUNCTION KEY LABEL & ACTION ================== */
                    <div className="space-y-2.5">
                      {/* 1st Option: Select Option (Function Keys) */}
                      <div className={`${GLASS_SUBCARD} p-2.5 space-y-1.5`}>
                        <span className="text-xs font-extrabold text-slate-900 block">
                          Function Key
                        </span>
                        <ThematicFunctionKeyPicker
                          value={resolvedFuncId}
                          onChange={handleSelectFunctionPreset}
                        />
                      </div>

                      {/* 6 Sub-options appear ONLY when a Function Key is selected */}
                      {resolvedFuncId && (
                        <div className="space-y-2.5">
                          {/* Sub-option 1: Key Label */}
                          <div className={`${GLASS_SUBCARD} p-2.5`}>
                            <label className="block">
                              <span className="text-xs font-extrabold text-slate-900 block mb-1">
                                Key Label
                              </span>
                              <input
                                type="text"
                                value={selectedKey.label}
                                onChange={(e) =>
                                  mutateSelectedKey((k) => ({ ...k, label: e.target.value }))
                                }
                                placeholder="আইকন শুধু রাখতে চাইলে খালি রাখুন"
                                className={`${studioInput('emerald')} font-bold`}
                              />
                            </label>
                          </div>

                          {/* Sub-option 2: Key Icon (5 Formats x 10 Stylish Presets = 50!) */}
                          <div className={`${GLASS_SUBCARD} p-2.5 space-y-2`}>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
                                <Sparkles className="w-4 h-4 text-blue-600" />
                                Key Icon
                              </span>
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => iconFileRef.current?.click()}
                                  className="min-h-[26px] px-2 py-1 rounded-xl bg-blue-600 text-white text-xs font-bold inline-flex items-center gap-1"
                                >
                                  <Upload className="w-3.5 h-3.5" />
                                  Upload Icon
                                </button>
                                {(selectedKey.iconName || selectedKey.iconData) && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      mutateSelectedKey((k) => ({
                                        ...k,
                                        iconName: undefined,
                                        iconData: undefined,
                                        iconStyleId: undefined,
                                      }))
                                    }
                                    className="min-h-[26px] px-1.5 py-1 rounded-xl bg-rose-50 text-rose-700 text-xs font-bold"
                                  >
                                    Clear
                                  </button>
                                )}
                              </div>
                            </div>

                            {/* Format Selector Tabs */}
                            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                              {(
                                [
                                  { id: 'svg', label: 'SVG (10)' },
                                  { id: 'png', label: 'PNG (10)' },
                                  { id: 'animated_svg', label: 'Animated Icon (10)' },
                                  { id: 'lottie_json', label: 'Lottie JSON (10)' },
                                  { id: 'webp', label: 'WebP (10)' },
                                ] as Array<{ id: KeyIconFormat; label: string }>
                              ).map((fmt) => (
                                <button
                                  key={fmt.id}
                                  type="button"
                                  onClick={() => {
                                    const firstId =
                                      fmt.id === 'png'
                                        ? PNG_ICON_STYLE_PRESETS[0].id
                                        : fmt.id === 'webp'
                                        ? WEBP_ICON_STYLE_PRESETS[0].id
                                        : fmt.id === 'animated_svg'
                                        ? ANIMATED_SVG_STYLE_PRESETS[0].id
                                        : fmt.id === 'lottie_json'
                                        ? BUILTIN_LOTTIE_ICON_PRESETS[0].id
                                        : SVG_ICON_STYLE_PRESETS[0].id;
                                    handleApplyIconFormatAndStyle(fmt.id, firstId);
                                  }}
                                  className={`shrink-0 min-h-[28px] px-2 py-0.5 rounded-xl text-xs font-bold transition-colors ${
                                    selectedIconFormat === fmt.id
                                      ? 'text-white bg-blue-600 border border-blue-700'
                                      : 'bg-white text-slate-800 border border-slate-300 hover:bg-slate-50'
                                  }`}
                                >
                                  {fmt.label}
                                </button>
                              ))}
                            </div>

                            {/* 10 Stylized Options Grid for Chosen Format */}
                            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                              {selectedIconFormat === 'lottie_json'
                                ? BUILTIN_LOTTIE_ICON_PRESETS.map((lt) => {
                                    const active = selectedKey.iconStyleId === lt.id;
                                    return (
                                      <button
                                        key={lt.id}
                                        type="button"
                                        onClick={() =>
                                          handleApplyIconFormatAndStyle(
                                            'lottie_json',
                                            lt.id,
                                            lt.json
                                          )
                                        }
                                        className={`min-h-[30px] p-1 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all ${
                                          active
                                            ? 'bg-sky-50 border-blue-500 ring-2 ring-blue-300'
                                            : 'bg-white/85 border-white hover:bg-white'
                                        }`}
                                      >
                                        <KeyIconRenderer
                                          iconFormat="lottie_json"
                                          iconData={lt.json}
                                          className="w-6 h-6"
                                        />
                                        <span className="text-[10px] font-bold text-slate-800 truncate w-full text-center">
                                          {lt.label}
                                        </span>
                                      </button>
                                    );
                                  })
                                : formatStyleList.map((preset) => {
                                    const active = selectedKey.iconStyleId === preset.id;
                                    const fnIconName =
                                      selectedKey.iconName ||
                                      findFunctionKeyPresetById(resolvedFuncId)?.iconName ||
                                      'sparkle';
                                    return (
                                      <button
                                        key={preset.id}
                                        type="button"
                                        onClick={() =>
                                          handleApplyIconFormatAndStyle(selectedIconFormat, preset.id)
                                        }
                                        className={`min-h-[30px] p-1 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all ${
                                          active
                                            ? 'bg-sky-50 border-blue-500 ring-2 ring-blue-300'
                                            : 'bg-white/85 border-white hover:bg-white'
                                        }`}
                                      >
                                        {selectedIconFormat === 'png' ||
                                        selectedIconFormat === 'webp' ? (
                                          <span
                                            className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shadow-sm border"
                                            style={{
                                              background: `linear-gradient(145deg, ${preset.from}, ${preset.to})`,
                                              color: preset.textColor || '#fff',
                                              borderColor: preset.border || 'rgba(255,255,255,0.75)',
                                            }}
                                          >
                                            <KeyIconRenderer
                                              iconFormat="svg"
                                              iconName={fnIconName}
                                              className="w-4 h-4"
                                            />
                                          </span>
                                        ) : (
                                          <KeyIconRenderer
                                            iconFormat={selectedIconFormat}
                                            iconStyleId={preset.id}
                                            iconName={fnIconName}
                                            className="w-4 h-4"
                                          />
                                        )}
                                        <span className="text-[10px] font-bold text-slate-800 truncate w-full text-center">
                                          {preset.label}
                                        </span>
                                      </button>
                                    );
                                  })}
                            </div>

                            {/* Key Icon Scale, Position (Left/Right/Up/Down) & Alpha Controls */}
                            <div className="rounded-xl bg-white/80 border border-violet-200/80 p-2.5 space-y-2.5">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-xs font-extrabold text-slate-900">
                                  Icon Scale, Position &amp; Alpha
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    mutateSelectedKey((k) => ({
                                      ...k,
                                      iconScale: 'fit_center',
                                      iconSizeScale: 1,
                                      iconOffsetX: 0,
                                      iconOffsetY: 0,
                                      iconAlpha: 1,
                                    }))
                                  }
                                  className="px-1.5 py-1 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold inline-flex items-center gap-1"
                                >
                                  <RotateCcw className="w-3 h-3" />
                                  Reset Icon Transform
                                </button>
                              </div>

                              {/* 7 Scale Type Options */}
                              <div className="space-y-1">
                                <span className="text-[11px] font-bold text-slate-700 block">
                                  Icon Scale
                                </span>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                                  {SCALE_OPTIONS.map((opt) => {
                                    const active =
                                      (selectedKey.iconScale || 'fit_center') === opt.id;
                                    return (
                                      <button
                                        key={opt.id}
                                        type="button"
                                        onClick={() =>
                                          mutateSelectedKey((k) => ({
                                            ...k,
                                            iconScale: opt.id,
                                          }))
                                        }
                                        className={`min-h-[26px] px-1.5 py-1 rounded-xl border text-[11px] font-bold transition-all ${
                                          active
                                            ? 'border-violet-600 bg-violet-600 text-white shadow-sm'
                                            : 'border-violet-200/80 bg-white text-slate-800 hover:bg-violet-50'
                                        }`}
                                      >
                                        {opt.label}
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>

                              {/* Icon Position (Left / Right / Up / Down) + Sliders */}
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 items-center">
                                <div className="space-y-1.5">
                                  <div className="flex items-center justify-between text-[11px] font-bold text-slate-700">
                                    <span>Icon Position</span>
                                    <span className="font-mono-tabular text-violet-700">
                                      X:{selectedKey.iconOffsetX ?? 0}px · Y:{selectedKey.iconOffsetY ?? 0}px
                                    </span>
                                  </div>
                                  <div className="flex flex-wrap items-center gap-1">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        mutateSelectedKey((k) => ({
                                          ...k,
                                          iconOffsetX: Math.max(-50, (k.iconOffsetX ?? 0) - 2),
                                        }))
                                      }
                                      className="min-h-[26px] px-1.5 py-1 rounded-xl border border-sky-300 bg-sky-50 text-sky-900 text-xs font-bold inline-flex items-center gap-1 hover:bg-sky-100"
                                      title="Move Icon Left"
                                    >
                                      <ArrowLeft className="w-3.5 h-3.5" />
                                      বামে
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        mutateSelectedKey((k) => ({
                                          ...k,
                                          iconOffsetX: Math.min(50, (k.iconOffsetX ?? 0) + 2),
                                        }))
                                      }
                                      className="min-h-[26px] px-1.5 py-1 rounded-xl border border-emerald-300 bg-emerald-50 text-emerald-900 text-xs font-bold inline-flex items-center gap-1 hover:bg-emerald-100"
                                      title="Move Icon Right"
                                    >
                                      ডানে
                                      <ArrowRight className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        mutateSelectedKey((k) => ({
                                          ...k,
                                          iconOffsetY: Math.max(-50, (k.iconOffsetY ?? 0) - 2),
                                        }))
                                      }
                                      className="min-h-[26px] px-1.5 py-1 rounded-xl border border-amber-300 bg-amber-50 text-amber-900 text-xs font-bold inline-flex items-center gap-1 hover:bg-amber-100"
                                      title="Move Icon Up"
                                    >
                                      <ArrowUp className="w-3.5 h-3.5" />
                                      উপরে
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        mutateSelectedKey((k) => ({
                                          ...k,
                                          iconOffsetY: Math.min(50, (k.iconOffsetY ?? 0) + 2),
                                        }))
                                      }
                                      className="min-h-[26px] px-1.5 py-1 rounded-xl border border-rose-300 bg-rose-50 text-rose-900 text-xs font-bold inline-flex items-center gap-1 hover:bg-rose-100"
                                      title="Move Icon Down"
                                    >
                                      <ArrowDown className="w-3.5 h-3.5" />
                                      নিচে
                                    </button>
                                  </div>
                                  <div className="grid grid-cols-2 gap-2 pt-0.5">
                                    <label className="block">
                                      <span className="text-[10px] font-semibold text-slate-600 block">
                                        Horizontal X ({selectedKey.iconOffsetX ?? 0}px)
                                      </span>
                                      <input
                                        type="range"
                                        min={-50}
                                        max={50}
                                        step={1}
                                        value={selectedKey.iconOffsetX ?? 0}
                                        onChange={(e) =>
                                          mutateSelectedKey((k) => ({
                                            ...k,
                                            iconOffsetX: Number(e.target.value),
                                          }))
                                        }
                                        className="w-full accent-sky-600"
                                      />
                                    </label>
                                    <label className="block">
                                      <span className="text-[10px] font-semibold text-slate-600 block">
                                        Vertical Y ({selectedKey.iconOffsetY ?? 0}px)
                                      </span>
                                      <input
                                        type="range"
                                        min={-50}
                                        max={50}
                                        step={1}
                                        value={selectedKey.iconOffsetY ?? 0}
                                        onChange={(e) =>
                                          mutateSelectedKey((k) => ({
                                            ...k,
                                            iconOffsetY: Number(e.target.value),
                                          }))
                                        }
                                        className="w-full accent-amber-600"
                                      />
                                    </label>
                                  </div>
                                </div>

                                {/* Key Scale Size + Icon Alpha Controls */}
                                <div className="space-y-2">
                                  {/* Key Scale Size Slider directly above Icon Alpha */}
                                  <div
                                    data-testid="key-icon-scale-size-card"
                                    className="rounded-xl bg-violet-50/65 border border-violet-200/80 p-2 space-y-1.5"
                                  >
                                    <div className="flex items-center justify-between text-[11px] font-bold text-slate-800">
                                      <span>Key Scale Size</span>
                                      <span
                                        data-testid="key-icon-scale-size-value"
                                        className="font-mono-tabular text-violet-700"
                                      >
                                        {Math.round((selectedKey.iconSizeScale ?? 1) * 100)}%
                                      </span>
                                    </div>
                                    <input
                                      type="range"
                                      data-testid="key-icon-scale-size-slider"
                                      min={0.5}
                                      max={2}
                                      step={0.05}
                                      value={selectedKey.iconSizeScale ?? 1}
                                      onChange={(e) =>
                                        mutateSelectedKey((k) => ({
                                          ...k,
                                          iconSizeScale: Number(e.target.value),
                                        }))
                                      }
                                      aria-label="Key Scale Size"
                                      className="w-full accent-violet-600"
                                    />
                                    <div className="flex items-center justify-between text-[10px] text-slate-500">
                                      <span>50%</span>
                                      <span>100%</span>
                                      <span>200%</span>
                                    </div>
                                  </div>

                                  {/* Key Icon Alpha Control Slider */}
                                  <div className="rounded-xl bg-fuchsia-50/60 border border-fuchsia-200/80 p-2 space-y-1.5">
                                    <div className="flex items-center justify-between text-[11px] font-bold text-slate-800">
                                      <span>Icon Alpha</span>
                                      <span className="font-mono-tabular text-fuchsia-700">
                                        {Math.round((selectedKey.iconAlpha ?? 1) * 100)}%
                                      </span>
                                    </div>
                                    <input
                                      type="range"
                                      min={0.1}
                                      max={1}
                                      step={0.05}
                                      value={selectedKey.iconAlpha ?? 1}
                                      onChange={(e) =>
                                        mutateSelectedKey((k) => ({
                                          ...k,
                                          iconAlpha: Number(e.target.value),
                                        }))
                                      }
                                      className="w-full accent-fuchsia-600"
                                    />
                                    <div className="flex items-center justify-between text-[10px] text-slate-500">
                                      <span>10%</span>
                                      <span>50%</span>
                                      <span>100%</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Sub-option 3: Key Image */}
                          <div className={`${GLASS_SUBCARD} p-2.5 space-y-2`}>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
                                <ImageIcon className="w-4 h-4 text-emerald-600" />
                                Key Image
                              </span>
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => keyImageFileRef.current?.click()}
                                  className="min-h-[26px] px-2 py-1 rounded-xl bg-emerald-600 text-white text-xs font-bold inline-flex items-center gap-1"
                                >
                                  <Upload className="w-3.5 h-3.5" />
                                  Choose Image
                                </button>
                                {selectedKey.keyImageUrl && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      mutateSelectedKey((k) => ({ ...k, keyImageUrl: undefined }))
                                    }
                                    className="min-h-[26px] px-1.5 py-1 rounded-xl bg-rose-50 text-rose-700 text-xs font-bold"
                                  >
                                    Remove
                                  </button>
                                )}
                              </div>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 items-center">
                              <select
                                value={selectedKey.keyImageScale || 'center_crop'}
                                onChange={(e) =>
                                  mutateSelectedKey((k) => ({
                                    ...k,
                                    keyImageScale: e.target.value as KeyImageScaleType,
                                  }))
                                }
                                className={`${studioCompact('emerald')} font-semibold`}
                              >
                                {SCALE_OPTIONS.map((opt) => (
                                  <option key={opt.id} value={opt.id}>
                                    Scale: {opt.label}
                                  </option>
                                ))}
                              </select>
                              {selectedKey.keyImageUrl && (
                                <div className="h-10 rounded-xl overflow-hidden border border-sky-200 shadow-sm">
                                  <img
                                    src={selectedKey.keyImageUrl}
                                    alt="Key preview"
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Sub-option 4: Key Design (CSS or XML) */}
                          <div className={`${GLASS_SUBCARD} p-2.5 space-y-2`}>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
                                <Palette className="w-4 h-4 text-indigo-600" />
                                Key Design
                              </span>
                              <div className="inline-flex p-1 rounded-xl bg-slate-200/75">
                                {(['css', 'xml'] as KeyDesignMode[]).map((m) => (
                                  <button
                                    key={m}
                                    type="button"
                                    onClick={() =>
                                      mutateSelectedKey((k) => ({
                                        ...k,
                                        designMode: m,
                                        customCss:
                                          m === 'css' && !k.customCss
                                            ? DEFAULT_KEY_CSS_TEMPLATE
                                            : k.customCss,
                                        customXml:
                                          m === 'xml' && !k.customXml
                                            ? DEFAULT_KEY_XML_TEMPLATE
                                            : k.customXml,
                                      }))
                                    }
                                    className={`px-2 py-1 rounded-lg text-xs font-bold uppercase ${
                                      (selectedKey.designMode || 'css') === m
                                        ? 'bg-indigo-600 text-white shadow'
                                        : 'text-slate-700'
                                    }`}
                                  >
                                    {m}
                                  </button>
                                ))}
                              </div>
                            </div>

                            {/* Readymade Liquid Glass & 3D Presets */}
                            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                              {KEY_DESIGN_PRESETS.map((preset) => (
                                <button
                                  key={preset.id}
                                  type="button"
                                  onClick={() =>
                                    mutateSelectedKey((k) => ({
                                      ...k,
                                      designMode: preset.mode,
                                      customCss: preset.css,
                                      customXml: preset.xml,
                                    }))
                                  }
                                  className="shrink-0 min-h-[26px] px-1.5 py-1 rounded-xl bg-white/90 border border-sky-200/80 text-xs font-bold text-slate-800 hover:bg-sky-50"
                                >
                                  {preset.label}
                                </button>
                              ))}
                              <button
                                type="button"
                                onClick={() =>
                                  mutateSelectedKey((k) => ({
                                    ...k,
                                    customCss: undefined,
                                    customXml: undefined,
                                  }))
                                }
                                className="shrink-0 min-h-[26px] px-1.5 py-1 rounded-xl bg-rose-50 text-xs font-bold text-rose-700 border border-rose-200"
                              >
                                Clear Design
                              </button>
                            </div>

                            <textarea
                              rows={3}
                              value={
                                (selectedKey.designMode || 'css') === 'xml'
                                  ? selectedKey.customXml ?? ''
                                  : selectedKey.customCss ?? ''
                              }
                              onChange={(e) => {
                                const mode = selectedKey.designMode || 'css';
                                mutateSelectedKey((k) =>
                                  mode === 'xml'
                                    ? { ...k, customXml: e.target.value }
                                    : { ...k, customCss: e.target.value }
                                );
                              }}
                              placeholder={
                                (selectedKey.designMode || 'css') === 'xml'
                                  ? DEFAULT_KEY_XML_TEMPLATE
                                  : DEFAULT_KEY_CSS_TEMPLATE
                              }
                              className="w-full rounded-2xl border-2 border-indigo-400/80 bg-slate-950 text-sky-100 p-2.5 text-xs font-mono leading-relaxed focus:outline-none focus:border-fuchsia-400"
                            />
                          </div>

                          {/* Sub-option 5 & 6: Long Press Action + Long Press Action Repeat */}
                          <div className={`${GLASS_SUBCARD} p-2.5 grid grid-cols-1 sm:grid-cols-12 gap-2 items-end`}>
                            <div className="sm:col-span-7 block">
                              <span className="text-xs font-extrabold text-slate-900 block mb-0.5">
                                Long Press Action
                              </span>
                              <ThematicLongPressActionPicker
                                value={selectedKey.longPressAction}
                                onChange={(action) =>
                                  mutateSelectedKey((k) => ({
                                    ...k,
                                    longPressAction: action,
                                  }))
                                }
                              />
                            </div>

                            <div className="sm:col-span-5">
                              <span className="text-xs font-extrabold text-slate-900 block mb-0.5">
                                Long Press Repeat
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  mutateSelectedKey((k) => ({
                                    ...k,
                                    longPressRepeat: !k.longPressRepeat,
                                  }))
                                }
                                className={`w-full ${
                                  selectedKey.longPressRepeat ? GLOSS_BTN_EMERALD : GLOSS_BTN_GLASS
                                }`}
                              >
                                {selectedKey.longPressRepeat ? 'Repeat: ON' : 'Repeat: OFF'}
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* KEY MODIFYING RULES (collapsed by default) */}
      <div
        data-testid="key-modifying-rules-section"
        className="rounded-3xl border border-indigo-200/80 bg-white/95 shadow-sm overflow-hidden"
      >
        <button
          type="button"
          data-testid="key-modifying-rules-toggle"
          aria-expanded={showKeyModifyingRules}
          onClick={() => setShowKeyModifyingRules((v) => !v)}
          className="w-full px-4 py-3.5 flex items-center justify-between gap-3 bg-gradient-to-r from-indigo-50 via-violet-50/70 to-white hover:from-indigo-100/70 transition-colors text-left"
        >
          <div className="min-w-0">
            <div className="text-sm font-extrabold text-indigo-950 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-600 shrink-0" />
              <span>Key Modifying Rules</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-indigo-100 text-indigo-800 border border-indigo-200 tabular-nums">
                {parseKeyModifyingRules(editingLayout.keyModifyingRules).length}
              </span>
            </div>
            <p className="text-[11px] text-slate-600 mt-0.5">
              একটি অক্ষরের পর আরেকটি অক্ষর চাপলে মিলিয়ে নতুন অক্ষর তৈরি (যেমন: এ+এ=ঐ, ও+ও=ঔ)
            </p>
          </div>
          {showKeyModifyingRules ? (
            <ChevronUp className="w-4 h-4 text-indigo-700 shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-indigo-700 shrink-0" />
          )}
        </button>

        {showKeyModifyingRules && (
          <div className="p-4 space-y-3 border-t border-indigo-100 bg-white">
            <div className="text-xs text-slate-600 leading-relaxed">
              প্রতি লাইনে একটি করে রুল লিখুন। উদাহরণ: <span className="font-mono font-bold text-indigo-700">এ+এ=ঐ</span> অথবা <span className="font-mono font-bold text-indigo-700">ও+ও=ঔ</span>। এটি উপরের নির্বাচিত লেআউট (<span className="font-bold text-slate-900">{editingLayout.name}</span>)-এ সরাসরি কাজ করবে।
            </div>
            <textarea
              data-testid="key-modifying-rules-input"
              rows={5}
              value={editingLayout.keyModifyingRules ?? ''}
              onChange={(e) => {
                const val = e.target.value;
                mutateLayout((layout) => ({
                  ...layout,
                  keyModifyingRules: val,
                }));
              }}
              placeholder={'এ+এ=ঐ\nও+ও=ঔ'}
              className="w-full rounded-2xl border border-indigo-200 bg-slate-50 focus:bg-white p-3 text-sm font-mono text-slate-900 leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-400/40 focus:border-indigo-500"
            />
          </div>
        )}
      </div>

      {/* REPLACING MODULE (collapsed by default) */}
      <div
        data-testid="replacing-module-section"
        className="rounded-3xl border border-teal-200/80 bg-white/95 shadow-sm overflow-hidden"
      >
        <button
          type="button"
          data-testid="replacing-module-toggle"
          aria-expanded={showReplacingModule}
          onClick={() => setShowReplacingModule((v) => !v)}
          className="w-full px-4 py-3.5 flex items-center justify-between gap-3 bg-gradient-to-r from-teal-50 via-cyan-50/70 to-white hover:from-teal-100/70 transition-colors text-left"
        >
          <div className="min-w-0">
            <div className="text-sm font-extrabold text-teal-950 flex items-center gap-2">
              <Type className="w-4 h-4 text-teal-600 shrink-0" />
              <span>Replacing module</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-teal-100 text-teal-800 border border-teal-200 tabular-nums">
                {countReplacingModuleRules(editingLayout.replacingModule)}
              </span>
            </div>
            <p className="text-[11px] text-slate-600 mt-0.5">
              শব্দ ও অক্ষর স্বয়ংক্রিয় পরিবর্তন: বিদদুত=বিদ্যুৎ, তমরা=তোমরা, তমাদের=তোমাদের
            </p>
          </div>
          {showReplacingModule ? (
            <ChevronUp className="w-4 h-4 text-teal-700 shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-teal-700 shrink-0" />
          )}
        </button>

        {showReplacingModule && (
          <div className="p-4 space-y-4 border-t border-teal-100 bg-white">
            <p className="text-xs text-slate-600">
              প্রতি লাইনে <span className="font-mono font-bold text-teal-700">ভুল=সঠিক</span> ফরম্যাটে লিখুন। উপরের নির্বাচিত লেআউট (<span className="font-bold text-slate-900">{editingLayout.name}</span>)-এ প্রতিটি ক্যাটাগরি নিজের শর্ত অনুযায়ী কাজ করবে।
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {REPLACING_CONDITION_META.map((meta) => {
                const key = meta.key as ReplacingConditionKey;
                const value = editingLayout.replacingModule?.[key] ?? '';
                return (
                  <div
                    key={key}
                    className="rounded-2xl border border-teal-200/80 bg-teal-50/30 p-3 space-y-2"
                  >
                    <div>
                      <div className="text-xs font-extrabold text-teal-950">
                        {meta.number}. {meta.bnTitle}
                      </div>
                      <div className="text-[11px] text-slate-600 mt-0.5">{meta.description}</div>
                    </div>
                    <textarea
                      data-testid={`replacing-input-${key}`}
                      rows={4}
                      value={value}
                      onChange={(e) => {
                        const nextVal = e.target.value;
                        mutateLayout((layout) => ({
                          ...layout,
                          replacingModule: {
                            ...(layout.replacingModule ?? {}),
                            [key]: nextVal,
                          },
                        }));
                      }}
                      placeholder={'বিদদুত=বিদ্যুৎ\nতমরা=তোমরা\nতমাদের=তোমাদের'}
                      className="w-full rounded-xl border border-teal-200 bg-white p-2.5 text-xs sm:text-sm font-mono text-slate-900 leading-relaxed focus:outline-none focus:ring-2 focus:ring-teal-400/40 focus:border-teal-500"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* CARTOON CREATE NEW LAYOUT DIALOG */}
      {showCreateModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Create New Layout"
          className="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="max-w-md w-full rounded-[28px] border-4 border-indigo-950 bg-gradient-to-br from-amber-100 via-pink-100 to-sky-100 p-5 sm:p-6 space-y-4 shadow-[0_10px_0_#1e1b4b,0_22px_40px_rgba(30,27,75,0.45)] animate-talgol-studio-confirm-rise">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-2xl bg-gradient-to-r from-amber-300 to-orange-400 border-2 border-indigo-950 shadow-[0_3px_0_#1e1b4b]">
                <Sparkles className="w-4 h-4 text-indigo-950 shrink-0" />
                <h3 className="text-sm sm:text-base font-black text-indigo-950">
                  Create New Layout
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close Create Layout"
                onClick={() => setShowCreateModal(false)}
                className="w-9 h-9 rounded-full bg-rose-500 hover:bg-rose-600 text-white border border-rose-600 active:scale-95 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 rounded-2xl bg-white/90 border-2 border-indigo-900/80 p-3.5 shadow-[inset_0_2px_0_rgba(255,255,255,0.9)]">
              <label className="block">
                <span className="text-xs font-black text-indigo-950 block mb-1">
                  Layout Name
                </span>
                <input
                  type="text"
                  autoFocus
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleCreateLayout();
                    }
                  }}
                  placeholder="Enter layout name..."
                  className="w-full min-h-[42px] rounded-2xl border-2 border-indigo-900 bg-amber-50/70 px-3.5 py-2 text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-fuchsia-400"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <label className="block">
                  <span className="text-[11px] font-extrabold text-indigo-900 block mb-0.5">
                    Language
                  </span>
                  <select
                    value={newLang}
                    onChange={(e) => setNewLang(e.target.value as 'bn' | 'en' | 'universal')}
                    className="w-full min-h-[38px] rounded-xl border-2 border-indigo-900/75 bg-sky-50 px-2.5 text-xs font-bold text-slate-900 focus:outline-none"
                  >
                    <option value="bn">বাংলা (Bangla)</option>
                    <option value="en">English</option>
                    <option value="universal">Universal</option>
                  </select>
                </label>

                <label className="block">
                  <span className="text-[11px] font-extrabold text-indigo-900 block mb-0.5">
                    Layout Type
                  </span>
                  <select
                    value={newCategoryId}
                    onChange={(e) => setNewCategoryId(e.target.value as StudioCategoryDef['id'])}
                    className="w-full min-h-[38px] rounded-xl border-2 border-indigo-900/75 bg-fuchsia-50 px-2.5 text-xs font-bold text-slate-900 focus:outline-none"
                  >
                    {STUDIO_LAYOUT_CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="min-h-[28px] px-2 py-0.5 rounded-xl font-extrabold text-xs sm:text-sm text-indigo-950 bg-white border border-slate-300 hover:bg-slate-100 active:scale-[0.98] transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleCreateLayout}
                className="min-h-[28px] px-2.5 py-0.5 rounded-xl font-black text-xs sm:text-sm text-white bg-emerald-600 hover:bg-emerald-700 border border-emerald-700 active:scale-[0.98] transition-colors inline-flex items-center gap-1.5"
              >
                <Check className="w-4 h-4 shrink-0" />
                <span>Create &amp; Open Layout</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* EDIT EXISTING LAYOUT MODAL PICKER (THEMATIC ROWS + DELETE ICON) */}
      {showEditExistingModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Edit Existing Layout"
          className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className={`${GLASS_CARD} max-w-lg w-full p-5 space-y-3.5 animate-talgol-studio-confirm-rise`}>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900 flex items-center gap-2">
                <Layers className="w-5 h-5 text-indigo-600" />
                <span>Edit Existing Layout</span>
              </h3>
              <button
                type="button"
                aria-label="Close layout list"
                onClick={() => setShowEditExistingModal(false)}
                className="min-w-[40px] min-h-[40px] rounded-xl bg-white/90 border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[58vh] overflow-y-auto space-y-2 pr-1">
              {state.layouts.map((l) => {
                const isSelected = l.id === editingLayout.id;
                const typeOpt = resolveLayoutTypeOption(l);
                const canDelete = state.layouts.length > 1;
                return (
                  <div
                    key={l.id}
                    className={`w-full rounded-2xl border-2 transition-all flex items-center gap-2 pr-2 ${
                      isSelected
                        ? `bg-gradient-to-r ${typeOpt.accentGradient} text-white border-white/85 shadow-[0_6px_18px_rgba(30,41,59,0.22)]`
                        : `${typeOpt.cardThemeClass} text-slate-900 shadow-xs`
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        selectLayout(l);
                        setShowEditExistingModal(false);
                      }}
                      className="flex-1 min-w-0 text-left px-2 py-1 flex items-center justify-between gap-2.5"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-extrabold truncate">{l.name}</div>
                        <div className="mt-0.5 flex items-center gap-1.5 flex-wrap">
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-lg border ${
                              isSelected
                                ? 'bg-white/20 text-white border-white/40'
                                : typeOpt.badgeClass
                            }`}
                          >
                            {typeOpt.label}
                          </span>
                          <span
                            className={`text-[11px] font-semibold ${
                              isSelected ? 'text-white/90' : 'text-slate-600'
                            }`}
                          >
                            {l.languageTag === 'bn'
                              ? 'বাংলা'
                              : l.languageTag === 'universal'
                              ? 'Universal'
                              : 'English'}
                          </span>
                        </div>
                      </div>
                      {isSelected && <CheckCircle2 className="w-5 h-5 shrink-0 text-amber-200" />}
                    </button>

                    <button
                      type="button"
                      disabled={!canDelete}
                      aria-label={`Delete ${l.name}`}
                      title={canDelete ? `Delete ${l.name}` : 'Cannot delete last layout'}
                      onClick={(e) => {
                        e.stopPropagation();
                        setPendingDeleteLayout(l);
                      }}
                      className={`min-w-[38px] min-h-[38px] rounded-xl border flex items-center justify-center transition-all shrink-0 disabled:opacity-35 ${
                        isSelected
                          ? 'bg-white/20 hover:bg-rose-500 text-white border-white/40'
                          : 'bg-white/90 hover:bg-rose-500 hover:text-white text-rose-600 border-rose-200 shadow-xs'
                      }`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* DELETE EXISTING LAYOUT CONFIRMATION DIALOG */}
      {pendingDeleteLayout && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Confirm Delete Layout"
          className="fixed inset-0 z-[60] bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="max-w-sm w-full rounded-[26px] border-4 border-rose-950 bg-gradient-to-br from-rose-50 via-amber-50 to-orange-100 p-5 space-y-4 shadow-[0_10px_0_#4c0519,0_22px_36px_rgba(76,5,25,0.45)] animate-talgol-studio-confirm-rise">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-2xl bg-rose-500 text-white border-2 border-rose-950 shadow-[0_3px_0_#4c0519] flex items-center justify-center shrink-0">
                <Trash2 className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h4 className="text-base font-black text-rose-950">Delete Layout?</h4>
                <p className="text-xs sm:text-sm font-bold text-slate-800 mt-1 break-words">
                  Are you sure you want to delete &ldquo;{pendingDeleteLayout.name}&rdquo;?
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setPendingDeleteLayout(null)}
                className="min-h-[28px] px-2 py-0.5 rounded-xl font-extrabold text-xs sm:text-sm text-slate-800 bg-white border border-slate-300 hover:bg-slate-100 active:scale-[0.98] transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDeleteLayout}
                className="min-h-[28px] px-2 py-0.5 rounded-xl font-black text-xs sm:text-sm text-white bg-rose-600 hover:bg-rose-700 border border-rose-700 active:scale-[0.98] transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SAVE AS MODAL POPUP */}
      {showSaveAsModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Save as"
          className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            key={saveAsShakeKey}
            className={`${GLASS_CARD} max-w-md w-full p-5 sm:p-6 space-y-4 ${
              saveAsError ? 'animate-talgol-studio-shake' : 'animate-talgol-studio-confirm-rise'
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900 flex items-center gap-2">
                <CopyPlus className="w-5 h-5 text-blue-600" />
                <span>Save as</span>
              </h3>
              <button
                type="button"
                aria-label="Close Save as"
                onClick={() => {
                  setShowSaveAsModal(false);
                  setSaveAsError(null);
                }}
                className="min-w-[40px] min-h-[40px] rounded-xl bg-white/90 border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <label className="block space-y-1.5">
              <span className="text-xs font-bold text-slate-800 block">Layout Name</span>
              <input
                type="text"
                autoFocus
                value={saveAsName}
                onChange={(e) => {
                  setSaveAsName(e.target.value);
                  if (saveAsError) setSaveAsError(null);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleConfirmSaveAs();
                  }
                }}
                placeholder="Enter unique layout name..."
                className={`${studioInput(saveAsError ? 'rose' : 'sky')} font-semibold`}
              />
            </label>

            {saveAsError && (
              <div
                role="alert"
                className="rounded-xl px-3.5 py-2.5 bg-rose-50 border border-rose-300 text-rose-800 text-xs sm:text-sm font-bold flex items-center gap-2"
              >
                <AlertTriangle className="w-4 h-4 shrink-0 text-rose-600" />
                <span>{saveAsError}</span>
              </div>
            )}

            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  setShowSaveAsModal(false);
                  setSaveAsError(null);
                }}
                className="min-h-[28px] px-2 py-0.5 rounded-xl font-bold text-xs sm:text-sm text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmSaveAs}
                className="min-h-[28px] px-2.5 py-0.5 rounded-xl font-extrabold text-xs sm:text-sm text-white bg-blue-600 hover:bg-blue-700 border border-blue-700 active:scale-[0.98] transition-colors"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CARTOON SET DEFAULT DIALOG */}
      {showSetDefaultModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Set Default Layout"
          className="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="max-w-md w-full rounded-[28px] border-4 border-indigo-950 bg-gradient-to-br from-amber-100 via-yellow-50 to-emerald-100 p-5 sm:p-6 space-y-4 shadow-[0_10px_0_#1e1b4b,0_22px_40px_rgba(30,27,75,0.45)] animate-talgol-studio-confirm-rise">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-2xl bg-gradient-to-r from-amber-300 via-yellow-300 to-orange-400 border-2 border-indigo-950 shadow-[0_3px_0_#1e1b4b]">
                <Star className="w-4 h-4 fill-indigo-950 text-indigo-950 shrink-0" />
                <h3 className="text-sm sm:text-base font-black text-indigo-950">Set Default</h3>
              </div>
              <button
                type="button"
                aria-label="Close Set Default"
                onClick={() => setShowSetDefaultModal(false)}
                className="w-9 h-9 rounded-full bg-rose-500 hover:bg-rose-600 text-white border border-rose-600 active:scale-95 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-2xl bg-white/95 border-2 border-indigo-950 p-4 space-y-2.5 shadow-[inset_0_2px_0_rgba(255,255,255,0.95)]">
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  className={`text-xs font-black px-2.5 py-1 rounded-xl border-2 border-indigo-950/70 bg-gradient-to-r ${activeLayoutTypeOption.accentGradient} text-white shadow-xs`}
                >
                  {activeLayoutTypeOption.label}
                </span>
                <span className="text-xs font-extrabold text-slate-600 truncate">
                  {editingLayout.name}
                </span>
              </div>
              <p className="text-sm sm:text-base font-black text-indigo-950 leading-snug">
                {formatSetDefaultMessage(activeLayoutTypeOption)}
              </p>
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowSetDefaultModal(false)}
                className="min-h-[28px] px-2 py-0.5 rounded-xl font-extrabold text-xs sm:text-sm text-indigo-950 bg-white border border-slate-300 hover:bg-slate-100 active:scale-[0.98] transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmSetDefault}
                className="min-h-[28px] px-2.5 py-0.5 rounded-xl font-black text-xs sm:text-sm text-white bg-emerald-600 hover:bg-emerald-700 border border-emerald-700 active:scale-[0.98] transition-colors inline-flex items-center gap-1.5"
              >
                <Check className="w-4 h-4 shrink-0" />
                <span>Confirm</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ADD KEY MODAL POPUP: Character Key vs Function Key */}
      {showAddKeyModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/45 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`${GLASS_CARD} max-w-md w-full p-5 sm:p-6 space-y-4`}>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                <Layers className="w-5 h-5 text-blue-600" />
                Add New Key
              </h3>
              <button
                type="button"
                onClick={() => setShowAddKeyModal(false)}
                className="min-w-[40px] min-h-[40px] rounded-xl bg-white/85 flex items-center justify-center text-slate-700 hover:bg-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleAddCharacterKey}
                className="min-h-[84px] p-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white border border-blue-700 flex flex-col items-center justify-center gap-2 active:scale-[0.98] transition-colors"
              >
                <Type className="w-7 h-7" />
                <span className="text-sm font-extrabold">Character Key</span>
              </button>
              <button
                type="button"
                onClick={handleAddEmptyFunctionKey}
                className="min-h-[84px] p-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white border border-emerald-700 flex flex-col items-center justify-center gap-2 active:scale-[0.98] transition-colors"
              >
                <Settings2 className="w-7 h-7" />
                <span className="text-sm font-extrabold">Function Key</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* COMPACT FLOATING KEY SELECTOR: Previous Key & Next Key */}
      {!showAddKeyModal &&
        !showCreateModal &&
        !showEditExistingModal &&
        !showSaveAsModal &&
        !showSetDefaultModal &&
        !pendingDeleteLayout &&
        flatKeys.length > 0 && (
          <div className="fixed bottom-20 lg:bottom-4 left-3 right-3 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 lg:left-6 lg:translate-x-0 z-30 pointer-events-none flex justify-center lg:justify-start">
            <div
              data-testid="floating-key-bar"
              className="pointer-events-auto inline-flex items-center gap-1.5 px-2 py-1 rounded-xl bg-white/98 border-2 border-indigo-300/90 shadow-[0_8px_22px_rgba(30,41,59,0.18)]"
            >
              <button
                type="button"
                onClick={() => handleStepKey(-1)}
                className="min-h-[26px] px-1.5 py-0.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center gap-1 active:scale-[0.97] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
                <span>Previous Key</span>
              </button>

              <div className="px-2 py-0.5 rounded-lg bg-slate-100 border border-slate-200 text-center min-w-[64px] leading-tight">
                <div className="text-[11px] font-extrabold text-slate-900 truncate max-w-[82px]">
                  {selectedKey?.label || selectedKey?.singlePress || 'Key'}
                </div>
                <div className="text-[9px] font-semibold text-slate-500 font-mono-tabular">
                  {currentFlatKeyIndex + 1}/{flatKeys.length}
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleStepKey(1)}
                className="min-h-[26px] px-1.5 py-0.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold inline-flex items-center gap-1 active:scale-[0.97] transition-colors"
              >
                <span>Next Key</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </button>
            </div>
          </div>
        )}
    </div>
  );
};
