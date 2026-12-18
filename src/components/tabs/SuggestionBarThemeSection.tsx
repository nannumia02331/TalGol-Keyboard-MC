import React, { useMemo, useState } from 'react';
import { Check, Copy, Eye, Layers, Palette, Plus, Sparkles, Trash2, Type } from 'lucide-react';
import {
  SUGGESTION_BAR_THEMES,
  SuggestionBarThemeDef,
  SuggestionThemeCategory,
  mapVisualStyleToDefaultThemeId,
  resolveSuggestionBarVisuals,
} from '../../data/suggestionThemes';
import {
  CustomFontAsset,
  KeyboardTheme,
  SuggestionBarBgMode,
  SuggestionBarColorMode,
  SuggestionBarConfig,
  SuggestionBarThemeId,
  SuggestionBarVisualStyle,
  SuggestionEntranceAnimation,
  SuggestionTapEffect,
  TalGolState,
} from '../../types/keyboard';
import { BUILT_IN_KEY_FONT_OPTIONS } from '../../utils/fontManager';

interface SuggestionBarThemeSectionProps {
  state: TalGolState;
  activeTheme: KeyboardTheme;
  sugCfg: SuggestionBarConfig;
  onUpdateSuggestionCfg: (patch: Partial<SuggestionBarConfig>) => void;
}

const SAMPLE_PREVIEW_CHIPS = ['বাংলা', 'TalGol', 'কিবোর্ড', 'Style'];

const CATEGORY_TABS: Array<{ id: 'all' | 'custom' | SuggestionThemeCategory; label: string }> = [
  { id: 'all', label: 'সবগুলো (37+)' },
  { id: 'nature', label: 'Nature (1)' },
  { id: 'live_wallpaper', label: 'Live Wallpaper (6)' },
  { id: 'animated', label: 'Animated (10)' },
  { id: 'colorful', label: 'Colorful (6)' },
  { id: 'premium', label: 'Premium (5)' },
  { id: 'creative', label: 'Creative & 3D (4)' },
  { id: 'solid_gradient', label: 'Solid & Gradient (5)' },
  { id: 'custom', label: 'আমার কাস্টম থিম' },
];

const QUICK_VISUAL_STYLES: Array<{
  id: SuggestionBarVisualStyle;
  title: string;
  desc: string;
  themeId: SuggestionBarThemeId | null;
  bgMode: SuggestionBarBgMode;
}> = [
  {
    id: 'aurora_bar',
    title: 'Aurora Bar',
    desc: 'মেরুপ্রভা রঙিন অ্যানিমেটেড শিমার',
    themeId: 'aurora_glow',
    bgMode: 'theme',
  },
  {
    id: 'glassmorphism',
    title: 'Glassmorphism',
    desc: 'স্বচ্ছ ঝাপসা কাঁচ ও সফট হাইলাইট',
    themeId: 'frosted_glass',
    bgMode: 'theme',
  },
  {
    id: 'cyberpunk_neon',
    title: 'Cyberpunk Neon',
    desc: 'ডার্ক বেসে নিয়নের উজ্জ্বল পালস',
    themeId: 'neon_pulse',
    bgMode: 'theme',
  },
  {
    id: 'claymorphism_3d',
    title: '3D Arcade / Clay',
    desc: 'নরম ও ফোলা থ্রিডি চিপ বাটন',
    themeId: '3d_arcade',
    bgMode: 'theme',
  },
  {
    id: 'minimalist_pastel',
    title: 'Minimalist Pastel',
    desc: 'চোখের আরামদায়ক নরম প্যাস্টেল',
    themeId: 'pastel_dream',
    bgMode: 'theme',
  },
  {
    id: 'neon_glass',
    title: 'Rainbow Glass',
    desc: 'রঙিন স্বচ্ছ কাঁচ ও গ্র্যাডিয়েন্ট',
    themeId: 'rainbow_glass',
    bgMode: 'theme',
  },
  {
    id: 'neumorphic_soft',
    title: 'Soft Neumorphic',
    desc: 'সফট ৩ডি শ্যাডো ও মসৃণ বর্ডার',
    themeId: 'soft_neumorphism',
    bgMode: 'theme',
  },
  {
    id: 'holographic_bar',
    title: 'Holographic HUD',
    desc: 'সায়ান স্ক্যানলাইন ও সাই-ফাই লুক',
    themeId: 'holographic_hud',
    bgMode: 'theme',
  },
  {
    id: 'sunset_pill',
    title: 'Sunset Pill',
    desc: 'কমলা-বেগুনি সূর্যাস্ত গ্র্যাডিয়েন্ট',
    themeId: 'sunset_vibe',
    bgMode: 'theme',
  },
  {
    id: 'gradient_style',
    title: 'Custom Gradient',
    desc: 'নিজের পছন্দের ২ রঙের গ্র্যাডিয়েন্ট',
    themeId: null,
    bgMode: 'gradient',
  },
  {
    id: 'solid_color',
    title: 'Custom Solid Color',
    desc: 'পছন্দের যেকোনো একটি সলিড কালার',
    themeId: null,
    bgMode: 'solid',
  },
  {
    id: 'theme_default',
    title: 'Keyboard Theme Sync',
    desc: 'অ্যাক্টিভ কিবোর্ড থিমের সাথে ম্যাচ',
    themeId: null,
    bgMode: 'theme',
  },
];

function resolvePreviewFont(
  spec: string | undefined,
  customFonts: CustomFontAsset[]
): string | undefined {
  if (!spec || !spec.trim()) return undefined;
  if (spec.startsWith('__custom__:')) {
    const id = spec.slice('__custom__:'.length);
    const asset = customFonts.find((f) => f.id === id);
    if (asset) {
      return `'${asset.family}', 'Plus Jakarta Sans', 'Hind Siliguri', sans-serif`;
    }
  }
  return spec;
}

