import React, { memo, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRightLeft,
  Check,
  Copy,
  Download,
  Eye,
  Heart,
  Layers,
  LayoutGrid,
  Paintbrush,
  Sparkles,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { ThemeLayoutTargetDialog } from '../ThemeLayoutSelectionDialogs';
import {
  DEFAULT_PANDORA_ANIMATED_CONFIG,
  DEFAULT_SUGGESTION_BAR_CONFIG,
  DEFAULT_TOOLBAR_OUTLINE_CONFIG,
} from '../../data/defaultData';
import {
  HomeTab,
  KeyboardKey,
  KeyboardTheme,
  PandoraParticleEffect,
  TalGolState,
} from '../../types/keyboard';
import { parseExternalPlayStoreTheme } from '../../utils/playStoreThemeBridge';
import { downloadJsonFile } from '../../utils/storage';
import {
  applyThemeToScope,
  getThemeAssignmentStatus,
} from '../../utils/themeLayoutTargeting';
import {
  enforcePandoraClassicLimit,
  filterThemesForTalGolCategory,
  getEffectiveThemeCategory,
  moveThemeToCategory,
  PANDORA_CLASSIC_MAX_THEMES,
} from '../../utils/themePresetBundles';
import {
  DewdropClipboardBubbleSvg,
  DewdropEmojiBubbleSvg,
  DewdropGifBubbleSvg,
  DewdropPaletteBubbleSvg,
  DewdropSettingsBubbleSvg,
  DewdropTalGolEmblemSvg,
} from '../SuggestionBarIcons';
import { ThemeBackgroundLayer } from '../ThemeBackgroundLayer';
import { getThemeVariantKeyOverride, SchemeMotifStickerSvg } from '../ThemeVariantRenderers';
import { PandoraAnimatedTab, PandoraWorldPreset } from './PandoraAnimatedTab';
import { CompactKeyboardPreviewModal } from './CompactKeyboardPreviewModal';

interface TalGolThemesTabProps {
  state: TalGolState;
  activePreviewLayoutId: string;
  onUpdateState: (updater: (prev: TalGolState) => TalGolState) => void;
  onNavigateTab: (tab: HomeTab) => void;
}

type TalGolThemeCategoryId =
  | 'pandora_classic'
  | 'pandora_animated'
  | 'nature'
  | 'animated'
  | 'colorful'
  | 'trending'
  | 'new_arrivals'
  | 'popular'
  | '3d_glassy'
  | 'gradient'
  | 'cute_cartoon'
  | 'live_wallpaper'
  | 'premium';

const TALGOL_THEME_CATEGORIES: Array<{
  id: TalGolThemeCategoryId;
  label: string;
  subtitle: string;
}> = [
  {
    id: 'pandora_classic',
    label: 'Pandora classic',
    subtitle: 'Theme ও Pandora ট্যাবের সমস্ত থিম, স্কিম, ফেভারিট ও কাস্টম কালেকশন',
  },
  {
    id: 'pandora_animated',
    label: 'Pandora animated',
    subtitle: 'চলমান অ্যানিমেটেড কীবোর্ড থিম, পার্টিকেল ওভারলে ও রিয়্যাকটিভ ইফেক্ট',
  },
  { id: 'nature', label: 'Nature', subtitle: 'প্রকৃতি, আকাশ, সমুদ্র ও সবুজ বনের থিম' },
  { id: 'animated', label: 'Animated', subtitle: 'বিশেষ মোশন ও অ্যানিমেটেড থিম কালেকশন' },
  { id: 'colorful', label: 'colorful', subtitle: 'রঙিন, নিয়ন ও গ্র্যাডিয়েন্ট থিম কালেকশন' },
  { id: 'trending', label: 'Trending', subtitle: 'সবার পছন্দের ট্রেন্ডিং থিমসমূহ' },
  { id: 'new_arrivals', label: 'New Arrivals', subtitle: 'নতুন যুক্ত হওয়া কীবোর্ড থিম' },
  { id: 'popular', label: 'Popular', subtitle: 'সবচেয়ে জনপ্রিয় থিম সমূহ' },
  { id: '3d_glassy', label: '3D & Glassy', subtitle: 'ত্রিমাত্রিক কী-ক্যাপ ও কাঁচের গ্লসি থিম' },
  { id: 'gradient', label: 'Gradient', subtitle: 'মসৃণ রঙের ব্লেন্ড ও ডুয়োটোন থিম' },
  { id: 'cute_cartoon', label: 'Cute & Cartoon', subtitle: 'কিউট কার্টুন ও ফ্যান্টাসি থিম' },
  { id: 'live_wallpaper', label: 'Live Wallpaper', subtitle: 'লাইভ ওয়ালপেপার সমৃদ্ধ কীবোর্ড থিম' },
  { id: 'premium', label: 'Premium', subtitle: 'প্রিমিয়াম ডিজাইনার থিম কালেকশন' },
];

type ClassicSubFilter = 'all' | 'ready' | 'schemes' | 'favorites' | 'custom';

const MINI_PREVIEW_ROWS: KeyboardKey[][] = [
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'].map((d) => ({
    id: `t-num-${d}`,
    label: d,
    role: 'char',
    singlePress: d,
    doublePress: '',
    triplePress: '',
    shiftOutput: d,
    longPressAction: 'None',
  })),
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'].map((ch) => ({
    id: `t-r1-${ch}`,
    label: ch,
    role: 'char',
    singlePress: ch,
    doublePress: '',
    triplePress: '',
    shiftOutput: ch,
    longPressAction: 'None',
  })),
  [
    {
      id: 't-shift',
      label: '⇧',
      role: 'shift',
      singlePress: '',
      doublePress: '',
      triplePress: '',
      shiftOutput: '',
      longPressAction: 'None',
      width: 1.35,
    },
    ...['Z', 'X', 'C', 'V', 'B', 'N', 'M'].map((ch) => ({
      id: `t-r2-${ch}`,
      label: ch,
      role: 'char' as const,
      singlePress: ch,
      doublePress: '',
      triplePress: '',
      shiftOutput: ch,
      longPressAction: 'None' as const,
    })),
    {
      id: 't-bs',
      label: '⌫',
      role: 'backspace',
      singlePress: '',
      doublePress: '',
      triplePress: '',
      shiftOutput: '',
      longPressAction: 'None',
      width: 1.35,
    },
  ],
  [
    {
      id: 't-sym',
      label: '?123',
      role: 'symbol',
      singlePress: '',
      doublePress: '',
      triplePress: '',
      shiftOutput: '',
      longPressAction: 'None',
      width: 1.35,
    },
    {
      id: 't-space',
      label: 'Space',
      role: 'space',
      singlePress: ' ',
      doublePress: '',
      triplePress: '',
      shiftOutput: ' ',
      longPressAction: 'None',
      width: 4.5,
    },
    {
      id: 't-enter',
      label: '↵',
      role: 'enter',
      singlePress: '\n',
      doublePress: '',
      triplePress: '',
      shiftOutput: '\n',
      longPressAction: 'None',
      width: 1.35,
    },
  ],
];

