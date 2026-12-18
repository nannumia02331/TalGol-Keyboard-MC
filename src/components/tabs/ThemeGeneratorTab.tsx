import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpDown,
  Check,
  ChevronDown,
  ChevronUp,
  ClipboardCopy,
  ClipboardList,
  ClipboardPaste,
  Copy,
  CornerUpRight,
  Delete,
  Download,
  Droplets,
  Edit3,
  Film,
  Globe,
  Grid,
  Image as ImageIcon,
  Keyboard as KeyboardIcon,
  Layers,
  Mic,
  MoveHorizontal,
  Palette,
  Play,
  Plus,
  RotateCcw,
  Save,
  Settings,
  Sliders,
  Smile,
  Sparkles,
  Star,
  Type,
  Upload,
  Wand2,
  Wrench,
} from 'lucide-react';
import {
  BackdropPatternType,
  BackgroundAnimationStyle,
  BackgroundMediaType,
  BuiltInSoundProfile,
  KeyboardKey,
  KeyboardTheme,
  KeyboardTopShape,
  KeyShapeType,
  KeyVisualStyle,
  LiveWallpaperPreset,
  SuggestionIconStyle,
  TalGolState,
  ToolbarOutlineStyle,
} from '../../types/keyboard';
import {
  requestNativeSafExport,
  requestNativeSafImport,
  saveNativeBackupFile,
} from '../../utils/androidBridge';
import { parseCustomCss } from '../../utils/cssParser';
import {
  BUILT_IN_KEY_FONT_OPTIONS,
  parseFontUploadFiles,
  registerAndInjectCustomFonts,
  resolveKeyFontFamily,
} from '../../utils/fontManager';
import { getKeyShapeStylePatch, KEY_SHAPE_OPTIONS } from '../../utils/keyShapes';
import { resolveLayoutTypeOption } from '../../utils/layoutStudioLogic';
import { parseExternalPlayStoreTheme } from '../../utils/playStoreThemeBridge';
import { BUILTIN_SOUND_PROFILES, playBuiltInSound } from '../../utils/soundEngine';
import { downloadJsonFile, fileToDataUrl } from '../../utils/storage';
import { importThemesWithScope } from '../../utils/themeLayoutTargeting';
import {
  applyAlphaToColor,
  applyGeneratorTargetKeyStylePatch,
  applyIconStyleToTheme,
  buildHarmonizedKeyPatch,
  clearAllGeneratorPerKeyOverrides,
  commitGeneratorDraftApply,
  commitGeneratorDraftSaveAs,
  createDefaultGeneratorDraft,
  extractColorAndAlpha,
  GENERATOR_ANIMATION_OPTIONS,
  GENERATOR_BG_PRESETS,
  GENERATOR_KEY_COLORS,
  GENERATOR_KS_COLORS,
  GENERATOR_LOTTIE_PRESETS,
  GENERATOR_TEXT_COLORS,
  GENERATOR_TS_COLORS,
  GeneratorKeySelectionMode,
  GeneratorShapeMode,
  normalizeHex,
  replaceColorRgbPreservingAlpha,
  resetSelectedGeneratorKeys,
  resolveGeneratorTargetKeyStyle,
  ThemeGeneratorDraft,
} from '../../utils/themeGenerator';
import { KeyPressBurstOverlay } from '../KeyPressBurstOverlay';
import { ThemeBackgroundLayer } from '../ThemeBackgroundLayer';
import {
  ThemeApplyDialog,
  ThemeBackupDialog,
  ThemeImportDialog,
  ThemeSaveAsDialog,
} from '../ThemeLayoutSelectionDialogs';
import { CompactKeyboardPreviewModal } from './CompactKeyboardPreviewModal';
import { KeyShapeThumbnail } from './KeyShapeAndPopupSection';

interface ThemeGeneratorTabProps {
  state: TalGolState;
  activePreviewLayoutId: string;
  onSelectPreviewLayout: (layoutId: string) => void;
  onUpdateState: (updater: (prev: TalGolState) => TalGolState) => void;
  onBackHome: () => void;
}

type GeneratorSubTab = 'keys' | 'background' | 'toolbar' | 'font' | 'effects';

const SUB_TABS: Array<{
  id: GeneratorSubTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'keys', label: 'Keys', icon: KeyboardIcon },
  { id: 'background', label: 'Background', icon: ImageIcon },
  { id: 'toolbar', label: 'Toolbar', icon: Wrench },
  { id: 'font', label: 'Font', icon: Type },
  { id: 'effects', label: 'Effects', icon: Sparkles },
];

const TOP_SHAPE_CHOICES: Array<{ id: KeyboardTopShape; label: string }> = [
  { id: 'rounded', label: 'Rounded Glass' },
  { id: 'single_dewdrop_bar', label: 'Single Dewdrop' },
  { id: 'dual_toolbar_bar', label: 'Dual Toolbar' },
  { id: 'crown_arch', label: 'Crown Arch' },
  { id: 'floating_ribbon', label: 'Floating Ribbon' },
];

const OUTLINE_STYLE_CHOICES: Array<{ id: ToolbarOutlineStyle; label: string }> = [
  { id: 'aurora_silk', label: 'Aurora Silk' },
  { id: 'cosmic_nebula_rim', label: 'Cosmic Nebula' },
  { id: 'rainbow_prism_flow', label: 'Rainbow Prism' },
  { id: 'electric_lightning', label: 'Electric Glow' },
  { id: 'starlight_meteors', label: 'Starlight Meteors' },
];

const ICON_STYLE_CHOICES: Array<{ id: SuggestionIconStyle; label: string }> = [
  { id: 'duotone', label: 'Duotone' },
  { id: 'dewdrop_glass', label: 'Dewdrop Glass' },
  { id: 'outline', label: 'Crisp Outline' },
  { id: 'minimal', label: 'Minimal' },
  { id: 'classic', label: 'Classic' },
];

const BACKGROUND_MEDIA_MODES: Array<{ id: BackgroundMediaType; label: string }> = [
  { id: 'gradient', label: 'Gradient' },
  { id: 'solid', label: 'Solid' },
  { id: 'image', label: 'Photo' },
  { id: 'gif', label: 'GIF' },
  { id: 'video', label: 'Video' },
  { id: 'animation', label: 'Animation' },
  { id: 'lottie', label: 'Lottie File' },
  { id: 'live_wallpaper', label: 'Live Wallpaper' },
];

const LIVE_WALLPAPER_CHOICES: Array<{ id: LiveWallpaperPreset; label: string }> = [
  { id: 'aurora_waves', label: 'Aurora Waves' },
  { id: 'floating_bokeh', label: 'Floating Bokeh' },
  { id: 'matrix_rain', label: 'Bangla Matrix Rain' },
  { id: 'starfield', label: 'Starfield Drift' },
  { id: 'ripple_grid', label: 'Ripple Dot Grid' },
  { id: 'cosmic_nebula', label: 'Cosmic Nebula' },
  { id: 'neon_rain', label: 'Neon Cyber Rain' },
  { id: 'sakura_drift', label: 'Sakura Petals Drift' },
];

const BACKGROUND_ANIMATION_CHOICES: Array<{
  id: BackgroundAnimationStyle;
  label: string;
  swatch: string;
}> = [
  { id: 'aurora', label: 'Aurora Silk', swatch: 'linear-gradient(120deg, #06B6D4, #7C3AED, #EC4899)' },
  { id: 'pulse', label: 'Soft Pulse', swatch: 'linear-gradient(120deg, #2563EB, #38BDF8, #4F46E5)' },
  { id: 'shimmer', label: 'Prism Shimmer', swatch: 'linear-gradient(120deg, #0EA5E9, #22D3EE, #A855F7)' },
  { id: 'nebula_spin', label: 'Nebula Vortex', swatch: 'conic-gradient(from 45deg, #06B6D4, #7C3AED, #EC4899, #06B6D4)' },
  { id: 'cyber_wave', label: 'Cyber Wave', swatch: 'linear-gradient(90deg, #0F172A, #0EA5E9, #EC4899, #0F172A)' },
  { id: 'prism_flow', label: 'Rainbow Prism', swatch: 'linear-gradient(120deg, #F43F5E, #F59E0B, #10B981, #3B82F6, #A855F7)' },
  { id: 'starlight_drift', label: 'Starlight Drift', swatch: 'radial-gradient(circle at 30% 40%, #38BDF8, #1E1B4B, #090D16)' },
  { id: 'liquid_neon', label: 'Liquid Neon', swatch: 'linear-gradient(135deg, #10B981, #06B6D4, #EC4899)' },
  { id: 'sunset_glow', label: 'Sunset Horizon', swatch: 'linear-gradient(120deg, #F97316, #EC4899, #7C3AED)' },
];

const BACKDROP_PATTERN_CHOICES: Array<{ id: BackdropPatternType; label: string }> = [
  { id: 'none', label: 'None (Clean Color / Gradient)' },
  { id: 'snowflakes', label: 'Falling Snowflakes' },
  { id: 'polka_pink', label: 'Pastel Polka Dots' },
  { id: 'starlight', label: 'Twinkle Starlight' },
  { id: 'fireflies', label: 'Forest Fireflies' },
  { id: 'lucky_coins', label: 'Lucky Gold Coins' },
  { id: 'tropical_beach', label: 'Tropical Beach Horizon' },
  { id: 'cyber_grid', label: 'Synthwave Neon Grid' },
  { id: 'daisy_meadow', label: 'Daisy Flower Garden' },
  { id: 'plaid_red', label: 'Buffalo Plaid Flannel' },
  { id: 'omnom_green', label: 'Playful Lime Monster' },
  { id: 'scrapbook_pastel', label: 'Pastel K-Pop Scrapbook' },
  { id: 'petal_hearts', label: 'Rose Petals & Hearts' },
  { id: 'nature_crystal_dew', label: 'Crystal Dewdrop Nature' },
];

function SliderStepperRow({
  id,
  label,
  value,
  min,
  max,
  step = 1,
  unit,
  icon,
  onChange,
}: {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit: string;
  icon: React.ReactNode;
  onChange: (nextVal: number) => void;
}) {
  const clamp = (n: number) => Math.max(min, Math.min(max, n));
  const pct = max > min ? ((value - min) / (max - min)) * 100 : 0;

  return (
    <div className="grid grid-cols-[126px_22px_1fr_84px] sm:grid-cols-[148px_24px_1fr_92px] items-center gap-2">
      <label
        htmlFor={id}
        className="text-xs sm:text-[13px] font-semibold text-slate-100 whitespace-nowrap truncate"
      >
        {label} :
      </label>

      <span className="flex items-center justify-center text-sky-300" aria-hidden="true">
        {icon}
      </span>

      <div className="relative flex items-center">
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(clamp(Number(e.target.value)))}
          style={{
            background: `linear-gradient(to right, #38BDF8 0%, #38BDF8 ${pct}%, rgba(71, 85, 105, 0.7) ${pct}%, rgba(71, 85, 105, 0.7) 100%)`,
          }}
          className="w-full h-2 rounded-full appearance-none cursor-pointer accent-white"
        />
      </div>

      <div className="flex items-center justify-between bg-[#11193D] border border-indigo-400/40 rounded-lg px-2 py-1 shadow-inner">
        <span className="text-[11px] sm:text-xs font-bold font-mono-tabular text-white whitespace-nowrap">
          {value}
          {unit}
        </span>
        <div className="flex flex-col leading-none ml-1">
          <button
            type="button"
            onClick={() => onChange(clamp(value + step))}
            aria-label={`Increase ${label}`}
            className="text-[9px] text-slate-300 hover:text-sky-300 px-0.5 leading-none"
          >
            ▲
          </button>
          <button
            type="button"
            onClick={() => onChange(clamp(value - step))}
            aria-label={`Decrease ${label}`}
            className="text-[9px] text-slate-300 hover:text-sky-300 px-0.5 leading-none"
          >
            ▼
          </button>
        </div>
      </div>
    </div>
  );
}