export const SuggestionBarThemeSection: React.FC<SuggestionBarThemeSectionProps> = ({
  state,
  activeTheme,
  sugCfg,
  onUpdateSuggestionCfg,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'custom' | SuggestionThemeCategory>('all');
  const [previewThemeId, setPreviewThemeId] = useState<SuggestionBarThemeId | null>(null);
  const [previewModeOverride, setPreviewModeOverride] = useState<SuggestionBarColorMode | null>(null);
  const [tappedChipIdx, setTappedChipIdx] = useState<number | null>(null);
  const [editingCustom, setEditingCustom] = useState<{
    id: string;
    name: string;
    bnTitle: string;
    bnDesc: string;
    barBg: string;
    textColor: string;
    borderColor: string;
    chipBg: string;
    chipBorder: string;
    chipText: string;
    primaryChipBg: string;
    primaryChipText: string;
    accentColor: string;
    animationClass: string;
    particleKind: string;
  } | null>(null);

  const activeAppliedThemeId =
    sugCfg.themeId !== undefined
      ? sugCfg.themeId
      : mapVisualStyleToDefaultThemeId(sugCfg.visualStyle);

  const effectivePreviewThemeId = previewThemeId ?? activeAppliedThemeId;
  const effectivePreviewMode = previewModeOverride ?? sugCfg.colorMode ?? 'auto';
  const hasPendingPreview =
    previewThemeId !== null && previewThemeId !== activeAppliedThemeId;

  const previewVisuals = useMemo(() => {
    const merged: SuggestionBarConfig = {
      ...sugCfg,
      colorMode: effectivePreviewMode,
      bgMode: hasPendingPreview ? 'theme' : sugCfg.bgMode,
    };
    return resolveSuggestionBarVisuals(
      merged,
      activeTheme,
      true,
      effectivePreviewThemeId
    );
  }, [sugCfg, activeTheme, effectivePreviewMode, hasPendingPreview, effectivePreviewThemeId]);

  const customThemeDefs: SuggestionBarThemeDef[] = useMemo(
    () =>
      (sugCfg.customThemes ?? []).map((ct) => ({
        id: ct.id,
        name: ct.name,
        bnTitle: ct.bnTitle,
        bnDesc: ct.bnDesc,
        category: (ct.category as SuggestionThemeCategory) || 'creative',
        isAnimated: Boolean(ct.isAnimated),
        particleKind: (ct.particleKind as SuggestionBarThemeDef['particleKind']) || 'none',
        animationClass: ct.animationClass || '',
        badge: 'Custom',
        light: {
          barBg: ct.barBg,
          textColor: ct.textColor,
          borderColor: ct.borderColor,
          chipBg: ct.chipBg,
          chipBorder: ct.chipBorder,
          chipText: ct.chipText,
          primaryChipBg: ct.primaryChipBg,
          primaryChipText: ct.primaryChipText,
          accentColor: ct.accentColor,
          dynamicChips: ct.dynamicChips?.length
            ? ct.dynamicChips
            : [ct.accentColor, '#38BDF8', '#A855F7', '#F59E0B'],
        },
        dark: {
          barBg: ct.barBg,
          textColor: ct.textColor,
          borderColor: ct.borderColor,
          chipBg: ct.chipBg,
          chipBorder: ct.chipBorder,
          chipText: ct.chipText,
          primaryChipBg: ct.primaryChipBg,
          primaryChipText: ct.primaryChipText,
          accentColor: ct.accentColor,
          dynamicChips: ct.dynamicChips?.length
            ? ct.dynamicChips
            : [ct.accentColor, '#38BDF8', '#A855F7', '#F59E0B'],
        },
      })),
    [sugCfg.customThemes]
  );

  const filteredThemes = useMemo(() => {
    const combined = [...customThemeDefs, ...SUGGESTION_BAR_THEMES];
    if (categoryFilter === 'custom') return customThemeDefs;
    if (categoryFilter === 'all') return combined;
    return combined.filter((t) => t.category === categoryFilter);
  }, [categoryFilter, customThemeDefs]);

  const startCopyAndEditTheme = (theme: SuggestionBarThemeDef, isExistingCustom = false) => {
    const pal = theme[effectivePreviewMode === 'light' ? 'light' : 'dark'];
    setEditingCustom({
      id: isExistingCustom ? String(theme.id) : `sug-custom-${Date.now()}`,
      name: isExistingCustom ? theme.name : `${theme.name} Copy`,
      bnTitle: isExistingCustom ? theme.bnTitle : `${theme.bnTitle} (কপি)`,
      bnDesc: theme.bnDesc,
      barBg: pal.barBg,
      textColor: pal.textColor.startsWith('#') ? pal.textColor : '#FFFFFF',
      borderColor: pal.borderColor.startsWith('#') ? pal.borderColor : pal.accentColor,
      chipBg: pal.chipBg,
      chipBorder: pal.chipBorder,
      chipText: pal.chipText.startsWith('#') ? pal.chipText : '#FFFFFF',
      primaryChipBg: pal.primaryChipBg,
      primaryChipText: pal.primaryChipText.startsWith('#') ? pal.primaryChipText : '#FFFFFF',
      accentColor: pal.accentColor.startsWith('#') ? pal.accentColor : '#2DD4BF',
      animationClass: theme.animationClass || '',
      particleKind: theme.particleKind || 'none',
    });
  };

  const saveCustomSuggestionTheme = () => {
    if (!editingCustom) return;
    const prev = sugCfg.customThemes ?? [];
    const record = {
      id: editingCustom.id,
      name: editingCustom.name.trim() || 'Custom Bar Theme',
      bnTitle: editingCustom.bnTitle.trim() || 'কাস্টম থিম',
      bnDesc: editingCustom.bnDesc.trim() || 'নিজের তৈরি সাজেশন বার থিম',
      barBg: editingCustom.barBg,
      textColor: editingCustom.textColor,
      borderColor: editingCustom.borderColor,
      chipBg: editingCustom.chipBg,
      chipBorder: editingCustom.chipBorder,
      chipText: editingCustom.chipText,
      primaryChipBg: editingCustom.primaryChipBg,
      primaryChipText: editingCustom.primaryChipText,
      accentColor: editingCustom.accentColor,
      dynamicChips: [editingCustom.accentColor, '#38BDF8', '#A855F7', '#F59E0B'],
      isAnimated: Boolean(editingCustom.animationClass),
      animationClass: editingCustom.animationClass,
      particleKind: editingCustom.particleKind,
      category: 'creative',
    };
    const exists = prev.some((x) => x.id === record.id);
    const nextList = exists ? prev.map((x) => (x.id === record.id ? record : x)) : [record, ...prev];
    onUpdateSuggestionCfg({
      customThemes: nextList,
      themeId: record.id,
      bgMode: 'theme',
    });
    setPreviewThemeId(null);
    setEditingCustom(null);
  };

  const deleteCustomTheme = (id: string) => {
    const next = (sugCfg.customThemes ?? []).filter((x) => x.id !== id);
    onUpdateSuggestionCfg({
      customThemes: next,
      ...(sugCfg.themeId === id ? { themeId: 'aurora_glow' } : {}),
    });
  };

  const bnResolvedFont = resolvePreviewFont(sugCfg.bnFontFamily, state.customFonts ?? []);
  const enResolvedFont = resolvePreviewFont(sugCfg.enFontFamily, state.customFonts ?? []);
  const chipFontSize = sugCfg.fontSizePx ?? 13;

  const currentBgMode: SuggestionBarBgMode =
    sugCfg.bgMode === 'solid' || sugCfg.bgMode === 'gradient'
      ? sugCfg.bgMode
      : sugCfg.visualStyle === 'solid_color'
      ? 'solid'
      : sugCfg.visualStyle === 'gradient_style'
      ? 'gradient'
      : 'theme';

  const commitTheme = (themeId: SuggestionBarThemeId) => {
    onUpdateSuggestionCfg({
      themeId,
      bgMode: 'theme',
      visualStyle:
        themeId === 'frosted_glass'
          ? 'glassmorphism'
          : themeId === 'neon_pulse'
          ? 'cyberpunk_neon'
          : themeId === '3d_arcade'
          ? 'claymorphism_3d'
          : themeId === 'pastel_dream'
          ? 'minimalist_pastel'
          : themeId === 'aurora_glow'
          ? 'aurora_bar'
          : themeId === 'rainbow_glass'
          ? 'neon_glass'
          : themeId === 'soft_neumorphism'
          ? 'neumorphic_soft'
          : themeId === 'holographic_hud'
          ? 'holographic_bar'
          : themeId === 'sunset_vibe'
          ? 'sunset_pill'
          : sugCfg.visualStyle,
    });
    setPreviewThemeId(null);
  };

  const renderPreviewParticles = () => {
    const kind = previewVisuals.particleKind;
    if (kind === 'none') return null;
    if (kind === 'sparkles' || kind === 'stars') {
      return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-85">
          {[14, 34, 58, 76, 90].map((leftPct, i) => (
            <span
              key={leftPct}
              className="absolute text-[9px] text-amber-200 animate-talgol-sug-particle"
              style={{
                left: `${leftPct}%`,
                top: i % 2 === 0 ? '20%' : '56%',
                animationDelay: `${i * 0.45}s`,
                ['--talgol-sug-speed-dur' as string]: previewVisuals.speedDurationSec,
              }}
            >
              {kind === 'stars' ? '★' : '✦'}
            </span>
          ))}
        </div>
      );
    }
    if (kind === 'bubbles' || kind === 'embers') {
      return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-75">
          {[12, 29, 52, 71, 88].map((leftPct, i) => (
            <span
              key={leftPct}
              className="absolute rounded-full animate-talgol-sug-particle"
              style={{
                left: `${leftPct}%`,
                bottom: '4px',
                width: `${5 + (i % 3) * 2}px`,
                height: `${5 + (i % 3) * 2}px`,
                background:
                  kind === 'embers'
                    ? i % 2 === 0
                      ? '#FDE047'
                      : '#FB923C'
                    : 'rgba(255,255,255,0.42)',
                border: kind === 'bubbles' ? '1px solid rgba(255,255,255,0.65)' : undefined,
                animationDelay: `${i * 0.4}s`,
                ['--talgol-sug-speed-dur' as string]: previewVisuals.speedDurationSec,
              }}
            />
          ))}
        </div>
      );
    }
    if (kind === 'sakura') {
      return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-80">
          {[16, 40, 66, 86].map((leftPct, i) => (
            <span
              key={leftPct}
              className="absolute w-2.5 h-1.5 rounded-full bg-pink-300/85 animate-talgol-sug-particle"
              style={{
                left: `${leftPct}%`,
                top: '22%',
                transform: `rotate(${25 + i * 22}deg)`,
                animationDelay: `${i * 0.5}s`,
                ['--talgol-sug-speed-dur' as string]: previewVisuals.speedDurationSec,
              }}
            />
          ))}
        </div>
      );
    }
    if (kind === 'scanline') {
      return (
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-16 animate-talgol-sug-scanline opacity-60"
          style={{
            background: `linear-gradient(90deg, transparent, ${previewVisuals.accentColor}66, transparent)`,
            ['--talgol-sug-speed-dur' as string]: previewVisuals.speedDurationSec,
          }}
        />
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Live Interactive Preview Stage (Preview Before Applying) */}
      <div className="bg-cyan-50/45 border border-cyan-200 rounded-2xl p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-indigo-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Palette className="w-5 h-5" />
            </div>
            <h2 className="text-base font-bold text-slate-900">
              Suggestion Bar Style &amp; Live Preview
            </h2>
          </div>

          {/* Quick Preview Light / Dark Toggle */}
          <div className="flex items-center gap-1 bg-slate-100 rounded-xl p-1">
            {(
              [
                { id: 'auto', label: 'Auto' },
                { id: 'dark', label: 'Dark' },
                { id: 'light', label: 'Light' },
              ] as Array<{ id: SuggestionBarColorMode; label: string }>
            ).map((m) => {
              const active = effectivePreviewMode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    setPreviewModeOverride(m.id);
                    onUpdateSuggestionCfg({ colorMode: m.id });
                  }}
                  className={`px-1.5 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                    active ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Simulated Live Suggestion Bar */}
        <div
          className={`rounded-2xl p-4 transition-colors ${
            previewVisuals.resolvedMode === 'dark' ? 'bg-slate-950' : 'bg-slate-200/80'
          }`}
        >
          <div
            className={`relative overflow-hidden min-h-[50px] px-3 py-2 flex items-center gap-2 transition-all ${
              previewVisuals.barAnimClass
            } ${sugCfg.customBorderEnabled ? '' : 'rounded-xl'}`}
            style={previewVisuals.barStyle}
          >
            {renderPreviewParticles()}

            <span
              className="relative z-10 w-7 h-7 rounded-lg flex items-center justify-center shrink-0 font-bold text-xs"
              style={{
                background: `${previewVisuals.accentColor}26`,
                color: previewVisuals.accentColor,
              }}
            >
              ✦
            </span>

            <div className="relative z-10 flex-1 flex items-center gap-2 overflow-x-auto no-scrollbar">
              {SAMPLE_PREVIEW_CHIPS.map((word, idx) => {
                const isPrimary = idx === 0;
                const isBangla = /[\u0980-\u09FF]/.test(word);
                const fontFamily = isBangla ? bnResolvedFont : enResolvedFont;
                const dynColor =
                  sugCfg.dynamicChipColors && previewVisuals.dynamicChipColors.length > 0
                    ? previewVisuals.dynamicChipColors[
                        idx % previewVisuals.dynamicChipColors.length
                      ]
                    : undefined;
                const chipStyle: React.CSSProperties = {
                  ...(isPrimary ? previewVisuals.primaryChipStyle : previewVisuals.chipBaseStyle),
                  ...(dynColor && !isPrimary
                    ? {
                        borderColor: `${dynColor}88`,
                        boxShadow: `0 2px 8px ${dynColor}26`,
                      }
                    : {}),
                  ...(fontFamily ? { fontFamily } : {}),
                  fontSize: `${chipFontSize}px`,
                };

                return (
                  <button
                    key={word}
                    type="button"
                    onClick={() => {
                      setTappedChipIdx(idx);
                      window.setTimeout(() => setTappedChipIdx(null), 320);
                    }}
                    className={`px-2 py-1 font-semibold whitespace-nowrap transition-transform cursor-pointer ${
                      tappedChipIdx === idx ? 'scale-90' : 'hover:scale-[1.03]'
                    } ${
                      isPrimary && sugCfg.ambientGlowOnPrimary
                        ? 'animate-talgol-sug-shimmer'
                        : ''
                    }`}
                    style={chipStyle}
                  >
                    {word}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 text-slate-400">
              <Eye className="w-3.5 h-3.5 text-teal-400" />
              <span className={previewVisuals.resolvedMode === 'dark' ? 'text-slate-200' : 'text-slate-700'}>
                {hasPendingPreview ? 'Previewing Theme: ' : 'Active Style: '}
                <strong>
                  {currentBgMode === 'solid' && !hasPendingPreview
                    ? 'Custom Solid Color'
                    : currentBgMode === 'gradient' && !hasPendingPreview
                    ? 'Custom Gradient Style'
                    : previewVisuals.themeDef?.bnTitle ?? 'Keyboard Theme Default'}
                </strong>
              </span>
            </div>

            {hasPendingPreview && previewThemeId && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPreviewThemeId(null)}
                  className="px-2 py-1 rounded-lg bg-slate-700 hover:bg-slate-600 text-white text-[11px] font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => commitTheme(previewThemeId)}
                  className="px-2 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white text-[11px] font-bold flex items-center gap-1 shadow-sm"
                >
                  <Check className="w-3.5 h-3.5" />
                  Apply Theme
                </button>
              </div>
            )}
          </div>
        </div>

        {/* 1. Background Mode Switcher (Theme / Gradient Style / Solid Color Style) */}
        <div className="space-y-3 pt-2 border-t border-slate-100">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
              1. Background Mode (Theme / Gradient / Solid Color)
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'theme', label: 'Theme Preset' },
                  { id: 'gradient', label: 'Gradient Style' },
                  { id: 'solid', label: 'Solid Color Style' },
                ] as Array<{ id: SuggestionBarBgMode; label: string }>
              ).map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => {
                    setPreviewThemeId(null);
                    onUpdateSuggestionCfg({
                      bgMode: mode.id,
                      ...(mode.id === 'solid'
                        ? { visualStyle: 'solid_color' }
                        : mode.id === 'gradient'
                        ? { visualStyle: 'gradient_style' }
                        : {}),
                    });
                  }}
                  className={`px-2 py-0.5 rounded-xl text-xs font-semibold border transition-all ${
                    currentBgMode === mode.id
                      ? 'border-teal-600 bg-teal-50 text-teal-800'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>
          </div>

          {/* Solid & Gradient Custom Pickers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-slate-50/80 border border-slate-200 rounded-xl p-3.5">
            {currentBgMode === 'solid' ? (
              <label className="sm:col-span-2 flex items-center justify-between gap-3 bg-white rounded-xl border border-slate-200 px-3 py-2">
                <span className="text-xs font-semibold text-slate-800">
                  Solid Background Color
                </span>
                <input
                  type="color"
                  value={sugCfg.customBgColor || '#111827'}
                  onChange={(e) =>
                    onUpdateSuggestionCfg({
                      bgMode: 'solid',
                      visualStyle: 'solid_color',
                      customBgColor: e.target.value,
                    })
                  }
                  className="w-10 h-7 rounded-lg border border-slate-200 cursor-pointer"
                />
              </label>
            ) : currentBgMode === 'gradient' ? (
              <>
                <label className="flex items-center justify-between gap-2 bg-white rounded-xl border border-slate-200 px-3 py-2">
                  <span className="text-xs font-semibold text-slate-800">Gradient Start</span>
                  <input
                    type="color"
                    value={sugCfg.customGradientFrom || '#4F46E5'}
                    onChange={(e) =>
                      onUpdateSuggestionCfg({
                        bgMode: 'gradient',
                        visualStyle: 'gradient_style',
                        customGradientFrom: e.target.value,
                      })
                    }
                    className="w-9 h-7 rounded-lg border border-slate-200 cursor-pointer"
                  />
                </label>
                <label className="flex items-center justify-between gap-2 bg-white rounded-xl border border-slate-200 px-3 py-2">
                  <span className="text-xs font-semibold text-slate-800">Gradient End</span>
                  <input
                    type="color"
                    value={sugCfg.customGradientTo || '#06B6D4'}
                    onChange={(e) =>
                      onUpdateSuggestionCfg({
                        bgMode: 'gradient',
                        visualStyle: 'gradient_style',
                        customGradientTo: e.target.value,
                      })
                    }
                    className="w-9 h-7 rounded-lg border border-slate-200 cursor-pointer"
                  />
                </label>
                <label className="bg-white rounded-xl border border-slate-200 px-3 py-2">
                  <span className="text-[11px] font-semibold text-slate-700 block">
                    Gradient Angle ({sugCfg.customGradientAngle ?? 115}deg)
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={360}
                    step={5}
                    value={sugCfg.customGradientAngle ?? 115}
                    onChange={(e) =>
                      onUpdateSuggestionCfg({
                        bgMode: 'gradient',
                        visualStyle: 'gradient_style',
                        customGradientAngle: Number(e.target.value),
                      })
                    }
                    className="w-full accent-teal-600"
                  />
                </label>
              </>
            ) : (
              <div className="sm:col-span-2 lg:col-span-3" />
            )}

            <div className="flex items-center justify-between gap-2 bg-white rounded-xl border border-slate-200 px-3 py-2">
              <span className="text-xs font-semibold text-slate-800">Custom Text</span>
              <div className="flex items-center gap-1.5">
                <input
                  type="color"
                  value={sugCfg.customTextColor || '#FFFFFF'}
                  onChange={(e) => onUpdateSuggestionCfg({ customTextColor: e.target.value })}
                  className="w-8 h-7 rounded-lg border border-slate-200 cursor-pointer"
                />
                {sugCfg.customTextColor && (
                  <button
                    type="button"
                    onClick={() => onUpdateSuggestionCfg({ customTextColor: '' })}
                    className="text-[10px] font-bold text-rose-600 hover:underline"
                  >
                    Auto
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Quick Suggestion Bar Style Presets */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
            {QUICK_VISUAL_STYLES.map((item) => {
              const active =
                sugCfg.visualStyle === item.id &&
                (item.bgMode === currentBgMode) &&
                (!item.themeId || activeAppliedThemeId === item.themeId);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setPreviewThemeId(null);
                    onUpdateSuggestionCfg({
                      visualStyle: item.id,
                      bgMode: item.bgMode,
                      themeId: item.themeId,
                    });
                  }}
                  className={`p-1.5 rounded-xl border text-left transition-all ${
                    active
                      ? 'border-teal-600 bg-teal-50/70 ring-1 ring-teal-500'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="text-xs font-bold text-slate-900">{item.title}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Extra Customization Controls (Dynamic Color, Glass, Border, Speed, Fonts) */}
        <div className="space-y-3 pt-3 border-t border-slate-100">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600">
            <Layers className="w-3.5 h-3.5 text-teal-600" />
            <span>2. Extra Customization (Dynamic Color, Glass, Border, Speed &amp; Fonts)</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            <button
              type="button"
              onClick={() =>
                onUpdateSuggestionCfg({
                  dynamicChipColors: !(sugCfg.dynamicChipColors !== false),
                })
              }
              className={`px-2 py-1 rounded-xl border text-xs font-semibold flex items-center justify-between ${
                sugCfg.dynamicChipColors !== false
                  ? 'border-teal-600 bg-teal-50 text-teal-800'
                  : 'border-slate-200 bg-white text-slate-700'
              }`}
            >
              <span>Dynamic Multi-Color Chips</span>
              <span>{sugCfg.dynamicChipColors !== false ? 'ON' : 'OFF'}</span>
            </button>

            <button
              type="button"
              onClick={() => onUpdateSuggestionCfg({ glassEnabled: !sugCfg.glassEnabled })}
              className={`px-2 py-1 rounded-xl border text-xs font-semibold flex items-center justify-between ${
                sugCfg.glassEnabled
                  ? 'border-teal-600 bg-teal-50 text-teal-800'
                  : 'border-slate-200 bg-white text-slate-700'
              }`}
            >
              <span>Glass Blur Effect</span>
              <span>{sugCfg.glassEnabled ? 'ON' : 'OFF'}</span>
            </button>

            <button
              type="button"
              onClick={() =>
                onUpdateSuggestionCfg({ ambientGlowOnPrimary: !sugCfg.ambientGlowOnPrimary })
              }
              className={`px-2 py-1 rounded-xl border text-xs font-semibold flex items-center justify-between ${
                sugCfg.ambientGlowOnPrimary
                  ? 'border-teal-600 bg-teal-50 text-teal-800'
                  : 'border-slate-200 bg-white text-slate-700'
              }`}
            >
              <span>Primary Shimmer Glow</span>
              <span>{sugCfg.ambientGlowOnPrimary ? 'ON' : 'OFF'}</span>
            </button>

            <button
              type="button"
              onClick={() => onUpdateSuggestionCfg({ colorfulIcons: !sugCfg.colorfulIcons })}
              className={`px-2 py-1 rounded-xl border text-xs font-semibold flex items-center justify-between ${
                sugCfg.colorfulIcons
                  ? 'border-teal-600 bg-teal-50 text-teal-800'
                  : 'border-slate-200 bg-white text-slate-700'
              }`}
            >
              <span>Colorful Vector Icons</span>
              <span>{sugCfg.colorfulIcons ? 'ON' : 'OFF'}</span>
            </button>
          </div>

          {/* Sliders: Glass Opacity, Animation Speed, Entrance & Tap Effect */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <label className="rounded-xl border border-slate-200 bg-slate-50/70 p-2.5">
              <span className="text-[11px] font-semibold text-slate-700 block mb-1">
                Glass Opacity ({sugCfg.glassOpacity ?? 78}%)
              </span>
              <input
                type="range"
                min={30}
                max={95}
                step={2}
                value={sugCfg.glassOpacity ?? 78}
                onChange={(e) =>
                  onUpdateSuggestionCfg({
                    glassEnabled: true,
                    glassOpacity: Number(e.target.value),
                  })
                }
                className="w-full accent-teal-600"
              />
            </label>

            <label className="rounded-xl border border-slate-200 bg-slate-50/70 p-2.5">
              <span className="text-[11px] font-semibold text-slate-700 block mb-1">
                Animation Speed ({(sugCfg.animationSpeed ?? 1).toFixed(1)}x)
              </span>
              <input
                type="range"
                min={0.4}
                max={2.5}
                step={0.1}
                value={sugCfg.animationSpeed ?? 1}
                onChange={(e) =>
                  onUpdateSuggestionCfg({ animationSpeed: Number(e.target.value) })
                }
                className="w-full accent-teal-600"
              />
            </label>

            <label className="rounded-xl border border-slate-200 bg-slate-50/70 p-2.5">
              <span className="text-[11px] font-semibold text-slate-700 block mb-1">
                Word Entrance Animation
              </span>
              <select
                value={sugCfg.entranceAnimation}
                onChange={(e) =>
                  onUpdateSuggestionCfg({
                    entranceAnimation: e.target.value as SuggestionEntranceAnimation,
                  })
                }
                className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium"
              >
                <option value="pop">Pop-Up Scale</option>
                <option value="slide">Smooth Slide</option>
                <option value="bounce">Spring Bounce</option>
                <option value="zoom">Zoom Burst</option>
                <option value="fade_glide">Fade Glide</option>
                <option value="flip_in">3D Flip In</option>
                <option value="type_reveal">Type Reveal</option>
                <option value="elastic_drop">Elastic Drop</option>
                <option value="none">None</option>
              </select>
            </label>

            <label className="rounded-xl border border-slate-200 bg-slate-50/70 p-2.5">
              <span className="text-[11px] font-semibold text-slate-700 block mb-1">
                Animated Selection (Tap)
              </span>
              <select
                value={sugCfg.tapEffect}
                onChange={(e) =>
                  onUpdateSuggestionCfg({ tapEffect: e.target.value as SuggestionTapEffect })
                }
                className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium"
              >
                <option value="squish_bounce">Squish &amp; Bounce</option>
                <option value="ripple">Water Ripple</option>
                <option value="glow_pulse">Neon Glow Pulse</option>
                <option value="spark_pop">Spark Pop</option>
                <option value="scale_lift">Scale Lift</option>
                <option value="flash_border">Flash Border</option>
                <option value="none">None</option>
              </select>
            </label>
          </div>

          {/* Custom Border Customization */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-800">
                Custom Suggestion Bar Border (বর্ডার কালার, পুরুত্ব ও কর্নার রেডিয়াস)
              </span>
              <button
                type="button"
                onClick={() =>
                  onUpdateSuggestionCfg({ customBorderEnabled: !sugCfg.customBorderEnabled })
                }
                className={`px-2 py-1 rounded-lg text-[11px] font-bold border ${
                  sugCfg.customBorderEnabled
                    ? 'border-teal-600 bg-teal-600 text-white'
                    : 'border-slate-300 bg-white text-slate-700'
                }`}
              >
                {sugCfg.customBorderEnabled ? 'Border ON' : 'Border OFF'}
              </button>
            </div>

            {sugCfg.customBorderEnabled && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <label className="flex items-center justify-between gap-2 bg-white rounded-xl border border-slate-200 px-3 py-2">
                  <span className="text-xs font-medium text-slate-700">Border Color</span>
                  <input
                    type="color"
                    value={sugCfg.borderColor || '#2DD4BF'}
                    onChange={(e) => onUpdateSuggestionCfg({ borderColor: e.target.value })}
                    className="w-8 h-7 rounded-lg border border-slate-200 cursor-pointer"
                  />
                </label>
                <label className="bg-white rounded-xl border border-slate-200 px-3 py-2">
                  <span className="text-[11px] font-medium text-slate-700 block">
                    Border Width ({sugCfg.borderWidthPx ?? 1.5} px)
                  </span>
                  <input
                    type="range"
                    min={1}
                    max={4}
                    step={0.5}
                    value={sugCfg.borderWidthPx ?? 1.5}
                    onChange={(e) =>
                      onUpdateSuggestionCfg({ borderWidthPx: Number(e.target.value) })
                    }
                    className="w-full accent-teal-600"
                  />
                </label>
                <label className="bg-white rounded-xl border border-slate-200 px-3 py-2">
                  <span className="text-[11px] font-medium text-slate-700 block">
                    Corner Radius ({sugCfg.borderRadiusPx ?? 12} px)
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={24}
                    step={1}
                    value={sugCfg.borderRadiusPx ?? 12}
                    onChange={(e) =>
                      onUpdateSuggestionCfg({ borderRadiusPx: Number(e.target.value) })
                    }
                    className="w-full accent-teal-600"
                  />
                </label>
              </div>
            )}
          </div>

          {/* Font Customization (Bangla + English + Custom Fonts + Font Size) */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
              <Type className="w-3.5 h-3.5 text-indigo-600" />
              <span>Suggestion Bar Font Customization (বাংলা, ইংরেজি ও কাস্টম ফন্ট)</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <label>
                <span className="text-[11px] font-medium text-slate-700 block mb-1">
                  Bangla Font
                </span>
                <select
                  value={sugCfg.bnFontFamily ?? ''}
                  onChange={(e) => onUpdateSuggestionCfg({ bnFontFamily: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-medium"
                >
                  {BUILT_IN_KEY_FONT_OPTIONS.map((opt) => (
                    <option key={opt.label} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                  {(state.customFonts ?? []).map((cf) => (
                    <option key={cf.id} value={`__custom__:${cf.id}`}>
                      Custom: {cf.name} ({cf.format})
                    </option>
                  ))}
                </select>
              </label>

              <label>
                <span className="text-[11px] font-medium text-slate-700 block mb-1">
                  English Font
                </span>
                <select
                  value={sugCfg.enFontFamily ?? ''}
                  onChange={(e) => onUpdateSuggestionCfg({ enFontFamily: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-medium"
                >
                  {BUILT_IN_KEY_FONT_OPTIONS.map((opt) => (
                    <option key={opt.label} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                  {(state.customFonts ?? []).map((cf) => (
                    <option key={cf.id} value={`__custom__:${cf.id}`}>
                      Custom: {cf.name} ({cf.format})
                    </option>
                  ))}
                </select>
              </label>

              <label>
                <span className="text-[11px] font-medium text-slate-700 block mb-1">
                  Suggestion Word Size ({chipFontSize} px)
                </span>
                <input
                  type="range"
                  min={10}
                  max={18}
                  step={0.5}
                  value={chipFontSize}
                  onChange={(e) => onUpdateSuggestionCfg({ fontSizePx: Number(e.target.value) })}
                  className="w-full accent-indigo-600 mt-2"
                />
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Dedicated Section: Suggestion Bar Theme (36 Curated + Live Wallpaper + Custom Copy/Edit/Save) */}
      <div className="bg-amber-50/45 border border-amber-200 rounded-2xl p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-fuchsia-600 to-amber-500 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Sparkles className="w-5 h-5" />
            </div>
            <h2 className="text-base font-bold text-slate-900">
              Suggestion Bar Theme
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => startCopyAndEditTheme(SUGGESTION_BAR_THEMES[0], false)}
              className="px-2 py-0.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              Create Custom Theme
            </button>
            {activeAppliedThemeId && (
              <button
                type="button"
                onClick={() => {
                  setPreviewThemeId(null);
                  onUpdateSuggestionCfg({ themeId: null, visualStyle: 'theme_default', bgMode: 'theme' });
                }}
                className="px-2 py-0.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-[11px] font-semibold text-slate-700"
              >
                Reset to Keyboard Theme
              </button>
            )}
          </div>
        </div>

        {/* Copy & Edit Custom Suggestion Bar Theme Studio */}
        {editingCustom && (
          <div className="rounded-2xl border-2 border-indigo-400 bg-indigo-50/40 p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-indigo-950">
                Suggestion Bar Theme Editor
              </h3>
              <button
                type="button"
                onClick={() => setEditingCustom(null)}
                className="px-1.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700"
              >
                Close
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <label className="text-xs font-medium text-slate-700">
                Theme Name
                <input
                  type="text"
                  value={editingCustom.bnTitle}
                  onChange={(e) =>
                    setEditingCustom({
                      ...editingCustom,
                      bnTitle: e.target.value,
                      name: e.target.value,
                    })
                  }
                  className="mt-1 w-full rounded-xl border border-indigo-200 bg-white px-2.5 py-1.5 text-xs"
                />
              </label>

              <label className="text-xs font-medium text-slate-700">
                Background CSS / Color
                <input
                  type="text"
                  value={editingCustom.barBg}
                  onChange={(e) => setEditingCustom({ ...editingCustom, barBg: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-indigo-200 bg-white px-2.5 py-1.5 text-xs font-mono"
                />
              </label>

              <label className="text-xs font-medium text-slate-700">
                Animation Motion
                <select
                  value={editingCustom.animationClass}
                  onChange={(e) =>
                    setEditingCustom({ ...editingCustom, animationClass: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-indigo-200 bg-white px-2.5 py-1.5 text-xs"
                >
                  <option value="">Static (None)</option>
                  <option value="animate-talgol-sug-aurora">Aurora Flow</option>
                  <option value="animate-talgol-sug-rainbow">Rainbow Liquid</option>
                  <option value="animate-talgol-sug-neon">Neon Pulse</option>
                  <option value="animate-talgol-sug-live-ocean">Live Ocean Wave</option>
                  <option value="animate-talgol-sug-live-matrix">Live Neon Matrix</option>
                </select>
              </label>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              <label className="flex items-center justify-between gap-2 bg-white rounded-xl border border-indigo-200 px-2.5 py-1.5 text-xs">
                <span>Text</span>
                <input
                  type="color"
                  value={editingCustom.textColor}
                  onChange={(e) =>
                    setEditingCustom({
                      ...editingCustom,
                      textColor: e.target.value,
                      chipText: e.target.value,
                    })
                  }
                  className="w-7 h-6 cursor-pointer rounded"
                />
              </label>
              <label className="flex items-center justify-between gap-2 bg-white rounded-xl border border-indigo-200 px-2.5 py-1.5 text-xs">
                <span>Accent</span>
                <input
                  type="color"
                  value={editingCustom.accentColor}
                  onChange={(e) =>
                    setEditingCustom({
                      ...editingCustom,
                      accentColor: e.target.value,
                      primaryChipBg: e.target.value,
                    })
                  }
                  className="w-7 h-6 cursor-pointer rounded"
                />
              </label>
              <label className="flex items-center justify-between gap-2 bg-white rounded-xl border border-indigo-200 px-2.5 py-1.5 text-xs">
                <span>Border</span>
                <input
                  type="color"
                  value={editingCustom.borderColor}
                  onChange={(e) =>
                    setEditingCustom({ ...editingCustom, borderColor: e.target.value })
                  }
                  className="w-7 h-6 cursor-pointer rounded"
                />
              </label>
              <label className="flex items-center justify-between gap-2 bg-white rounded-xl border border-indigo-200 px-2.5 py-1.5 text-xs">
                <span>Solid Bg</span>
                <input
                  type="color"
                  value={editingCustom.barBg.startsWith('#') ? editingCustom.barBg : '#0F172A'}
                  onChange={(e) =>
                    setEditingCustom({ ...editingCustom, barBg: e.target.value })
                  }
                  className="w-7 h-6 cursor-pointer rounded"
                />
              </label>
              <button
                type="button"
                onClick={saveCustomSuggestionTheme}
                className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-2 py-0.5 flex items-center justify-center gap-1"
              >
                <Check className="w-3.5 h-3.5" />
                Save &amp; Apply
              </button>
            </div>
          </div>
        )}

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-1.5">
          {CATEGORY_TABS.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategoryFilter(cat.id)}
              className={`px-2 py-0.5 rounded-xl text-xs font-semibold transition-all ${
                categoryFilter === cat.id
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Theme Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredThemes.map((theme) => {
            const swatchMode =
              effectivePreviewMode === 'light'
                ? 'light'
                : effectivePreviewMode === 'dark'
                ? 'dark'
                : theme.light && theme.category === 'solid_gradient' && theme.id === 'ivory_cloud'
                ? 'light'
                : 'dark';
            const pal = theme[swatchMode];
            const isApplied =
              currentBgMode === 'theme' && activeAppliedThemeId === theme.id;
            const isPreviewing = previewThemeId === theme.id;
            const isCustom = theme.badge === 'Custom';

            return (
              <div
                key={theme.id}
                className={`rounded-2xl p-3 border transition-all flex flex-col justify-between gap-2.5 ${
                  isApplied
                    ? 'border-2 border-emerald-600 bg-emerald-50/35 shadow-xs'
                    : isPreviewing
                    ? 'border-2 border-indigo-500 bg-indigo-50/35 shadow-xs'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setPreviewThemeId(theme.id)}
                  className="text-left space-y-2.5 w-full"
                >
                  {/* Visual Swatch Strip */}
                  <div
                    className={`relative overflow-hidden h-11 rounded-xl border px-2.5 flex items-center justify-between ${theme.animationClass}`}
                    style={{
                      background: pal.barBg,
                      borderColor: pal.borderColor,
                      color: pal.textColor,
                      boxShadow: pal.boxShadow,
                      ['--talgol-sug-speed-dur' as string]: '4.0s',
                    }}
                  >
                    <div className="flex items-center gap-1.5">
                      <span
                        className="px-2 py-0.5 rounded-lg text-[11px] font-bold"
                        style={{
                          background: pal.primaryChipBg,
                          color: pal.primaryChipText,
                        }}
                      >
                        বাংলা
                      </span>
                      <span
                        className="px-2 py-0.5 rounded-lg text-[11px] font-semibold border"
                        style={{
                          background: pal.chipBg,
                          borderColor: pal.chipBorder,
                          color: pal.chipText,
                        }}
                      >
                        TalGol
                      </span>
                    </div>
                    <span
                      className="px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wide"
                      style={{
                        background: `${pal.accentColor}2A`,
                        color: pal.textColor,
                      }}
                    >
                      {theme.badge}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-900">
                      {theme.bnTitle}
                    </span>
                    <span className="text-[10px] font-medium text-slate-400">
                      {theme.name}
                    </span>
                  </div>
                </button>

                <div className="flex items-center justify-between gap-1.5 pt-1.5 border-t border-slate-100">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setPreviewThemeId(theme.id)}
                      className={`text-[11px] font-semibold px-2 py-1 rounded-lg ${
                        isPreviewing
                          ? 'bg-indigo-100 text-indigo-800'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                      }`}
                    >
                      {isPreviewing ? 'Previewing' : 'Preview'}
                    </button>
                    <button
                      type="button"
                      onClick={() => startCopyAndEditTheme(theme, isCustom)}
                      className="text-[11px] font-semibold px-2 py-1 rounded-lg bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 flex items-center gap-1"
                      title="Copy & Edit"
                    >
                      <Copy className="w-3 h-3" />
                      {isCustom ? 'Edit' : 'Copy'}
                    </button>
                    {isCustom && (
                      <button
                        type="button"
                        onClick={() => deleteCustomTheme(String(theme.id))}
                        className="p-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600"
                        title="Delete custom theme"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => commitTheme(theme.id)}
                    className={`text-[11px] font-bold px-2 py-1 rounded-lg flex items-center gap-1 ${
                      isApplied
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-900 hover:bg-slate-800 text-white'
                    }`}
                  >
                    {isApplied && <Check className="w-3 h-3" />}
                    {isApplied ? 'Active' : 'Apply'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