const PandoraMiniKeyboardCardPreview: React.FC<{
  theme: KeyboardTheme;
  tall?: boolean;
}> = memo(({ theme, tall = false }) => {
  const rows =
    theme.themeVariant === 'neon_rgb_edge' ? MINI_PREVIEW_ROWS.slice(1) : MINI_PREVIEW_ROWS;

  const isDualMini = theme.recommendedTopShape === 'dual_toolbar_bar';
  const isSingleMini = theme.recommendedTopShape === 'single_dewdrop_bar';

  return (
    <div className="relative rounded-xl overflow-hidden border border-slate-200/80 p-2 space-y-1">
      <ThemeBackgroundLayer config={theme.defaultBackground} staticPreview={!tall} />

      {isDualMini ? (
        <div className="relative z-10 space-y-1">
          <div
            className="h-5 px-2 rounded-full flex items-center justify-between border border-white/90"
            style={{
              background:
                'linear-gradient(180deg, rgba(228,247,255,0.9) 0%, rgba(160,222,255,0.8) 55%, rgba(212,243,255,0.88) 100%)',
            }}
          >
            <div className="flex items-center gap-1">
              <DewdropTalGolEmblemSvg className="w-3.5 h-3.5" />
              <span className="text-[8px] font-extrabold italic text-blue-700">TalGol</span>
            </div>
            <div className="flex items-center gap-1">
              <DewdropEmojiBubbleSvg className="w-3.5 h-3.5" />
              <DewdropGifBubbleSvg className="w-3.5 h-3.5" />
              <DewdropClipboardBubbleSvg className="w-3.5 h-3.5" />
              <DewdropPaletteBubbleSvg className="w-3.5 h-3.5" />
              <DewdropSettingsBubbleSvg className="w-3.5 h-3.5" />
            </div>
          </div>
          <div
            className="h-4 px-2 rounded-full flex items-center justify-between text-[8px] font-bold border border-white/90 text-slate-900"
            style={{
              background:
                'linear-gradient(180deg, rgba(224,245,255,0.88) 0%, rgba(145,214,252,0.80) 55%, rgba(210,242,255,0.90) 100%)',
            }}
          >
            <span className="w-2.5 h-2.5 rounded-full bg-violet-500 text-white flex items-center justify-center text-[7px]">
              &gt;
            </span>
            <span>বাংলা | ভালো | সুন্দর | সবাই</span>
            <span className="w-2.5 h-2.5 rounded-full bg-sky-500 text-white flex items-center justify-center text-[7px]">
              v
            </span>
          </div>
        </div>
      ) : isSingleMini ? (
        <div
          className="relative z-10 h-5 px-2 rounded-full flex items-center justify-between text-[8px] font-bold border border-white/90 text-slate-900"
          style={{
            background:
              'linear-gradient(180deg, rgba(228,247,255,0.92) 0%, rgba(160,222,255,0.84) 55%, rgba(212,243,255,0.90) 100%)',
          }}
        >
          <DewdropTalGolEmblemSvg className="w-3.5 h-3.5" />
          <span>বাংলা | ভালো | সুন্দর</span>
          <DewdropSettingsBubbleSvg className="w-3.5 h-3.5" />
        </div>
      ) : (
        <div
          className="relative z-10 h-5 px-2 rounded-md flex items-center justify-between text-[10px] font-medium"
          style={{
            backgroundColor: theme.suggestionBar.backgroundColor,
            color: theme.suggestionBar.textColor,
          }}
        >
          <span>আমি · TalGol · বাংলা</span>
          <span className="opacity-70">{theme.name}</span>
        </div>
      )}

      <div className="relative z-10 space-y-1">
        {rows.map((row, rIdx) => (
          <div key={rIdx} className="flex items-center gap-1">
            {row.map((key, kIdx) => {
              const isSpecial = key.role && key.role !== 'char';
              const variant = getThemeVariantKeyOverride(
                theme,
                key,
                rIdx,
                kIdx,
                row.length,
                false,
                false
              );
              const bg = isSpecial ? theme.specialKeyBgColor : theme.keyStyle.backgroundColor;
              const fg = isSpecial ? theme.specialKeyTextColor : theme.keyStyle.textColor;

              return (
                <div
                  key={key.id}
                  style={{
                    flex: `${key.width ?? 1} 1 0%`,
                    backgroundColor: bg,
                    color: fg,
                    borderRadius: `${Math.min(10, theme.keyStyle.cornerRadius)}px`,
                    border: theme.keyStyle.borderWidth
                      ? `${Math.min(1.5, theme.keyStyle.borderWidth)}px solid ${
                          theme.keyStyle.borderColor || 'rgba(255,255,255,0.2)'
                        }`
                      : undefined,
                    ...(variant?.stylePatch ?? {}),
                  }}
                  className={`${
                    tall ? 'h-7 text-[10px]' : 'h-6 text-[9px]'
                  } flex items-center justify-center font-semibold select-none overflow-hidden`}
                >
                  {variant?.stickerVariant && variant?.stickerRole ? (
                    <SchemeMotifStickerSvg
                      variant={variant.stickerVariant}
                      role={variant.stickerRole}
                      className={
                        variant.stickerVariant === 'nature_dewdrop_crystal' &&
                        variant.stickerRole === 'space'
                          ? 'w-full h-full'
                          : variant.stickerRole === 'space'
                          ? 'w-12 h-4'
                          : 'w-4 h-4'
                      }
                    />
                  ) : variant?.isNeonSpacebar ? (
                    <span className="w-8 h-[1.5px] rounded-full bg-white/35 block" />
                  ) : (
                    <span className="truncate px-0.5">
                      {theme.themeVariant === 'neon_rgb_edge' && key.role === 'char'
                        ? key.label.toLowerCase()
                        : key.label}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
});

export const TalGolThemesTab: React.FC<TalGolThemesTabProps> = memo(({
  state,
  activePreviewLayoutId,
  onUpdateState,
  onNavigateTab,
}) => {
  const [selectedCategory, setSelectedCategory] =
    useState<TalGolThemeCategoryId>('pandora_classic');
  const [subFilter, setSubFilter] = useState<ClassicSubFilter>('all');
  const [previewThemeId, setPreviewThemeId] = useState<string>(state.activeThemeId);
  const [selectedPreviewLayoutIds, setSelectedPreviewLayoutIds] = useState<string[]>(() => {
    const initialId =
      activePreviewLayoutId ||
      state.settings.defaultLayouts.main ||
      state.layouts[0]?.id;
    return initialId ? [initialId] : [];
  });
  const [fullScreenPreviewTarget, setFullScreenPreviewTarget] = useState<{
    theme: KeyboardTheme;
    particleOverlay: PandoraParticleEffect;
    animatedPreset?: PandoraWorldPreset;
  } | null>(null);
  const [moveDialogTheme, setMoveDialogTheme] = useState<KeyboardTheme | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const importThemeRef = useRef<HTMLInputElement | null>(null);

  const validSelectedPreviewLayoutIds = useMemo(() => {
    const validIds = selectedPreviewLayoutIds.filter((id) =>
      state.layouts.some((l) => l.id === id)
    );
    if (validIds.length > 0) return validIds;
    const fallback =
      activePreviewLayoutId ||
      state.settings.defaultLayouts.main ||
      state.layouts[0]?.id;
    return fallback ? [fallback] : [];
  }, [
    selectedPreviewLayoutIds,
    state.layouts,
    activePreviewLayoutId,
    state.settings.defaultLayouts.main,
  ]);

  const togglePreviewLayoutId = (layoutId: string) => {
    setSelectedPreviewLayoutIds((prev) => {
      const valid = prev.filter((id) => state.layouts.some((l) => l.id === id));
      if (valid.includes(layoutId)) {
        if (valid.length <= 1) return valid;
        return valid.filter((id) => id !== layoutId);
      }
      return [...valid, layoutId];
    });
  };

  const flash = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice((c) => (c === msg ? null : c)), 2500);
  };

  const activeTheme = useMemo(
    () => state.themes.find((t) => t.id === state.activeThemeId) || state.themes[0],
    [state.themes, state.activeThemeId]
  );

  const selectedPreviewTheme = useMemo(
    () => state.themes.find((t) => t.id === previewThemeId) || activeTheme,
    [state.themes, previewThemeId, activeTheme]
  );

  const pandoraClassicThemes = useMemo(
    () => filterThemesForTalGolCategory(state.themes, 'pandora_classic'),
    [state.themes]
  );

  useEffect(() => {
    const rawClassicCount = state.themes.filter(
      (t) => getEffectiveThemeCategory(t) === 'pandora_classic'
    ).length;
    if (rawClassicCount > PANDORA_CLASSIC_MAX_THEMES) {
      onUpdateState((prev) => {
        const trimmed = enforcePandoraClassicLimit(prev.themes, PANDORA_CLASSIC_MAX_THEMES);
        const stillHasActive = trimmed.some((t) => t.id === prev.activeThemeId);
        return {
          ...prev,
          themes: trimmed,
          activeThemeId: stillHasActive ? prev.activeThemeId : trimmed[0]?.id ?? prev.activeThemeId,
        };
      });
    }
  }, [state.themes, onUpdateState]);

  const filteredClassicThemes = useMemo(() => {
    if (subFilter === 'ready') {
      return pandoraClassicThemes.filter((t) => t.source === 'ready');
    }
    if (subFilter === 'schemes') {
      return pandoraClassicThemes.filter(
        (t) =>
          t.id === 'theme-scheme-1' ||
          t.id === 'theme-scheme-2' ||
          t.name.toLowerCase().startsWith('scheme')
      );
    }
    if (subFilter === 'favorites') {
      return pandoraClassicThemes.filter((t) => t.isFavorite);
    }
    if (subFilter === 'custom') {
      return pandoraClassicThemes.filter((t) => t.source === 'custom' || t.source === 'playstore');
    }
    return pandoraClassicThemes;
  }, [pandoraClassicThemes, subFilter]);

  const natureThemes = useMemo(
    () => filterThemesForTalGolCategory(state.themes, 'nature'),
    [state.themes]
  );

  const selectedCategoryThemes = useMemo(
    () => filterThemesForTalGolCategory(state.themes, selectedCategory),
    [state.themes, selectedCategory]
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const cat of TALGOL_THEME_CATEGORIES) {
      counts[cat.id] = 0;
    }
    for (const theme of state.themes) {
      const eff = getEffectiveThemeCategory(theme);
      counts[eff] = (counts[eff] ?? 0) + 1;
    }
    return counts;
  }, [state.themes]);

  const [layoutTargetThemeId, setLayoutTargetThemeId] = useState<string | null>(null);
  const layoutTargetTheme = useMemo(
    () => (layoutTargetThemeId ? state.themes.find((t) => t.id === layoutTargetThemeId) || null : null),
    [layoutTargetThemeId, state.themes]
  );

  const applyTheme = (theme: KeyboardTheme) => {
    const hasSpecific = Array.isArray(theme.applicableLayouts) && theme.applicableLayouts.length > 0;
    onUpdateState((prev) =>
      applyThemeToScope(
        prev,
        theme,
        hasSpecific ? 'single' : 'all',
        theme.applicableLayouts ?? []
      )
    );

    setPreviewThemeId(theme.id);
    flash(
      hasSpecific
        ? `Applied "${theme.name}" to ${theme.applicableLayouts!.length} layout(s)`
        : theme.recommendedTopShape
        ? `Applied "${theme.name}" with Dual Toolbar & Dewdrop Suggestion Bar`
        : `Applied "${theme.name}" to all layouts`
    );
  };

  const selectForPreview = (theme: KeyboardTheme) => {
    setPreviewThemeId(theme.id);
  };

  const toggleFavorite = (themeId: string) => {
    onUpdateState((prev) => ({
      ...prev,
      themes: prev.themes.map((t) => (t.id === themeId ? { ...t, isFavorite: !t.isFavorite } : t)),
    }));
  };

  const handleMoveThemeCategory = (theme: KeyboardTheme, targetCategory: TalGolThemeCategoryId) => {
    const targetMeta = TALGOL_THEME_CATEGORIES.find((c) => c.id === targetCategory);
    onUpdateState((prev) => ({
      ...prev,
      themes: moveThemeToCategory(prev.themes, theme.id, targetCategory),
    }));
    flash(`Moved "${theme.name}" to ${targetMeta?.label ?? targetCategory}`);
  };

  const duplicateScheme = (theme: KeyboardTheme) => {
    const schemeCount =
      state.themes.filter((t) => t.name.toLowerCase().startsWith('scheme')).length + 1;
    const copy: KeyboardTheme = {
      ...theme,
      id: `theme-pandora-${Date.now()}`,
      name: `Scheme ${schemeCount}`,
      source: 'custom',
      isFavorite: true,
      perKeyStyles: { ...(theme.perKeyStyles ?? {}) },
      perLayoutBackgrounds: { ...(theme.perLayoutBackgrounds ?? {}) },
    };
    onUpdateState((prev) => ({
      ...prev,
      themes: [copy, ...prev.themes],
    }));
    setPreviewThemeId(copy.id);
    flash(`Saved copy "${copy.name}" — tap Apply to set`);
  };

  const deleteCustomTheme = (themeId: string) => {
    onUpdateState((prev) => {
      const remaining = prev.themes.filter((t) => t.id !== themeId);
      return {
        ...prev,
        themes: remaining,
        activeThemeId:
          prev.activeThemeId === themeId ? remaining[0]?.id ?? prev.activeThemeId : prev.activeThemeId,
      };
    });
    flash('Deleted custom theme');
  };

  const handleExportTheme = () => {
    const target = selectedPreviewTheme || activeTheme;
    downloadJsonFile(target, target.name || 'talgol_theme');
    flash(`Exported ${target.name}.json`);
  };

  const handleImportTheme = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = parseExternalPlayStoreTheme(text, file.name);
      if (!parsed) {
        flash('Invalid theme JSON/XML file');
        return;
      }
      const imported: KeyboardTheme = {
        ...parsed,
        id: `theme-import-${Date.now()}`,
        source: 'custom',
      };
      onUpdateState((prev) => ({
        ...prev,
        themes: [imported, ...prev.themes],
      }));
      setSubFilter('custom');
      setPreviewThemeId(imported.id);
      flash(`Imported "${imported.name}" — previewing now`);
    } catch {
      flash('Could not parse theme file');
    } finally {
      e.target.value = '';
    }
  };

  const buildTempThemeFromPreset = (preset: PandoraWorldPreset): KeyboardTheme => {
    const animatedThemeId = `theme-pandora-anim-${preset.id}`;
    return {
      ...activeTheme,
      id: animatedThemeId,
      name: `${preset.name} (Animated)`,
      source: 'custom',
      themeVariant: undefined,
      disableVariantStickers: true,
      accentColor: preset.accentColor,
      specialKeyBgColor: preset.accentColor,
      specialKeyTextColor: '#0F172A',
      defaultBackground: preset.livePreset
        ? {
            type: 'live_wallpaper',
            solidColor: preset.gradientFrom,
            gradientFrom: preset.gradientFrom,
            gradientTo: preset.gradientTo,
            gradientAngle: 135,
            livePreset: preset.livePreset,
          }
        : {
            type: 'animation',
            solidColor: preset.gradientFrom,
            gradientFrom: preset.gradientFrom,
            gradientTo: preset.gradientTo,
            gradientAngle: 135,
            animationStyle: 'aurora',
          },
      perLayoutBackgrounds: {},
      keyStyle: {
        ...activeTheme.keyStyle,
        backgroundColor: preset.keyBg,
        textColor: preset.keyText,
        borderWidth: 1,
        borderColor: `${preset.accentColor}55`,
        glossy: true,
      },
    };
  };

  const applyAnimatedPreset = (preset: PandoraWorldPreset) => {
    onUpdateState((prev) => {
      const animatedThemeId = `theme-pandora-anim-${preset.id}`;
      const baseTheme = prev.themes.find((t) => t.id === prev.activeThemeId) ?? prev.themes[0];
      const existingAnimTheme = prev.themes.find((t) => t.id === animatedThemeId);
      const builtTheme: KeyboardTheme = {
        ...baseTheme,
        id: animatedThemeId,
        name: `${preset.name} (Animated)`,
        source: 'custom',
        themeVariant: undefined,
        disableVariantStickers: true,
        accentColor: preset.accentColor,
        specialKeyBgColor: preset.accentColor,
        specialKeyTextColor: '#0F172A',
        defaultBackground: preset.livePreset
          ? {
              type: 'live_wallpaper',
              solidColor: preset.gradientFrom,
              gradientFrom: preset.gradientFrom,
              gradientTo: preset.gradientTo,
              gradientAngle: 135,
              livePreset: preset.livePreset,
            }
          : {
              type: 'animation',
              solidColor: preset.gradientFrom,
              gradientFrom: preset.gradientFrom,
              gradientTo: preset.gradientTo,
              gradientAngle: 135,
              animationStyle: 'aurora',
            },
        perLayoutBackgrounds: {},
        keyStyle: {
          ...baseTheme.keyStyle,
          backgroundColor: preset.keyBg,
          textColor: preset.keyText,
          borderWidth: 1,
          borderColor: `${preset.accentColor}55`,
          glossy: true,
        },
      };

      const nextThemes = existingAnimTheme
        ? prev.themes.map((t) => (t.id === animatedThemeId ? builtTheme : t))
        : [builtTheme, ...prev.themes];

      return {
        ...prev,
        themes: nextThemes,
        activeThemeId: animatedThemeId,
        effect: {
          ...prev.effect,
          pressEffectEnabled: true,
          pressEffect: preset.pressEffect,
          toolbarOutline: {
            ...DEFAULT_TOOLBAR_OUTLINE_CONFIG,
            ...(prev.effect.toolbarOutline ?? {}),
            enabled: true,
            style: preset.outlineStyle,
          },
          suggestionBarConfig: {
            ...DEFAULT_SUGGESTION_BAR_CONFIG,
            ...(prev.effect.suggestionBarConfig ?? {}),
            themeId: preset.sugThemeId,
          },
          pandoraAnimated: {
            ...DEFAULT_PANDORA_ANIMATED_CONFIG,
            ...(prev.effect.pandoraAnimated ?? {}),
            enabled: true,
            presetId: preset.id,
            particleOverlay: preset.particleOverlay,
          },
        },
      };
    });
    flash(`Applied "${preset.bnName}" to keyboard!`);
  };

  const activeCategoryMeta =
    TALGOL_THEME_CATEGORIES.find((c) => c.id === selectedCategory) || TALGOL_THEME_CATEGORIES[0];

  const isPreviewSameAsActive = selectedPreviewTheme.id === state.activeThemeId;

  const renderCardActions = (theme: KeyboardTheme, isActive: boolean) => (
    <div
      data-testid="theme-card-actions-row"
      className="flex flex-nowrap items-center justify-between gap-1 pt-2 border-t border-slate-100"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex flex-nowrap items-center gap-1 min-w-0">
        <button
          type="button"
          onClick={() => duplicateScheme(theme)}
          className="px-1.5 py-0.5 rounded-lg border border-sky-200 bg-sky-50/90 hover:bg-sky-100 text-sky-900 text-[11px] font-bold inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors active:scale-95"
          title="Save editable copy"
        >
          <Copy className="w-3 h-3 text-sky-600 shrink-0" />
          <span>Copy</span>
        </button>

        <button
          type="button"
          onClick={() => setMoveDialogTheme(theme)}
          className="px-1.5 py-0.5 rounded-lg border border-emerald-200 bg-emerald-50/90 hover:bg-emerald-100 text-emerald-900 text-[11px] font-bold inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors active:scale-95"
          title={`Move ${theme.name} to category`}
        >
          <ArrowRightLeft className="w-3 h-3 text-emerald-600 shrink-0" />
          <span>Move</span>
        </button>

        <button
          type="button"
          onClick={() => {
            selectForPreview(theme);
            setFullScreenPreviewTarget({
              theme,
              particleOverlay: 'none',
            });
          }}
          className="px-1.5 py-0.5 rounded-lg border border-violet-200 bg-violet-50/90 hover:bg-violet-100 text-violet-900 text-[11px] font-bold inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors active:scale-95"
        >
          <Eye className="w-3 h-3 text-violet-600 shrink-0" />
          <span>Preview</span>
        </button>
      </div>

      <button
        type="button"
        onClick={() => applyTheme(theme)}
        className={`px-2 py-0.5 rounded-lg text-[11px] font-extrabold inline-flex items-center gap-1 whitespace-nowrap shrink-0 ml-auto shadow-xs transition-colors active:scale-95 ${
          isActive
            ? 'bg-gradient-to-r from-teal-600 to-emerald-600 text-white'
            : 'bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 hover:from-blue-500 hover:to-indigo-600 text-white'
        }`}
      >
        <Check className="w-3 h-3 shrink-0 stroke-[2.5]" />
        <span>{isActive ? 'Applied' : 'Apply'}</span>
      </button>
    </div>
  );

  const renderThemeCardItem = (theme: KeyboardTheme, showDelete = false) => {
    const status = getThemeAssignmentStatus(state, theme.id);
    const isActive = status.isAnyActive;
    const isPreviewSelected = theme.id === selectedPreviewTheme.id;
    return (
      <div
        key={theme.id}
        onClick={() => selectForPreview(theme)}
        className={`talgol-perf-card cursor-pointer bg-gradient-to-br from-white via-slate-50/50 to-indigo-50/30 rounded-3xl border-2 p-5 flex flex-col justify-between gap-4 transition-[border-color,box-shadow] shadow-[0_12px_40px_rgba(0,0,0,0.06)] hover:shadow-[0_18px_50px_rgba(0,0,0,0.12)] ${
          isActive
            ? 'border-teal-500 ring-4 ring-teal-500/25 bg-teal-50/20'
            : isPreviewSelected
            ? 'border-indigo-500 ring-4 ring-indigo-500/25 bg-indigo-50/20'
            : 'border-slate-200/80 hover:border-slate-300'
        }`}
      >
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <h3 className="text-base font-bold text-slate-900 truncate">
                  {theme.name}
                </h3>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLayoutTargetThemeId(theme.id);
                  }}
                  className="p-1.5 rounded-xl text-teal-700 hover:text-teal-900 hover:bg-teal-50 border border-teal-200/80 transition-colors shrink-0 shadow-2xs flex items-center gap-1 bg-teal-50/50"
                  title="Layout selection / লেআউট নির্বাচন"
                  aria-label={`Select layouts for ${theme.name}`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                </button>
                {theme.recommendedTopShape === 'dual_toolbar_bar' && (
                  <span className="px-2 py-0.5 rounded-lg bg-sky-100 text-sky-800 text-[10px] font-bold">
                    Dual Bar
                  </span>
                )}
                {isActive ? (
                  <span className="text-[11px] font-semibold text-teal-700 whitespace-nowrap">
                    {status.assignedLayoutIds.length > 0 && !status.isGlobalActive
                      ? `· Active (${status.assignedLayoutIds.length} layout${status.assignedLayoutIds.length > 1 ? 's' : ''})`
                      : '· Active'}
                  </span>
                ) : isPreviewSelected ? (
                  <span className="text-[11px] font-semibold text-indigo-700 whitespace-nowrap">
                    · Previewing
                  </span>
                ) : null}
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {showDelete && (theme.source === 'custom' || theme.source === 'playstore') && (
                <button
                  type="button"
                  aria-label={`Delete ${theme.name}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteCustomTheme(theme.id);
                  }}
                  className="w-8 h-8 rounded-full border border-rose-200 bg-rose-50 text-rose-500 hover:bg-rose-100 transition-colors shrink-0 flex items-center justify-center shadow-xs active:scale-90"
                  title="Delete Custom Theme"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite(theme.id);
                }}
                className={`w-8 h-8 rounded-full border transition-colors shrink-0 flex items-center justify-center shadow-xs active:scale-90 ${
                  theme.isFavorite
                    ? 'text-rose-500 bg-gradient-to-br from-pink-50 to-rose-100 border-rose-300'
                    : 'text-slate-400 bg-white border-slate-200 hover:text-rose-500 hover:border-rose-200'
                }`}
                title="Toggle Favorite"
              >
                <Heart className={`w-4 h-4 ${theme.isFavorite ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>

          <PandoraMiniKeyboardCardPreview theme={theme} />
        </div>

        {renderCardActions(theme, isActive)}
      </div>
    );
  };

  return (
    <div className="space-y-5">
      {/* Header + 13-Category Horizontal Scrollbar */}
      <div className="bg-teal-50/45 border border-teal-200 rounded-2xl p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-teal-700">
              <Sparkles className="w-3.5 h-3.5" />
              <span>TalGol Themes</span>
              <span aria-hidden="true">·</span>
              <span>Active: {activeTheme?.name}</span>
            </div>
            <h1 className="text-xl font-bold text-slate-900 mt-1 text-balance">
              {activeCategoryMeta.label}
            </h1>
          </div>

          <button
            type="button"
            onClick={() => onNavigateTab('theme_studio')}
            className="px-2 py-0.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 min-h-[28px]"
          >
            <Paintbrush className="w-3.5 h-3.5" />
            Theme Editor Studio
          </button>
        </div>

        {/* Horizontal Scroll Bar for all 13 Theme Categories */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 pt-1 border-t border-slate-100">
          {TALGOL_THEME_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            const catCount = categoryCounts[cat.id] ?? 0;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-2 py-0.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 min-h-[28px] transition-all border ${
                  active
                    ? 'bg-teal-600 border-teal-600 text-white shadow-sm'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {cat.label}
                {catCount > 0 ? ` (${catCount})` : ''}
              </button>
            );
          })}
        </div>

        {/* Multi-Select Preview Layout Selector */}
        <div
          data-testid="talgol-themes-preview-layouts"
          className="pt-2 border-t border-teal-100/80 space-y-1.5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-bold text-slate-700">
              Preview Layouts ({validSelectedPreviewLayoutIds.length} selected · একাধিক সিলেক্ট করলে Swipe করে প্রিভিউ দেখা যাবে)
            </span>
            <button
              type="button"
              onClick={() => {
                const allIds = state.layouts.map((l) => l.id);
                setSelectedPreviewLayoutIds(
                  validSelectedPreviewLayoutIds.length === allIds.length
                    ? [activePreviewLayoutId || allIds[0]].filter(Boolean)
                    : allIds
                );
              }}
              className="px-2 py-0.5 rounded-lg bg-white border border-teal-200 text-[10px] font-bold text-teal-800 hover:bg-teal-50"
            >
              {validSelectedPreviewLayoutIds.length === state.layouts.length
                ? 'Reset to Active Layout'
                : 'Select All Layouts'}
            </button>
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            {state.layouts.map((lay) => {
              const selected = validSelectedPreviewLayoutIds.includes(lay.id);
              return (
                <button
                  key={lay.id}
                  type="button"
                  onClick={() => togglePreviewLayoutId(lay.id)}
                  className={`px-2 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap shrink-0 border flex items-center gap-1 transition-colors ${
                    selected
                      ? 'bg-indigo-600 border-indigo-600 text-white shadow-2xs'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {selected && <Check className="w-3 h-3 shrink-0" />}
                  <span>{lay.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {notice && (
          <div className="text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 rounded-xl px-3.5 py-2 flex items-center gap-2">
            <Check className="w-4 h-4 shrink-0" />
            <span>{notice}</span>
          </div>
        )}
      </div>

      {/* Category 1: Pandora classic (Combines Theme tab + Pandora tab) */}
      {selectedCategory === 'pandora_classic' && (
        <div className="space-y-5">
          {/* Immediate Selected Theme Preview Bar (Preview before Apply) */}
          {selectedPreviewTheme && (
            <div className="bg-sky-50/45 border-2 border-sky-300/70 rounded-2xl p-4 sm:p-5 space-y-3 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-teal-700 uppercase tracking-wide">
                      Live Theme Preview
                    </span>
                    {isPreviewSameAsActive ? (
                      <span className="text-[11px] font-semibold text-emerald-700">
                        · Active on Keyboard
                      </span>
                    ) : (
                      <span className="text-[11px] font-semibold text-amber-700">
                        · Preview Mode
                      </span>
                    )}
                  </div>
                  <h2 className="text-base font-bold text-slate-900 truncate mt-0.5">
                    {selectedPreviewTheme.name}
                  </h2>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setFullScreenPreviewTarget({
                        theme: selectedPreviewTheme,
                        particleOverlay: 'none',
                      })
                    }
                    className="px-2 py-0.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-800 flex items-center gap-1.5 min-h-[28px]"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Preview
                  </button>
                  <button
                    type="button"
                    onClick={() => applyTheme(selectedPreviewTheme)}
                    className={`px-2 py-0.5 rounded-xl text-xs font-bold flex items-center gap-1.5 min-h-[28px] transition-colors ${
                      isPreviewSameAsActive
                        ? 'bg-teal-600 text-white'
                        : 'bg-slate-900 hover:bg-slate-800 text-white'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    {isPreviewSameAsActive ? 'Applied to Keyboard' : 'Apply Theme'}
                  </button>
                </div>
              </div>

              <PandoraMiniKeyboardCardPreview theme={selectedPreviewTheme} tall />
            </div>
          )}

          {/* Classic Filter Strip & Theme Backup/Import */}
          <div className="bg-amber-50/45 border border-amber-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl overflow-x-auto no-scrollbar">
              {(
                [
                  { id: 'all', label: `All (${pandoraClassicThemes.length})` },
                  { id: 'ready', label: 'Ready Themes' },
                  { id: 'schemes', label: 'Saved Schemes' },
                  { id: 'favorites', label: 'Favorites' },
                  { id: 'custom', label: 'My Custom' },
                ] as Array<{ id: ClassicSubFilter; label: string }>
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSubFilter(item.id)}
                  className={`px-2 py-0.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    subFilter === item.id
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleExportTheme}
                className="px-2 py-0.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-800 flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                Backup Theme
              </button>
              <button
                type="button"
                onClick={() => importThemeRef.current?.click()}
                className="px-2 py-0.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-1.5"
              >
                <Upload className="w-3.5 h-3.5" />
                Import JSON / XML
              </button>
              <input
                ref={importThemeRef}
                type="file"
                accept=".json,.xml,application/json,text/xml"
                onChange={handleImportTheme}
                className="hidden"
              />
            </div>
          </div>

          {/* Pandora Style Theme Grid */}
          {filteredClassicThemes.length === 0 ? (
            <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-8 text-center text-xs text-slate-500">
              এই ফিল্টারে কোনো থিম নেই। অন্য সাব-ফিল্টার দেখুন অথবা Theme Editor Studio থেকে নতুন থিম তৈরি করুন।
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredClassicThemes.map((theme) => renderThemeCardItem(theme, true))}
            </div>
          )}
        </div>
      )}

      {/* Category 2: Pandora animated */}
      {selectedCategory === 'pandora_animated' && (
        <div className="space-y-4">
          {selectedCategoryThemes.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-sm font-bold text-slate-900">
                Moved to Pandora animated ({selectedCategoryThemes.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedCategoryThemes.map((theme) => renderThemeCardItem(theme, false))}
              </div>
            </div>
          )}
          <PandoraAnimatedTab
            state={state}
            onUpdateState={onUpdateState}
            onPreviewPreset={(preset) => {
              const tempTheme = buildTempThemeFromPreset(preset);
              setFullScreenPreviewTarget({
                theme: tempTheme,
                particleOverlay: preset.particleOverlay,
                animatedPreset: preset,
              });
            }}
          />
        </div>
      )}

      {/* Category 3: Nature */}
      {selectedCategory === 'nature' && (
        <div className="space-y-4">
          <div className="bg-emerald-50/60 border border-emerald-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-bold text-emerald-950">
                Nature Dewdrop &amp; Scenic Themes ({natureThemes.length})
              </h2>
              <p className="text-xs text-emerald-800 mt-0.5">
                Nature Dewdrop Crystal থিম Apply করলে উপরে TalGol Dual Toolbar, Dewdrop আইকন এবং গ্লাস সাজেশন বার অটোমেটিক সেট হবে।
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab('effect')}
              className="px-2 py-0.5 rounded-xl bg-white border border-emerald-200 hover:bg-emerald-50 text-xs font-semibold text-emerald-900"
            >
              Effect Tab এ Top Shape দেখুন
            </button>
          </div>

          {natureThemes.length === 0 ? (
            <div className="bg-white border border-dashed border-emerald-300 rounded-2xl p-6 text-center text-xs text-slate-600">
              এই ক্যাটাগরিতে বর্তমানে কোনো থিম নেই। অন্য ক্যাটাগরি থেকে মুভ করে আনতে পারেন।
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {natureThemes.map((theme) => renderThemeCardItem(theme, false))}
            </div>
          )}
        </div>
      )}

      {/* Categories 4–13: Render All Moved / Assigned Themes + Empty Fallback */}
      {selectedCategory !== 'pandora_classic' &&
        selectedCategory !== 'pandora_animated' &&
        selectedCategory !== 'nature' &&
        (selectedCategoryThemes.length > 0 ? (
          <div className="space-y-4">
            <div className="bg-violet-50/55 border border-violet-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-bold text-slate-900">
                  {activeCategoryMeta.label} ({selectedCategoryThemes.length})
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">{activeCategoryMeta.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCategory('pandora_classic')}
                className="px-2 py-0.5 rounded-xl bg-white border border-violet-200 hover:bg-violet-50 text-xs font-semibold text-violet-900"
              >
                + আরো থিম আনুন
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {selectedCategoryThemes.map((theme) => renderThemeCardItem(theme, true))}
            </div>
          </div>
        ) : (
          <div className="bg-violet-50/45 border border-dashed border-violet-300 rounded-2xl p-8 text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-600 flex items-center justify-center mx-auto">
              <Layers className="w-6 h-6" />
            </div>
            <h2 className="text-base font-bold text-slate-900">{activeCategoryMeta.label}</h2>
            <p className="text-xs text-slate-600 max-w-md mx-auto">
              অন্য যেকোনো ক্যাটাগরির থিম কার্ড থেকে &ldquo;Move&rdquo; বাটনে ক্লিক করে সহজেই এখানে থিম মুভ করে রাখতে পারবেন।
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory('pandora_classic')}
                className="px-2 py-0.5 rounded-xl bg-teal-600 text-white text-xs font-semibold"
              >
                Pandora classic
              </button>
              <button
                type="button"
                onClick={() => setSelectedCategory('nature')}
                className="px-2 py-0.5 rounded-xl bg-emerald-600 text-white text-xs font-semibold"
              >
                Nature
              </button>
              <button
                type="button"
                onClick={() => setSelectedCategory('pandora_animated')}
                className="px-2 py-0.5 rounded-xl bg-fuchsia-600 text-white text-xs font-semibold"
              >
                Pandora animated
              </button>
            </div>
          </div>
        ))}

      {/* Move Theme Category Dialog Box */}
      {moveDialogTheme && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Move ${moveDialogTheme.name} to category`}
          className="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setMoveDialogTheme(null)}
        >
          <div
            className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-md w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 bg-gradient-to-r from-teal-50 via-sky-50 to-indigo-50 border-b border-slate-200 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-teal-700 uppercase tracking-wide">
                  <ArrowRightLeft className="w-3.5 h-3.5" />
                  <span>Move Theme to Category</span>
                </div>
                <h3 className="text-base font-extrabold text-slate-900 truncate mt-0.5">
                  {moveDialogTheme.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setMoveDialogTheme(null)}
                aria-label="Close move category dialog"
                className="p-1 rounded-xl border border-slate-200 bg-white text-slate-500 hover:text-slate-900"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3 max-h-[65vh] overflow-y-auto space-y-1.5">
              {TALGOL_THEME_CATEGORIES.map((catOption) => {
                const currentCat = getEffectiveThemeCategory(moveDialogTheme) as TalGolThemeCategoryId;
                const isCurrent = currentCat === catOption.id;
                const count = categoryCounts[catOption.id] ?? 0;
                return (
                  <button
                    key={catOption.id}
                    type="button"
                    onClick={() => {
                      handleMoveThemeCategory(moveDialogTheme, catOption.id);
                      setMoveDialogTheme(null);
                    }}
                    className={`w-full text-left px-2 py-1 rounded-xl border transition-all flex items-center justify-between gap-3 ${
                      isCurrent
                        ? 'bg-teal-50 border-teal-500 ring-1 ring-teal-500/25'
                        : 'bg-white border-slate-200 hover:border-teal-300 hover:bg-teal-50/40'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-slate-900">
                          {catOption.label}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-500 tabular-nums">
                          ({count})
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500 truncate mt-0.5">
                        {catOption.subtitle}
                      </div>
                    </div>
                    {isCurrent && (
                      <span className="px-2 py-0.5 rounded-lg bg-teal-600 text-white text-[10px] font-bold shrink-0 flex items-center gap-1">
                        <Check className="w-3 h-3" />
                        Current
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Compact Keyboard-Only Preview Modal (Keyboard + Apply below) */}
      <CompactKeyboardPreviewModal
        open={Boolean(fullScreenPreviewTarget)}
        theme={fullScreenPreviewTarget?.theme ?? null}
        particleOverlay={fullScreenPreviewTarget?.particleOverlay ?? 'none'}
        alreadyApplied={
          Boolean(
            fullScreenPreviewTarget &&
              fullScreenPreviewTarget.theme.id === state.activeThemeId
          )
        }
        state={state}
        activePreviewLayoutId={activePreviewLayoutId}
        previewLayoutIds={
          fullScreenPreviewTarget?.theme.applicableLayouts &&
          fullScreenPreviewTarget.theme.applicableLayouts.length > 0
            ? fullScreenPreviewTarget.theme.applicableLayouts
            : validSelectedPreviewLayoutIds
        }
        onApply={() => {
          if (!fullScreenPreviewTarget) return;
          if (fullScreenPreviewTarget.animatedPreset) {
            applyAnimatedPreset(fullScreenPreviewTarget.animatedPreset);
          } else {
            applyTheme(fullScreenPreviewTarget.theme);
          }
          setFullScreenPreviewTarget(null);
        }}
        onClose={() => setFullScreenPreviewTarget(null)}
      />

      {/* Layout Target Dialog */}
      {layoutTargetTheme && (
        <ThemeLayoutTargetDialog
          isOpen={Boolean(layoutTargetTheme)}
          onClose={() => setLayoutTargetThemeId(null)}
          onSave={(scope, selectedLayoutIds) => {
            const updatedLayouts = scope === 'single' ? selectedLayoutIds : [];
            const targetId = layoutTargetTheme.id;
            const targetName = layoutTargetTheme.name;
            onUpdateState((prev) => ({
              ...prev,
              themes: prev.themes.map((t) =>
                t.id === targetId
                  ? { ...t, applicableLayouts: updatedLayouts }
                  : t
              ),
            }));
            flash(
              updatedLayouts.length > 0
                ? `"${targetName}" এর জন্য ${updatedLayouts.length}টি লেআউট নির্বাচিত হয়েছে — এখন Apply চাপুন`
                : `"${targetName}" সকল লেআউটের জন্য নির্ধারিত হয়েছে`
            );
          }}
          layouts={state.layouts}
          theme={layoutTargetTheme}
        />
      )}
    </div>
  );
});
