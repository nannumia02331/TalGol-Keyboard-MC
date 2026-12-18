import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  ClipboardCopy,
  ClipboardPaste,
  Copy,
  Download,
  Edit3,
  FolderOpen,
  Layers,
  PackageCheck,
  Palette,
  RotateCcw,
  Save,
  Store,
  Trash2,
  Type,
  Upload,
  X,
} from 'lucide-react';
import { PLAYSTORE_THEME_PACKS, PlayStoreThemePack, READY_THEMES } from '../../data/defaultData';
import {
  ThemeApplyDialog,
  ThemeBackupDialog,
  ThemeImportDialog,
  ThemeSaveAsDialog,
} from '../ThemeLayoutSelectionDialogs';
import {
  BackdropPatternType,
  BackgroundMediaType,
  KeyboardLayout,
  KeyboardTheme,
  KeyShapeType,
  KeyVisualStyle,
  LayoutBackgroundConfig,
  LiveWallpaperPreset,
  SuggestionAnimationType,
  SuggestionIconStyle,
  TalGolState,
} from '../../types/keyboard';
import {
  isRunningInsideAndroidApk,
  listNativeBackupFiles,
  readNativeBackupFile,
  requestNativeSafExport,
  requestNativeSafImport,
  saveNativeBackupFile,
} from '../../utils/androidBridge';
import { parseCustomCss } from '../../utils/cssParser';
import {
  BUILT_IN_KEY_FONT_OPTIONS,
  deleteFontDataFromIdb,
  parseFontUploadFiles,
  registerAndInjectCustomFonts,
  resolveKeyFontFamily,
} from '../../utils/fontManager';
import { getKeyImageObjectStyle, KEY_IMAGE_SCALE_OPTIONS } from '../../utils/keyImageScale';
import { getKeyShapeStylePatch } from '../../utils/keyShapes';
import {
  parseExternalPlayStoreTheme,
  SAMPLE_THEME_PACKAGES,
  SampleThemePackageEntry,
} from '../../utils/playStoreThemeBridge';
import { BUILTIN_SOUND_PROFILES } from '../../utils/soundEngine';
import { downloadJsonFile, fileToDataUrl } from '../../utils/storage';
import { ThemeBackgroundLayer } from '../ThemeBackgroundLayer';
import { getThemeVariantKeyOverride } from '../ThemeVariantRenderers';
import { KeyShapeAndPopupSection } from './KeyShapeAndPopupSection';
import {
  applyThemeToScope,
  importThemesWithScope,
  saveAsThemeWithScope,
} from '../../utils/themeLayoutTargeting';
import { resolveLayoutTypeOption } from '../../utils/layoutStudioLogic';

interface ThemeEditorStudioTabProps {
  state: TalGolState;
  activePreviewLayoutId: string;
  onSelectPreviewLayout: (layoutId: string) => void;
  onUpdateState: (updater: (prev: TalGolState) => TalGolState) => void;
}

type KeySelectionMode = 'all' | 'special' | 'single' | 'multi';

const QUICK_SWATCHES = [
  '#0F172A',
  '#1E293B',
  '#0D9488',
  '#059669',
  '#0284C7',
  '#D97706',
  '#DC2626',
  '#7C3AED',
  '#FFFFFF',
  '#F1F5F9',
];

const GLASS_CARD =
  'rounded-2xl bg-white/80 backdrop-blur-xl border border-white/95 shadow-[0_6px_22px_rgba(15,23,42,0.08),inset_0_1px_1px_rgba(255,255,255,0.98)]';

const GLASS_SUBCARD =
  'rounded-xl bg-white/70 backdrop-blur-md border border-teal-200/75 shadow-[0_3px_12px_rgba(15,23,42,0.04),inset_0_1px_1px_rgba(255,255,255,0.9)]';

const STUDIO_INPUT_BASE =
  'w-full min-h-[40px] rounded-2xl border-2 bg-white/95 px-3 py-1.5 text-xs sm:text-sm font-medium text-slate-900 shadow-sm focus:outline-none focus:ring-2 transition-colors';

const STUDIO_COMPACT_BASE =
  'w-full min-h-[36px] rounded-xl border-2 bg-white/95 px-2.5 py-1 text-xs font-medium text-slate-900 shadow-sm focus:outline-none focus:ring-2 transition-colors';

const THEME_BORDER_TONES = {
  teal: 'border-teal-400/85 focus:border-teal-600 focus:ring-teal-400/25',
  sky: 'border-sky-400/85 focus:border-sky-600 focus:ring-sky-400/25',
  violet: 'border-violet-400/85 focus:border-violet-600 focus:ring-violet-400/25',
  amber: 'border-amber-400/85 focus:border-amber-600 focus:ring-amber-400/25',
  rose: 'border-rose-400/85 focus:border-rose-600 focus:ring-rose-400/25',
  emerald: 'border-emerald-400/85 focus:border-emerald-600 focus:ring-emerald-400/25',
  indigo: 'border-indigo-400/85 focus:border-indigo-600 focus:ring-indigo-400/25',
  fuchsia: 'border-fuchsia-400/85 focus:border-fuchsia-600 focus:ring-fuchsia-400/25',
  cyan: 'border-cyan-400/85 focus:border-cyan-600 focus:ring-cyan-400/25',
  orange: 'border-orange-400/85 focus:border-orange-600 focus:ring-orange-400/25',
} as const;

type ThemeBorderTone = keyof typeof THEME_BORDER_TONES;
const themeInput = (tone: ThemeBorderTone = 'teal') =>
  `${STUDIO_INPUT_BASE} ${THEME_BORDER_TONES[tone]}`;
const themeCompact = (tone: ThemeBorderTone = 'teal') =>
  `${STUDIO_COMPACT_BASE} ${THEME_BORDER_TONES[tone]}`;

const STUDIO_INPUT_CLS = themeInput('teal');
const STUDIO_COMPACT_INPUT_CLS = themeCompact('indigo');

const GLOSS_BTN_BLUE =
  'min-h-[28px] px-2 py-0.5 rounded-xl text-white font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 shadow-[0_5px_14px_rgba(37,99,235,0.28),inset_0_1.5px_2px_rgba(255,255,255,0.65)] border border-blue-300/70 bg-gradient-to-b from-blue-400 via-blue-500 to-blue-700 hover:brightness-105 active:scale-[0.98] transition-all';

const GLOSS_BTN_EMERALD =
  'min-h-[28px] px-2 py-0.5 rounded-xl text-white font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 shadow-[0_5px_14px_rgba(5,150,105,0.28),inset_0_1.5px_2px_rgba(255,255,255,0.65)] border border-emerald-300/70 bg-gradient-to-b from-emerald-400 via-emerald-500 to-emerald-700 hover:brightness-105 active:scale-[0.98] transition-all';

const GLOSS_BTN_AMBER =
  'min-h-[28px] px-2 py-0.5 rounded-xl text-slate-950 font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 shadow-[0_5px_14px_rgba(217,119,6,0.26),inset_0_1.5px_2px_rgba(255,255,255,0.75)] border border-amber-200/80 bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 hover:brightness-105 active:scale-[0.98] transition-all';

const GLOSS_BTN_VIOLET =
  'min-h-[28px] px-2 py-0.5 rounded-xl text-white font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 shadow-[0_5px_14px_rgba(124,58,237,0.28),inset_0_1.5px_2px_rgba(255,255,255,0.65)] border border-violet-300/70 bg-gradient-to-b from-violet-400 via-violet-500 to-violet-700 hover:brightness-105 active:scale-[0.98] transition-all';

const GLOSS_BTN_GLASS =
  'min-h-[28px] px-2 py-0.5 rounded-xl text-slate-800 font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 shadow-[0_3px_10px_rgba(15,23,42,0.07),inset_0_1.5px_2px_rgba(255,255,255,0.95)] border border-teal-200/80 bg-gradient-to-b from-white/95 to-teal-50/75 hover:bg-white active:scale-[0.98] transition-all';