function sanitizeSlug(raw: string, fallback: string): string {
  const cleaned = raw
    .trim()
    .replace(/[\\/:*?"<>|\s]+/g, '_')
    .replace(/^_+|_+$/g, '');
  return cleaned || fallback;
}

export const ThemeGeneratorTab: React.FC<ThemeGeneratorTabProps> = ({
  state,
  activePreviewLayoutId,
  onSelectPreviewLayout,
  onUpdateState,
  onBackHome,
}) => {
  const [draft, setDraft] = useState<ThemeGeneratorDraft>(() => createDefaultGeneratorDraft());
  const [activeSubTab, setActiveSubTab] = useState<GeneratorSubTab>('keys');
  const [selectionMode, setSelectionMode] = useState<GeneratorKeySelectionMode>('all');
  const [selectedKeyIds, setSelectedKeyIds] = useState<string[]>([]);
  const [copiedKeyStyle, setCopiedKeyStyle] = useState<Partial<KeyVisualStyle> | null>(null);

  const [tappedKeyId, setTappedKeyId] = useState<string | null>(null);
  const [burstNonce, setBurstNonce] = useState(0);
  const [demoAnimNonce, setDemoAnimNonce] = useState(0);
  const [lastTypedChar, setLastTypedChar] = useState<string | null>(null);
  const [previewModalOpen, setPreviewModalOpen] = useState(false);
  const [saveDialogOpen, setSaveDialogOpen] = useState(false);
  const [applyDialogOpen, setApplyDialogOpen] = useState(false);
  const [backupDialogOpen, setBackupDialogOpen] = useState(false);
  const [importDialogOpen, setImportDialogOpen] = useState(false);
  const [pendingImportTheme, setPendingImportTheme] = useState<KeyboardTheme | null>(null);
  const [isEditingTheme, setIsEditingTheme] = useState(true);
  const [isImportedTheme, setIsImportedTheme] = useState(false);
  const [activeThemeSelectorOpen, setActiveThemeSelectorOpen] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [previewApplied, setPreviewApplied] = useState(false);
  const [showOpacityShadow, setShowOpacityShadow] = useState(false);
  const [showPropertySlider, setShowPropertySlider] = useState(false);

  const bgUploadInputRef = useRef<HTMLInputElement | null>(null);
  const fontUploadInputRef = useRef<HTMLInputElement | null>(null);
  const importThemeInputRef = useRef<HTMLInputElement | null>(null);
  const workspaceRef = useRef<HTMLDivElement | null>(null);

  const showStatus = (msg: string) => {
    setStatusMessage(msg);
    window.setTimeout(() => {
      setStatusMessage((cur) => (cur === msg ? null : cur));
    }, 3200);
  };

  const activeLayout = useMemo(() => {
    return (
      state.layouts.find((l) => l.id === activePreviewLayoutId) ||
      state.layouts.find((l) => l.id === state.settings.defaultLayouts.main) ||
      state.layouts[0]
    );
  }, [state.layouts, activePreviewLayoutId, state.settings.defaultLayouts.main]);

  const resolvedActiveThemeId =
    state.settings.layoutThemeMap?.[activeLayout.id] ||
    activeLayout.themeId ||
    state.activeThemeId;

  const activeStateTheme = useMemo(() => {
    return (
      state.themes.find((t) => t.id === resolvedActiveThemeId) ||
      state.themes.find((t) => t.id === state.activeThemeId) ||
      state.themes[0]
    );
  }, [state.themes, resolvedActiveThemeId, state.activeThemeId]);

  const isActiveThemeSelected = !isImportedTheme && draft.theme.id === activeStateTheme.id;

  const loadThemeIntoGenerator = (themeItem: KeyboardTheme) => {
    const clonedTheme: KeyboardTheme = JSON.parse(JSON.stringify(themeItem)) as KeyboardTheme;
    setDraft((prev) => ({
      ...prev,
      theme: clonedTheme,
      topShape: clonedTheme.recommendedTopShape ?? prev.topShape,
      fontSizePx: clonedTheme.keyStyle.fontSize ?? prev.fontSizePx,
      keyMarginLeftPx: clonedTheme.keyStyle.marginLeftPx ?? prev.keyMarginLeftPx,
      keyMarginRightPx: clonedTheme.keyStyle.marginRightPx ?? prev.keyMarginRightPx,
    }));
    setIsImportedTheme(false);
    setPreviewApplied(false);
  };

  const allLayoutKeys = useMemo(
    () => activeLayout.rows.flatMap((r) => r.keys),
    [activeLayout]
  );

  const effectiveSelectedKeyIds = useMemo(() => {
    if (selectedKeyIds.length > 0) return selectedKeyIds;
    const firstKey = allLayoutKeys[0]?.id;
    return firstKey ? [firstKey] : [];
  }, [selectedKeyIds, allLayoutKeys]);

  const resolvedTargetKeyStyle = useMemo(
    () =>
      resolveGeneratorTargetKeyStyle(
        draft.theme,
        selectionMode,
        effectiveSelectedKeyIds
      ),
    [draft.theme, selectionMode, effectiveSelectedKeyIds]
  );

  const activeAnimOption = useMemo(() => {
    return (
      GENERATOR_ANIMATION_OPTIONS.find((opt) => opt.id === draft.animationId) ||
      GENERATOR_ANIMATION_OPTIONS[0]
    );
  }, [draft.animationId]);

  const resolvedFontFamily = useMemo(
    () => resolveKeyFontFamily(draft.theme.keyStyle, state.customFonts ?? []),
    [draft.theme.keyStyle, state.customFonts]
  );

  const updateTheme = (updater: (t: KeyboardTheme) => KeyboardTheme) => {
    setPreviewApplied(false);
    setDraft((prev) => ({
      ...prev,
      theme: updater(prev.theme),
    }));
  };

  const updateTargetKeyStyle = (patch: Partial<KeyVisualStyle>) => {
    updateTheme((t) =>
      applyGeneratorTargetKeyStylePatch(
        t,
        selectionMode,
        effectiveSelectedKeyIds,
        allLayoutKeys,
        patch
      )
    );
  };

  const handleSelectShapeOption = (shape: KeyShapeType, recommendedRadius: number) => {
    const mappedMode: GeneratorShapeMode =
      shape === 'rectangle' || shape === 'pixel_3d'
        ? 'square'
        : shape === 'wave_arch' || shape === 'squircle_pro'
        ? 'arch'
        : 'rounded';
    setPreviewApplied(false);
    setDraft((prev) => ({
      ...prev,
      shapeMode: mappedMode,
      theme: {
        ...prev.theme,
        keyShape: shape,
        keyStyle: {
          ...prev.theme.keyStyle,
          cornerRadius: recommendedRadius,
        },
      },
    }));
  };

  const handleSelectKeyColor = (rawHex: string) => {
    const { specialKeyBgColor, ...keyPatch } = buildHarmonizedKeyPatch(
      rawHex,
      resolvedTargetKeyStyle.backgroundColor,
      resolvedTargetKeyStyle.shadowColor
    );
    if (selectionMode === 'all') {
      updateTheme((t) => ({
        ...t,
        specialKeyBgColor,
        keyStyle: {
          ...t.keyStyle,
          ...keyPatch,
        },
      }));
      return;
    }
    updateTargetKeyStyle(keyPatch);
  };

  const handleSelectTextColor = (rawHex: string) => {
    const nextTextColor = replaceColorRgbPreservingAlpha(
      resolvedTargetKeyStyle.textColor,
      rawHex,
      '#FFFFFF'
    );
    if (selectionMode === 'all') {
      updateTheme((t) => ({
        ...t,
        specialKeyTextColor: nextTextColor,
        keyStyle: {
          ...t.keyStyle,
          textColor: nextTextColor,
        },
      }));
      return;
    }
    updateTargetKeyStyle({ textColor: nextTextColor });
  };

  const handleSelectKsColor = (rawHex: string) => {
    const nextShadowColor = replaceColorRgbPreservingAlpha(
      resolvedTargetKeyStyle.shadowColor,
      rawHex,
      '#1D63FF'
    );
    updateTargetKeyStyle({ shadowColor: nextShadowColor });
  };

  const handleSelectTsColor = (rawHex: string) => {
    const nextTextShadowColor = replaceColorRgbPreservingAlpha(
      resolvedTargetKeyStyle.textShadowColor,
      rawHex,
      '#0F172A'
    );
    updateTargetKeyStyle({ textShadowColor: nextTextShadowColor });
  };

  const handleSelectionModeChange = (mode: GeneratorKeySelectionMode) => {
    setSelectionMode(mode);
    if ((mode === 'single' || mode === 'multi') && selectedKeyIds.length === 0) {
      const firstId = allLayoutKeys[0]?.id;
      if (firstId) setSelectedKeyIds([firstId]);
    }
  };

  const handleCopyKeyStyle = () => {
    const primaryId = effectiveSelectedKeyIds[0];
    const primaryKey = allLayoutKeys.find((k) => k.id === primaryId);
    const copied: Partial<KeyVisualStyle> = {
      ...(selectionMode === 'single' || selectionMode === 'multi'
        ? draft.theme.perKeyStyles?.[primaryId] ?? resolvedTargetKeyStyle
        : resolvedTargetKeyStyle),
    };
    setCopiedKeyStyle(copied);
    showStatus(
      selectionMode === 'all'
        ? 'Copied global key style.'
        : `Copied key style from "${primaryKey?.label || 'Key'}".`
    );
  };

  const handlePasteKeyStyle = () => {
    if (!copiedKeyStyle) {
      showStatus('Click "Copy Key Style" on a key first.');
      return;
    }
    updateTargetKeyStyle(copiedKeyStyle);
    showStatus(
      selectionMode === 'all'
        ? 'Pasted style to all keys.'
        : selectionMode === 'special'
        ? 'Pasted style to special keys.'
        : `Pasted style to ${effectiveSelectedKeyIds.length} selected key(s).`
    );
  };

  const handleResetSelectedKey = () => {
    if (selectionMode === 'all') {
      updateTheme((t) => clearAllGeneratorPerKeyOverrides(t));
      showStatus('Cleared all per-key overrides.');
      return;
    }
    updateTheme((t) =>
      resetSelectedGeneratorKeys(t, selectionMode, effectiveSelectedKeyIds, allLayoutKeys)
    );
    showStatus('Reset selected key(s) back to global style.');
  };

  const handleSelectAnimation = (animId: string) => {
    const opt =
      GENERATOR_ANIMATION_OPTIONS.find((o) => o.id === animId) ||
      GENERATOR_ANIMATION_OPTIONS[0];
    setPreviewApplied(false);
    setDraft((prev) => ({
      ...prev,
      animationId: opt.id,
      pressAnimation: opt.pressAnimation,
      pressEffect: opt.pressEffect,
    }));
    setDemoAnimNonce((n) => n + 1);
  };

  const triggerPreviewKeyTap = (key: KeyboardKey) => {
    if (selectionMode === 'single') {
      setSelectedKeyIds([key.id]);
    } else if (selectionMode === 'multi') {
      setSelectedKeyIds((prev) =>
        prev.includes(key.id)
          ? prev.length > 1
            ? prev.filter((id) => id !== key.id)
            : prev
          : [...prev, key.id]
      );
    }

    setTappedKeyId(key.id);
    setBurstNonce((n) => n + 1);
    if (state.sound.enabled) {
      playBuiltInSound(draft.soundProfile, state.sound.volume);
    }

    window.setTimeout(() => {
      setTappedKeyId((cur) => (cur === key.id ? null : cur));
    }, 200);

    if (key.role === 'lang') {
      const enLayout = state.layouts.find((l) => l.id === state.settings.defaultLayouts.english);
      const bnLayout = state.layouts.find((l) => l.id === state.settings.defaultLayouts.main);
      if (activeLayout.id === bnLayout?.id && enLayout) {
        onSelectPreviewLayout(enLayout.id);
      } else if (bnLayout) {
        onSelectPreviewLayout(bnLayout.id);
      }
      return;
    }

    const out = key.singlePress || key.label;
    if (out && key.role === 'char') {
      setLastTypedChar(out);
      window.setTimeout(() => {
        setLastTypedChar((cur) => (cur === out ? null : cur));
      }, 420);
    }
  };

  const handleBackgroundFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const lowerName = file.name.toLowerCase();
    try {
      if (
        lowerName.endsWith('.json') ||
        file.type === 'application/json'
      ) {
        const text = await file.text();
        JSON.parse(text);
        updateTheme((t) => ({
          ...t,
          defaultBackground: {
            ...t.defaultBackground,
            type: 'lottie',
            lottieJson: text,
            lottieName: file.name,
            overlayOpacity: t.defaultBackground.overlayOpacity ?? 0.25,
          },
        }));
        showStatus(`Lottie animation "${file.name}" loaded.`);
        return;
      }

      const dataUrl = await fileToDataUrl(file);
      const isVideo =
        file.type.startsWith('video/') ||
        lowerName.endsWith('.mp4') ||
        lowerName.endsWith('.webm') ||
        lowerName.endsWith('.mov');
      const isGif = file.type === 'image/gif' || lowerName.endsWith('.gif');

      updateTheme((t) => ({
        ...t,
        defaultBackground: {
          ...t.defaultBackground,
          type: isVideo ? 'video' : isGif ? 'gif' : 'image',
          mediaUrl: dataUrl,
          overlayOpacity: t.defaultBackground.overlayOpacity ?? 0.25,
        },
      }));
      showStatus(
        isVideo
          ? `Background video "${file.name}" loaded.`
          : isGif
          ? `Animated GIF "${file.name}" loaded.`
          : `Background photo "${file.name}" loaded.`
      );
    } catch {
      showStatus('Could not load background media file.');
    }
  };

  const handleFontFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    try {
      const imported = await parseFontUploadFiles(files);
      e.target.value = '';
      if (imported.length === 0) {
        showStatus('Please choose a valid .ttf, .otf, .woff, or .zip font file.');
        return;
      }
      const nextFonts = [...(state.customFonts ?? []), ...imported];
      await registerAndInjectCustomFonts(nextFonts);
      onUpdateState((prev) => ({
        ...prev,
        customFonts: [...(prev.customFonts ?? []), ...imported],
      }));
      const primary = imported[0];
      updateTargetKeyStyle({
        customFontId: primary.id,
        customFontName: primary.name,
        fontFamily: undefined,
      });
      showStatus(`Font "${primary.name}" loaded and applied to preview.`);
    } catch {
      showStatus('Failed to load custom font.');
    }
  };

  const buildPreparedTheme = (overrideId?: string): KeyboardTheme => ({
    ...draft.theme,
    id: overrideId ?? draft.theme.id,
    source: 'custom',
    recommendedTopShape: draft.topShape,
    keyStyle: {
      ...draft.theme.keyStyle,
      fontSize: draft.fontSizePx,
      marginLeftPx: draft.keyMarginLeftPx,
      marginRightPx: draft.keyMarginRightPx,
    },
  });

  const handleReset = () => {
    setDraft(createDefaultGeneratorDraft());
    setSelectionMode('all');
    setSelectedKeyIds([]);
    setCopiedKeyStyle(null);
    setActiveSubTab('keys');
    setIsEditingTheme(true);
    setIsImportedTheme(false);
    setPreviewApplied(false);
    setShowOpacityShadow(false);
    setShowPropertySlider(false);
    setDemoAnimNonce((n) => n + 1);
    showStatus('Theme Generator reset to cosmic studio defaults.');
  };

  const handleStudioEditAction = () => {
    setIsEditingTheme(true);
    workspaceRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    showStatus(`Editing theme "${draft.theme.name || 'Custom Theme'}"`);
  };

  const handleStudioSaveAction = () => {
    const cleanName = draft.theme.name.trim() || 'Cosmic Studio Theme';
    const nextId =
      draft.theme.id && draft.theme.id !== 'theme-generator-draft'
        ? draft.theme.id
        : `theme-generated-${Date.now()}`;
    const prepared: KeyboardTheme = {
      ...buildPreparedTheme(nextId),
      name: cleanName,
    };

    onUpdateState((prev) => {
      const exists = prev.themes.some((t) => t.id === prepared.id);
      return {
        ...prev,
        themes: exists
          ? prev.themes.map((t) => (t.id === prepared.id ? prepared : t))
          : [...prev.themes, prepared],
      };
    });
    setDraft((prev) => ({
      ...prev,
      theme: prepared,
    }));
    setPreviewApplied(true);
    showStatus(`"${cleanName}" থিমটি ওভাররাইট ও সংরক্ষণ করা হয়েছে`);
  };

  const resolvedBackupFolderPath = 'backup/theme';

  const handleConfirmSafBackup = async (
    scope: 'all' | 'single',
    selectedLayoutIds: string[]
  ) => {
    const cleanName = draft.theme.name.trim() || 'Cosmic Studio Theme';
    const fileBase = sanitizeSlug(cleanName, 'talgol_theme');
    const finalFileName = fileBase.toLowerCase().endsWith('.json') ? fileBase : `${fileBase}.json`;
    const selectedLayoutNames =
      scope === 'single'
        ? state.layouts.filter((l) => selectedLayoutIds.includes(l.id)).map((l) => l.name)
        : [];
    const toExport: KeyboardTheme & { applicableLayoutNames?: string[] } = {
      ...buildPreparedTheme(),
      name: cleanName,
      applicableLayouts: scope === 'single' ? selectedLayoutIds : [],
      applicableLayoutNames: selectedLayoutNames,
    };

    const nativeSaf = requestNativeSafExport({
      fileName: finalFileName,
      folderHint: resolvedBackupFolderPath,
      data: toExport,
    });
    if (nativeSaf) {
      const res = await nativeSaf;
      if (res.ok) {
        showStatus(`SAF ব্যাকআপ সম্পন্ন: ${res.name || finalFileName}`);
      } else if (!res.cancelled) {
        const directRes = saveNativeBackupFile(resolvedBackupFolderPath, finalFileName, toExport);
        if (directRes?.ok) {
          showStatus(`সেভ হয়েছে: ${directRes.path || finalFileName}`);
        } else {
          showStatus(res.error || 'SAF ব্যাকআপ ব্যর্থ হয়েছে');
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
        showStatus(`সংরক্ষিত হয়েছে: ${handle.name} (TalGol/${resolvedBackupFolderPath})`);
        return;
      } catch (err) {
        if ((err as Error)?.name === 'AbortError') return;
      }
    }

    downloadJsonFile(toExport, finalFileName);
    showStatus(`Exported ${finalFileName} (TalGol/${resolvedBackupFolderPath})`);
  };

  const applyImportedThemeText = (text: string, fileName: string) => {
    const parsed = parseExternalPlayStoreTheme(text, fileName);
    if (!parsed) {
      showStatus('Invalid theme JSON/XML file');
      return;
    }
    const imported: KeyboardTheme = {
      ...parsed,
      id: `theme-import-${Date.now()}`,
      source: 'custom',
    };
    setPendingImportTheme(imported);
    setImportDialogOpen(true);
  };

  const handleSafImport = async () => {
    const nativeSaf = requestNativeSafImport();
    if (nativeSaf) {
      const res = await nativeSaf;
      if (res.ok && res.content) {
        applyImportedThemeText(res.content, res.name || 'imported_theme.json');
      } else if (!res.cancelled) {
        showStatus(res.error || 'SAF ইম্পোর্ট ব্যর্থ হয়েছে');
      }
      return;
    }
    importThemeInputRef.current?.click();
  };

  const handleImportThemeFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      applyImportedThemeText(text, file.name);
    } catch {
      showStatus('Could not parse theme file');
    } finally {
      e.target.value = '';
    }
  };

  const handleConfirmSafImport = (scope: 'all' | 'single', selectedLayoutIds: string[]) => {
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
    const imported = pendingImportTheme;
    setDraft((prev) => ({
      ...prev,
      theme: imported,
      topShape: imported.recommendedTopShape ?? prev.topShape,
      fontSizePx: imported.keyStyle.fontSize ?? prev.fontSizePx,
      keyMarginLeftPx: imported.keyStyle.marginLeftPx ?? prev.keyMarginLeftPx,
      keyMarginRightPx: imported.keyStyle.marginRightPx ?? prev.keyMarginRightPx,
    }));
    setIsImportedTheme(true);
    setIsEditingTheme(false);
    setPreviewApplied(true);
    setPendingImportTheme(null);
    showStatus(`থিম "${imported.name}" সফলভাবে ইম্পোর্ট ও যুক্ত হয়েছে`);
  };

  const handleConfirmSaveAs = (
    newName: string,
    scope: 'all' | 'single',
    selectedLayoutIds: string[]
  ) => {
    let createdName = newName;
    onUpdateState((prev) => {
      const res = commitGeneratorDraftSaveAs(prev, draft, newName, scope, selectedLayoutIds);
      createdName = res.createdTheme.name;
      setDraft((d) => ({ ...d, theme: res.createdTheme }));
      return res.nextState;
    });
    setPreviewApplied(true);
    showStatus(
      scope === 'all'
        ? `Saved "${createdName}" to Themes and applied to all layouts.`
        : `Saved "${createdName}" for ${selectedLayoutIds.length} selected layout(s).`
    );
  };

  const handleConfirmApply = (scope: 'all' | 'single', selectedLayoutIds: string[]) => {
    onUpdateState((prev) => {
      const res = commitGeneratorDraftApply(prev, draft, scope, selectedLayoutIds);
      setDraft((d) => ({ ...d, theme: res.appliedTheme }));
      return res.nextState;
    });
    setPreviewApplied(true);
    showStatus(
      scope === 'all'
        ? 'Generated theme, key sizes & animation applied to all layouts.'
        : `Generated theme applied to ${selectedLayoutIds.length} selected layout(s).`
    );
  };

  // Extracted RGBA color + opacity metrics for current target (All Keys / Special / Single / Multi)
  const keyColorParsed = extractColorAndAlpha(resolvedTargetKeyStyle.backgroundColor, '#1D63FF');
  const textColorParsed = extractColorAndAlpha(resolvedTargetKeyStyle.textColor, '#FFFFFF');
  const ksColorParsed = extractColorAndAlpha(resolvedTargetKeyStyle.shadowColor, '#1D63FF');
  const tsColorParsed = extractColorAndAlpha(resolvedTargetKeyStyle.textShadowColor, '#0F172A');

  const keyOpacityPct = Math.round(keyColorParsed.alpha01 * 100);
  const textOpacityPct = Math.round(textColorParsed.alpha01 * 100);
  const ksOpacityPct = Math.round(ksColorParsed.alpha01 * 100);
  const tsOpacityPct = Math.round(tsColorParsed.alpha01 * 100);

  const customPerKeyCount = Object.keys(draft.theme.perKeyStyles ?? {}).length;
  const activeKeyShape: KeyShapeType = draft.theme.keyShape ?? 'standard';
  const targetCornerRadius = resolvedTargetKeyStyle.cornerRadius ?? 9;
  const targetFontSize =
    selectionMode === 'all' ? draft.fontSizePx : resolvedTargetKeyStyle.fontSize ?? draft.fontSizePx;
  const targetMarginLeft =
    selectionMode === 'all'
      ? draft.keyMarginLeftPx
      : resolvedTargetKeyStyle.marginLeftPx ?? draft.keyMarginLeftPx;
  const targetMarginRight =
    selectionMode === 'all'
      ? draft.keyMarginRightPx
      : resolvedTargetKeyStyle.marginRightPx ?? draft.keyMarginRightPx;
  const targetKeyHeightPct =
    selectionMode === 'all' || !resolvedTargetKeyStyle.heightOverride
      ? draft.heightPercent
      : Math.max(75, Math.min(140, Math.round((resolvedTargetKeyStyle.heightOverride / 48) * 100)));

  const targetSummaryLabel = useMemo(() => {
    if (selectionMode === 'all') return 'All Keys';
    if (selectionMode === 'special') return 'Special Keys';
    if (selectionMode === 'single') {
      const k = allLayoutKeys.find((item) => item.id === effectiveSelectedKeyIds[0]);
      return `Single: "${k?.label || 'Key'}"`;
    }
    return `Multi: ${effectiveSelectedKeyIds.length} Key(s)`;
  }, [selectionMode, allLayoutKeys, effectiveSelectedKeyIds]);

  const bgPreviewStyle: React.CSSProperties = useMemo(() => {
    const bg = draft.theme.defaultBackground;
    if (bg.type === 'solid') return { backgroundColor: bg.solidColor };
    if (bg.type === 'image' || bg.type === 'gif') {
      return bg.mediaUrl
        ? {
            backgroundImage: `url("${bg.mediaUrl}")`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }
        : { backgroundColor: bg.solidColor };
    }
    return {
      background: `linear-gradient(${bg.gradientAngle}deg, ${bg.gradientFrom}, ${bg.gradientTo})`,
    };
  }, [draft.theme.defaultBackground]);

  return (
    <div
      data-testid="theme-generator-studio"
      className="rounded-3xl bg-gradient-to-b from-[#17235E] via-[#10183E] to-[#090E26] text-white border border-indigo-400/35 shadow-[0_24px_60px_rgba(15,23,42,0.48)] overflow-hidden"
    >
      {/* Top Cosmic Studio Header */}
      <div className="px-2.5 sm:px-4 py-2.5 bg-gradient-to-r from-[#1A2B72]/95 via-[#15235F]/95 to-[#1E2F7A]/95 border-b border-indigo-300/25 flex items-center justify-between gap-1.5 sm:gap-2">
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
          <button
            type="button"
            onClick={onBackHome}
            aria-label="Back to Home"
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-b from-blue-500 to-indigo-700 border border-sky-300/60 flex items-center justify-center shadow-[0_3px_10px_rgba(37,99,235,0.45)] hover:brightness-110 active:scale-95 transition-all shrink-0"
          >
            <ArrowLeft className="w-4 h-4 text-white" />
          </button>

          <div className="flex items-center gap-1.5 shrink-0">
            <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-gradient-to-br from-fuchsia-500 via-indigo-600 to-emerald-400 border border-white/50 flex items-center justify-center shadow-md font-black italic text-sm sm:text-base text-white">
              T
            </span>
            <div className="hidden sm:flex flex-col leading-tight">
              <span className="text-xs font-extrabold text-white tracking-tight">TalGol</span>
              <span className="text-[10px] font-medium text-sky-200">Keyboard</span>
            </div>
          </div>

          <span className="hidden sm:inline-block h-6 w-px bg-indigo-300/25 mx-0.5 shrink-0" aria-hidden="true" />

          <div className="flex items-center gap-1.5 min-w-0">
            <span className="hidden sm:flex w-7 h-7 rounded-lg bg-indigo-500/30 border border-indigo-300/35 items-center justify-center shrink-0">
              <Palette className="w-4 h-4 text-amber-300" />
            </span>
            <div className="min-w-0 leading-tight">
              <h1 className="text-xs sm:text-sm font-extrabold text-white whitespace-nowrap">
                Theme Generator
              </h1>
              <span className="text-[10px] sm:text-xs font-bold text-amber-300 block whitespace-nowrap">
                Theme Editing Studio
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setSaveDialogOpen(true)}
            aria-label="Save theme"
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-b from-blue-500 to-blue-700 border border-sky-300/55 flex items-center justify-center shadow-md hover:brightness-110 active:scale-95 transition-all"
          >
            <Save className="w-4 h-4 text-white" />
          </button>

          <button
            type="button"
            onClick={() => setPreviewModalOpen(true)}
            className="min-h-[26px] sm:min-h-[28px] px-1.5 sm:px-2 rounded-full bg-gradient-to-b from-emerald-400 via-emerald-500 to-green-600 border border-emerald-200/70 text-white text-xs sm:text-sm font-extrabold inline-flex items-center gap-1 sm:gap-1.5 shadow-[0_4px_14px_rgba(16,185,129,0.45)] hover:brightness-105 active:scale-95 transition-all whitespace-nowrap shrink-0"
          >
            <Play className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-white" />
            Preview
          </button>
        </div>
      </div>

      {/* Inline Status Toast */}
      {statusMessage && (
        <div
          role="status"
          className="mx-3 mt-2.5 rounded-xl bg-emerald-500/20 border border-emerald-400/50 px-3 py-1.5 text-xs font-semibold text-emerald-100 flex items-center gap-2"
        >
          <Check className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* Embedded Live Interactive Keyboard Preview Card */}
      <div className="mx-2.5 sm:mx-4 mt-3 relative rounded-2xl overflow-hidden border border-sky-300/45 shadow-[0_14px_34px_rgba(14,165,233,0.28)] select-none">
        <ThemeBackgroundLayer config={draft.theme.defaultBackground} />

        {/* Typed char feedback bubble */}
        {lastTypedChar && (
          <div
            className="absolute top-2 right-3 z-30 px-2.5 py-0.5 rounded-lg text-xs font-extrabold shadow-lg border border-white/40 pointer-events-none"
            style={{
              backgroundColor: keyColorParsed.hex,
              color: textColorParsed.hex,
            }}
          >
            {lastTypedChar}
          </div>
        )}

        {/* Top Keyboard Toolbar Strip */}
        <div className="relative z-10 px-2 pt-2">
          <div
            className={`px-3 py-1.5 flex items-center justify-between gap-2 border border-indigo-300/35 shadow-inner ${
              draft.topShape === 'rounded' ||
              draft.topShape === 'single_dewdrop_bar' ||
              draft.topShape === 'dual_toolbar_bar'
                ? 'rounded-full'
                : 'rounded-xl'
            }`}
            style={{
              backgroundColor: draft.theme.suggestionBar.backgroundColor,
              color: draft.theme.suggestionBar.textColor,
              boxShadow: draft.toolbarOutlineEnabled
                ? `0 0 12px rgba(56, 189, 248, 0.35), inset 0 1px 0 rgba(255,255,255,0.28)`
                : undefined,
            }}
          >
            <button
              type="button"
              onClick={() => setActiveSubTab('toolbar')}
              aria-label="Toolbar grid settings"
              className="p-1 rounded-full hover:bg-white/15 transition-colors"
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setActiveSubTab('effects')}
              aria-label="Emoji & effects"
              className="p-1 rounded-full hover:bg-white/15 transition-colors"
            >
              <Smile className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setActiveSubTab('font')}
              aria-label="Font & clipboard options"
              className="p-1 rounded-full hover:bg-white/15 transition-colors"
            >
              <ClipboardList className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setActiveSubTab('background')}
              aria-label="GIF background presets"
              className="px-1.5 py-0.5 rounded-md border border-current text-[10px] font-extrabold leading-none hover:bg-white/15 transition-colors"
            >
              GIF
            </button>
            <button
              type="button"
              onClick={() => setActiveSubTab('effects')}
              aria-label="Voice & sound options"
              className="p-1 rounded-full hover:bg-white/15 transition-colors"
            >
              <Mic className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setActiveSubTab('keys')}
              aria-label="Key studio settings"
              className="p-1 rounded-full hover:bg-white/15 transition-colors"
            >
              <Settings className="w-4 h-4" />
            </button>
            <span className="w-px h-4 bg-white/30" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setPreviewModalOpen(true)}
              aria-label="Expand keyboard preview"
              className="p-1 rounded-full hover:bg-white/15 transition-colors"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Interactive Keyboard Keys Grid */}
        <div
          className="relative z-10 px-2 flex flex-col mx-auto transition-all"
          style={{
            width: `${Math.max(60, Math.min(100, draft.keyWidthScale))}%`,
            gap: `${draft.verticalGapPx}px`,
            paddingTop: `${Math.max(4, draft.layoutMarginTopPx)}px`,
            paddingBottom: `${Math.max(4, draft.layoutMarginBottomPx)}px`,
          }}
        >
          {activeLayout.rows.map((row) => (
            <div
              key={row.id}
              className="flex items-center w-full"
              style={{ gap: `${draft.horizontalGapPx}px` }}
            >
              {row.keys.map((key) => {
                const isSpecial = Boolean(key.role && key.role !== 'char');
                const isEnter = key.role === 'enter';
                const isSpace = key.role === 'space';
                const isPressed = tappedKeyId === key.id;

                const perKeyOverride = draft.theme.perKeyStyles?.[key.id];
                const mergedStyle: KeyVisualStyle = {
                  ...draft.theme.keyStyle,
                  ...(perKeyOverride ?? {}),
                };

                const isSelectedTarget =
                  (selectionMode === 'single' || selectionMode === 'multi') &&
                  effectiveSelectedKeyIds.includes(key.id);

                const shapePatch = getKeyShapeStylePatch(
                  draft.theme.keyShape,
                  mergedStyle,
                  draft.theme.accentColor,
                  key,
                  isPressed
                );

                const hasOverrideBg = Boolean(perKeyOverride?.backgroundColor);
                const bg =
                  isEnter && !hasOverrideBg
                    ? draft.theme.accentColor
                    : isSpecial && !hasOverrideBg
                    ? draft.theme.specialKeyBgColor
                    : mergedStyle.backgroundColor;

                const hasOverrideText = Boolean(perKeyOverride?.textColor);
                const fg =
                  isEnter && !hasOverrideText
                    ? '#FFFFFF'
                    : isSpecial && !hasOverrideText
                    ? draft.theme.specialKeyTextColor
                    : mergedStyle.textColor;

                const backgroundCss =
                  isSpace && !hasOverrideBg
                    ? `linear-gradient(90deg, #14B8A6 0%, ${mergedStyle.backgroundColor} 55%, #4F46E5 100%)`
                    : isEnter && !hasOverrideBg
                    ? `linear-gradient(180deg, #22C55E 0%, #16A34A 100%)`
                    : (!isSpecial || hasOverrideBg) && mergedStyle.useGradient
                    ? `linear-gradient(${mergedStyle.gradientAngle ?? 165}deg, ${
                        mergedStyle.gradientFrom || bg
                      }, ${mergedStyle.gradientTo || bg})`
                    : mergedStyle.glossy
                    ? 'linear-gradient(180deg, rgba(255,255,255,0.24) 0%, rgba(255,255,255,0) 52%, rgba(0,0,0,0.12) 100%)'
                    : undefined;

                const depth = shapePatch.extraDepthPx ?? mergedStyle.keyDepth3dPx ?? 2;
                const keyShadowRadius = mergedStyle.shadowRadius ?? 8;
                const keyShadowColor = mergedStyle.shadowColor || 'rgba(15, 23, 42, 0.35)';
                const keyTextShadowRadius = mergedStyle.textShadowRadius ?? 0;
                const keyTextShadowColor = mergedStyle.textShadowColor || 'rgba(15, 23, 42, 0.45)';

                const keyHeightPx = mergedStyle.heightOverride
                  ? Math.max(26, Math.round((mergedStyle.heightOverride / 48) * 38))
                  : Math.max(28, Math.round((draft.heightPercent / 100) * 38));

                const keyLeftMargin = mergedStyle.marginLeftPx ?? draft.keyMarginLeftPx;
                const keyRightMargin = mergedStyle.marginRightPx ?? draft.keyMarginRightPx;
                const customCssObj = parseCustomCss(mergedStyle.customCss || '');

                const boxShadowList = [
                  `0 3px ${keyShadowRadius}px ${keyShadowColor}`,
                ];
                if (depth > 0) {
                  boxShadowList.unshift(`0 ${depth}px 0 ${mergedStyle.keyDepthColor || '#0F172A'}`);
                }
                if (mergedStyle.glossy) {
                  boxShadowList.push('inset 0 1px 0 rgba(255,255,255,0.42)');
                }
                if (shapePatch.boxShadowExtra) {
                  boxShadowList.push(shapePatch.boxShadowExtra);
                }

                const keyFontFam = resolveKeyFontFamily(mergedStyle, state.customFonts ?? []) || resolvedFontFamily;
                const effectiveKeyFontPx = mergedStyle.fontSize || draft.fontSizePx;

                const combinedGenBg =
                  shapePatch.backgroundOverlay && backgroundCss
                    ? `${shapePatch.backgroundOverlay}, ${backgroundCss}`
                    : shapePatch.backgroundOverlay || backgroundCss;

                return (
                  <button
                    key={key.id}
                    type="button"
                    onClick={() => triggerPreviewKeyTap(key)}
                    style={{
                      flex: mergedStyle.widthOverride
                        ? `0 0 ${mergedStyle.widthOverride}px`
                        : `${key.width ?? 1} 1 0%`,
                      height: `${keyHeightPx}px`,
                      marginLeft: keyLeftMargin > 0 ? `${keyLeftMargin}px` : undefined,
                      marginRight: keyRightMargin > 0 ? `${keyRightMargin}px` : undefined,
                      backgroundColor: bg,
                      backgroundImage: combinedGenBg,
                      backgroundSize: shapePatch.backgroundSizeExtra,
                      color: fg,
                      opacity: mergedStyle.opacity ?? 1,
                      backdropFilter: mergedStyle.backdropBlurPx
                        ? `blur(${mergedStyle.backdropBlurPx}px)`
                        : shapePatch.backdropFilterExtra,
                      fontFamily: keyFontFam,
                      fontSize: `${isSpace ? Math.max(12, effectiveKeyFontPx - 1) : effectiveKeyFontPx}px`,
                      fontWeight: mergedStyle.fontWeight ?? 700,
                      borderRadius: shapePatch.borderRadius,
                      border:
                        shapePatch.borderOverride ||
                        `${mergedStyle.borderWidth ?? 1}px solid ${
                          mergedStyle.borderColor || 'rgba(147, 197, 253, 0.55)'
                        }`,
                      boxShadow: boxShadowList.join(', '),
                      textShadow:
                        keyTextShadowRadius > 0
                          ? `0 1px ${keyTextShadowRadius}px ${keyTextShadowColor}`
                          : undefined,
                      ...customCssObj,
                      ...(shapePatch.clipPath
                        ? { clipPath: shapePatch.clipPath, border: 'none' }
                        : {}),
                    }}
                    className={`relative flex items-center justify-center px-0.5 leading-none transition-transform overflow-visible select-none ${
                      isPressed ? activeAnimOption.cssAnimClass : ''
                    } ${
                      isSelectedTarget
                        ? 'ring-2 ring-amber-300 ring-offset-1 ring-offset-[#0B1230] z-20'
                        : ''
                    }`}
                  >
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
                          stroke={shapePatch.polygonOutlineStroke || 'rgba(148,163,184,0.7)'}
                          strokeWidth={Math.max(1.2, mergedStyle.borderWidth || 1.4)}
                          vectorEffect="non-scaling-stroke"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                    {perKeyOverride && (
                      <span
                        className="absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full bg-amber-300 shadow z-20 pointer-events-none"
                        title="Custom per-key style"
                      />
                    )}
                    {key.role === 'lang' ? (
                      <Globe className="w-4 h-4" />
                    ) : key.role === 'backspace' ? (
                      <Delete className="w-4 h-4" />
                    ) : (
                      <span className="truncate">
                        {isSpace
                          ? activeLayout.languageTag === 'bn'
                            ? 'বাংলা'
                            : activeLayout.name
                          : key.label}
                      </span>
                    )}
                    {isPressed && draft.pressEffect !== 'none' && (
                      <KeyPressBurstOverlay
                        effect={draft.pressEffect}
                        nonce={burstNonce}
                        accentColor={keyColorParsed.hex}
                        glow01={0.8}
                        sizeScale={1}
                        particleCount={6}
                        borderRadius={shapePatch.borderRadius}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Copied Theme Studio Control Bar (without "Theme Editor Studio" title) */}
      <div
        data-testid="theme-generator-studio-controls"
        className="mx-2.5 sm:mx-4 mt-3 rounded-2xl bg-gradient-to-r from-teal-50/98 via-cyan-50/95 to-indigo-50/95 border border-teal-200 shadow-[0_6px_22px_rgba(15,23,42,0.18),inset_0_1px_1px_rgba(255,255,255,0.98)] p-2.5 sm:p-3 space-y-2.5 text-slate-900"
      >
        <input
          ref={importThemeInputRef}
          type="file"
          accept=".json,.xml,.zip"
          onChange={handleImportThemeFile}
          className="hidden"
        />

        {/* Layout Selection for Per-Layout Theme Editing */}
        <div className="rounded-xl bg-white/95 border border-teal-200/75 shadow-[0_3px_12px_rgba(15,23,42,0.04),inset_0_1px_1px_rgba(255,255,255,0.9)] p-2.5">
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
              onChange={(e) => onSelectPreviewLayout(e.target.value)}
              className="w-full min-h-[40px] rounded-2xl border-2 border-emerald-400/85 focus:border-emerald-600 focus:ring-emerald-400/25 bg-white/95 px-3 py-1.5 text-xs sm:text-sm font-semibold text-slate-900 shadow-sm focus:outline-none focus:ring-2 transition-colors"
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

        {/* Active / Imported Theme Header + Interactive Theme Selector + Backup, Import, Edit, Save, Save As, Apply, Reset Buttons */}
        <div className="rounded-xl bg-gradient-to-r from-white/95 via-indigo-50/90 to-teal-50/90 border border-indigo-200/80 shadow-[0_3px_12px_rgba(15,23,42,0.04),inset_0_1px_1px_rgba(255,255,255,0.9)] p-2.5 space-y-2">
          <div className="space-y-2">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5 mb-1">
                <button
                  type="button"
                  data-testid="generator-active-theme-badge-btn"
                  aria-pressed={isActiveThemeSelected}
                  data-selected={isActiveThemeSelected ? 'true' : 'false'}
                  onClick={() => {
                    loadThemeIntoGenerator(activeStateTheme);
                    setActiveThemeSelectorOpen(false);
                    showStatus(`Active Theme "${activeStateTheme.name}" selected.`);
                  }}
                  className={`text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-lg border transition-all cursor-pointer ${
                    isActiveThemeSelected
                      ? 'bg-emerald-100 text-emerald-900 border-emerald-400 ring-2 ring-emerald-400/40 shadow-xs'
                      : isImportedTheme
                      ? 'bg-amber-100 text-amber-900 border-amber-300 hover:bg-emerald-50'
                      : 'bg-white text-emerald-800 border-emerald-300 hover:bg-emerald-50'
                  }`}
                  title="Active Theme সিলেক্ট অবস্থায় রাখুন"
                >
                  {isImportedTheme ? 'Imported Theme · Active Theme' : 'Active Theme'}
                </button>
                {isActiveThemeSelected && (
                  <span className="text-[10px] font-bold text-emerald-700 truncate">
                    · {activeStateTheme.name}
                  </span>
                )}
                {isEditingTheme && (
                  <span className="text-[11px] font-semibold text-indigo-700 truncate">
                    · Editing
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  data-testid="generator-active-theme-icon-selector-btn"
                  onClick={() => setActiveThemeSelectorOpen((v) => !v)}
                  aria-label="Select Theme"
                  title="থিম সিলেক্ট করুন"
                  className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 transition-all cursor-pointer ${
                    activeThemeSelectorOpen
                      ? 'bg-teal-600 text-white border-teal-700 shadow-sm'
                      : 'bg-white/95 text-teal-700 border-teal-300 hover:bg-teal-50'
                  }`}
                >
                  <Palette className="w-4 h-4" />
                </button>
                <input
                  type="text"
                  value={draft.theme.name}
                  onChange={(e) => {
                    const val = e.target.value;
                    updateTheme((t) => ({ ...t, name: val }));
                  }}
                  placeholder="Theme Name"
                  className="w-full min-h-[40px] rounded-2xl border-2 border-fuchsia-400/85 focus:border-fuchsia-600 focus:ring-fuchsia-400/25 bg-white/95 px-3 py-1.5 text-xs sm:text-sm font-bold text-slate-900 shadow-sm focus:outline-none focus:ring-2 transition-colors flex-1 min-w-0"
                />
              </div>

              {activeThemeSelectorOpen && (
                <div
                  data-testid="generator-active-theme-picker-list"
                  className="mt-2 rounded-xl border border-teal-200 bg-white/95 p-2 max-h-56 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-1.5 shadow-md"
                >
                  {state.themes.map((themeItem) => {
                    const isCurrent = themeItem.id === draft.theme.id || (isActiveThemeSelected && themeItem.id === activeStateTheme.id);
                    const isSysActive = themeItem.id === activeStateTheme.id;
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
                          loadThemeIntoGenerator(themeItem);
                          setActiveThemeSelectorOpen(false);
                          showStatus(`"${themeItem.name}" selected & active.`);
                        }}
                        className={`flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg border text-left transition-all ${
                          isCurrent
                            ? 'bg-teal-50 border-teal-400 text-teal-900 font-bold shadow-xs'
                            : 'bg-slate-50/70 border-slate-200 text-slate-800 hover:bg-teal-50/50'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className="w-4 h-4 rounded border border-slate-300 shrink-0"
                            style={{
                              background:
                                themeItem.defaultBackground.type === 'solid'
                                  ? themeItem.defaultBackground.solidColor
                                  : `linear-gradient(${themeItem.defaultBackground.gradientAngle}deg, ${themeItem.defaultBackground.gradientFrom}, ${themeItem.defaultBackground.gradientTo})`,
                            }}
                          />
                          <span className="text-xs truncate">{themeItem.name}</span>
                        </div>
                        {(isCurrent || isSysActive) && (
                          <span className="text-[10px] font-bold text-teal-700 shrink-0">
                            {isCurrent ? 'Selected' : 'Active'}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div
              data-testid="theme-generator-action-row"
              className="flex flex-nowrap items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5"
            >
              <button
                type="button"
                onClick={() => setBackupDialogOpen(true)}
                className="min-h-[30px] px-2.5 py-1 rounded-xl text-white font-semibold text-xs inline-flex flex-row items-center justify-center gap-1.5 whitespace-nowrap shrink-0 leading-none shadow-[0_5px_14px_rgba(37,99,235,0.28),inset_0_1.5px_2px_rgba(255,255,255,0.65)] border border-blue-300/70 bg-gradient-to-b from-blue-400 via-blue-500 to-blue-700 hover:brightness-105 active:scale-[0.98] transition-all"
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                <span>Backup</span>
              </button>
              <button
                type="button"
                onClick={handleSafImport}
                className="min-h-[30px] px-2.5 py-1 rounded-xl text-white font-semibold text-xs inline-flex flex-row items-center justify-center gap-1.5 whitespace-nowrap shrink-0 leading-none shadow-[0_5px_14px_rgba(5,150,105,0.28),inset_0_1.5px_2px_rgba(255,255,255,0.65)] border border-emerald-300/70 bg-gradient-to-b from-emerald-400 via-emerald-500 to-emerald-700 hover:brightness-105 active:scale-[0.98] transition-all"
              >
                <Upload className="w-3.5 h-3.5 shrink-0" />
                <span>Import</span>
              </button>
              <button
                type="button"
                onClick={handleStudioEditAction}
                className={`min-h-[30px] px-2.5 py-1 rounded-xl font-semibold text-xs inline-flex flex-row items-center justify-center gap-1.5 whitespace-nowrap shrink-0 leading-none active:scale-[0.98] transition-all ${
                  isEditingTheme
                    ? 'text-white shadow-[0_5px_14px_rgba(124,58,237,0.28),inset_0_1.5px_2px_rgba(255,255,255,0.65)] border border-violet-300/70 bg-gradient-to-b from-violet-400 via-violet-500 to-violet-700 hover:brightness-105'
                    : 'text-slate-800 shadow-[0_3px_10px_rgba(15,23,42,0.07),inset_0_1.5px_2px_rgba(255,255,255,0.95)] border border-teal-200/80 bg-gradient-to-b from-white/95 to-teal-50/75 hover:bg-white'
                }`}
                title="Edit Theme"
              >
                <Edit3 className="w-3.5 h-3.5 shrink-0" />
                <span>Edit</span>
              </button>
              <button
                type="button"
                onClick={handleStudioSaveAction}
                className="min-h-[30px] px-2.5 py-1 rounded-xl text-white font-semibold text-xs inline-flex flex-row items-center justify-center gap-1.5 whitespace-nowrap shrink-0 leading-none shadow-[0_5px_14px_rgba(37,99,235,0.28),inset_0_1.5px_2px_rgba(255,255,255,0.65)] border border-blue-300/70 bg-gradient-to-b from-blue-400 via-blue-500 to-blue-700 hover:brightness-105 active:scale-[0.98] transition-all"
                title="Save / Overwrite Theme"
              >
                <Save className="w-3.5 h-3.5 shrink-0" />
                <span>Save</span>
              </button>
              <button
                type="button"
                onClick={() => setSaveDialogOpen(true)}
                className="min-h-[30px] px-2.5 py-1 rounded-xl text-white font-semibold text-xs inline-flex flex-row items-center justify-center gap-1.5 whitespace-nowrap shrink-0 leading-none shadow-[0_5px_14px_rgba(124,58,237,0.28),inset_0_1.5px_2px_rgba(255,255,255,0.65)] border border-violet-300/70 bg-gradient-to-b from-violet-400 via-violet-500 to-violet-700 hover:brightness-105 active:scale-[0.98] transition-all"
                title="Save As New Theme"
              >
                <Copy className="w-3.5 h-3.5 shrink-0" />
                <span>Save As</span>
              </button>
              <button
                type="button"
                onClick={() => setApplyDialogOpen(true)}
                className="min-h-[30px] px-2.5 py-1 rounded-xl text-white font-semibold text-xs inline-flex flex-row items-center justify-center gap-1.5 whitespace-nowrap shrink-0 leading-none shadow-[0_5px_14px_rgba(5,150,105,0.28),inset_0_1.5px_2px_rgba(255,255,255,0.65)] border border-emerald-300/70 bg-gradient-to-b from-emerald-400 via-emerald-500 to-emerald-700 hover:brightness-105 active:scale-[0.98] transition-all"
                title="Apply Theme"
              >
                <Check className="w-3.5 h-3.5 stroke-[2.5] shrink-0" />
                <span>Apply</span>
              </button>
              <button
                type="button"
                onClick={handleReset}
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

      {/* 5 Sub-Tabs Navigation Bar */}
      <div
        ref={workspaceRef}
        role="tablist"
        aria-label="Theme Generator customization sections"
        className="mx-2.5 sm:mx-4 mt-3 rounded-2xl bg-[#131D4E]/95 border border-indigo-400/30 p-1 grid grid-cols-5 gap-1 shadow-inner"
      >
        {SUB_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveSubTab(tab.id)}
              className={`min-h-[30px] px-1 py-0.5 rounded-xl flex flex-col items-center justify-center gap-0.5 transition-all whitespace-nowrap ${
                active
                  ? 'bg-gradient-to-b from-violet-500 via-purple-600 to-indigo-700 text-white shadow-[0_4px_14px_rgba(139,92,246,0.5)] border border-purple-300/60 font-bold'
                  : 'text-slate-200 hover:text-white hover:bg-white/10 font-medium'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="text-[11px] leading-tight">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Sub-Tab Content Workspace */}
      <div className="px-3 sm:px-5 py-3.5 space-y-3.5">
        {activeSubTab === 'keys' && (
          <div className="space-y-3">
            {/* Per-Key Color & Design Horizontal Scroll Bar directly above Key Shape */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span className="font-bold text-sky-200">
                  Per-Key Color &amp; Design ·{' '}
                  <span className="text-amber-300">{targetSummaryLabel}</span>
                </span>
                {(selectionMode === 'single' || selectionMode === 'multi') && (
                  <span className="text-slate-300">Tap keys above to select</span>
                )}
              </div>

              <div
                data-testid="per-key-toolbar"
                className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar"
              >
                {(
                  [
                    { id: 'single', label: 'Single Key' },
                    { id: 'multi', label: 'Multi-Select' },
                    { id: 'special', label: 'Special Keys' },
                    { id: 'all', label: 'All Keys' },
                  ] as Array<{ id: GeneratorKeySelectionMode; label: string }>
                ).map((modeBtn) => {
                  const active = selectionMode === modeBtn.id;
                  return (
                    <button
                      key={modeBtn.id}
                      type="button"
                      onClick={() => handleSelectionModeChange(modeBtn.id)}
                      className={`px-1.5 py-0.5 rounded-xl text-xs font-bold border whitespace-nowrap shrink-0 transition-all ${
                        active
                          ? 'bg-gradient-to-b from-sky-400 to-blue-600 text-white border-sky-200 shadow-[0_3px_10px_rgba(56,189,248,0.4)]'
                          : 'bg-[#19245A] text-slate-200 border-indigo-400/30 hover:bg-[#223072]'
                      }`}
                    >
                      {modeBtn.label}
                    </button>
                  );
                })}

                <span className="w-px h-5 bg-indigo-400/30 mx-0.5 shrink-0" aria-hidden="true" />

                <button
                  type="button"
                  onClick={handleCopyKeyStyle}
                  className="px-1.5 py-0.5 rounded-xl bg-[#19245A] hover:bg-[#24347D] border border-indigo-300/35 text-xs font-bold text-slate-100 inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors"
                >
                  <ClipboardCopy className="w-3.5 h-3.5 text-sky-300" />
                  Copy Key Style
                </button>

                <button
                  type="button"
                  onClick={handlePasteKeyStyle}
                  className={`px-1.5 py-0.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors ${
                    copiedKeyStyle
                      ? 'bg-emerald-500/25 hover:bg-emerald-500/40 border-emerald-400/60 text-emerald-100'
                      : 'bg-[#151F4F] border-indigo-400/20 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <ClipboardPaste className="w-3.5 h-3.5" />
                  Paste to Selected
                </button>

                <button
                  type="button"
                  onClick={handleResetSelectedKey}
                  className="px-1.5 py-0.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/35 border border-rose-400/45 text-xs font-bold text-rose-100 inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset Key
                </button>

                {customPerKeyCount > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      updateTheme((t) => clearAllGeneratorPerKeyOverrides(t));
                      showStatus(`Cleared ${customPerKeyCount} per-key override(s).`);
                    }}
                    className="px-1.5 py-0.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/35 border border-amber-400/50 text-xs font-bold text-amber-200 inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    Clear ({customPerKeyCount})
                  </button>
                )}
              </div>
            </div>

            {/* Key Shape Gallery Matching Theme Editor Studio */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] sm:text-[13px] font-semibold text-slate-100 whitespace-nowrap">
                  Key Shape :
                </span>
                <span className="text-[11px] font-bold text-emerald-300">
                  {KEY_SHAPE_OPTIONS.find((k) => k.id === activeKeyShape)?.label ?? 'সাধারণ'}
                </span>
              </div>

              <div
                data-testid="key-shape-gallery"
                className="flex items-stretch gap-2 overflow-x-auto pb-1.5 no-scrollbar"
              >
                {KEY_SHAPE_OPTIONS.map((opt) => {
                  const active = activeKeyShape === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelectShapeOption(opt.id, opt.recommendedRadius)}
                      className={`w-[104px] shrink-0 rounded-xl p-1.5 flex flex-col items-center transition-all ${
                        active
                          ? 'border-2 border-emerald-400 bg-emerald-500/20 shadow-[0_0_12px_rgba(16,185,129,0.4)]'
                          : 'border border-indigo-400/30 bg-[#152052]/90 hover:border-sky-300/60 hover:bg-[#1D2B6A]'
                      }`}
                    >
                      <KeyShapeThumbnail shape={opt.id} selected={active} heightClass="h-14" />
                      <div className="mt-1.5 flex items-center justify-center gap-1 w-full">
                        {active && (
                          <span className="w-3.5 h-3.5 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                        )}
                        <span
                          className={`text-[10px] font-bold truncate ${
                            active ? 'text-emerald-200' : 'text-slate-100'
                          }`}
                        >
                          {opt.label}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Key Color Row */}
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="text-[11px] sm:text-[13px] font-semibold text-slate-100 w-20 sm:w-28 shrink-0 whitespace-nowrap">
                Key Color :
              </span>
              <div className="flex-1 grid grid-cols-7 gap-1.5">
                {GENERATOR_KEY_COLORS.map((swatch) => {
                  const selected = keyColorParsed.hex === swatch.hex;
                  return (
                    <button
                      key={swatch.hex}
                      type="button"
                      onClick={() => handleSelectKeyColor(swatch.hex)}
                      aria-label={`Key color ${swatch.label}`}
                      style={{ backgroundColor: swatch.hex }}
                      className={`w-full h-7 sm:h-9 rounded-lg transition-transform hover:scale-105 ${
                        selected
                          ? 'ring-2 ring-white ring-offset-2 ring-offset-[#10183E] shadow-[0_0_10px_rgba(255,255,255,0.65)]'
                          : 'border border-white/25'
                      }`}
                    />
                  );
                })}

                <label
                  title="Custom key color"
                  className="relative w-full h-7 sm:h-9 rounded-lg border border-white/45 overflow-hidden cursor-pointer flex items-center justify-center shadow-sm hover:scale-105 transition-transform"
                  style={{
                    background:
                      'conic-gradient(from 0deg, #EF4444, #F59E0B, #22C55E, #06B6D4, #3B82F6, #A855F7, #EF4444)',
                  }}
                >
                  <input
                    type="color"
                    aria-label="Custom key color"
                    value={keyColorParsed.hex}
                    onChange={(e) => handleSelectKeyColor(e.target.value)}
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                  />
                </label>
              </div>
            </div>

            {/* Text Color Row */}
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="text-[11px] sm:text-[13px] font-semibold text-slate-100 w-20 sm:w-28 shrink-0 whitespace-nowrap">
                Text Color :
              </span>
              <div className="flex-1 grid grid-cols-7 gap-1.5">
                {GENERATOR_TEXT_COLORS.map((swatch) => {
                  const selected = textColorParsed.hex === swatch.hex;
                  return (
                    <button
                      key={swatch.hex}
                      type="button"
                      onClick={() => handleSelectTextColor(swatch.hex)}
                      aria-label={`Text color ${swatch.label}`}
                      style={{ backgroundColor: swatch.hex }}
                      className={`w-full h-7 sm:h-9 rounded-lg transition-transform hover:scale-105 ${
                        selected
                          ? 'ring-2 ring-sky-400 ring-offset-2 ring-offset-[#10183E] shadow-[0_0_10px_rgba(56,189,248,0.65)]'
                          : 'border border-white/30'
                      }`}
                    />
                  );
                })}

                <label
                  title="Custom text color"
                  className="relative w-full h-7 sm:h-9 rounded-lg bg-[#1A245B] border border-indigo-300/45 flex items-center justify-center cursor-pointer hover:bg-[#24327B] transition-colors"
                >
                  <Plus className="w-4 h-4 text-white pointer-events-none" />
                  <input
                    type="color"
                    aria-label="Custom text color"
                    value={textColorParsed.hex}
                    onChange={(e) => handleSelectTextColor(e.target.value)}
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                  />
                </label>
              </div>
            </div>

            {/* KS Color: (Key Shadow Color) */}
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="text-[11px] sm:text-[13px] font-semibold text-slate-100 w-20 sm:w-28 shrink-0 whitespace-nowrap">
                KS Color:
              </span>
              <div className="flex-1 grid grid-cols-7 gap-1.5">
                {GENERATOR_KS_COLORS.map((swatch) => {
                  const selected = ksColorParsed.hex === swatch.hex;
                  return (
                    <button
                      key={swatch.hex}
                      type="button"
                      onClick={() => handleSelectKsColor(swatch.hex)}
                      aria-label={`KS color ${swatch.label}`}
                      style={{ backgroundColor: swatch.hex }}
                      className={`w-full h-7 sm:h-8 rounded-lg transition-transform hover:scale-105 ${
                        selected
                          ? 'ring-2 ring-amber-300 ring-offset-2 ring-offset-[#10183E]'
                          : 'border border-white/25'
                      }`}
                    />
                  );
                })}

                <label
                  title="Custom KS color"
                  className="relative w-full h-7 sm:h-8 rounded-lg bg-[#1A245B] border border-indigo-300/45 flex items-center justify-center cursor-pointer hover:bg-[#24327B] transition-colors"
                >
                  <Plus className="w-4 h-4 text-white pointer-events-none" />
                  <input
                    type="color"
                    aria-label="Custom KS color"
                    value={ksColorParsed.hex}
                    onChange={(e) => handleSelectKsColor(e.target.value)}
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                  />
                </label>
              </div>
            </div>

            {/* TS Color: (Text Shadow Color) */}
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="text-[11px] sm:text-[13px] font-semibold text-slate-100 w-20 sm:w-28 shrink-0 whitespace-nowrap">
                TS Color:
              </span>
              <div className="flex-1 grid grid-cols-7 gap-1.5">
                {GENERATOR_TS_COLORS.map((swatch) => {
                  const selected = tsColorParsed.hex === swatch.hex;
                  return (
                    <button
                      key={swatch.hex}
                      type="button"
                      onClick={() => handleSelectTsColor(swatch.hex)}
                      aria-label={`TS color ${swatch.label}`}
                      style={{ backgroundColor: swatch.hex }}
                      className={`w-full h-7 sm:h-8 rounded-lg transition-transform hover:scale-105 ${
                        selected
                          ? 'ring-2 ring-cyan-300 ring-offset-2 ring-offset-[#10183E]'
                          : 'border border-white/25'
                      }`}
                    />
                  );
                })}

                <label
                  title="Custom TS color"
                  className="relative w-full h-7 sm:h-8 rounded-lg bg-[#1A245B] border border-indigo-300/45 flex items-center justify-center cursor-pointer hover:bg-[#24327B] transition-colors"
                >
                  <Plus className="w-4 h-4 text-white pointer-events-none" />
                  <input
                    type="color"
                    aria-label="Custom TS color"
                    value={tsColorParsed.hex}
                    onChange={(e) => handleSelectTsColor(e.target.value)}
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                  />
                </label>
              </div>
            </div>

            {/* Collapsible Opacity & Shadow Section (initially hidden) */}
            <div className="bg-[#121B47]/80 border border-indigo-400/25 rounded-2xl overflow-hidden">
              <button
                type="button"
                aria-expanded={showOpacityShadow}
                onClick={() => setShowOpacityShadow((v) => !v)}
                className="w-full px-2 py-1 flex items-center justify-between gap-2 text-left hover:bg-white/5 transition-colors"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-sky-300 flex items-center gap-1.5">
                  <Droplets className="w-3.5 h-3.5" />
                  Opacity &amp; Shadow
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-200 bg-[#1B2763] border border-indigo-400/35 px-2 py-0.5 rounded-lg">
                  {showOpacityShadow ? 'Hide' : 'Show'}
                  {showOpacityShadow ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </span>
              </button>

              {showOpacityShadow && (
                <div className="px-3 pb-3 pt-1.5 border-t border-indigo-400/20 space-y-2">
                  <SliderStepperRow
                    id="gen-key-color-opacity"
                    label="Key Color Opacity"
                    value={keyOpacityPct}
                    min={0}
                    max={100}
                    unit="%"
                    icon={<Droplets className="w-3.5 h-3.5" />}
                    onChange={(pct) => {
                      const nextBg = applyAlphaToColor(
                        resolvedTargetKeyStyle.backgroundColor,
                        pct,
                        '#1D63FF'
                      );
                      const nextFrom = resolvedTargetKeyStyle.gradientFrom
                        ? applyAlphaToColor(
                            resolvedTargetKeyStyle.gradientFrom,
                            pct,
                            '#1D63FF'
                          )
                        : undefined;
                      const nextTo = resolvedTargetKeyStyle.gradientTo
                        ? applyAlphaToColor(
                            resolvedTargetKeyStyle.gradientTo,
                            pct,
                            '#1E1B4B'
                          )
                        : undefined;
                      updateTargetKeyStyle({
                        backgroundColor: nextBg,
                        ...(nextFrom ? { gradientFrom: nextFrom } : {}),
                        ...(nextTo ? { gradientTo: nextTo } : {}),
                      });
                    }}
                  />
                  <SliderStepperRow
                    id="gen-ks-color-opacity"
                    label="KS Color Opacity"
                    value={ksOpacityPct}
                    min={0}
                    max={100}
                    unit="%"
                    icon={<Droplets className="w-3.5 h-3.5" />}
                    onChange={(pct) =>
                      updateTargetKeyStyle({
                        shadowColor: applyAlphaToColor(
                          resolvedTargetKeyStyle.shadowColor,
                          pct,
                          '#1D63FF'
                        ),
                      })
                    }
                  />
                  <SliderStepperRow
                    id="gen-text-color-opacity"
                    label="Text Color Opacity"
                    value={textOpacityPct}
                    min={0}
                    max={100}
                    unit="%"
                    icon={<Droplets className="w-3.5 h-3.5" />}
                    onChange={(pct) => {
                      const nextTxt = applyAlphaToColor(
                        resolvedTargetKeyStyle.textColor,
                        pct,
                        '#FFFFFF'
                      );
                      if (selectionMode === 'all') {
                        updateTheme((t) => ({
                          ...t,
                          specialKeyTextColor: nextTxt,
                          keyStyle: { ...t.keyStyle, textColor: nextTxt },
                        }));
                      } else {
                        updateTargetKeyStyle({ textColor: nextTxt });
                      }
                    }}
                  />
                  <SliderStepperRow
                    id="gen-ts-color-opacity"
                    label="TS Color Opacity"
                    value={tsOpacityPct}
                    min={0}
                    max={100}
                    unit="%"
                    icon={<Droplets className="w-3.5 h-3.5" />}
                    onChange={(pct) =>
                      updateTargetKeyStyle({
                        textShadowColor: applyAlphaToColor(
                          resolvedTargetKeyStyle.textShadowColor,
                          pct,
                          '#0F172A'
                        ),
                      })
                    }
                  />
                  <SliderStepperRow
                    id="gen-key-overall-opacity"
                    label="Key Opacity"
                    value={Math.round((resolvedTargetKeyStyle.opacity ?? 1) * 100)}
                    min={15}
                    max={100}
                    step={5}
                    unit="%"
                    icon={<Droplets className="w-3.5 h-3.5" />}
                    onChange={(pct) =>
                      updateTargetKeyStyle({ opacity: Number((pct / 100).toFixed(2)) })
                    }
                  />
                  <div className="h-px bg-indigo-400/20 my-1" />
                  <SliderStepperRow
                    id="gen-key-shadow-radius"
                    label="Key Shadow Radius"
                    value={resolvedTargetKeyStyle.shadowRadius ?? 8}
                    min={0}
                    max={24}
                    unit="px"
                    icon={<Sparkles className="w-3.5 h-3.5" />}
                    onChange={(val) => updateTargetKeyStyle({ shadowRadius: val })}
                  />
                  <SliderStepperRow
                    id="gen-text-shadow-radius"
                    label="Text Shadow Radius"
                    value={resolvedTargetKeyStyle.textShadowRadius ?? 2}
                    min={0}
                    max={16}
                    unit="px"
                    icon={<Type className="w-3.5 h-3.5" />}
                    onChange={(val) => updateTargetKeyStyle({ textShadowRadius: val })}
                  />
                </div>
              )}
            </div>

            {/* Background Preview Strip Row */}
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="text-[11px] sm:text-[13px] font-semibold text-slate-100 w-20 sm:w-28 shrink-0 whitespace-nowrap">
                Background :
              </span>
              <div className="flex-1 flex items-center gap-2">
                <div
                  style={bgPreviewStyle}
                  className="flex-1 h-7 sm:h-8 rounded-xl border border-white/35 shadow-inner"
                  aria-label="Current background preview"
                />
                <button
                  type="button"
                  onClick={() => setActiveSubTab('background')}
                  className="min-h-[26px] sm:min-h-[26px] px-1.5 sm:px-2 py-1 rounded-xl bg-[#1A255C] hover:bg-[#23327A] border border-indigo-300/40 text-xs font-bold text-white inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
                >
                  <ImageIcon className="w-3.5 h-3.5 text-sky-300" />
                  Change
                </button>
              </div>
            </div>

            {/* Same-Line Glossy Look ON/OFF + Key Gradient ON/OFF directly below Background */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => updateTargetKeyStyle({ glossy: !resolvedTargetKeyStyle.glossy })}
                className={`min-h-[28px] px-2 py-0.5 rounded-xl border text-xs font-bold flex items-center justify-between gap-2 transition-colors ${
                  resolvedTargetKeyStyle.glossy
                    ? 'bg-emerald-500/25 border-emerald-400/60 text-emerald-100'
                    : 'bg-[#152052] border-indigo-400/30 text-slate-200'
                }`}
              >
                <span className="truncate">Glossy Look</span>
                <span
                  className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold shrink-0 ${
                    resolvedTargetKeyStyle.glossy
                      ? 'bg-emerald-500 text-white'
                      : 'bg-slate-700 text-slate-300'
                  }`}
                >
                  {resolvedTargetKeyStyle.glossy ? 'ON' : 'OFF'}
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  updateTargetKeyStyle({ useGradient: !resolvedTargetKeyStyle.useGradient })
                }
                className={`min-h-[28px] px-2 py-0.5 rounded-xl border text-xs font-bold flex items-center justify-between gap-2 transition-colors ${
                  resolvedTargetKeyStyle.useGradient
                    ? 'bg-sky-500/25 border-sky-400/60 text-sky-100'
                    : 'bg-[#152052] border-indigo-400/30 text-slate-200'
                }`}
              >
                <span className="truncate">Key Gradient</span>
                <span
                  className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold shrink-0 ${
                    resolvedTargetKeyStyle.useGradient
                      ? 'bg-sky-500 text-white'
                      : 'bg-slate-700 text-slate-300'
                  }`}
                >
                  {resolvedTargetKeyStyle.useGradient ? 'ON' : 'OFF'}
                </span>
              </button>
            </div>

            {/* Gradient Start, Gradient End & Angle directly below Glossy Look / Key Gradient */}
            <div className="grid grid-cols-3 gap-2 bg-[#121B47]/80 border border-indigo-400/25 rounded-2xl p-2.5">
              <label className="block">
                <span className="text-[11px] font-semibold text-slate-200 block mb-0.5 truncate">
                  Gradient Start
                </span>
                <input
                  type="color"
                  aria-label="Gradient Start"
                  value={normalizeHex(resolvedTargetKeyStyle.gradientFrom, '#38BDF8')}
                  onChange={(e) =>
                    updateTargetKeyStyle({
                      useGradient: true,
                      gradientFrom: replaceColorRgbPreservingAlpha(
                        resolvedTargetKeyStyle.gradientFrom,
                        e.target.value,
                        '#38BDF8'
                      ),
                    })
                  }
                  className="w-full h-8 rounded-xl border border-indigo-300/45 cursor-pointer bg-transparent"
                />
              </label>

              <label className="block">
                <span className="text-[11px] font-semibold text-slate-200 block mb-0.5 truncate">
                  Gradient End
                </span>
                <input
                  type="color"
                  aria-label="Gradient End"
                  value={normalizeHex(resolvedTargetKeyStyle.gradientTo, '#1E1B4B')}
                  onChange={(e) =>
                    updateTargetKeyStyle({
                      useGradient: true,
                      gradientTo: replaceColorRgbPreservingAlpha(
                        resolvedTargetKeyStyle.gradientTo,
                        e.target.value,
                        '#1E1B4B'
                      ),
                    })
                  }
                  className="w-full h-8 rounded-xl border border-indigo-300/45 cursor-pointer bg-transparent"
                />
              </label>

              <label className="block">
                <span className="text-[11px] font-semibold text-slate-200 block mb-0.5 truncate">
                  Angle ({resolvedTargetKeyStyle.gradientAngle ?? 165}°)
                </span>
                <input
                  type="range"
                  aria-label="Gradient Angle"
                  min={0}
                  max={360}
                  value={resolvedTargetKeyStyle.gradientAngle ?? 165}
                  onChange={(e) =>
                    updateTargetKeyStyle({
                      useGradient: true,
                      gradientAngle: Number(e.target.value),
                    })
                  }
                  className="w-full accent-sky-400 mt-1.5 cursor-pointer"
                />
              </label>
            </div>

            {/* Collapsible Property Slider Section (Horizontal Gap through Border Width; initially hidden) */}
            <div className="bg-[#121B47]/80 border border-indigo-400/25 rounded-2xl overflow-hidden">
              <button
                type="button"
                aria-expanded={showPropertySlider}
                onClick={() => setShowPropertySlider((v) => !v)}
                className="w-full px-2 py-1 flex items-center justify-between gap-2 text-left hover:bg-white/5 transition-colors"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-sky-300 flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5" />
                  Property Slider
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-200 bg-[#1B2763] border border-indigo-400/35 px-2 py-0.5 rounded-lg">
                  {showPropertySlider ? 'Hide' : 'Show'}
                  {showPropertySlider ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </span>
              </button>

              {showPropertySlider && (
                <div className="px-3 pb-3 pt-2 border-t border-indigo-400/20 space-y-2.5">
                  <SliderStepperRow
                    id="gen-horizontal-gap"
                    label="Horizontal Gap"
                    value={draft.horizontalGapPx}
                    min={0}
                    max={16}
                    unit="px"
                    icon={<MoveHorizontal className="w-4 h-4" />}
                    onChange={(val) => {
                      setPreviewApplied(false);
                      setDraft((prev) => ({ ...prev, horizontalGapPx: val }));
                    }}
                  />
                  <SliderStepperRow
                    id="gen-vertical-gap"
                    label="Vertical Gap"
                    value={draft.verticalGapPx}
                    min={0}
                    max={16}
                    unit="px"
                    icon={<ArrowUpDown className="w-4 h-4" />}
                    onChange={(val) => {
                      setPreviewApplied(false);
                      setDraft((prev) => ({ ...prev, verticalGapPx: val }));
                    }}
                  />
                  <SliderStepperRow
                    id="gen-font-size"
                    label="Font Size"
                    value={targetFontSize}
                    min={12}
                    max={24}
                    unit="sp"
                    icon={<span className="text-[11px] font-bold">Aa</span>}
                    onChange={(val) => {
                      if (selectionMode === 'all') {
                        setPreviewApplied(false);
                        setDraft((prev) => ({
                          ...prev,
                          fontSizePx: val,
                          theme: {
                            ...prev.theme,
                            keyStyle: { ...prev.theme.keyStyle, fontSize: val },
                          },
                        }));
                      } else {
                        updateTargetKeyStyle({ fontSize: val });
                      }
                    }}
                  />
                  <SliderStepperRow
                    id="gen-font-weight"
                    label="Font Weight"
                    value={resolvedTargetKeyStyle.fontWeight ?? 700}
                    min={100}
                    max={900}
                    step={100}
                    unit=""
                    icon={<Type className="w-3.5 h-3.5" />}
                    onChange={(val) => updateTargetKeyStyle({ fontWeight: val })}
                  />
                  <SliderStepperRow
                    id="gen-key-width"
                    label="Key Width"
                    value={
                      selectionMode === 'all' || !resolvedTargetKeyStyle.widthOverride
                        ? draft.keyWidthScale
                        : Math.max(
                            60,
                            Math.min(
                              140,
                              Math.round((resolvedTargetKeyStyle.widthOverride / 34) * 100)
                            )
                          )
                    }
                    min={60}
                    max={140}
                    unit="%"
                    icon={<MoveHorizontal className="w-4 h-4" />}
                    onChange={(val) => {
                      if (selectionMode === 'all') {
                        setPreviewApplied(false);
                        setDraft((prev) => ({ ...prev, keyWidthScale: val }));
                      } else {
                        updateTargetKeyStyle({
                          widthOverride: val === 100 ? undefined : Math.round((val / 100) * 34),
                        });
                      }
                    }}
                  />
                  <SliderStepperRow
                    id="gen-key-height"
                    label="Key Height"
                    value={targetKeyHeightPct}
                    min={75}
                    max={140}
                    unit="%"
                    icon={<span className="text-xs font-serif font-bold">I</span>}
                    onChange={(val) => {
                      if (selectionMode === 'all') {
                        setPreviewApplied(false);
                        setDraft((prev) => ({ ...prev, heightPercent: val }));
                      } else {
                        updateTargetKeyStyle({
                          heightOverride: val === 100 ? undefined : Math.round((val / 100) * 48),
                        });
                      }
                    }}
                  />
                  <SliderStepperRow
                    id="gen-key-margin-left"
                    label="Key Margin Left"
                    value={targetMarginLeft}
                    min={0}
                    max={16}
                    unit="px"
                    icon={<MoveHorizontal className="w-3.5 h-3.5" />}
                    onChange={(val) => {
                      if (selectionMode === 'all') {
                        setPreviewApplied(false);
                        setDraft((prev) => ({
                          ...prev,
                          keyMarginLeftPx: val,
                          theme: {
                            ...prev.theme,
                            keyStyle: { ...prev.theme.keyStyle, marginLeftPx: val },
                          },
                        }));
                      } else {
                        updateTargetKeyStyle({ marginLeftPx: val });
                      }
                    }}
                  />
                  <SliderStepperRow
                    id="gen-key-margin-right"
                    label="Key Margin Right"
                    value={targetMarginRight}
                    min={0}
                    max={16}
                    unit="px"
                    icon={<MoveHorizontal className="w-3.5 h-3.5" />}
                    onChange={(val) => {
                      if (selectionMode === 'all') {
                        setPreviewApplied(false);
                        setDraft((prev) => ({
                          ...prev,
                          keyMarginRightPx: val,
                          theme: {
                            ...prev.theme,
                            keyStyle: { ...prev.theme.keyStyle, marginRightPx: val },
                          },
                        }));
                      } else {
                        updateTargetKeyStyle({ marginRightPx: val });
                      }
                    }}
                  />
                  <SliderStepperRow
                    id="gen-layout-margin-top"
                    label="Layout Margin Top"
                    value={draft.layoutMarginTopPx}
                    min={0}
                    max={36}
                    unit="px"
                    icon={<ArrowUpDown className="w-3.5 h-3.5" />}
                    onChange={(val) => {
                      setPreviewApplied(false);
                      setDraft((prev) => ({ ...prev, layoutMarginTopPx: val }));
                    }}
                  />
                  <SliderStepperRow
                    id="gen-layout-margin-bottom"
                    label="Layout Margin Bottom"
                    value={draft.layoutMarginBottomPx}
                    min={0}
                    max={36}
                    unit="px"
                    icon={<ArrowUpDown className="w-3.5 h-3.5" />}
                    onChange={(val) => {
                      setPreviewApplied(false);
                      setDraft((prev) => ({ ...prev, layoutMarginBottomPx: val }));
                    }}
                  />
                  <SliderStepperRow
                    id="gen-key-corner-radius"
                    label="Key Corner Radius"
                    value={targetCornerRadius}
                    min={0}
                    max={24}
                    unit="px"
                    icon={<CornerUpRight className="w-3.5 h-3.5" />}
                    onChange={(val) => updateTargetKeyStyle({ cornerRadius: val })}
                  />
                  <SliderStepperRow
                    id="gen-glass-blur"
                    label="Glass Blur"
                    value={resolvedTargetKeyStyle.backdropBlurPx ?? 4}
                    min={0}
                    max={18}
                    unit="px"
                    icon={<Sparkles className="w-3.5 h-3.5" />}
                    onChange={(val) => updateTargetKeyStyle({ backdropBlurPx: val })}
                  />
                  <SliderStepperRow
                    id="gen-3d-keycap-depth"
                    label="3D Keycap Depth"
                    value={resolvedTargetKeyStyle.keyDepth3dPx ?? 2}
                    min={0}
                    max={10}
                    unit="px"
                    icon={<Layers className="w-3.5 h-3.5" />}
                    onChange={(val) => updateTargetKeyStyle({ keyDepth3dPx: val })}
                  />

                  {/* 3D Lip/Border Color */}
                  <div className="grid grid-cols-[126px_22px_1fr_84px] sm:grid-cols-[148px_24px_1fr_92px] items-center gap-2">
                    <label
                      htmlFor="gen-3d-lip-border-color"
                      className="text-xs sm:text-[13px] font-semibold text-slate-100 whitespace-nowrap truncate"
                    >
                      3D Lip/Border Color :
                    </label>
                    <span
                      className="flex items-center justify-center text-sky-300"
                      aria-hidden="true"
                    >
                      <Palette className="w-3.5 h-3.5" />
                    </span>
                    <input
                      id="gen-3d-lip-border-color"
                      type="color"
                      value={normalizeHex(resolvedTargetKeyStyle.borderColor, '#93C5FD')}
                      onChange={(e) =>
                        updateTargetKeyStyle({
                          borderColor: e.target.value,
                          keyDepthColor: e.target.value,
                        })
                      }
                      className="w-full h-8 rounded-xl border border-indigo-300/45 cursor-pointer bg-transparent"
                    />
                    <div className="flex items-center justify-center bg-[#11193D] border border-indigo-400/40 rounded-lg px-2 py-1 shadow-inner">
                      <span className="text-[10px] sm:text-[11px] font-bold font-mono-tabular text-white truncate">
                        {normalizeHex(resolvedTargetKeyStyle.borderColor, '#93C5FD')}
                      </span>
                    </div>
                  </div>

                  <SliderStepperRow
                    id="gen-border-width"
                    label="Border Width"
                    value={resolvedTargetKeyStyle.borderWidth ?? 1}
                    min={0}
                    max={4}
                    unit="px"
                    icon={<Sliders className="w-3.5 h-3.5" />}
                    onChange={(val) => updateTargetKeyStyle({ borderWidth: val })}
                  />
                </div>
              )}
            </div>

            {/* Custom CSS Style */}
            <label className="block">
              <span className="text-xs font-semibold text-slate-100 block mb-1">
                Custom CSS Style ({targetSummaryLabel})
              </span>
              <textarea
                rows={2}
                value={resolvedTargetKeyStyle.customCss ?? ''}
                onChange={(e) => updateTargetKeyStyle({ customCss: e.target.value })}
                placeholder="border: 1px solid rgba(255,255,255,0.25); letter-spacing: 0.04em;"
                className="w-full rounded-2xl border border-indigo-400/40 bg-[#0D1538] px-3 py-2 text-xs font-mono-tabular text-sky-100 placeholder:text-slate-400 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/25"
              />
            </label>

            {/* Key Press Animation + Animated Preview Tile */}
            <div className="pt-1 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5">
              <div className="flex items-center gap-2 flex-1 min-w-[210px]">
                <Star className="w-4 h-4 text-amber-400 fill-amber-400 shrink-0" />
                <label
                  htmlFor="gen-press-animation"
                  className="text-xs sm:text-[13px] font-semibold text-slate-100 whitespace-nowrap"
                >
                  Key Press Animation :
                </label>
                <select
                  id="gen-press-animation"
                  value={draft.animationId}
                  onChange={(e) => handleSelectAnimation(e.target.value)}
                  className="flex-1 min-w-[110px] min-h-[36px] rounded-xl bg-[#1A255C] border border-indigo-300/40 px-2.5 py-1 text-xs font-bold text-white focus:outline-none focus:ring-2 focus:ring-sky-400"
                >
                  {GENERATOR_ANIMATION_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id} className="bg-[#10183E] text-white">
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Animated Cosmic Key Preview Tile */}
              <button
                type="button"
                onClick={() => setDemoAnimNonce((n) => n + 1)}
                aria-label="Replay key press animation preview"
                className="relative w-32 sm:w-36 h-12 rounded-xl border border-sky-300/45 bg-gradient-to-r from-[#0F2C5C] via-[#1B4A8B] to-[#0E316A] flex items-center justify-center overflow-hidden shadow-[0_6px_18px_rgba(14,165,233,0.3)] shrink-0 group"
              >
                <span className="absolute left-3 top-2 text-sky-200 text-xs animate-pulse" aria-hidden="true">
                  ✦
                </span>
                <span className="absolute right-3 bottom-2 text-cyan-200 text-xs animate-pulse" aria-hidden="true">
                  ✦
                </span>
                <span
                  key={demoAnimNonce}
                  style={{
                    backgroundColor: keyColorParsed.hex,
                    color: textColorParsed.hex,
                    borderRadius: `${targetCornerRadius}px`,
                    fontFamily: resolvedFontFamily,
                  }}
                  className={`relative w-10 h-9 flex items-center justify-center text-base font-extrabold border border-sky-200/75 shadow-[0_3px_10px_rgba(37,99,235,0.6)] ${activeAnimOption.cssAnimClass}`}
                >
                  ক
                  {draft.pressEffect !== 'none' && demoAnimNonce > 0 && (
                    <KeyPressBurstOverlay
                      effect={draft.pressEffect}
                      nonce={demoAnimNonce}
                      accentColor={keyColorParsed.hex}
                      glow01={0.85}
                      sizeScale={1}
                      particleCount={6}
                    />
                  )}
                </span>
              </button>
            </div>
          </div>
        )}

        {activeSubTab === 'background' && (
          <div className="space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs sm:text-sm font-bold text-white">
                Background Style &amp; Cosmic Presets
              </span>
              <input
                ref={bgUploadInputRef}
                type="file"
                accept="image/*,video/*,.json,application/json"
                onChange={handleBackgroundFileUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => bgUploadInputRef.current?.click()}
                className="min-h-[26px] px-2 py-0.5 rounded-xl bg-sky-500/25 hover:bg-sky-500/40 border border-sky-400/50 text-xs font-bold text-white inline-flex items-center gap-1.5 transition-colors"
              >
                <Upload className="w-3.5 h-3.5" />
                Upload Photo / GIF / Video / Lottie
              </button>
            </div>

            {/* Background Media Type Selector Pills (Horizontal Scroll) */}
            <div
              data-testid="generator-bg-media-modes"
              className="flex flex-nowrap items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5"
            >
              {BACKGROUND_MEDIA_MODES.map((mode) => {
                const active = draft.theme.defaultBackground.type === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() =>
                      updateTheme((t) => ({
                        ...t,
                        defaultBackground: {
                          ...t.defaultBackground,
                          type: mode.id,
                          lottieJson:
                            mode.id === 'lottie' && !t.defaultBackground.lottieJson
                              ? GENERATOR_LOTTIE_PRESETS[0].json
                              : t.defaultBackground.lottieJson,
                          lottieName:
                            mode.id === 'lottie' && !t.defaultBackground.lottieName
                              ? GENERATOR_LOTTIE_PRESETS[0].label
                              : t.defaultBackground.lottieName,
                          livePreset:
                            mode.id === 'live_wallpaper' && !t.defaultBackground.livePreset
                              ? 'aurora_waves'
                              : t.defaultBackground.livePreset,
                          animationStyle:
                            mode.id === 'animation' && !t.defaultBackground.animationStyle
                              ? 'aurora'
                              : t.defaultBackground.animationStyle,
                        },
                      }))
                    }
                    className={`px-2.5 py-1 rounded-xl text-xs font-bold border whitespace-nowrap shrink-0 transition-all ${
                      active
                        ? 'bg-gradient-to-b from-sky-400 to-blue-600 text-white border-sky-200 shadow-sm'
                        : 'bg-[#152052] text-slate-200 border-indigo-400/30 hover:bg-[#1E2B6B]'
                    }`}
                  >
                    {mode.label}
                  </button>
                );
              })}
            </div>

            {/* Mode-Specific Controls */}
            {draft.theme.defaultBackground.type === 'live_wallpaper' && (
              <div className="bg-[#121B47]/80 p-3 rounded-2xl border border-indigo-400/25 space-y-2">
                <span className="text-xs font-bold text-sky-200 flex items-center gap-1.5">
                  <Wand2 className="w-3.5 h-3.5" />
                  Live Wallpaper Presets
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
                  {LIVE_WALLPAPER_CHOICES.map((preset) => {
                    const active =
                      (draft.theme.defaultBackground.livePreset ?? 'aurora_waves') === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() =>
                          updateTheme((t) => ({
                            ...t,
                            defaultBackground: {
                              ...t.defaultBackground,
                              type: 'live_wallpaper',
                              livePreset: preset.id,
                            },
                          }))
                        }
                        className={`px-1.5 py-0.5 rounded-xl text-xs font-bold border transition-all ${
                          active
                            ? 'bg-sky-500/35 border-sky-300 text-white'
                            : 'bg-[#19245A] border-indigo-400/25 text-slate-200 hover:bg-[#223072]'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {draft.theme.defaultBackground.type === 'lottie' && (
              <div className="bg-[#121B47]/80 p-3 rounded-2xl border border-indigo-400/25 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-sky-200">
                    Lottie Vector Animation (
                    {draft.theme.defaultBackground.lottieName || 'Cosmic Orbs'})
                  </span>
                  <button
                    type="button"
                    onClick={() => bgUploadInputRef.current?.click()}
                    className="px-1.5 py-1 rounded-xl bg-violet-500/30 hover:bg-violet-500/45 border border-violet-300/50 text-xs font-bold text-white inline-flex items-center gap-1"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    Choose .JSON Lottie File
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {GENERATOR_LOTTIE_PRESETS.map((lp) => {
                    const active = draft.theme.defaultBackground.lottieName === lp.label;
                    return (
                      <button
                        key={lp.id}
                        type="button"
                        onClick={() =>
                          updateTheme((t) => ({
                            ...t,
                            defaultBackground: {
                              ...t.defaultBackground,
                              type: 'lottie',
                              lottieJson: lp.json,
                              lottieName: lp.label,
                            },
                          }))
                        }
                        className={`px-1.5 py-0.5 rounded-xl text-xs font-bold border transition-all ${
                          active
                            ? 'bg-violet-500/35 border-violet-300 text-white'
                            : 'bg-[#19245A] border-indigo-400/25 text-slate-200 hover:bg-[#223072]'
                        }`}
                      >
                        {lp.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {(draft.theme.defaultBackground.type === 'video' ||
              draft.theme.defaultBackground.type === 'image' ||
              draft.theme.defaultBackground.type === 'gif') && (
              <div className="bg-[#121B47]/80 p-3 rounded-2xl border border-indigo-400/25 flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-2 text-xs text-slate-100">
                  <Film className="w-4 h-4 text-sky-300 shrink-0" />
                  <span>
                    {draft.theme.defaultBackground.mediaUrl
                      ? `${draft.theme.defaultBackground.type.toUpperCase()} background active`
                      : `No ${draft.theme.defaultBackground.type.toUpperCase()} selected yet`}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => bgUploadInputRef.current?.click()}
                    className="px-2 py-0.5 rounded-xl bg-sky-500/30 hover:bg-sky-500/45 border border-sky-300/50 text-xs font-bold text-white"
                  >
                    Browse File
                  </button>
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-200">
                    <span>Dim</span>
                    <input
                      type="range"
                      min={0}
                      max={80}
                      value={Math.round((draft.theme.defaultBackground.overlayOpacity ?? 0.25) * 100)}
                      onChange={(e) =>
                        updateTheme((t) => ({
                          ...t,
                          defaultBackground: {
                            ...t.defaultBackground,
                            overlayOpacity: Number(e.target.value) / 100,
                          },
                        }))
                      }
                      className="w-20 accent-sky-400 cursor-pointer"
                    />
                  </label>
                </div>
              </div>
            )}

            {draft.theme.defaultBackground.type === 'animation' && (
              <div
                data-testid="generator-animation-panel"
                className="bg-[#121B47]/80 p-3 rounded-2xl border border-indigo-400/25 space-y-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-sky-200 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                      Stylish Motion Animations
                    </span>
                    <span className="text-[10px] font-semibold text-indigo-200">
                      {BACKGROUND_ANIMATION_CHOICES.length} Styles
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {BACKGROUND_ANIMATION_CHOICES.map((anim) => {
                      const active =
                        (draft.theme.defaultBackground.animationStyle ?? 'aurora') === anim.id;
                      return (
                        <button
                          key={anim.id}
                          type="button"
                          onClick={() =>
                            updateTheme((t) => ({
                              ...t,
                              defaultBackground: {
                                ...t.defaultBackground,
                                type: 'animation',
                                animationStyle: anim.id,
                              },
                            }))
                          }
                          className={`p-1.5 rounded-xl text-left border transition-all ${
                            active
                              ? 'bg-sky-500/35 border-sky-300 text-white shadow-[0_0_10px_rgba(56,189,248,0.3)]'
                              : 'bg-[#19245A] border-indigo-400/25 text-slate-200 hover:bg-[#223072]'
                          }`}
                        >
                          <div
                            className="w-full h-2.5 rounded-full mb-1 border border-white/25"
                            style={{ background: anim.swatch }}
                          />
                          <span className="text-[11px] font-bold block truncate">{anim.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Inline Lottie File Quick Switcher */}
                <div className="pt-2.5 border-t border-indigo-400/20 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-violet-200">
                      Lottie File Vector Animations
                    </span>
                    <button
                      type="button"
                      onClick={() => bgUploadInputRef.current?.click()}
                      className="px-2 py-1 rounded-xl bg-violet-500/30 hover:bg-violet-500/45 border border-violet-300/50 text-[11px] font-bold text-white inline-flex items-center gap-1"
                    >
                      <Upload className="w-3 h-3" />
                      Choose .JSON Lottie File
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {GENERATOR_LOTTIE_PRESETS.map((lp) => {
                      const active =
                        draft.theme.defaultBackground.type === 'lottie' &&
                        draft.theme.defaultBackground.lottieName === lp.label;
                      return (
                        <button
                          key={lp.id}
                          type="button"
                          onClick={() =>
                            updateTheme((t) => ({
                              ...t,
                              defaultBackground: {
                                ...t.defaultBackground,
                                type: 'lottie',
                                lottieJson: lp.json,
                                lottieName: lp.label,
                              },
                            }))
                          }
                          className={`px-2 py-1 rounded-xl text-[11px] font-bold border transition-all truncate ${
                            active
                              ? 'bg-violet-500/40 border-violet-300 text-white'
                              : 'bg-[#19245A] border-indigo-400/25 text-slate-200 hover:bg-[#223072]'
                          }`}
                        >
                          {lp.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Inline Live Wallpaper Quick Switcher */}
                <div className="pt-2.5 border-t border-indigo-400/20 space-y-2">
                  <span className="text-xs font-bold text-teal-200 flex items-center gap-1.5">
                    <Wand2 className="w-3.5 h-3.5" />
                    Live Wallpaper Presets
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                    {LIVE_WALLPAPER_CHOICES.map((preset) => {
                      const active =
                        draft.theme.defaultBackground.type === 'live_wallpaper' &&
                        (draft.theme.defaultBackground.livePreset ?? 'aurora_waves') === preset.id;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() =>
                            updateTheme((t) => ({
                              ...t,
                              defaultBackground: {
                                ...t.defaultBackground,
                                type: 'live_wallpaper',
                                livePreset: preset.id,
                              },
                            }))
                          }
                          className={`px-2 py-1 rounded-xl text-[11px] font-bold border transition-all truncate ${
                            active
                              ? 'bg-teal-500/35 border-teal-300 text-white'
                              : 'bg-[#19245A] border-indigo-400/25 text-slate-200 hover:bg-[#223072]'
                          }`}
                        >
                          {preset.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Cosmic Gradient & Color Presets */}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {GENERATOR_BG_PRESETS.map((preset) => {
                const isSelected =
                  draft.theme.defaultBackground.type === preset.config.type &&
                  draft.theme.defaultBackground.gradientFrom === preset.config.gradientFrom &&
                  draft.theme.defaultBackground.gradientTo === preset.config.gradientTo;
                const swatchBg =
                  preset.config.type === 'solid'
                    ? { backgroundColor: preset.config.solidColor }
                    : {
                        background: `linear-gradient(${preset.config.gradientAngle}deg, ${preset.config.gradientFrom}, ${preset.config.gradientTo})`,
                      };
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() =>
                      updateTheme((t) => ({
                        ...t,
                        defaultBackground: { ...preset.config },
                      }))
                    }
                    className={`rounded-xl p-1.5 border text-left transition-all ${
                      isSelected
                        ? 'border-sky-400 bg-sky-500/20 shadow-[0_0_12px_rgba(56,189,248,0.4)]'
                        : 'border-indigo-400/30 bg-[#152052] hover:bg-[#1E2B6B]'
                    }`}
                  >
                    <div style={swatchBg} className="w-full h-9 rounded-lg border border-white/25 mb-1" />
                    <span className="text-[10px] font-semibold text-slate-100 block truncate">
                      {preset.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 bg-[#121B47]/80 p-3 rounded-2xl border border-indigo-400/25">
              <label className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-100">
                <span>
                  {draft.theme.defaultBackground.type === 'solid' ? 'Solid Color' : 'Gradient Start'}
                </span>
                <input
                  type="color"
                  value={normalizeHex(
                    draft.theme.defaultBackground.type === 'solid'
                      ? draft.theme.defaultBackground.solidColor
                      : draft.theme.defaultBackground.gradientFrom,
                    '#06B6D4'
                  )}
                  onChange={(e) =>
                    updateTheme((t) => ({
                      ...t,
                      defaultBackground: {
                        ...t.defaultBackground,
                        ...(t.defaultBackground.type === 'solid'
                          ? { solidColor: e.target.value }
                          : { gradientFrom: e.target.value }),
                      },
                    }))
                  }
                  className="w-9 h-7 rounded border border-white/30 bg-transparent cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-100">
                <span>Gradient End</span>
                <input
                  type="color"
                  value={normalizeHex(draft.theme.defaultBackground.gradientTo, '#7C3AED')}
                  onChange={(e) =>
                    updateTheme((t) => ({
                      ...t,
                      defaultBackground: {
                        ...t.defaultBackground,
                        gradientTo: e.target.value,
                      },
                    }))
                  }
                  className="w-9 h-7 rounded border border-white/30 bg-transparent cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-100">
                <span>Angle ({draft.theme.defaultBackground.gradientAngle}°)</span>
                <input
                  type="range"
                  min={0}
                  max={360}
                  value={draft.theme.defaultBackground.gradientAngle}
                  onChange={(e) =>
                    updateTheme((t) => ({
                      ...t,
                      defaultBackground: {
                        ...t.defaultBackground,
                        gradientAngle: Number(e.target.value),
                      },
                    }))
                  }
                  className="w-24 accent-sky-400 cursor-pointer"
                />
              </label>
            </div>
          </div>
        )}

        {activeSubTab === 'toolbar' && (
          <div className="space-y-3">
            <div>
              <span className="text-xs font-bold text-slate-100 block mb-2">
                Toolbar Top Shape
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
                {TOP_SHAPE_CHOICES.map((choice) => {
                  const selected = draft.topShape === choice.id;
                  return (
                    <button
                      key={choice.id}
                      type="button"
                      onClick={() => {
                        setPreviewApplied(false);
                        setDraft((prev) => ({
                          ...prev,
                          topShape: choice.id,
                          theme: { ...prev.theme, recommendedTopShape: choice.id },
                        }));
                      }}
                      className={`min-h-[28px] px-1.5 py-0.5 rounded-xl text-xs font-bold border transition-all ${
                        selected
                          ? 'bg-sky-500/30 border-sky-400 text-white'
                          : 'bg-[#172258] border-indigo-400/30 text-slate-200 hover:bg-[#1F2E73]'
                      }`}
                    >
                      {choice.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 bg-[#121B47]/80 p-3 rounded-2xl border border-indigo-400/25">
              <label className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-100">
                <span>Toolbar Background</span>
                <input
                  type="color"
                  value={normalizeHex(draft.theme.suggestionBar.backgroundColor, '#1E1B4B')}
                  onChange={(e) =>
                    updateTheme((t) => ({
                      ...t,
                      suggestionBar: {
                        ...t.suggestionBar,
                        backgroundColor: e.target.value,
                      },
                    }))
                  }
                  className="w-9 h-7 rounded border border-white/30 bg-transparent cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-100">
                <span>Toolbar Icon Style</span>
                <select
                  value={draft.theme.suggestionBar.iconStyle}
                  onChange={(e) =>
                    updateTheme((t) =>
                      applyIconStyleToTheme(t, e.target.value as SuggestionIconStyle)
                    )
                  }
                  className="rounded-lg bg-[#1A255C] border border-indigo-300/40 px-2 py-1 text-xs font-bold text-white"
                >
                  {ICON_STYLE_CHOICES.map((opt) => (
                    <option key={opt.id} value={opt.id} className="bg-[#10183E]">
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-100">
                <span>Animated Outline Glow</span>
                <input
                  type="checkbox"
                  checked={draft.toolbarOutlineEnabled}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      toolbarOutlineEnabled: e.target.checked,
                    }))
                  }
                  className="w-4 h-4 accent-sky-400 cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-100">
                <span>Outline Pattern</span>
                <select
                  value={draft.toolbarOutlineStyle}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      toolbarOutlineStyle: e.target.value as ToolbarOutlineStyle,
                    }))
                  }
                  className="rounded-lg bg-[#1A255C] border border-indigo-300/40 px-2 py-1 text-xs font-bold text-white"
                >
                  {OUTLINE_STYLE_CHOICES.map((opt) => (
                    <option key={opt.id} value={opt.id} className="bg-[#10183E]">
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>
        )}

        {activeSubTab === 'font' && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs sm:text-sm font-bold text-white">
                Keyboard Typography &amp; Custom Fonts ({targetSummaryLabel})
              </span>
              <input
                ref={fontUploadInputRef}
                type="file"
                accept=".ttf,.otf,.woff,.woff2,.zip"
                onChange={handleFontFileUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fontUploadInputRef.current?.click()}
                className="min-h-[26px] px-2 py-0.5 rounded-xl bg-violet-500/30 hover:bg-violet-500/45 border border-violet-300/50 text-xs font-bold text-white inline-flex items-center gap-1.5 transition-colors"
              >
                <Upload className="w-3.5 h-3.5" />
                Upload .TTF / .OTF
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 bg-[#121B47]/80 p-3 rounded-2xl border border-indigo-400/25">
              <label className="flex flex-col gap-1 text-xs font-semibold text-slate-100">
                <span>Key Font Family</span>
                <select
                  value={
                    resolvedTargetKeyStyle.customFontId
                      ? `custom:${resolvedTargetKeyStyle.customFontId}`
                      : resolvedTargetKeyStyle.fontFamily || ''
                  }
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val.startsWith('custom:')) {
                      const id = val.slice(7);
                      const asset = (state.customFonts ?? []).find((f) => f.id === id);
                      updateTargetKeyStyle({
                        customFontId: id,
                        customFontName: asset?.name,
                        fontFamily: undefined,
                      });
                    } else {
                      updateTargetKeyStyle({
                        customFontId: undefined,
                        customFontName: undefined,
                        fontFamily: val || undefined,
                      });
                    }
                  }}
                  className="min-h-[38px] rounded-xl bg-[#1A255C] border border-indigo-300/40 px-2.5 py-1 text-xs font-bold text-white"
                >
                  {BUILT_IN_KEY_FONT_OPTIONS.map((opt) => (
                    <option key={opt.label} value={opt.value} className="bg-[#10183E]">
                      {opt.label}
                    </option>
                  ))}
                  {(state.customFonts ?? []).map((asset) => (
                    <option
                      key={asset.id}
                      value={`custom:${asset.id}`}
                      className="bg-[#10183E]"
                    >
                      Custom: {asset.name}
                    </option>
                  ))}
                </select>
              </label>

              <div className="flex flex-col gap-1 text-xs font-semibold text-slate-100">
                <span>Font Weight</span>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { weight: 500, label: 'Medium' },
                    { weight: 700, label: 'Bold' },
                    { weight: 800, label: 'Heavy' },
                  ].map((w) => {
                    const active = (resolvedTargetKeyStyle.fontWeight ?? 700) === w.weight;
                    return (
                      <button
                        key={w.weight}
                        type="button"
                        onClick={() => updateTargetKeyStyle({ fontWeight: w.weight })}
                        className={`min-h-[28px] rounded-xl border text-xs font-bold transition-colors ${
                          active
                            ? 'bg-sky-500/35 border-sky-400 text-white'
                            : 'bg-[#1A255C] border-indigo-400/25 text-slate-200'
                        }`}
                      >
                        {w.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeSubTab === 'effects' && (
          <div className="space-y-3 bg-[#121B47]/80 p-3 rounded-2xl border border-indigo-400/25">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-100">
                <span>3D Key Depth ({resolvedTargetKeyStyle.keyDepth3dPx ?? 2}px)</span>
                <input
                  type="range"
                  min={0}
                  max={6}
                  value={resolvedTargetKeyStyle.keyDepth3dPx ?? 2}
                  onChange={(e) =>
                    updateTargetKeyStyle({ keyDepth3dPx: Number(e.target.value) })
                  }
                  className="w-28 accent-sky-400 cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-100">
                <span>Key Border ({resolvedTargetKeyStyle.borderWidth ?? 1}px)</span>
                <input
                  type="range"
                  min={0}
                  max={3}
                  value={resolvedTargetKeyStyle.borderWidth ?? 1}
                  onChange={(e) =>
                    updateTargetKeyStyle({ borderWidth: Number(e.target.value) })
                  }
                  className="w-28 accent-sky-400 cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-100">
                <span>Glossy Key Sheen</span>
                <input
                  type="checkbox"
                  checked={Boolean(resolvedTargetKeyStyle.glossy)}
                  onChange={(e) => updateTargetKeyStyle({ glossy: e.target.checked })}
                  className="w-4 h-4 accent-sky-400 cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-100">
                <span>Tap Sound Profile</span>
                <select
                  value={draft.soundProfile}
                  onChange={(e) => {
                    const nextProfile = e.target.value as BuiltInSoundProfile;
                    setDraft((prev) => ({ ...prev, soundProfile: nextProfile }));
                    playBuiltInSound(nextProfile, state.sound.volume);
                  }}
                  className="rounded-lg bg-[#1A255C] border border-indigo-300/40 px-2 py-1 text-xs font-bold text-white"
                >
                  {BUILTIN_SOUND_PROFILES.map((sp) => (
                    <option key={sp.id} value={sp.id} className="bg-[#10183E]">
                      {sp.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>
        )}
      </div>

      {/* Copied Backdrop Pattern Overlay Section (replaces Reset, Save Theme, Apply bar) */}
      <div
        data-testid="generator-backdrop-pattern-section"
        className="px-3 sm:px-4 py-3.5 bg-[#0A0F28]/90 border-t border-indigo-400/25"
      >
        <label className="block">
          <span className="text-xs font-bold text-sky-200 flex items-center gap-1.5 mb-1.5">
            <Layers className="w-3.5 h-3.5 text-cyan-300" />
            Backdrop Pattern Overlay
          </span>
          <select
            data-testid="generator-backdrop-pattern-select"
            value={draft.theme.defaultBackground.backdropPattern ?? 'none'}
            onChange={(e) => {
              const nextPattern = e.target.value as BackdropPatternType;
              updateTheme((t) => ({
                ...t,
                defaultBackground: {
                  ...t.defaultBackground,
                  backdropPattern: nextPattern,
                },
              }));
            }}
            className="w-full min-h-[38px] rounded-2xl border-2 border-cyan-400/80 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-400/30 bg-[#141F52] px-3 py-1.5 text-xs sm:text-sm font-semibold text-white shadow-sm focus:outline-none transition-colors"
          >
            {BACKDROP_PATTERN_CHOICES.map((pat) => (
              <option key={pat.id} value={pat.id} className="bg-[#10183E] text-white">
                {pat.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Preview Modal */}
      <CompactKeyboardPreviewModal
        open={previewModalOpen}
        theme={draft.theme}
        alreadyApplied={previewApplied}
        state={state}
        activePreviewLayoutId={activePreviewLayoutId}
        onApply={() => {
          setPreviewModalOpen(false);
          setApplyDialogOpen(true);
        }}
        onClose={() => setPreviewModalOpen(false)}
      />

      {/* Backup Dialog */}
      <ThemeBackupDialog
        isOpen={backupDialogOpen}
        onClose={() => setBackupDialogOpen(false)}
        onConfirm={handleConfirmSafBackup}
        layouts={state.layouts}
        themeName={draft.theme.name.trim() || 'Cosmic Studio Theme'}
      />

      {/* Import Dialog */}
      <ThemeImportDialog
        isOpen={importDialogOpen}
        onClose={() => {
          setImportDialogOpen(false);
          setPendingImportTheme(null);
        }}
        onConfirm={handleConfirmSafImport}
        layouts={state.layouts}
        importedTheme={pendingImportTheme!}
      />

      {/* Save As Dialog */}
      <ThemeSaveAsDialog
        isOpen={saveDialogOpen}
        onClose={() => setSaveDialogOpen(false)}
        onConfirm={handleConfirmSaveAs}
        layouts={state.layouts}
        initialName={draft.theme.name}
      />

      {/* Apply Dialog */}
      <ThemeApplyDialog
        isOpen={applyDialogOpen}
        onClose={() => setApplyDialogOpen(false)}
        onConfirm={handleConfirmApply}
        layouts={state.layouts}
        theme={draft.theme}
      />
    </div>
  );
};