function toHexForColorInput(color: string | undefined, fallback = '#1E293B'): string {
  if (!color) return fallback;
  if (/^#[0-9a-fA-F]{6}$/.test(color)) return color;
  if (/^#[0-9a-fA-F]{3}$/.test(color)) {
    return `#${color[1]}${color[1]}${color[2]}${color[2]}${color[3]}${color[3]}`;
  }
  const rgbaMatch = color.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
  if (rgbaMatch) {
    const r = Math.min(255, Number(rgbaMatch[1])).toString(16).padStart(2, '0');
    const g = Math.min(255, Number(rgbaMatch[2])).toString(16).padStart(2, '0');
    const b = Math.min(255, Number(rgbaMatch[3])).toString(16).padStart(2, '0');
    return `#${r}${g}${b}`;
  }
  return fallback;
}

function sanitizeSlug(raw: string, fallback: string): string {
  const cleaned = raw
    .trim()
    .replace(/[\\/:*?"<>|\s]+/g, '_')
    .replace(/^_+|_+$/g, '');
  return cleaned || fallback;
}

export const ThemeEditorStudioTab: React.FC<ThemeEditorStudioTabProps> = ({
  state,
  activePreviewLayoutId,
  onSelectPreviewLayout,
  onUpdateState,
}) => {
  const activeLayout: KeyboardLayout =
    state.layouts.find((l) => l.id === activePreviewLayoutId) || state.layouts[0];
  const resolvedActiveThemeId =
    state.settings.layoutThemeMap?.[activeLayout.id] ||
    activeLayout.themeId ||
    state.activeThemeId;
  const activeTheme =
    state.themes.find((t) => t.id === resolvedActiveThemeId) ||
    state.themes.find((t) => t.id === state.activeThemeId) ||
    state.themes[0];

  const [draftName, setDraftName] = useState(activeTheme.name);
  const [importedThemeId, setImportedThemeId] = useState<string | null>(null);
  const [activeThemeSelectorOpen, setActiveThemeSelectorOpen] = useState(false);
  const [isEditingTheme, setIsEditingTheme] = useState<boolean>(true);
  const [selectedLayoutKey, setSelectedLayoutKey] = useState<string>('default');
  const [expandedBgColorMode, setExpandedBgColorMode] = useState<'none' | 'solid' | 'gradient'>('none');
  const [showKeyShapeSection, setShowKeyShapeSection] = useState(false);
  const [showKeyCustomFontSection, setShowKeyCustomFontSection] = useState(false);
  const [showPlayStoreBridgeSection, setShowPlayStoreBridgeSection] = useState(false);
  const [selectionMode, setSelectionMode] = useState<KeySelectionMode>('single');
  const [selectedKeyIds, setSelectedKeyIds] = useState<string[]>(() => {
    const firstKey = activeLayout.rows[0]?.keys[0]?.id;
    return firstKey ? [firstKey] : [];
  });
  const [copiedKeyStyle, setCopiedKeyStyle] = useState<Partial<KeyVisualStyle> | null>(null);
  const [playStorePackageInput, setPlayStorePackageInput] = useState('');
  const [autoAdaptPlayStore, setAutoAdaptPlayStore] = useState(true);
  const [showSamplePackages, setShowSamplePackages] = useState(false);
  const [nativePackageFiles, setNativePackageFiles] = useState<Array<{ name: string; path: string }>>([]);
  const [banner, setBanner] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Sync selectedLayoutKey and activePreviewLayoutId with existing layouts
  useEffect(() => {
    if (selectedLayoutKey !== 'default' && !state.layouts.some((l) => l.id === selectedLayoutKey)) {
      setSelectedLayoutKey('default');
    }
    if (!state.layouts.some((l) => l.id === activePreviewLayoutId) && state.layouts[0]) {
      onSelectPreviewLayout(state.layouts[0].id);
    }
  }, [state.layouts, selectedLayoutKey, activePreviewLayoutId, onSelectPreviewLayout]);

  // Dialog States for Backup, Import, Save As, and Apply
  const [isBackupDialogOpen, setIsBackupDialogOpen] = useState(false);
  const [isImportDialogOpen, setIsImportDialogOpen] = useState(false);
  const [pendingImportTheme, setPendingImportTheme] = useState<KeyboardTheme | null>(null);
  const [isSaveAsDialogOpen, setIsSaveAsDialogOpen] = useState(false);
  const [isApplyDialogOpen, setIsApplyDialogOpen] = useState(false);

  const bgFileRef = useRef<HTMLInputElement | null>(null);
  const keyImgRef = useRef<HTMLInputElement | null>(null);
  const keyFontFileRef = useRef<HTMLInputElement | null>(null);
  const sugMediaRef = useRef<HTMLInputElement | null>(null);
  const importThemeRef = useRef<HTMLInputElement | null>(null);
  const playStoreFileRef = useRef<HTMLInputElement | null>(null);
  const designSectionRef = useRef<HTMLDivElement | null>(null);
  const initialSnapshotsRef = useRef<Record<string, KeyboardTheme>>({});

  const importedThemeObj = importedThemeId
    ? state.themes.find((t) => t.id === importedThemeId)
    : undefined;
  const focusedTheme = importedThemeObj || activeTheme;

  // Capture initial snapshot per theme ID for reliable Reset, and sync draftName
  useEffect(() => {
    if (!initialSnapshotsRef.current[focusedTheme.id]) {
      initialSnapshotsRef.current[focusedTheme.id] = JSON.parse(
        JSON.stringify(focusedTheme)
      ) as KeyboardTheme;
    }
    setDraftName(focusedTheme.name);
  }, [focusedTheme.id, focusedTheme.name]);

  // Fallback to Material You Sage & Slate only if activeThemeId is missing/invalid
  useEffect(() => {
    const currentExists = state.themes.some((t) => t.id === state.activeThemeId);
    if (!currentExists) {
      const sageTheme = state.themes.find((t) => t.id === 'ps-material-sage');
      if (sageTheme) {
        onUpdateState((prev) => ({
          ...prev,
          activeThemeId: 'ps-material-sage',
        }));
      }
    }
  }, []);

  // List TalGol/backup/package files when running inside Android APK (no auto-scan of installed theme apps)
  useEffect(() => {
    if (isRunningInsideAndroidApk()) {
      const files = listNativeBackupFiles('backup/package');
      if (files.length > 0) {
        setNativePackageFiles(files.map((f) => ({ name: f.name, path: f.path })));
      }
    }
  }, []);

  // Ensure selectedKeyIds stays valid if user switches layout
  useEffect(() => {
    const allIds = new Set(activeLayout.rows.flatMap((r) => r.keys.map((k) => k.id)));
    const valid = selectedKeyIds.filter((id) => allIds.has(id));
    if (valid.length === 0) {
      const first = activeLayout.rows[0]?.keys[0]?.id;
      if (first) setSelectedKeyIds([first]);
    }
  }, [activeLayout, selectedKeyIds]);

  const flash = (text: string, type: 'ok' | 'err' = 'ok') => {
    setBanner({ type, text });
    window.setTimeout(() => setBanner((c) => (c?.text === text ? null : c)), 3200);
  };

  /**
   * Live-mutates the focused theme in global state immediately.
   * If focused theme is a readymade/Play Store preset, forks a live custom copy seamlessly.
   */
  const mutateLiveTheme = (transformer: (theme: KeyboardTheme) => KeyboardTheme) => {
    const forkedId = `theme-custom-${Date.now()}`;
    let remappedImportedId: string | null = null;
    onUpdateState((prev) => {
      const targetLayout =
        prev.layouts.find((l) => l.id === activePreviewLayoutId) || prev.layouts[0];
      const layoutBoundId =
        prev.settings.layoutThemeMap?.[targetLayout.id] ||
        targetLayout.themeId ||
        prev.activeThemeId;
      const targetId = importedThemeId || layoutBoundId;
      const current = prev.themes.find((t) => t.id === targetId) || prev.themes[0];
      if (!initialSnapshotsRef.current[current.id]) {
        initialSnapshotsRef.current[current.id] = JSON.parse(
          JSON.stringify(current)
        ) as KeyboardTheme;
      }
      if (current.source === 'custom') {
        const updated = transformer({
          ...current,
          perKeyStyles: current.perKeyStyles ?? {},
        });
        const nextLayoutThemeMap = { ...(prev.settings.layoutThemeMap ?? {}) };
        nextLayoutThemeMap[targetLayout.id] = updated.id;
        return {
          ...prev,
          themes: prev.themes.map((t) => (t.id === current.id ? updated : t)),
          activeThemeId: updated.id,
          settings: {
            ...prev.settings,
            layoutThemeMap: nextLayoutThemeMap,
          },
        };
      }

      const forkedName =
        draftName && draftName !== current.name
          ? draftName
          : `${current.name} Custom`;
      const forkedBase: KeyboardTheme = {
        ...current,
        id: forkedId,
        name: forkedName,
        source: 'custom',
        perKeyStyles: { ...(current.perKeyStyles ?? {}) },
      };
      initialSnapshotsRef.current[forkedId] = JSON.parse(
        JSON.stringify(current)
      ) as KeyboardTheme;
      const updated = transformer(forkedBase);
      if (importedThemeId && importedThemeId === current.id) {
        remappedImportedId = updated.id;
      }
      const nextLayoutThemeMap = { ...(prev.settings.layoutThemeMap ?? {}) };
      for (const [layId, mappedId] of Object.entries(nextLayoutThemeMap)) {
        if (mappedId === current.id) {
          nextLayoutThemeMap[layId] = updated.id;
        }
      }
      nextLayoutThemeMap[targetLayout.id] = updated.id;
      return {
        ...prev,
        themes: [...prev.themes, updated],
        activeThemeId: updated.id,
        settings: {
          ...prev.settings,
          layoutThemeMap: nextLayoutThemeMap,
        },
        layouts: prev.layouts.map((l) =>
          l.themeId === current.id ? { ...l, themeId: updated.id } : l
        ),
      };
    });
    if (remappedImportedId) {
      setImportedThemeId(remappedImportedId);
    }
  };

  // ======================== Top Header: Edit / Save / Save As / Apply / Reset Actions ========================
  const handleEditAction = () => {
    setIsEditingTheme(true);
    if (focusedTheme.source !== 'custom') {
      const forkedId = `theme-custom-${Date.now()}`;
      const forked: KeyboardTheme = {
        ...focusedTheme,
        id: forkedId,
        name: draftName.trim() || `${focusedTheme.name} Edit`,
        source: 'custom',
        perKeyStyles: { ...(focusedTheme.perKeyStyles ?? {}) },
      };
      initialSnapshotsRef.current[forkedId] = JSON.parse(
        JSON.stringify(focusedTheme)
      ) as KeyboardTheme;
      onUpdateState((prev) => {
        const nextLayoutThemeMap = { ...(prev.settings.layoutThemeMap ?? {}) };
        for (const [layId, mappedId] of Object.entries(nextLayoutThemeMap)) {
          if (mappedId === focusedTheme.id) {
            nextLayoutThemeMap[layId] = forked.id;
          }
        }
        return {
          ...prev,
          themes: [...prev.themes, forked],
          activeThemeId:
            prev.activeThemeId === focusedTheme.id ? forked.id : prev.activeThemeId,
          settings: {
            ...prev.settings,
            layoutThemeMap: nextLayoutThemeMap,
          },
          layouts: prev.layouts.map((l) =>
            l.themeId === focusedTheme.id ? { ...l, themeId: forked.id } : l
          ),
        };
      });
      setImportedThemeId(forked.id);
      flash(`Created editable custom copy "${forked.name}"`);
    } else {
      flash(`Editing theme "${focusedTheme.name}"`);
    }
    designSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Save: Overwrites the currently edited theme directly in existing themes
  const handleSaveAction = () => {
    const cleanName = draftName.trim() || focusedTheme.name;
    const updatedTheme: KeyboardTheme = {
      ...focusedTheme,
      name: cleanName,
    };
    onUpdateState((prev) => ({
      ...prev,
      themes: prev.themes.map((t) => (t.id === focusedTheme.id ? updatedTheme : t)),
    }));
    initialSnapshotsRef.current[focusedTheme.id] = JSON.parse(
      JSON.stringify(updatedTheme)
    ) as KeyboardTheme;
    flash(`"${cleanName}" থিমটি ওভাররাইট ও সংরক্ষণ করা হয়েছে`);
  };

  // Save As: Opens dialog to name new theme and assign to all or specific layouts
  const handleOpenSaveAs = () => {
    setIsSaveAsDialogOpen(true);
  };

  const handleConfirmSaveAs = (
    newName: string,
    scope: 'all' | 'single',
    selectedLayoutIds: string[]
  ) => {
    const newId = `theme-custom-${Date.now()}`;
    onUpdateState((prev) => {
      const { nextState, createdTheme } = saveAsThemeWithScope(
        prev,
        focusedTheme,
        newName,
        scope,
        selectedLayoutIds,
        newId
      );
      initialSnapshotsRef.current[createdTheme.id] = JSON.parse(
        JSON.stringify(createdTheme)
      ) as KeyboardTheme;
      return nextState;
    });

    setImportedThemeId(newId);
    setDraftName(newName);
    flash(`নতুন থিম "${newName}" সফলভাবে existing theme-এ যোগ করা হয়েছে`);
  };

  // Apply: Opens thematic dialog to select for all layouts or specific layouts
  const handleOpenApply = () => {
    setIsApplyDialogOpen(true);
  };

  const handleConfirmApply = (scope: 'all' | 'single', selectedLayoutIds: string[]) => {
    const cleanName = draftName.trim() || focusedTheme.name;
    onUpdateState((prev) =>
      applyThemeToScope(
        prev,
        {
          ...focusedTheme,
          name: cleanName,
        },
        scope,
        selectedLayoutIds
      )
    );

    flash(
      scope === 'single' && selectedLayoutIds.length > 0
        ? `"${cleanName}" থিমটি ${selectedLayoutIds.length}টি নির্বাচিত লেআউটে প্রয়োগ করা হয়েছে`
        : `"${cleanName}" থিমটি সকল লেআউটে সফলভাবে প্রয়োগ করা হয়েছে`
    );
  };

  // Reset: Resets the theme to original preset or initial snapshot
  const handleResetAction = () => {
    const presetOriginal =
      READY_THEMES.find((t) => t.id === focusedTheme.id) ||
      PLAYSTORE_THEME_PACKS.find((p) => p.theme.id === focusedTheme.id)?.theme;
    const snapshotOriginal = initialSnapshotsRef.current[focusedTheme.id];
    const original = presetOriginal || snapshotOriginal;

    if (original) {
      const restored: KeyboardTheme = {
        ...JSON.parse(JSON.stringify(original)),
        id: focusedTheme.id,
        source: focusedTheme.source,
      };
      onUpdateState((prev) => ({
        ...prev,
        themes: prev.themes.map((t) => (t.id === focusedTheme.id ? restored : t)),
      }));
      setDraftName(restored.name);
    } else {
      mutateLiveTheme((t) => ({
        ...t,
        perKeyStyles: {},
        keyStyle: {
          ...t.keyStyle,
          backgroundColor: '#FFFFFF',
          textColor: '#0F172A',
          customCss: '',
          keyImageUrl: undefined,
        },
        specialKeyBgColor: '#0D9488',
        specialKeyTextColor: '#FFFFFF',
        accentColor: '#0D9488',
      }));
    }
    flash(`"${focusedTheme.name}" থিমটি রিসেট করা হয়েছে`);
  };

  // ======================== Top SAF Backup & Import ========================
  const resolvedFolderPath = 'backup/theme';

  const handleSafBackup = () => {
    setIsBackupDialogOpen(true);
  };

  const handleConfirmSafBackup = async (
    scope: 'all' | 'single',
    selectedLayoutIds: string[]
  ) => {
    const fileBase = sanitizeSlug(draftName || focusedTheme.name, 'talgol_theme');
    const finalFileName = fileBase.toLowerCase().endsWith('.json') ? fileBase : `${fileBase}.json`;
    const selectedLayoutNames =
      scope === 'single'
        ? state.layouts
            .filter((l) => selectedLayoutIds.includes(l.id))
            .map((l) => l.name)
        : [];
    const toExport: KeyboardTheme & { applicableLayoutNames?: string[] } = {
      ...focusedTheme,
      name: draftName.trim() || focusedTheme.name,
      applicableLayouts: scope === 'single' ? selectedLayoutIds : [],
      applicableLayoutNames: selectedLayoutNames,
    };

    const nativeSaf = requestNativeSafExport({
      fileName: finalFileName,
      folderHint: resolvedFolderPath,
      data: toExport,
    });
    if (nativeSaf) {
      const res = await nativeSaf;
      if (res.ok) {
        flash(`SAF ব্যাকআপ সম্পন্ন: ${res.name || finalFileName}`);
      } else if (!res.cancelled) {
        const directRes = saveNativeBackupFile(resolvedFolderPath, finalFileName, toExport);
        if (directRes?.ok) {
          flash(`সেভ হয়েছে: ${directRes.path || finalFileName}`);
        } else {
          flash(res.error || 'SAF ব্যাকআপ ব্যর্থ হয়েছে', 'err');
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
          types: [{ description: 'TalGol Theme Backup', accept: { 'application/json': ['.json'] } }],
        });
        const writable = await handle.createWritable();
        await writable.write(JSON.stringify(toExport, null, 2));
        await writable.close();
        flash(`সংরক্ষিত হয়েছে: ${handle.name} (TalGol/${resolvedFolderPath})`);
        return;
      } catch (err) {
        if ((err as Error)?.name === 'AbortError') return;
      }
    }

    downloadJsonFile(toExport, finalFileName);
    flash(`Exported ${finalFileName} (TalGol/${resolvedFolderPath})`);
  };

  const applyImportedThemeText = (text: string, fileName: string) => {
    const parsed = parseExternalPlayStoreTheme(text, fileName);
    if (!parsed) {
      flash('Invalid theme JSON/XML file', 'err');
      return;
    }
    const imported: KeyboardTheme = {
      ...parsed,
      id: `theme-import-${Date.now()}`,
      source: 'custom',
    };
    setPendingImportTheme(imported);
    setIsImportDialogOpen(true);
  };

  const handleConfirmSafImport = (
    scope: 'all' | 'single',
    selectedLayoutIds: string[]
  ) => {
    if (!pendingImportTheme) return;
    onUpdateState((prev) => {
      const { nextState } = importThemesWithScope(
        prev,
        [pendingImportTheme],
        scope,
        selectedLayoutIds
      );
      return nextState;
    });

    setImportedThemeId(pendingImportTheme.id);
    setDraftName(pendingImportTheme.name);
    setPendingImportTheme(null);
    flash(`থিম "${pendingImportTheme.name}" সফলভাবে ইম্পোর্ট ও যুক্ত হয়েছে`);
  };

  const handleSafImport = async () => {
    const nativeSaf = requestNativeSafImport();
    if (nativeSaf) {
      const res = await nativeSaf;
      if (res.ok && res.content) {
        applyImportedThemeText(res.content, res.name || 'imported_theme.json');
      } else if (!res.cancelled) {
        flash(res.error || 'SAF ইম্পোর্ট ব্যর্থ হয়েছে', 'err');
      }
      return;
    }
    importThemeRef.current?.click();
  };

  const handleImportThemeFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      applyImportedThemeText(text, file.name);
    } catch {
      flash('Could not parse theme file', 'err');
    } finally {
      e.target.value = '';
    }
  };

  // ======================== Play Store Keyboard Theme Bridge ========================
  const installAndApplyPlayStorePack = (pack: PlayStoreThemePack) => {
    onUpdateState((prev) => {
      const exists = prev.themes.some(
        (t) => t.externalPackageId === pack.packageId || t.id === pack.theme.id
      );
      const nextThemes = exists
        ? prev.themes
        : [...prev.themes, { ...pack.theme, perKeyStyles: pack.theme.perKeyStyles ?? {} }];
      return {
        ...prev,
        themes: nextThemes,
        activeThemeId: pack.theme.id,
      };
    });
    setImportedThemeId(pack.theme.id);
    setDraftName(pack.theme.name);
    flash(`Activated Play Store theme "${pack.title}" (${pack.packageId})`);
  };

  const handleInstallPlayStoreByPackageId = () => {
    const pkg = playStorePackageInput.trim();
    if (!pkg) return;
    const matched = PLAYSTORE_THEME_PACKS.find(
      (p) => p.packageId.toLowerCase() === pkg.toLowerCase()
    );
    if (matched) {
      installAndApplyPlayStorePack(matched);
      setPlayStorePackageInput('');
      return;
    }

    let hash = 0;
    for (let i = 0; i < pkg.length; i++) {
      hash = (hash * 31 + pkg.charCodeAt(i)) % 360;
    }
    const hue = Math.abs(hash);
    const shortName = pkg.split('.').pop() || 'PlayStore Theme';
    const bridged: KeyboardTheme = {
      id: `ps-pkg-${Date.now()}`,
      name: `${shortName.charAt(0).toUpperCase() + shortName.slice(1)} (Play Store)`,
      source: 'playstore',
      externalPackageId: pkg,
      isFavorite: false,
      defaultBackground: {
        type: 'gradient',
        solidColor: `hsl(${hue}, 32%, 13%)`,
        gradientFrom: `hsl(${hue}, 38%, 16%)`,
        gradientTo: `hsl(${(hue + 28) % 360}, 40%, 10%)`,
        gradientAngle: 145,
      },
      perLayoutBackgrounds: {},
      perKeyStyles: {},
      keyStyle: {
        backgroundColor: `hsl(${hue}, 26%, 24%)`,
        textColor: '#F8FAFC',
        cornerRadius: 10,
        fontSize: 16,
        shadowColor: '#020617',
        shadowRadius: 4,
        textShadowColor: '#000000',
        textShadowRadius: 0,
        glossy: true,
        keyDepth3dPx: 3,
        keyDepthColor: `hsl(${hue}, 30%, 14%)`,
        customCss: '',
      },
      specialKeyBgColor: `hsl(${hue}, 62%, 42%)`,
      specialKeyTextColor: '#FFFFFF',
      accentColor: `hsl(${hue}, 70%, 50%)`,
      suggestionBar: {
        backgroundColor: `hsl(${hue}, 35%, 10%)`,
        textColor: '#F1F5F9',
        animation: 'shimmer',
        iconStyle: 'duotone',
        mediaType: 'none',
      },
    };
    onUpdateState((prev) => ({
      ...prev,
      themes: [...prev.themes, bridged],
      activeThemeId: bridged.id,
    }));
    setImportedThemeId(bridged.id);
    setDraftName(bridged.name);
    setPlayStorePackageInput('');
    flash(`Bridged & activated Play Store package: ${pkg}`);
  };

  const handleImportSamplePackage = (sample: SampleThemePackageEntry) => {
    const parsed = parseExternalPlayStoreTheme(sample.content, sample.fileName);
    if (!parsed) {
      flash(`Could not parse ${sample.fileName}`, 'err');
      return;
    }
    onUpdateState((prev) => {
      const existing = prev.themes.find((t) => t.name === parsed.name && t.source === 'playstore');
      const nextThemes = existing ? prev.themes : [...prev.themes, parsed];
      return {
        ...prev,
        themes: nextThemes,
        activeThemeId: existing ? existing.id : parsed.id,
      };
    });
    setImportedThemeId(parsed.id);
    setDraftName(parsed.name);
    flash(`Imported ${sample.format} package "${sample.title}" from ${sample.storagePath}`);
  };

  const handleImportNativePackageFile = (fileName: string) => {
    const content = readNativeBackupFile('backup/package', fileName);
    if (!content) {
      flash(`Could not read TalGol/backup/package/${fileName}`, 'err');
      return;
    }
    const parsed = parseExternalPlayStoreTheme(content, fileName);
    if (!parsed) {
      flash(`Unsupported format in ${fileName}`, 'err');
      return;
    }
    onUpdateState((prev) => ({
      ...prev,
      themes: [...prev.themes, parsed],
      activeThemeId: parsed.id,
    }));
    setImportedThemeId(parsed.id);
    setDraftName(parsed.name);
    flash(`Imported "${parsed.name}" from TalGol/backup/package/${fileName}`);
  };

  const handleUploadExternalThemePackage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = parseExternalPlayStoreTheme(text, file.name);
      if (!parsed) {
        flash('Unsupported external theme file format', 'err');
        return;
      }
      onUpdateState((prev) => ({
        ...prev,
        themes: [...prev.themes, parsed],
        activeThemeId: parsed.id,
      }));
      setImportedThemeId(parsed.id);
      setDraftName(parsed.name);
      flash(`Imported Play Store theme "${parsed.name}"`);
    } catch {
      flash('Could not read external theme package', 'err');
    } finally {
      e.target.value = '';
    }
  };

  // ======================== Theme Design Studio Helpers ========================
  const activeBgConfig: LayoutBackgroundConfig =
    selectedLayoutKey === 'default'
      ? focusedTheme.defaultBackground
      : focusedTheme.perLayoutBackgrounds[selectedLayoutKey] || focusedTheme.defaultBackground;

  const updateActiveBgConfig = (patch: Partial<LayoutBackgroundConfig>) => {
    mutateLiveTheme((t) => {
      const currentBg =
        t.perLayoutBackgrounds[activeLayout.id] || t.defaultBackground;
      const merged: LayoutBackgroundConfig = { ...currentBg, ...patch };
      const nextPerLayout = { ...(t.perLayoutBackgrounds ?? {}) };
      if (nextPerLayout[activeLayout.id]) {
        nextPerLayout[activeLayout.id] = merged;
      }
      return {
        ...t,
        defaultBackground: merged,
        perLayoutBackgrounds: nextPerLayout,
      };
    });
  };

  const primaryKeyId = selectedKeyIds[0];
  const primaryKeyObj = activeLayout.rows
    .flatMap((r) => r.keys)
    .find((k) => k.id === primaryKeyId);

  const currentKeyOverride =
    selectionMode === 'single' || selectionMode === 'multi'
      ? primaryKeyId
        ? focusedTheme.perKeyStyles?.[primaryKeyId]
        : undefined
      : undefined;

  const resolvedTargetKeyStyle: KeyVisualStyle =
    selectionMode === 'special'
      ? {
          ...focusedTheme.keyStyle,
          backgroundColor: focusedTheme.specialKeyBgColor,
          textColor: focusedTheme.specialKeyTextColor,
        }
      : {
          ...focusedTheme.keyStyle,
          ...(currentKeyOverride || {}),
        };

  const updateTargetKeyStyle = (patch: Partial<KeyVisualStyle>) => {
    if (selectionMode === 'all') {
      mutateLiveTheme((t) => {
        let nextPerKey = t.perKeyStyles;
        if ('cornerRadius' in patch && t.perKeyStyles) {
          nextPerKey = {};
          for (const [kId, kStyle] of Object.entries(t.perKeyStyles)) {
            if (!kStyle) continue;
            const { cornerRadius: _ignored, ...rest } = kStyle;
            if (Object.keys(rest).length > 0) {
              nextPerKey[kId] = rest;
            }
          }
        }
        return {
          ...t,
          keyStyle: { ...t.keyStyle, ...patch },
          ...(nextPerKey ? { perKeyStyles: nextPerKey } : {}),
        };
      });
      return;
    }

    if (selectionMode === 'special') {
      mutateLiveTheme((t) => {
        const nextSpecialBg = patch.backgroundColor ?? t.specialKeyBgColor;
        const nextSpecialText = patch.textColor ?? t.specialKeyTextColor;
        const specialKeys = activeLayout.rows
          .flatMap((r) => r.keys)
          .filter((k) => k.role && k.role !== 'char');
        const nextPerKey = { ...(t.perKeyStyles ?? {}) };
        for (const sk of specialKeys) {
          nextPerKey[sk.id] = { ...(nextPerKey[sk.id] ?? {}), ...patch };
        }
        return {
          ...t,
          specialKeyBgColor: nextSpecialBg,
          specialKeyTextColor: nextSpecialText,
          perKeyStyles: nextPerKey,
        };
      });
      return;
    }

    const targets = selectedKeyIds;
    if (targets.length === 0) return;

    mutateLiveTheme((t) => {
      const nextPerKey = { ...(t.perKeyStyles ?? {}) };
      for (const keyId of targets) {
        nextPerKey[keyId] = {
          ...(nextPerKey[keyId] ?? {}),
          ...patch,
        };
      }
      return {
        ...t,
        perKeyStyles: nextPerKey,
      };
    });
  };

  const handleKeyTileClick = (keyId: string) => {
    if (selectionMode === 'all' || selectionMode === 'special') {
      setSelectionMode('single');
      setSelectedKeyIds([keyId]);
      return;
    }
    if (selectionMode === 'single') {
      setSelectedKeyIds([keyId]);
    } else {
      setSelectedKeyIds((prev) =>
        prev.includes(keyId)
          ? prev.length > 1
            ? prev.filter((id) => id !== keyId)
            : prev
          : [...prev, keyId]
      );
    }
  };

  const resetSelectedKeysStyle = () => {
    if (selectionMode === 'all') return;
    mutateLiveTheme((t) => {
      const copy = { ...(t.perKeyStyles ?? {}) };
      for (const id of selectedKeyIds) {
        delete copy[id];
      }
      return { ...t, perKeyStyles: copy };
    });
    flash('Reset selected key(s) to theme default');
  };

  const resetAllPerKeyStyles = () => {
    mutateLiveTheme((t) => ({ ...t, perKeyStyles: {} }));
    flash('Cleared all individual key overrides');
  };

  const handleCopyKeyStyle = () => {
    if (!primaryKeyId) return;
    const styleToCopy: Partial<KeyVisualStyle> = {
      ...(focusedTheme.perKeyStyles?.[primaryKeyId] ?? resolvedTargetKeyStyle),
    };
    setCopiedKeyStyle(styleToCopy);
    flash(`Copied style from "${primaryKeyObj?.label ?? 'Key'}"`);
  };

  const handlePasteKeyStyle = () => {
    if (!copiedKeyStyle) return;
    updateTargetKeyStyle(copiedKeyStyle);
    flash('Pasted style to selected key(s)');
  };

  const handleBgMediaUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await fileToDataUrl(file);
    const isVideo = file.type.startsWith('video/');
    const isGif = file.type === 'image/gif';
    updateActiveBgConfig({
      type: isVideo ? 'video' : isGif ? 'gif' : 'image',
      mediaUrl: dataUrl,
    });
    e.target.value = '';
  };

  const handleKeyImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await fileToDataUrl(file);
    updateTargetKeyStyle({ keyImageUrl: dataUrl });
    flash('Applied image to selected key(s)');
    e.target.value = '';
  };

  const handleKeyFontUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    try {
      const parsed = await parseFontUploadFiles(files);
      if (parsed.length === 0) {
        flash('কোনো বৈধ .ttf, .otf, .woff বা .zip ফন্ট ফাইল পাওয়া যায়নি', 'err');
        return;
      }
      const nextFonts = [...(state.customFonts ?? []), ...parsed];
      await registerAndInjectCustomFonts(nextFonts);
      onUpdateState((prev) => ({
        ...prev,
        customFonts: [...(prev.customFonts ?? []), ...parsed],
      }));
      updateTargetKeyStyle({
        customFontId: parsed[0].id,
        customFontName: parsed[0].name,
        fontFamily: parsed[0].family,
      });
      flash(`Imported & applied font "${parsed[0].name}"`);
    } catch {
      flash('ফন্ট ফাইল ইমপোর্ট করা যায়নি', 'err');
    } finally {
      e.target.value = '';
    }
  };

  const handleSuggestionMediaUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await fileToDataUrl(file);
    const isVideo = file.type.startsWith('video/');
    mutateLiveTheme((t) => ({
      ...t,
      suggestionBar: {
        ...t.suggestionBar,
        mediaType: isVideo ? 'video' : 'gif',
        mediaUrl: dataUrl,
      },
    }));
    e.target.value = '';
  };

  const targetDescription =
    selectionMode === 'all'
      ? 'All Keys (Theme Default)'
      : selectionMode === 'special'
      ? 'Special / Modifier Keys'
      : selectionMode === 'multi'
      ? `${selectedKeyIds.length} Selected Keys`
      : `Key "${primaryKeyObj?.label || primaryKeyObj?.singlePress || 'Key'}"`;

  const customPerKeyCount = Object.keys(focusedTheme.perKeyStyles ?? {}).length;
  const playStoreThemes = state.themes.filter((t) => t.source === 'playstore');

  return (
    <div
      className="m-0 p-0 rounded-none border-0 space-y-2"
      style={{
        background:
          'linear-gradient(155deg, #ccfbf1 0%, #e0e7ff 38%, #fae8ff 72%, #fef3c7 100%)',
      }}
    >

      {/* Hidden File Input for Theme JSON / XML */}
      <input
        ref={importThemeRef}
        type="file"
        accept=".json,.xml,application/json,text/xml"
        onChange={handleImportThemeFile}
        className="hidden"
      />

      {/* Status Toast */}
      {banner && (
        <div
          className={`rounded-2xl px-3.5 py-2 text-xs sm:text-sm font-semibold flex items-center justify-between gap-2 border backdrop-blur-md shadow-sm ${
            banner.type === 'ok'
              ? 'bg-emerald-50/95 border-emerald-300 text-emerald-900'
              : 'bg-rose-50/95 border-rose-300 text-rose-900'
          }`}
        >
          <span className="flex items-center gap-1.5">
            <Check className="w-4 h-4 shrink-0" />
            {banner.text}
          </span>
          <button
            type="button"
            onClick={() => setBanner(null)}
            className="min-w-[28px] min-h-[28px] flex items-center justify-center rounded-lg hover:bg-black/5"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* 1. TOP CONTROL BAR: Backup & Import + Layout Selection + Current/Imported Theme + Edit/Save/Save As/Apply/Reset */}
      <div
        className={`${GLASS_CARD} p-2.5 sm:p-3 space-y-2.5 bg-gradient-to-r from-teal-50/90 via-cyan-50/75 to-indigo-50/80 border-teal-200`}
      >
        <div className="flex items-center justify-center py-0.5">
          <h2 className="text-base sm:text-lg font-extrabold text-center bg-gradient-to-r from-slate-900 via-teal-800 to-indigo-800 bg-clip-text text-transparent tracking-tight">
            Theme Editor Studio
          </h2>
        </div>

        {/* Layout Selection for Per-Layout Theme Editing (Existing Layouts) */}
        <div className={`${GLASS_SUBCARD} p-2.5`}>
          <label className="block">
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-[11px] font-bold text-slate-800">
                Target Layout Selection
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-emerald-100 text-emerald-900 border border-emerald-200 tabular-nums">
                Existing Layouts ({state.layouts.length})
              </span>
            </div>
            <select
              value={activeLayout.id}
              onChange={(e) => {
                const id = e.target.value;
                onSelectPreviewLayout(id);
                if (selectedLayoutKey !== 'default') {
                  setSelectedLayoutKey(id);
                }
              }}
              className={`${themeInput('emerald')} font-semibold`}
            >
              {state.layouts.map((lay) => {
                const typeOpt = resolveLayoutTypeOption(lay);
                const langLabel =
                  lay.languageTag === 'bn'
                    ? 'বাংলা'
                    : lay.languageTag === 'en'
                    ? 'English'
                    : 'Universal';
                return (
                  <option key={lay.id} value={lay.id}>
                    {lay.name} ({typeOpt.label} · {langLabel})
                  </option>
                );
              })}
            </select>
          </label>
        </div>

        {/* Active / Imported Theme Header + Interactive Theme Selector + Action Buttons */}
        <div className={`${GLASS_SUBCARD} p-2.5 space-y-2 border-indigo-200/80 bg-gradient-to-r from-white/85 via-indigo-50/75 to-teal-50/75`}>
          <div className="space-y-2">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5 mb-1">
                <button
                  type="button"
                  data-testid="active-theme-badge-btn"
                  onClick={() => {
                    setImportedThemeId(null);
                    setDraftName(activeTheme.name);
                    setActiveThemeSelectorOpen(false);
                    flash(`Active Theme "${activeTheme.name}" নির্বাচিত রয়েছে`);
                  }}
                  className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-lg border transition-all ${
                    !importedThemeObj
                      ? 'bg-emerald-100 text-emerald-900 border-emerald-400 ring-2 ring-emerald-400/35'
                      : 'bg-amber-100 text-amber-900 border-amber-300 hover:bg-emerald-50'
                  }`}
                  title="Active Theme সিলেক্ট অবস্থায় রাখুন"
                >
                  {importedThemeObj ? 'Imported Theme · Switch to Active Theme' : 'Active Theme'}
                </button>
                {isEditingTheme && (
                  <span className="text-[11px] font-semibold text-indigo-700 truncate">
                    · Editing
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  data-testid="active-theme-icon-selector-btn"
                  onClick={() => setActiveThemeSelectorOpen((v) => !v)}
                  className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 transition-all ${
                    activeThemeSelectorOpen
                      ? 'bg-teal-600 text-white border-teal-700 shadow-sm'
                      : 'bg-white/95 text-teal-700 border-teal-300 hover:bg-teal-50'
                  }`}
                  aria-label="Select Theme"
                  title="থিম সিলেক্ট করুন"
                >
                  <Palette className="w-4 h-4" />
                </button>
                <input
                  type="text"
                  value={draftName}
                  onChange={(e) => {
                    const val = e.target.value;
                    setDraftName(val);
                    if (focusedTheme.source === 'custom') {
                      mutateLiveTheme((t) => ({ ...t, name: val }));
                    }
                  }}
                  placeholder="Theme Name"
                  className={`${themeInput('fuchsia')} flex-1 min-w-0 font-bold`}
                />
              </div>
              {activeThemeSelectorOpen && (
                <div
                  data-testid="active-theme-picker-list"
                  className="mt-2 rounded-xl border border-teal-200 bg-white/95 p-2 max-h-56 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-1.5 shadow-md"
                >
                  {state.themes.map((themeItem) => {
                    const isCurrent = themeItem.id === focusedTheme.id;
                    return (
                      <button
                        key={themeItem.id}
                        type="button"
                        onClick={() => {
                          onUpdateState((prev) => {
                            const nextMap = { ...(prev.settings.layoutThemeMap ?? {}) };
                            delete nextMap[activeLayout.id];
                            return {
                              ...prev,
                              activeThemeId: themeItem.id,
                              settings: {
                                ...prev.settings,
                                layoutThemeMap: nextMap,
                              },
                              layouts: prev.layouts.map((l) =>
                                l.id === activeLayout.id ? { ...l, themeId: undefined } : l
                              ),
                            };
                          });
                          setImportedThemeId(null);
                          setDraftName(themeItem.name);
                          setActiveThemeSelectorOpen(false);
                          flash(`"${themeItem.name}" থিমটি সিলেক্ট করা হয়েছে`);
                        }}
                        className={`flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg border text-left transition-all ${
                          isCurrent
                            ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold'
                            : 'bg-white border-slate-200 text-slate-800 hover:border-teal-300 hover:bg-teal-50/40'
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <span
                            className="w-4 h-4 rounded-md border border-slate-300 shrink-0"
                            style={{ backgroundColor: themeItem.keyStyle.backgroundColor }}
                          />
                          <span className="text-xs truncate">{themeItem.name}</span>
                        </span>
                        {isCurrent && (
                          <span className="text-[10px] font-extrabold text-emerald-700 shrink-0">
                            Active
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div
              data-testid="theme-studio-action-row"
              className="flex flex-nowrap items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5"
            >
              <button
                type="button"
                onClick={handleSafBackup}
                className="min-h-[30px] px-2.5 py-1 rounded-xl text-white font-semibold text-xs inline-flex flex-row items-center justify-center gap-1.5 whitespace-nowrap shrink-0 leading-none shadow-[0_4px_12px_rgba(37,99,235,0.25),inset_0_1.5px_2px_rgba(255,255,255,0.65)] border border-blue-300/70 bg-gradient-to-b from-blue-400 via-blue-500 to-blue-700 hover:brightness-105 active:scale-[0.98] transition-all"
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                <span>Backup</span>
              </button>
              <button
                type="button"
                onClick={handleSafImport}
                className="min-h-[30px] px-2.5 py-1 rounded-xl text-white font-semibold text-xs inline-flex flex-row items-center justify-center gap-1.5 whitespace-nowrap shrink-0 leading-none shadow-[0_4px_12px_rgba(5,150,105,0.25),inset_0_1.5px_2px_rgba(255,255,255,0.65)] border border-emerald-300/70 bg-gradient-to-b from-emerald-400 via-emerald-500 to-emerald-700 hover:brightness-105 active:scale-[0.98] transition-all"
              >
                <Upload className="w-3.5 h-3.5 shrink-0" />
                <span>Import</span>
              </button>
              <button
                type="button"
                onClick={handleEditAction}
                className={`min-h-[30px] px-2.5 py-1 rounded-xl font-semibold text-xs inline-flex flex-row items-center justify-center gap-1.5 whitespace-nowrap shrink-0 leading-none active:scale-[0.98] transition-all ${
                  isEditingTheme
                    ? 'text-white shadow-[0_4px_12px_rgba(124,58,237,0.25),inset_0_1.5px_2px_rgba(255,255,255,0.65)] border border-violet-300/70 bg-gradient-to-b from-violet-400 via-violet-500 to-violet-700 hover:brightness-105'
                    : 'text-slate-800 shadow-[0_3px_10px_rgba(15,23,42,0.07),inset_0_1.5px_2px_rgba(255,255,255,0.95)] border border-teal-200/80 bg-gradient-to-b from-white/95 to-teal-50/75 hover:bg-white'
                }`}
                title="Edit Theme"
              >
                <Edit3 className="w-3.5 h-3.5 shrink-0" />
                <span>Edit</span>
              </button>
              <button
                type="button"
                onClick={handleSaveAction}
                className="min-h-[30px] px-2.5 py-1 rounded-xl text-white font-semibold text-xs inline-flex flex-row items-center justify-center gap-1.5 whitespace-nowrap shrink-0 leading-none shadow-[0_4px_12px_rgba(37,99,235,0.25),inset_0_1.5px_2px_rgba(255,255,255,0.65)] border border-blue-300/70 bg-gradient-to-b from-blue-400 via-blue-500 to-blue-700 hover:brightness-105 active:scale-[0.98] transition-all"
                title="Save / Overwrite Theme"
              >
                <Save className="w-3.5 h-3.5 shrink-0" />
                <span>Save</span>
              </button>
              <button
                type="button"
                onClick={handleOpenSaveAs}
                className="min-h-[30px] px-2.5 py-1 rounded-xl text-white font-semibold text-xs inline-flex flex-row items-center justify-center gap-1.5 whitespace-nowrap shrink-0 leading-none shadow-[0_4px_12px_rgba(124,58,237,0.25),inset_0_1.5px_2px_rgba(255,255,255,0.65)] border border-violet-300/70 bg-gradient-to-b from-violet-400 via-violet-500 to-violet-700 hover:brightness-105 active:scale-[0.98] transition-all"
                title="Save As New Theme"
              >
                <Copy className="w-3.5 h-3.5 shrink-0" />
                <span>Save As</span>
              </button>
              <button
                type="button"
                onClick={handleOpenApply}
                className="min-h-[30px] px-2.5 py-1 rounded-xl text-white font-semibold text-xs inline-flex flex-row items-center justify-center gap-1.5 whitespace-nowrap shrink-0 leading-none shadow-[0_4px_12px_rgba(5,150,105,0.25),inset_0_1.5px_2px_rgba(255,255,255,0.65)] border border-emerald-300/70 bg-gradient-to-b from-emerald-400 via-emerald-500 to-emerald-700 hover:brightness-105 active:scale-[0.98] transition-all"
                title="Apply Theme"
              >
                <Check className="w-3.5 h-3.5 stroke-[2.5] shrink-0" />
                <span>Apply</span>
              </button>
              <button
                type="button"
                onClick={handleResetAction}
                className="min-h-[30px] px-2.5 py-1 rounded-xl text-slate-800 font-semibold text-xs inline-flex flex-row items-center justify-center gap-1.5 whitespace-nowrap shrink-0 leading-none shadow-[0_3px_10px_rgba(15,23,42,0.07),inset_0_1.5px_2px_rgba(255,255,255,0.95)] border border-teal-200/80 bg-gradient-to-b from-white/95 to-teal-50/75 hover:bg-white active:scale-[0.98] transition-all"
                title="Reset Theme"
              >
                <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                <span>Reset</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. THEME DESIGN STUDIO (LIVE SYNC) */}
      <div
        ref={designSectionRef}
        id="theme-design-studio-section"
        className={`${GLASS_CARD} p-2.5 sm:p-3 space-y-3 bg-indigo-50/40 border-indigo-200`}
      >
        {/* 1. Keyboard Background */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xs sm:text-sm font-bold text-slate-900">
              1. Keyboard Background
            </h3>
          </div>

          <div
            data-testid="theme-studio-bg-modes"
            className="flex flex-nowrap items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5"
          >
            {(
              [
                { id: 'solid', label: 'Solid Color' },
                { id: 'gradient', label: 'Gradient' },
                { id: 'image', label: 'Image' },
                { id: 'gif', label: 'GIF' },
                { id: 'video', label: 'Video' },
                { id: 'live_wallpaper', label: 'Live Wallpaper' },
                { id: 'animation', label: 'Animation' },
              ] as Array<{ id: BackgroundMediaType; label: string }>
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  updateActiveBgConfig({ type: opt.id });
                  if (opt.id === 'solid') {
                    setExpandedBgColorMode((m) => (m === 'solid' ? 'none' : 'solid'));
                  } else if (opt.id === 'gradient') {
                    setExpandedBgColorMode((m) => (m === 'gradient' ? 'none' : 'gradient'));
                  } else {
                    setExpandedBgColorMode('none');
                  }
                }}
                className={`px-2.5 py-1 rounded-xl text-xs font-semibold transition-all border whitespace-nowrap shrink-0 ${
                  activeBgConfig.type === opt.id
                    ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                    : 'bg-white/85 text-slate-700 border-teal-200/75 hover:bg-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className={`${GLASS_SUBCARD} p-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2`}>
            {expandedBgColorMode === 'solid' && (
              <label className="sm:col-span-2">
                <span className="text-[11px] font-semibold text-slate-700 block mb-0.5">
                  Base / Solid Color
                </span>
                <input
                  type="color"
                  value={toHexForColorInput(activeBgConfig.solidColor, '#0F172A')}
                  onChange={(e) => updateActiveBgConfig({ solidColor: e.target.value })}
                  className="w-full h-9 rounded-xl border-2 border-rose-400/80 cursor-pointer bg-white"
                />
              </label>
            )}
            {expandedBgColorMode === 'gradient' && (
              <>
                <label>
                  <span className="text-[11px] font-semibold text-slate-700 block mb-0.5">
                    Gradient From
                  </span>
                  <input
                    type="color"
                    value={toHexForColorInput(activeBgConfig.gradientFrom, '#0F172A')}
                    onChange={(e) => updateActiveBgConfig({ gradientFrom: e.target.value })}
                    className="w-full h-9 rounded-xl border-2 border-indigo-400/80 cursor-pointer bg-white"
                  />
                </label>
                <label>
                  <span className="text-[11px] font-semibold text-slate-700 block mb-0.5">
                    Gradient To
                  </span>
                  <input
                    type="color"
                    value={toHexForColorInput(activeBgConfig.gradientTo, '#1E293B')}
                    onChange={(e) => updateActiveBgConfig({ gradientTo: e.target.value })}
                    className="w-full h-9 rounded-xl border-2 border-amber-400/80 cursor-pointer bg-white"
                  />
                </label>
              </>
            )}

            <label className="sm:col-span-2">
              <span className="text-[11px] font-semibold text-slate-700 block mb-0.5">
                Backdrop Pattern Overlay
              </span>
              <select
                value={activeBgConfig.backdropPattern ?? 'none'}
                onChange={(e) =>
                  updateActiveBgConfig({ backdropPattern: e.target.value as BackdropPatternType })
                }
                className={themeCompact('cyan')}
              >
                <option value="none">None (Clean Color / Gradient)</option>
                <option value="snowflakes">Falling Snowflakes</option>
                <option value="polka_pink">Pastel Polka Dots</option>
                <option value="starlight">Twinkle Starlight</option>
                <option value="fireflies">Forest Fireflies</option>
                <option value="lucky_coins">Lucky Gold Coins</option>
                <option value="tropical_beach">Tropical Beach Horizon</option>
                <option value="cyber_grid">Synthwave Neon Grid</option>
                <option value="daisy_meadow">Daisy Flower Garden</option>
                <option value="plaid_red">Buffalo Plaid Flannel</option>
                <option value="omnom_green">Playful Lime Monster</option>
                <option value="scrapbook_pastel">Pastel K-Pop Scrapbook</option>
                <option value="petal_hearts">Rose Petals &amp; Hearts</option>
              </select>
            </label>

            {activeBgConfig.type === 'live_wallpaper' && (
              <label className="sm:col-span-2">
                <span className="text-[11px] font-semibold text-slate-700 block mb-0.5">
                  Live Wallpaper Preset
                </span>
                <select
                  value={activeBgConfig.livePreset ?? 'aurora_waves'}
                  onChange={(e) =>
                    updateActiveBgConfig({ livePreset: e.target.value as LiveWallpaperPreset })
                  }
                  className={themeCompact('violet')}
                >
                  <option value="aurora_waves">Aurora Waves</option>
                  <option value="floating_bokeh">Floating Bokeh</option>
                  <option value="matrix_rain">Bangla Matrix Rain</option>
                  <option value="starfield">Starfield</option>
                  <option value="ripple_grid">Ripple Dot Grid</option>
                  <option value="cosmic_nebula">Cosmic Nebula</option>
                  <option value="neon_rain">Neon Cyber Rain</option>
                  <option value="sakura_drift">Sakura Petals Drift</option>
                </select>
              </label>
            )}

            {(activeBgConfig.type === 'image' ||
              activeBgConfig.type === 'gif' ||
              activeBgConfig.type === 'video') && (
              <div className="sm:col-span-2 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => bgFileRef.current?.click()}
                  className={GLOSS_BTN_BLUE}
                >
                  Upload {activeBgConfig.type.toUpperCase()} File
                </button>
                <input
                  ref={bgFileRef}
                  type="file"
                  accept={activeBgConfig.type === 'video' ? 'video/*' : 'image/*'}
                  onChange={handleBgMediaUpload}
                  className="hidden"
                />
                <span className="text-xs text-slate-600">
                  {activeBgConfig.mediaUrl
                    ? 'Media loaded'
                    : 'Choose an image, GIF, or MP4/WebM video'}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* 1B. Key Shape Gallery & Corner Radius (Show / Hide, Initially Hidden) */}
        <div className="pt-2.5 border-t border-teal-200/60 space-y-2">
          <button
            type="button"
            data-testid="toggle-key-shape-section-btn"
            onClick={() => setShowKeyShapeSection((v) => !v)}
            className="w-full rounded-2xl bg-emerald-50/80 hover:bg-emerald-100/75 border border-emerald-200 px-3 py-2 flex items-center justify-between gap-2 text-left transition-colors"
          >
            <div className="flex items-center gap-2">
              <span className="text-xs sm:text-sm font-bold text-slate-900">
                কী-গুলোর শেপ
              </span>
              <span className="text-[11px] font-semibold text-emerald-700 bg-white px-2 py-0.5 rounded-lg border border-emerald-200">
                {focusedTheme.keyShape ?? 'standard'}
              </span>
            </div>
            <span className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-white border border-emerald-200 text-emerald-800 text-[11px] font-semibold">
              {showKeyShapeSection ? 'Hide' : 'Show'}
              {showKeyShapeSection ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </span>
          </button>

          {showKeyShapeSection && (
            <KeyShapeAndPopupSection
              state={state}
              activeTheme={focusedTheme}
              mode="key_only"
              onSelectKeyShape={(shape: KeyShapeType, recommendedRadius: number) =>
                mutateLiveTheme((t) => {
                  const nextPerKey: Record<string, Partial<KeyVisualStyle>> = {};
                  for (const [kId, kStyle] of Object.entries(t.perKeyStyles ?? {})) {
                    if (!kStyle) continue;
                    const { cornerRadius: _removed, ...rest } = kStyle;
                    if (Object.keys(rest).length > 0) {
                      nextPerKey[kId] = rest;
                    }
                  }
                  return {
                    ...t,
                    keyShape: shape,
                    keyStyle: {
                      ...t.keyStyle,
                      cornerRadius: recommendedRadius,
                    },
                    perKeyStyles: nextPerKey,
                  };
                })
              }
              onChangeCornerRadius={(radius: number) =>
                mutateLiveTheme((t) => {
                  const nextPerKey: Record<string, Partial<KeyVisualStyle>> = {};
                  for (const [kId, kStyle] of Object.entries(t.perKeyStyles ?? {})) {
                    if (!kStyle) continue;
                    const { cornerRadius: _removed, ...rest } = kStyle;
                    if (Object.keys(rest).length > 0) {
                      nextPerKey[kId] = rest;
                    }
                  }
                  return {
                    ...t,
                    keyStyle: {
                      ...t.keyStyle,
                      cornerRadius: radius,
                    },
                    perKeyStyles: nextPerKey,
                  };
                })
              }
              onUpdateState={onUpdateState}
            />
          )}
        </div>

        {/* 2. Interactive Per-Key Independent Styling & Modern Key Design */}
        <div className="space-y-2.5 pt-2.5 border-t border-teal-200/60">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xs sm:text-sm font-bold text-slate-900">
              2. Per-Key Color &amp; Design ·{' '}
              <span className="text-teal-700">{targetDescription}</span>
            </h3>
            <div className="flex flex-wrap items-center gap-1.5">
              {focusedTheme.themeVariant && (
                <button
                  type="button"
                  onClick={() =>
                    mutateLiveTheme((t) => ({
                      ...t,
                      disableVariantStickers: !t.disableVariantStickers,
                    }))
                  }
                  className={`px-1.5 py-1 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 border ${
                    !focusedTheme.disableVariantStickers
                      ? 'bg-teal-50 text-teal-800 border-teal-300'
                      : 'bg-slate-100 text-slate-600 border-slate-200'
                  }`}
                  title="Toggle scheme preset mascot stickers & auto borders so manual key colors take over cleanly"
                >
                  Scheme Stickers: {!focusedTheme.disableVariantStickers ? 'ON' : 'OFF'}
                </button>
              )}
              {(
                [
                  { id: 'single', label: 'Single Key' },
                  { id: 'multi', label: 'Multi-Select' },
                  { id: 'special', label: 'Special Keys' },
                  { id: 'all', label: 'All Keys' },
                ] as Array<{ id: KeySelectionMode; label: string }>
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelectionMode(m.id)}
                  className={`px-1.5 py-1 rounded-xl text-xs font-semibold transition-colors border ${
                    selectionMode === m.id
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white/85 text-slate-700 border-teal-200/75 hover:bg-white'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Copy / Paste / Reset Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={handleCopyKeyStyle}
                className="px-2 py-0.5 rounded-xl border border-teal-200/80 bg-white/85 hover:bg-white font-semibold text-slate-700 flex items-center gap-1"
              >
                <ClipboardCopy className="w-3.5 h-3.5" />
                Copy Key Style
              </button>
              {copiedKeyStyle && (
                <button
                  type="button"
                  onClick={handlePasteKeyStyle}
                  className="px-2 py-0.5 rounded-xl bg-teal-50 border border-teal-300 text-teal-800 font-semibold flex items-center gap-1"
                >
                  <ClipboardPaste className="w-3.5 h-3.5" />
                  Paste to {selectionMode === 'all' ? 'All Keys' : 'Selected'}
                </button>
              )}
              {(selectionMode === 'single' || selectionMode === 'multi') && currentKeyOverride && (
                <button
                  type="button"
                  onClick={resetSelectedKeysStyle}
                  className="px-2 py-0.5 rounded-xl border border-rose-200 bg-rose-50/70 text-rose-700 hover:bg-rose-100 font-semibold flex items-center gap-1"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset Key
                </button>
              )}
            </div>
            {customPerKeyCount > 0 && (
              <button
                type="button"
                onClick={resetAllPerKeyStyles}
                className="text-slate-600 hover:text-rose-600 font-medium flex items-center gap-1"
              >
                <Layers className="w-3.5 h-3.5" />
                Clear {customPerKeyCount} Key Overrides
              </button>
            )}
          </div>

          {/* WYSIWYG Interactive Key Picker Grid */}
          <div className="relative rounded-2xl p-2.5 space-y-1.5 overflow-hidden border-2 border-teal-200/80 shadow-lg">
            <ThemeBackgroundLayer config={activeBgConfig} />
            <div className="relative z-10 space-y-1.5">
              {activeLayout.rows.map((row, rIdx) => (
                <div key={row.id} className="flex gap-1">
                  {row.keys.map((k, kIdx) => {
                    const isSpecial = k.role && k.role !== 'char';
                    const keyOverride = focusedTheme.perKeyStyles?.[k.id];
                    const merged = { ...focusedTheme.keyStyle, ...(keyOverride ?? {}) };
                    const isSelected =
                      selectionMode === 'all' ||
                      (selectionMode === 'special' && isSpecial) ||
                      ((selectionMode === 'single' || selectionMode === 'multi') &&
                        selectedKeyIds.includes(k.id));

                    const tileBg =
                      isSpecial && !keyOverride?.backgroundColor
                        ? focusedTheme.specialKeyBgColor
                        : merged.backgroundColor;
                    const tileFg =
                      isSpecial && !keyOverride?.textColor
                        ? focusedTheme.specialKeyTextColor
                        : merged.textColor;
                    const tileBgImg = merged.keyImageUrl
                      ? merged.glossy
                        ? 'linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 52%, rgba(0,0,0,0.1) 100%)'
                        : undefined
                      : merged.useGradient
                      ? `linear-gradient(${merged.gradientAngle ?? 145}deg, ${
                          merged.gradientFrom || tileBg
                        }, ${merged.gradientTo || focusedTheme.accentColor})`
                      : merged.glossy
                      ? 'linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 52%, rgba(0,0,0,0.1) 100%)'
                      : undefined;
                    const variantTile = getThemeVariantKeyOverride(
                      focusedTheme,
                      k,
                      rIdx,
                      kIdx,
                      row.keys.length,
                      Boolean(merged.keyImageUrl),
                      false
                    );
                    const shapePatch = getKeyShapeStylePatch(
                      focusedTheme.keyShape,
                      merged,
                      focusedTheme.accentColor,
                      k,
                      false
                    );
                    const combinedTileBgImg =
                      shapePatch.backgroundOverlay && tileBgImg
                        ? `${shapePatch.backgroundOverlay}, ${tileBgImg}`
                        : shapePatch.backgroundOverlay || tileBgImg;

                    return (
                      <button
                        key={k.id}
                        type="button"
                        onClick={() => handleKeyTileClick(k.id)}
                        style={{
                          flex: `${k.width ?? 1} 1 0%`,
                          backgroundColor: tileBg,
                          color: tileFg,
                          fontFamily: resolveKeyFontFamily(merged, state.customFonts),
                          fontWeight: merged.fontWeight ?? 600,
                          fontSize: `${Math.max(10, Math.min(18, Math.round((merged.fontSize || 16) * 0.78)))}px`,
                          backgroundImage: combinedTileBgImg,
                          backgroundSize: shapePatch.backgroundSizeExtra,
                          backdropFilter: merged.backdropBlurPx
                            ? `blur(${merged.backdropBlurPx}px)`
                            : shapePatch.backdropFilterExtra,
                          opacity: merged.opacity ?? 1,
                          border: merged.borderWidth
                            ? `${merged.borderWidth}px solid ${merged.borderColor || 'rgba(255,255,255,0.25)'}`
                            : shapePatch.borderOverride,
                          boxShadow: shapePatch.boxShadowExtra,
                          ...parseCustomCss(merged.customCss),
                          ...(variantTile?.stylePatch ?? {}),
                          borderRadius: shapePatch.borderRadius,
                          ...(shapePatch.clipPath
                            ? { clipPath: shapePatch.clipPath, border: 'none' }
                            : {}),
                        }}
                        className={`relative h-10 overflow-hidden transition-all truncate px-1 ${
                          isSelected
                            ? 'ring-2 ring-teal-400 ring-offset-1 ring-offset-slate-900 scale-[1.03] z-10'
                            : 'opacity-90 hover:opacity-100'
                        }`}
                      >
                        {merged.keyImageUrl && (
                          <span className="absolute inset-0 rounded-[inherit] overflow-hidden pointer-events-none z-0">
                            <img
                              src={merged.keyImageUrl}
                              alt=""
                              style={getKeyImageObjectStyle(merged.keyImageScale)}
                              className="w-full h-full pointer-events-none select-none"
                            />
                          </span>
                        )}
                        {shapePatch.polygonOutlinePoints && (
                          <svg
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            className="absolute inset-0 w-full h-full pointer-events-none z-[1]"
                            aria-hidden="true"
                          >
                            <polygon
                              points={shapePatch.polygonOutlinePoints}
                              fill="none"
                              stroke={shapePatch.polygonOutlineStroke || 'rgba(148,163,184,0.65)'}
                              strokeWidth={Math.max(1.2, merged.borderWidth || 1.4)}
                              vectorEffect="non-scaling-stroke"
                              strokeLinejoin="round"
                            />
                          </svg>
                        )}
                        {keyOverride && (
                          <span
                            className="absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full bg-amber-400 z-20"
                            title="Customized key"
                          />
                        )}
                        <span className="relative z-10 truncate">{k.label || k.singlePress}</span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Quick Color Swatches + Colors & Hex Inputs */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-semibold text-slate-600 mr-1">
                Quick Key Color:
              </span>
              {QUICK_SWATCHES.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  onClick={() =>
                    updateTargetKeyStyle({
                      backgroundColor: hex,
                      textColor: hex === '#FFFFFF' || hex === '#F1F5F9' ? '#0F172A' : '#FFFFFF',
                    })
                  }
                  style={{ backgroundColor: hex }}
                  className="w-6 h-6 rounded-lg border-2 border-white shadow-sm hover:scale-110 transition-transform"
                  title={`Apply ${hex}`}
                />
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <div>
                <span className="text-[11px] font-semibold text-slate-700 block mb-0.5">
                  Key Background
                </span>
                <div className="flex items-center gap-1.5">
                  <input
                    type="color"
                    value={toHexForColorInput(resolvedTargetKeyStyle.backgroundColor, '#1E293B')}
                    onChange={(e) => updateTargetKeyStyle({ backgroundColor: e.target.value })}
                    className="w-10 h-9 rounded-xl border-2 border-sky-400/85 cursor-pointer shrink-0 bg-white"
                  />
                  <input
                    type="text"
                    value={resolvedTargetKeyStyle.backgroundColor}
                    onChange={(e) => updateTargetKeyStyle({ backgroundColor: e.target.value })}
                    className={`${themeCompact('sky')} font-mono-tabular`}
                  />
                </div>
              </div>
              <div>
                <span className="text-[11px] font-semibold text-slate-700 block mb-0.5">
                  Key Text Color
                </span>
                <div className="flex items-center gap-1.5">
                  <input
                    type="color"
                    value={toHexForColorInput(resolvedTargetKeyStyle.textColor, '#FFFFFF')}
                    onChange={(e) => updateTargetKeyStyle({ textColor: e.target.value })}
                    className="w-10 h-9 rounded-xl border-2 border-emerald-400/85 cursor-pointer shrink-0 bg-white"
                  />
                  <input
                    type="text"
                    value={resolvedTargetKeyStyle.textColor}
                    onChange={(e) => updateTargetKeyStyle({ textColor: e.target.value })}
                    className={`${themeCompact('emerald')} font-mono-tabular`}
                  />
                </div>
              </div>
              <div>
                <span className="text-[11px] font-semibold text-slate-700 block mb-0.5">
                  Key Shadow Color
                </span>
                <div className="flex items-center gap-1.5">
                  <input
                    type="color"
                    value={toHexForColorInput(resolvedTargetKeyStyle.shadowColor, '#020617')}
                    onChange={(e) => updateTargetKeyStyle({ shadowColor: e.target.value })}
                    className="w-10 h-9 rounded-xl border-2 border-violet-400/85 cursor-pointer shrink-0 bg-white"
                  />
                  <input
                    type="text"
                    value={resolvedTargetKeyStyle.shadowColor}
                    onChange={(e) => updateTargetKeyStyle({ shadowColor: e.target.value })}
                    className={`${themeCompact('violet')} font-mono-tabular`}
                  />
                </div>
              </div>
              <div>
                <span className="text-[11px] font-semibold text-slate-700 block mb-0.5">
                  Text Shadow Color
                </span>
                <div className="flex items-center gap-1.5">
                  <input
                    type="color"
                    value={toHexForColorInput(resolvedTargetKeyStyle.textShadowColor, '#000000')}
                    onChange={(e) => updateTargetKeyStyle({ textShadowColor: e.target.value })}
                    className="w-10 h-9 rounded-xl border-2 border-rose-400/85 cursor-pointer shrink-0 bg-white"
                  />
                  <input
                    type="text"
                    value={resolvedTargetKeyStyle.textShadowColor}
                    onChange={(e) => updateTargetKeyStyle({ textShadowColor: e.target.value })}
                    className={`${themeCompact('rose')} font-mono-tabular`}
                  />
                </div>
              </div>

              <label>
                <span className="text-[11px] font-semibold text-slate-700 block mb-0.5">
                  Corner Radius ({resolvedTargetKeyStyle.cornerRadius}px)
                </span>
                <input
                  type="range"
                  min={0}
                  max={24}
                  value={resolvedTargetKeyStyle.cornerRadius}
                  onChange={(e) => updateTargetKeyStyle({ cornerRadius: Number(e.target.value) })}
                  className="w-full accent-teal-600"
                />
              </label>
              <label>
                <span className="text-[11px] font-semibold text-slate-700 block mb-0.5">
                  Font Size ({resolvedTargetKeyStyle.fontSize}px)
                </span>
                <input
                  type="range"
                  min={10}
                  max={32}
                  value={resolvedTargetKeyStyle.fontSize}
                  onChange={(e) => updateTargetKeyStyle({ fontSize: Number(e.target.value) })}
                  className="w-full accent-teal-600"
                />
              </label>
              <label>
                <span className="text-[11px] font-semibold text-slate-700 block mb-0.5">
                  Shadow Radius ({resolvedTargetKeyStyle.shadowRadius}px)
                </span>
                <input
                  type="range"
                  min={0}
                  max={18}
                  value={resolvedTargetKeyStyle.shadowRadius}
                  onChange={(e) => updateTargetKeyStyle({ shadowRadius: Number(e.target.value) })}
                  className="w-full accent-teal-600"
                />
              </label>
              <label>
                <span className="text-[11px] font-semibold text-slate-700 block mb-0.5">
                  Text Shadow Radius ({resolvedTargetKeyStyle.textShadowRadius}px)
                </span>
                <input
                  type="range"
                  min={0}
                  max={12}
                  value={resolvedTargetKeyStyle.textShadowRadius}
                  onChange={(e) =>
                    updateTargetKeyStyle({ textShadowRadius: Number(e.target.value) })
                  }
                  className="w-full accent-teal-600"
                />
              </label>
            </div>
          </div>

          {/* Per-Key Height, Width, Vertical/Ventricle Gap, Horizontal Gap (Directly below Shadow Radius & Text Shadow Radius) */}
          <div className={`${GLASS_SUBCARD} p-2.5 grid grid-cols-2 sm:grid-cols-4 gap-2`}>
            <label>
              <span className="text-[11px] font-semibold text-slate-700 block mb-0.5">
                Key Height (px)
              </span>
              <input
                type="number"
                min={26}
                max={110}
                placeholder="Auto"
                value={resolvedTargetKeyStyle.heightOverride ?? ''}
                onChange={(e) =>
                  updateTargetKeyStyle({
                    heightOverride: e.target.value ? Number(e.target.value) : undefined,
                  })
                }
                className={`${themeCompact('amber')} font-mono-tabular`}
              />
            </label>
            <label>
              <span className="text-[11px] font-semibold text-slate-700 block mb-0.5">
                Key Width (px)
              </span>
              <input
                type="number"
                min={20}
                max={260}
                placeholder="Auto"
                value={resolvedTargetKeyStyle.widthOverride ?? ''}
                onChange={(e) =>
                  updateTargetKeyStyle({
                    widthOverride: e.target.value ? Number(e.target.value) : undefined,
                  })
                }
                className={`${themeCompact('cyan')} font-mono-tabular`}
              />
            </label>
            <label>
              <span className="text-[11px] font-semibold text-slate-700 block mb-0.5">
                Vertical / Ventricle Gap (px)
              </span>
              <input
                type="number"
                min={0}
                max={24}
                placeholder="Auto"
                value={resolvedTargetKeyStyle.verticalGapOverride ?? ''}
                onChange={(e) =>
                  updateTargetKeyStyle({
                    verticalGapOverride: e.target.value !== '' ? Number(e.target.value) : undefined,
                  })
                }
                className={`${themeCompact('fuchsia')} font-mono-tabular`}
              />
            </label>
            <label>
              <span className="text-[11px] font-semibold text-slate-700 block mb-0.5">
                Horizontal Gap (px)
              </span>
              <input
                type="number"
                min={0}
                max={24}
                placeholder="Auto"
                value={resolvedTargetKeyStyle.horizontalGapOverride ?? ''}
                onChange={(e) =>
                  updateTargetKeyStyle({
                    horizontalGapOverride: e.target.value !== '' ? Number(e.target.value) : undefined,
                  })
                }
                className={`${themeCompact('orange')} font-mono-tabular`}
              />
            </label>
          </div>

          {/* Glossy Button Look & Set Key Image on a Single Line */}
          <div className="grid grid-cols-2 gap-2 items-center">
            <button
              type="button"
              onClick={() => updateTargetKeyStyle({ glossy: !resolvedTargetKeyStyle.glossy })}
              className={`min-h-[34px] px-2.5 py-1 rounded-xl border-2 text-xs font-semibold flex items-center justify-between gap-1 ${
                resolvedTargetKeyStyle.glossy
                  ? 'border-teal-600 bg-teal-50 text-teal-800'
                  : 'border-teal-300/75 bg-white text-slate-700'
              }`}
            >
              <span className="truncate">Glossy Button Look</span>
              <span className="shrink-0">{resolvedTargetKeyStyle.glossy ? 'ON' : 'OFF'}</span>
            </button>

            <div className="flex items-center gap-1.5 min-w-0">
              <button
                type="button"
                onClick={() => keyImgRef.current?.click()}
                className="min-h-[34px] px-2.5 py-1 rounded-xl border-2 border-teal-300/75 bg-white hover:bg-teal-50 text-xs font-semibold flex-1 truncate"
              >
                {resolvedTargetKeyStyle.keyImageUrl ? 'Change Key Image' : 'Set Key Image'}
              </button>
              {resolvedTargetKeyStyle.keyImageUrl && (
                <button
                  type="button"
                  onClick={() =>
                    updateTargetKeyStyle({ keyImageUrl: undefined, keyImageScale: undefined })
                  }
                  className="text-xs text-rose-600 font-semibold px-1.5 shrink-0"
                >
                  Clear
                </button>
              )}
              <input
                ref={keyImgRef}
                type="file"
                accept="image/*"
                onChange={handleKeyImageUpload}
                className="hidden"
              />
            </div>
          </div>

          {resolvedTargetKeyStyle.keyImageUrl && (
            <div className={`${GLASS_SUBCARD} p-2.5 space-y-2`}>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-800">
                  Key Image Scale Type
                </span>
                <span className="text-[11px] font-mono-tabular text-teal-700 font-semibold">
                  {resolvedTargetKeyStyle.keyImageScale ?? 'center_crop'}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {KEY_IMAGE_SCALE_OPTIONS.map((opt) => {
                  const active =
                    (resolvedTargetKeyStyle.keyImageScale ?? 'center_crop') === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => updateTargetKeyStyle({ keyImageScale: opt.id })}
                      className={`p-1 rounded-xl border text-left transition-all ${
                        active
                          ? 'border-teal-600 bg-teal-50/80 ring-1 ring-teal-500'
                          : 'border-teal-200/75 bg-white hover:bg-slate-50'
                      }`}
                    >
                      <div className="text-xs font-bold text-slate-900">{opt.label}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Tap Custom Sound & Font Weight on a Single Line */}
          <div className="grid grid-cols-2 gap-2 items-end">
            <label>
              <span className="text-[11px] font-semibold text-slate-700 block mb-0.5">
                Tap Custom Sound
              </span>
              <select
                value={resolvedTargetKeyStyle.tapSoundId ?? ''}
                onChange={(e) =>
                  updateTargetKeyStyle({ tapSoundId: e.target.value || undefined })
                }
                className={STUDIO_COMPACT_INPUT_CLS}
              >
                <option value="">Use Global Sound</option>
                {BUILTIN_SOUND_PROFILES.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
                {state.customSounds.map((cs) => (
                  <option key={cs.id} value={cs.id}>
                    Custom: {cs.name}
                  </option>
                ))}
              </select>
            </label>

            <label>
              <span className="text-[11px] font-semibold text-slate-700 block mb-0.5">
                Font Weight ({resolvedTargetKeyStyle.fontWeight ?? 500})
              </span>
              <input
                type="range"
                min={100}
                max={900}
                step={100}
                value={resolvedTargetKeyStyle.fontWeight ?? 500}
                onChange={(e) => updateTargetKeyStyle({ fontWeight: Number(e.target.value) })}
                className="w-full accent-teal-600"
              />
            </label>
          </div>

          {/* Custom CSS Style */}
          <label className="block">
            <span className="text-[11px] font-semibold text-slate-700 block mb-0.5">
              Custom CSS Style ({targetDescription})
            </span>
            <textarea
              rows={2}
              value={resolvedTargetKeyStyle.customCss}
              onChange={(e) => updateTargetKeyStyle({ customCss: e.target.value })}
              placeholder="border: 1px solid rgba(255,255,255,0.25); letter-spacing: 0.04em;"
              className="w-full rounded-2xl border-2 border-violet-400/85 bg-white/95 px-3 py-1.5 text-xs font-mono-tabular text-slate-900 focus:outline-none focus:border-violet-600 focus:ring-2 focus:ring-violet-400/25"
            />
          </label>

          {/* Modern Key Design: Gradient, Glassmorphism, 3D Keycap Lip, Opacity, Border Width */}
          <div className={`${GLASS_SUBCARD} p-2.5 space-y-2`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-800">
                Modern Key Design
              </span>
              <button
                type="button"
                onClick={() =>
                  updateTargetKeyStyle({ useGradient: !resolvedTargetKeyStyle.useGradient })
                }
                className={`px-2 py-1 rounded-xl text-xs font-semibold border ${
                  resolvedTargetKeyStyle.useGradient
                    ? 'bg-teal-600 text-white border-teal-600'
                    : 'bg-white border-teal-200 text-slate-700'
                }`}
              >
                Key Gradient: {resolvedTargetKeyStyle.useGradient ? 'ON' : 'OFF'}
              </button>
            </div>

            {resolvedTargetKeyStyle.useGradient && (
              <div className="grid grid-cols-3 gap-2">
                <label>
                  <span className="text-[11px] font-semibold text-slate-700 block mb-0.5">
                    Gradient Start
                  </span>
                  <input
                    type="color"
                    value={toHexForColorInput(resolvedTargetKeyStyle.gradientFrom, '#0F766E')}
                    onChange={(e) => updateTargetKeyStyle({ gradientFrom: e.target.value })}
                    className="w-full h-8 rounded-xl border-2 border-teal-300/70 cursor-pointer bg-white"
                  />
                </label>
                <label>
                  <span className="text-[11px] font-semibold text-slate-700 block mb-0.5">
                    Gradient End
                  </span>
                  <input
                    type="color"
                    value={toHexForColorInput(resolvedTargetKeyStyle.gradientTo, '#1E293B')}
                    onChange={(e) => updateTargetKeyStyle({ gradientTo: e.target.value })}
                    className="w-full h-8 rounded-xl border-2 border-teal-300/70 cursor-pointer bg-white"
                  />
                </label>
                <label>
                  <span className="text-[11px] font-semibold text-slate-700 block mb-0.5">
                    Angle ({resolvedTargetKeyStyle.gradientAngle ?? 145}°)
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={360}
                    value={resolvedTargetKeyStyle.gradientAngle ?? 145}
                    onChange={(e) => updateTargetKeyStyle({ gradientAngle: Number(e.target.value) })}
                    className="w-full accent-teal-600 mt-1"
                  />
                </label>
              </div>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              <label>
                <span className="text-[11px] font-semibold text-slate-700 block mb-0.5">
                  Glass Blur ({resolvedTargetKeyStyle.backdropBlurPx ?? 0}px)
                </span>
                <input
                  type="range"
                  min={0}
                  max={18}
                  value={resolvedTargetKeyStyle.backdropBlurPx ?? 0}
                  onChange={(e) => updateTargetKeyStyle({ backdropBlurPx: Number(e.target.value) })}
                  className="w-full accent-teal-600"
                />
              </label>
              <label>
                <span className="text-[11px] font-semibold text-slate-700 block mb-0.5">
                  3D Keycap Depth ({resolvedTargetKeyStyle.keyDepth3dPx ?? 0}px)
                </span>
                <input
                  type="range"
                  min={0}
                  max={10}
                  value={resolvedTargetKeyStyle.keyDepth3dPx ?? 0}
                  onChange={(e) => updateTargetKeyStyle({ keyDepth3dPx: Number(e.target.value) })}
                  className="w-full accent-teal-600"
                />
              </label>
              <label>
                <span className="text-[11px] font-semibold text-slate-700 block mb-0.5">
                  Key Opacity ({Math.round((resolvedTargetKeyStyle.opacity ?? 1) * 100)}%)
                </span>
                <input
                  type="range"
                  min={0.15}
                  max={1}
                  step={0.05}
                  value={resolvedTargetKeyStyle.opacity ?? 1}
                  onChange={(e) => updateTargetKeyStyle({ opacity: Number(e.target.value) })}
                  className="w-full accent-teal-600"
                />
              </label>
              <label>
                <span className="text-[11px] font-semibold text-slate-700 block mb-0.5">
                  3D Lip / Border Color
                </span>
                <input
                  type="color"
                  value={toHexForColorInput(resolvedTargetKeyStyle.borderColor, '#334155')}
                  onChange={(e) =>
                    updateTargetKeyStyle({
                      borderColor: e.target.value,
                      keyDepthColor: e.target.value,
                    })
                  }
                  className="w-full h-8 rounded-xl border-2 border-teal-300/70 cursor-pointer bg-white"
                />
              </label>
              <label>
                <span className="text-[11px] font-semibold text-slate-700 block mb-0.5">
                  Border Width ({resolvedTargetKeyStyle.borderWidth ?? 0}px)
                </span>
                <input
                  type="range"
                  min={0}
                  max={4}
                  value={resolvedTargetKeyStyle.borderWidth ?? 0}
                  onChange={(e) => updateTargetKeyStyle({ borderWidth: Number(e.target.value) })}
                  className="w-full accent-teal-600"
                />
              </label>
            </div>
          </div>

          {/* Custom Font (.ttf, .otf, .zip), Live Font Size Preview & Font Weight (Show / Hide, Initially Hidden) */}
          <div className={`${GLASS_SUBCARD} p-2.5 space-y-2.5`}>
            <button
              type="button"
              data-testid="toggle-key-custom-font-section-btn"
              onClick={() => setShowKeyCustomFontSection((v) => !v)}
              className="w-full flex items-center justify-between gap-2 text-left"
            >
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-teal-100 text-teal-700 flex items-center justify-center">
                  <Type className="w-4 h-4" />
                </div>
                <div className="text-xs font-bold text-slate-900">
                  Key Custom Font &amp; Weight
                </div>
              </div>
              <span className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-white border border-teal-200 text-teal-800 text-[11px] font-semibold shrink-0">
                {showKeyCustomFontSection ? 'Hide' : 'Show'}
                {showKeyCustomFontSection ? (
                  <ChevronUp className="w-3.5 h-3.5" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" />
                )}
              </span>
            </button>

            {showKeyCustomFontSection && (
              <div className="space-y-2.5 pt-2 border-t border-teal-100">
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => keyFontFileRef.current?.click()}
                    className="px-2 py-0.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-1.5 shrink-0"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    Upload Font (.ttf / .otf / .zip)
                  </button>
                  <input
                    ref={keyFontFileRef}
                    type="file"
                    accept=".ttf,.otf,.woff,.woff2,.zip"
                    multiple
                    onChange={handleKeyFontUpload}
                    className="hidden"
                  />
                </div>

                {/* Live Typography Preview Card */}
                <div className="relative rounded-xl overflow-hidden border border-teal-200/80 p-2.5 flex flex-col gap-1.5">
                  <ThemeBackgroundLayer config={activeBgConfig} />
                  <div className="relative z-10 flex items-center justify-between text-[11px] text-white/95 font-medium drop-shadow">
                    <span>Live Key Typography Preview</span>
                    <span className="font-mono-tabular">
                      {resolvedTargetKeyStyle.fontSize}px · Weight {resolvedTargetKeyStyle.fontWeight ?? 500}
                    </span>
                  </div>
                  <div className="relative z-10 flex items-center justify-center gap-2 py-0.5">
                    {['অ', 'ক', 'A', 'a', 'Space'].map((sample) => (
                      <div
                        key={sample}
                        className={`flex items-center justify-center px-3 transition-all ${
                          sample === 'Space' ? 'min-w-[84px]' : 'min-w-[44px]'
                        }`}
                        style={{
                          height: '44px',
                          backgroundColor: resolvedTargetKeyStyle.backgroundColor,
                          color: resolvedTargetKeyStyle.textColor,
                          borderRadius: `${resolvedTargetKeyStyle.cornerRadius}px`,
                          fontFamily: resolveKeyFontFamily(resolvedTargetKeyStyle, state.customFonts),
                          fontSize: `${resolvedTargetKeyStyle.fontSize}px`,
                          fontWeight: resolvedTargetKeyStyle.fontWeight ?? 500,
                          border: resolvedTargetKeyStyle.borderWidth
                            ? `${resolvedTargetKeyStyle.borderWidth}px solid ${
                                resolvedTargetKeyStyle.borderColor || 'rgba(255,255,255,0.22)'
                              }`
                            : undefined,
                          boxShadow: `0 2px ${resolvedTargetKeyStyle.shadowRadius}px ${resolvedTargetKeyStyle.shadowColor}`,
                          textShadow:
                            resolvedTargetKeyStyle.textShadowRadius > 0
                              ? `0 1px ${resolvedTargetKeyStyle.textShadowRadius}px ${resolvedTargetKeyStyle.textShadowColor}`
                              : undefined,
                        }}
                      >
                        {sample}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Font Selector + Size Slider + Font Weight Slider */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 items-end">
                  <label>
                    <span className="text-[11px] font-semibold text-slate-700 block mb-0.5">
                      Select Key Font
                    </span>
                    <select
                      value={
                        resolvedTargetKeyStyle.customFontId
                          ? `custom:${resolvedTargetKeyStyle.customFontId}`
                          : resolvedTargetKeyStyle.fontFamily ?? ''
                      }
                      onChange={(e) => {
                        const val = e.target.value;
                        if (val.startsWith('custom:')) {
                          const fontId = val.slice('custom:'.length);
                          const asset = (state.customFonts ?? []).find((f) => f.id === fontId);
                          if (asset) {
                            updateTargetKeyStyle({
                              customFontId: asset.id,
                              customFontName: asset.name,
                              fontFamily: asset.family,
                            });
                          }
                        } else {
                          updateTargetKeyStyle({
                            customFontId: undefined,
                            customFontName: undefined,
                            fontFamily: val,
                          });
                        }
                      }}
                      className={STUDIO_COMPACT_INPUT_CLS}
                    >
                      {BUILT_IN_KEY_FONT_OPTIONS.map((opt) => (
                        <option key={opt.label} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                      {(state.customFonts ?? []).map((cf) => (
                        <option key={cf.id} value={`custom:${cf.id}`}>
                          Custom: {cf.name} (.{cf.format})
                        </option>
                      ))}
                    </select>
                  </label>

                  <label>
                    <span className="text-[11px] font-semibold text-slate-700 block mb-0.5">
                      Live Font Size ({resolvedTargetKeyStyle.fontSize}px)
                    </span>
                    <input
                      type="range"
                      min={10}
                      max={32}
                      value={resolvedTargetKeyStyle.fontSize}
                      onChange={(e) => updateTargetKeyStyle({ fontSize: Number(e.target.value) })}
                      className="w-full accent-teal-600"
                    />
                  </label>

                  <label>
                    <span className="text-[11px] font-semibold text-slate-700 block mb-0.5">
                      Font Weight ({resolvedTargetKeyStyle.fontWeight ?? 500})
                    </span>
                    <input
                      type="range"
                      min={100}
                      max={900}
                      step={100}
                      value={resolvedTargetKeyStyle.fontWeight ?? 500}
                      onChange={(e) => updateTargetKeyStyle({ fontWeight: Number(e.target.value) })}
                      className="w-full accent-teal-600"
                    />
                  </label>
                </div>

                {(state.customFonts ?? []).length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {(state.customFonts ?? []).map((cf) => {
                      const isActiveFont = resolvedTargetKeyStyle.customFontId === cf.id;
                      return (
                        <div
                          key={cf.id}
                          className={`inline-flex items-center gap-1.5 pl-2.5 pr-1 py-1 rounded-xl border text-[11px] ${
                            isActiveFont
                              ? 'bg-teal-50 border-teal-500 text-teal-800 font-semibold'
                              : 'bg-white border-teal-200 text-slate-700'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() =>
                              updateTargetKeyStyle({
                                customFontId: cf.id,
                                customFontName: cf.name,
                                fontFamily: cf.family,
                              })
                            }
                            className="truncate max-w-[140px]"
                          >
                            {cf.name} (.{cf.format})
                          </button>
                          <button
                            type="button"
                            onClick={async () => {
                              await deleteFontDataFromIdb(cf.id);
                              onUpdateState((prev) => ({
                                ...prev,
                                customFonts: (prev.customFonts ?? []).filter((x) => x.id !== cf.id),
                              }));
                              if (isActiveFont) {
                                updateTargetKeyStyle({
                                  customFontId: undefined,
                                  customFontName: undefined,
                                  fontFamily: '',
                                });
                              }
                            }}
                            className="p-0.5 text-slate-400 hover:text-rose-600"
                            title="Delete custom font"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* 3. Suggestion Bar Design */}
        <div className="space-y-2.5 pt-2.5 border-t border-teal-200/60">
          <h3 className="text-xs sm:text-sm font-bold text-slate-900">3. Suggestion Bar Design</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <label>
              <span className="text-[11px] font-semibold text-slate-700 block mb-0.5">
                Bar Background
              </span>
              <input
                type="color"
                value={toHexForColorInput(focusedTheme.suggestionBar.backgroundColor, '#0F172A')}
                onChange={(e) =>
                  mutateLiveTheme((t) => ({
                    ...t,
                    suggestionBar: { ...t.suggestionBar, backgroundColor: e.target.value },
                  }))
                }
                className="w-full h-9 rounded-xl border-2 border-cyan-400/85 cursor-pointer bg-white"
              />
            </label>
            <label>
              <span className="text-[11px] font-semibold text-slate-700 block mb-0.5">
                Text Color
              </span>
              <input
                type="color"
                value={toHexForColorInput(focusedTheme.suggestionBar.textColor, '#E2E8F0')}
                onChange={(e) =>
                  mutateLiveTheme((t) => ({
                    ...t,
                    suggestionBar: { ...t.suggestionBar, textColor: e.target.value },
                  }))
                }
                className="w-full h-9 rounded-xl border-2 border-rose-400/85 cursor-pointer bg-white"
              />
            </label>
            <label>
              <span className="text-[11px] font-semibold text-slate-700 block mb-0.5">
                Bar Animation
              </span>
              <select
                value={focusedTheme.suggestionBar.animation}
                onChange={(e) =>
                  mutateLiveTheme((t) => ({
                    ...t,
                    suggestionBar: {
                      ...t.suggestionBar,
                      animation: e.target.value as SuggestionAnimationType,
                    },
                  }))
                }
                className={themeCompact('amber')}
              >
                <option value="none">None</option>
                <option value="shimmer">Shimmer</option>
                <option value="slide">Slide</option>
                <option value="pulse_glow">Pulse Glow</option>
                <option value="wave">Wave</option>
              </select>
            </label>
            <label>
              <span className="text-[11px] font-semibold text-slate-700 block mb-0.5">
                Stylish Icon Design
              </span>
              <select
                value={focusedTheme.suggestionBar.iconStyle}
                onChange={(e) =>
                  mutateLiveTheme((t) => ({
                    ...t,
                    suggestionBar: {
                      ...t.suggestionBar,
                      iconStyle: e.target.value as SuggestionIconStyle,
                    },
                  }))
                }
                className={themeCompact('emerald')}
              >
                <option value="minimal">Minimal Line</option>
                <option value="duotone">Duotone</option>
                <option value="outline">Bold Outline</option>
                <option value="classic">Classic</option>
              </select>
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => sugMediaRef.current?.click()}
              className="px-2 py-0.5 rounded-xl border-2 border-teal-300/75 bg-white hover:bg-teal-50 text-xs font-semibold"
            >
              Upload Suggestion Bar GIF / Video
            </button>
            {focusedTheme.suggestionBar.mediaUrl && (
              <button
                type="button"
                onClick={() =>
                  mutateLiveTheme((t) => ({
                    ...t,
                    suggestionBar: { ...t.suggestionBar, mediaType: 'none', mediaUrl: undefined },
                  }))
                }
                className="text-xs text-rose-600 font-semibold"
              >
                Remove Media
              </button>
            )}
            <input
              ref={sugMediaRef}
              type="file"
              accept="image/gif,video/*"
              onChange={handleSuggestionMediaUpload}
              className="hidden"
            />
          </div>
        </div>
      </div>

      {/* 3. PLAY STORE KEYBOARD THEME BRIDGE (Show / Hide, Initially Hidden) */}
      <div className={`${GLASS_CARD} p-2.5 sm:p-3 space-y-2.5 bg-amber-50/45 border-amber-200`}>
        <button
          type="button"
          data-testid="toggle-playstore-bridge-section-btn"
          onClick={() => setShowPlayStoreBridgeSection((v) => !v)}
          className="w-full flex items-center justify-between gap-2 text-left"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center shrink-0">
              <Store className="w-4 h-4" />
            </div>
            <div className="text-sm font-bold text-slate-900">
              Play Store Keyboard Theme Bridge
            </div>
          </div>
          <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-amber-200 text-slate-700 text-[11px] font-semibold shrink-0">
            {showPlayStoreBridgeSection ? 'Hide' : 'Show'}
            {showPlayStoreBridgeSection ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </span>
        </button>

        {showPlayStoreBridgeSection && (
          <div className="space-y-2.5 pt-2 border-t border-amber-200/70">
            <div className={`${GLASS_SUBCARD} p-2.5 space-y-2.5`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-700">
                  Import External Theme Package
                </span>
                <button
                  type="button"
                  onClick={() => setAutoAdaptPlayStore((v) => !v)}
                  className={`px-2 py-0.5 rounded-xl text-xs font-semibold border ${
                    autoAdaptPlayStore
                      ? 'bg-teal-600 text-white border-teal-600'
                      : 'bg-white text-slate-700 border-teal-200'
                  }`}
                >
                  Auto-Adapt: {autoAdaptPlayStore ? 'ON' : 'OFF'}
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                <input
                  type="text"
                  value={playStorePackageInput}
                  onChange={(e) => setPlayStorePackageInput(e.target.value)}
                  placeholder="Enter Play Store theme package ID (e.g. com.emoji.keyboard.theme.neon)"
                  className={`${themeInput('indigo')} flex-1 min-w-[200px] font-mono-tabular`}
                />
                <button
                  type="button"
                  onClick={handleInstallPlayStoreByPackageId}
                  className={GLOSS_BTN_EMERALD}
                >
                  Load Package
                </button>
                <button
                  type="button"
                  onClick={() => playStoreFileRef.current?.click()}
                  className={GLOSS_BTN_BLUE}
                >
                  <Upload className="w-3.5 h-3.5" />
                  Import APK / XML / Theme Pack
                </button>
                <input
                  ref={playStoreFileRef}
                  type="file"
                  accept=".apk,.zip,.xml,.json"
                  onChange={handleUploadExternalThemePackage}
                  className="hidden"
                />
              </div>
            </div>

            {/* Sample Packages in TalGol/backup/package (Initially Hidden) */}
            <div className={`${GLASS_SUBCARD} p-2.5 space-y-2 border-amber-200/80`}>
              <button
                type="button"
                onClick={() => setShowSamplePackages((v) => !v)}
                className="w-full flex items-center justify-between gap-2 text-left"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <FolderOpen className="w-4 h-4 text-amber-600 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-slate-900 truncate">
                      Sample Theme Packages (TalGol/backup/package)
                    </div>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-lg border border-amber-200 bg-white text-[11px] font-semibold text-slate-700 shrink-0">
                  {showSamplePackages ? 'Hide' : 'Show'}
                </span>
              </button>

              {showSamplePackages && (
                <div className="space-y-2 pt-1 border-t border-amber-200/60">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {SAMPLE_THEME_PACKAGES.map((sample) => (
                      <div
                        key={sample.fileName}
                        className="rounded-xl border border-amber-200/80 bg-white/90 p-2.5 flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 text-[10px] font-extrabold">
                              {sample.format}
                            </span>
                            <span className="text-xs font-bold text-slate-900 truncate">
                              {sample.title}
                            </span>
                          </div>
                          <div className="text-[10px] font-mono-tabular text-slate-500 truncate mt-0.5">
                            {sample.storagePath}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleImportSamplePackage(sample)}
                          className="px-1.5 py-0.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-semibold shrink-0"
                        >
                          Import
                        </button>
                      </div>
                    ))}

                    {nativePackageFiles
                      .filter((nf) => !SAMPLE_THEME_PACKAGES.some((s) => s.fileName === nf.name))
                      .map((nf) => (
                        <div
                          key={nf.name}
                          className="rounded-xl border border-teal-200 bg-white/90 p-2.5 flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-slate-900 truncate">{nf.name}</div>
                            <div className="text-[10px] font-mono-tabular text-slate-500 truncate">
                              {nf.path}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleImportNativePackageFile(nf.name)}
                            className="px-1.5 py-0.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-[11px] font-semibold shrink-0"
                          >
                            Import
                          </button>
                        </div>
                      ))}
                  </div>
                </div>
              )}
            </div>

            <div>
              <div className="text-xs font-bold text-slate-800 mb-1.5">
                Detected Play Store Keyboard Theme Packs ({PLAYSTORE_THEME_PACKS.length})
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {PLAYSTORE_THEME_PACKS.map((pack) => {
                  const isActive = state.activeThemeId === pack.theme.id;
                  return (
                    <div
                      key={pack.packageId}
                      className={`rounded-2xl border p-2.5 flex flex-col justify-between gap-2 bg-white/85 ${
                        isActive ? 'border-teal-600 ring-2 ring-teal-500/20' : 'border-teal-200/80'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="text-sm font-bold text-slate-900 truncate">{pack.title}</div>
                          <div className="text-[11px] text-slate-500 truncate">{pack.publisher}</div>
                          <div className="text-[10px] text-slate-400 font-mono-tabular mt-0.5 truncate">
                            {pack.packageId}
                          </div>
                        </div>
                        <PackageCheck className="w-4 h-4 text-teal-600 shrink-0" />
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] text-slate-500">{pack.compatibleFormat}</span>
                        <button
                          type="button"
                          onClick={() => installAndApplyPlayStorePack(pack)}
                          className={`px-2 py-0.5 rounded-xl text-xs font-semibold ${
                            isActive
                              ? 'bg-teal-600 text-white'
                              : 'bg-slate-900 text-white hover:bg-slate-800'
                          }`}
                        >
                          {isActive ? 'Active' : 'Apply Pack'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {playStoreThemes.length > 0 && (
              <div>
                <div className="text-xs font-bold text-slate-800 mb-1.5">
                  Active &amp; Imported Play Store Themes
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {playStoreThemes.map((theme) => {
                    const isSelected = theme.id === state.activeThemeId;
                    return (
                      <div
                        key={theme.id}
                        onClick={() => {
                          onUpdateState((prev) => ({ ...prev, activeThemeId: theme.id }));
                          setImportedThemeId(theme.id);
                          setDraftName(theme.name);
                          flash(`Activated theme "${theme.name}"`);
                        }}
                        className={`cursor-pointer rounded-2xl border overflow-hidden transition-all ${
                          isSelected
                            ? 'border-teal-600 ring-2 ring-teal-500/25'
                            : 'border-teal-200/80 bg-white'
                        }`}
                      >
                        <div className="relative h-16 p-2 flex flex-col justify-end overflow-hidden">
                          <ThemeBackgroundLayer config={theme.defaultBackground} />
                          <div className="relative z-10 flex gap-1">
                            {['অ', 'ক', 'খ'].map((lbl) => (
                              <div
                                key={lbl}
                                className="flex-1 h-6 flex items-center justify-center text-[11px] font-semibold"
                                style={{
                                  backgroundColor: theme.keyStyle.backgroundColor,
                                  color: theme.keyStyle.textColor,
                                  borderRadius: `${Math.min(8, theme.keyStyle.cornerRadius)}px`,
                                }}
                              >
                                {lbl}
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="p-2 bg-white flex items-center justify-between text-xs font-bold text-slate-900">
                          <span className="truncate">{theme.name}</span>
                          <span className="text-[11px] font-semibold text-teal-700">
                            {isSelected ? 'Active' : 'Use'}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Theme Studio Modals */}
      <ThemeBackupDialog
        isOpen={isBackupDialogOpen}
        onClose={() => setIsBackupDialogOpen(false)}
        onConfirm={handleConfirmSafBackup}
        layouts={state.layouts}
        themeName={draftName.trim() || focusedTheme.name}
      />

      <ThemeImportDialog
        isOpen={isImportDialogOpen}
        onClose={() => {
          setIsImportDialogOpen(false);
          setPendingImportTheme(null);
        }}
        onConfirm={handleConfirmSafImport}
        layouts={state.layouts}
        importedTheme={pendingImportTheme!}
      />

      <ThemeSaveAsDialog
        isOpen={isSaveAsDialogOpen}
        onClose={() => setIsSaveAsDialogOpen(false)}
        onConfirm={handleConfirmSaveAs}
        layouts={state.layouts}
        initialName={draftName.trim() || focusedTheme.name}
      />

      <ThemeApplyDialog
        isOpen={isApplyDialogOpen}
        onClose={() => setIsApplyDialogOpen(false)}
        onConfirm={handleConfirmApply}
        layouts={state.layouts}
        theme={{ ...focusedTheme, name: draftName.trim() || focusedTheme.name }}
      />
    </div>
  );
};
