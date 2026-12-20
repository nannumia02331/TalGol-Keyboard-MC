import React, { memo, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Eye,
  FileImage,
  Fish,
  ImageIcon,
  Layers,
  Maximize2,
  Minimize2,
  Move,
  Music2,
  Palette,
  Play,
  RotateCcw,
  Sliders,
  Smile,
  Sparkles,
  Trash2,
  Upload,
  Waves,
  Zap,
} from 'lucide-react';
import {
  DEFAULT_SUGGESTION_BAR_CONFIG,
  DEFAULT_TOOLBAR_OUTLINE_CONFIG,
} from '../../data/defaultData';
import {
  Effect3DType,
  EffectSettings,
  KeyboardTopShape,
  KeyImageScaleType,
  PopupAnimationType,
  PopupMotionPreset,
  PopupPositionType,
  PopupShapeStyle,
  PopupStickerStyle,
  PressAnimationType,
  PressEffectType,
  SuggestionBarConfig,
  TalGolState,
  ToolbarOutlineConfig,
} from '../../types/keyboard';
import {
  getPopupAnimationClass,
  getPopupPresentationConfig,
  POPUP_ANIMATION_OPTIONS,
  POPUP_SHAPE_OPTIONS,
  resolveEffectivePopupShape,
} from '../../utils/keyShapes';
import {
  clearKeyPressAnimationOverride,
  clearKeyPressEffectOverride,
  CustomizationKeyScope,
  CustomizationLayoutScope,
  resolveEffectiveKeyPressEffect,
  resolveKeyPressAnimation,
  resolveLayoutEffectTiming,
  updateScopedPressAnimation,
  updateScopedPressEffect,
  updateScopedPressEffectConfig,
} from '../../utils/customizationScopes';
import {
  KeyPressEffectThumbnail,
  TOOLBAR_OUTLINE_PRESETS,
  ToolbarOutlineThumbnail,
  TopShapeThumbnail,
} from '../KeyboardTopOutlineEffect';
import { SuggestionBarThemeSection } from './SuggestionBarThemeSection';
import { SpacebarMelodySection } from './SpacebarMelodySection';
import {
  KeyHopTrailSection,
  SpacebarAquariumSection,
} from './KeyHopAndPondSections';
import { KeyboardSceneEffectsSection } from './KeyboardSceneEffectsSection';

interface EffectTabProps {
  state: TalGolState;
  activePreviewLayoutId?: string;
  onSelectPreviewLayout?: (layoutId: string) => void;
  onUpdateState: (updater: (prev: TalGolState) => TalGolState) => void;
}

type EffectTabSectionId =
  | 'sug_bar'
  | 'spacebar_melody'
  | 'key_hop_trail'
  | 'spacebar_aquarium'
  | 'keyboard_scenes'
  | 'press_anim'
  | 'press_fx'
  | 'top_shape'
  | 'toolbar_outline'
  | 'effect_3d'
  | 'popup';

const POPUP_POSITION_OPTIONS: Array<{
  id: PopupPositionType;
  label: string;
  desc: string;
  icon: string;
}> = [
  { id: 'above', label: 'সরাসরি উপরে (Above)', desc: 'কী-এর ঠিক উপরে স্বাভাবিক উচ্চতায়', icon: '⬆️' },
  { id: 'high_float', label: 'উঁচুতে ভাসমান (High Float)', desc: 'কী-এর অনেক উপরে নাটকীয়ভাবে ভেসে উঠবে', icon: '🚀' },
  { id: 'top_left', label: 'বামে হেলে (Top Left)', desc: 'উপরে বাম কোণার দিকে অফসেট পপ-আপ', icon: '↖️' },
  { id: 'top_right', label: 'ডানে হেলে (Top Right)', desc: 'উপরে ডান কোণার দিকে অফসেট পপ-আপ', icon: '↗️' },
  { id: 'center', label: 'সেন্টার ফোকাস (Center)', desc: 'কী-এর ঠিক মাঝখানে বড় হয়ে ভেসে উঠবে', icon: '🎯' },
];

const POPUP_MOTION_PRESETS: Array<{
  id: PopupMotionPreset;
  label: string;
  desc: string;
}> = [
  { id: 'scale_up', label: 'স্কেল আপ (Scale Up)', desc: 'কী থেকে বড় হয়ে জুম ইন' },
  { id: 'bounce_up', label: 'বাউন্স আপ (Bounce Up)', desc: 'লাফিয়ে উপরে ভেসে ওঠা' },
  { id: 'fly_away', label: 'ফ্লাই ড্রিপ (Fly Away)', desc: 'ডানা মেলে ভেসে যাওয়ার ভঙ্গি' },
  { id: 'spin_pop', label: 'স্পিন পপ (Spin Pop)', desc: 'সামান্য ঘূর্ণন সহ থ্রিডি পপ' },
  { id: 'fade_float', label: 'ফেড ফ্লোট (Fade Float)', desc: 'মসৃণভাবে মিলিয়ে যাওয়া আলো' },
];

const POPUP_IMAGE_SCALES: Array<{ id: KeyImageScaleType; label: string }> = [
  { id: 'full_cover', label: 'Full Cover (পুরো জায়গা)' },
  { id: 'center_crop', label: 'Center Crop' },
  { id: 'fit_center', label: 'Fit Center' },
  { id: 'fit_xy', label: 'Stretch (Fit XY)' },
  { id: 'center_inside', label: 'Center Inside' },
];

const STICKER_OPTIONS: Array<{ id: PopupStickerStyle; emoji: string; label: string }> = [
  { id: 'heart', emoji: '💖', label: 'Heart' },
  { id: 'star', emoji: '⭐', label: 'Star' },
  { id: 'flower', emoji: '🌸', label: 'Flower' },
  { id: 'bubble', emoji: '🫧', label: 'Bubble' },
  { id: 'magic', emoji: '✨', label: 'Magic' },
  { id: 'firework', emoji: '🎆', label: 'Firework' },
  { id: 'diamond', emoji: '💎', label: 'Diamond' },
  { id: 'butterfly', emoji: '🦋', label: 'Butterfly' },
  { id: 'music', emoji: '🎵', label: 'Music' },
];

const OUTLINE_COLOR_PALETTES = [
  { name: 'Aurora Neon', c1: '#00F5D4', c2: '#FF3D9A' },
  { name: 'Electric Flame', c1: '#2563EB', c2: '#E879F9' },
  { name: 'Molten Sun', c1: '#FF6B00', c2: '#FFD600' },
  { name: 'Cyber Mint', c1: '#10B981', c2: '#34D399' },
  { name: 'Rose Blossom', c1: '#F43F5E', c2: '#FDA4AF' },
  { name: 'Royal Gold', c1: '#F59E0B', c2: '#FEF08A' },
  { name: 'Deep Arctic', c1: '#0284C7', c2: '#E0F2FE' },
  { name: 'Plasma Violet', c1: '#7C3AED', c2: '#22D3EE' },
];

export const EffectTab: React.FC<EffectTabProps> = memo(({
  state,
  activePreviewLayoutId,
  onSelectPreviewLayout,
  onUpdateState,
}) => {
  const { effect, settings } = state;
  const sugCfg: SuggestionBarConfig = {
    ...DEFAULT_SUGGESTION_BAR_CONFIG,
    ...(effect.suggestionBarConfig ?? {}),
  };
  const outlineCfg: ToolbarOutlineConfig = {
    ...DEFAULT_TOOLBAR_OUTLINE_CONFIG,
    ...(effect.toolbarOutline ?? {}),
  };
  const currentOutlinePreset =
    TOOLBAR_OUTLINE_PRESETS.find((p) => p.id === outlineCfg.style) ??
    TOOLBAR_OUTLINE_PRESETS[0];
  const effectivePrimary = outlineCfg.useCustomColors
    ? outlineCfg.primaryColor
    : currentOutlinePreset.defaultPrimary;
  const effectiveSecondary = outlineCfg.useCustomColors
    ? outlineCfg.secondaryColor
    : currentOutlinePreset.defaultSecondary;

  const topShape: KeyboardTopShape = effect.keyboardTopShape ?? 'rounded';
  const pressEffectsOn = effect.pressEffectEnabled !== false;
  const activeTheme =
    state.themes.find((t) => t.id === state.activeThemeId) ?? state.themes[0];

  const fallbackLayoutId =
    activePreviewLayoutId ||
    state.settings.defaultLayouts.main ||
    state.layouts[0]?.id ||
    '';

  // Scope states for Key Press Animations
  const [animLayoutScope, setAnimLayoutScope] = useState<CustomizationLayoutScope>('all');
  const [animLayoutId, setAnimLayoutId] = useState<string>(fallbackLayoutId);
  const [animKeyScope, setAnimKeyScope] = useState<CustomizationKeyScope>('all');
  const [animSelectedKeyId, setAnimSelectedKeyId] = useState<string>('');

  // Scope states for Key Press Effects
  const [fxLayoutScope, setFxLayoutScope] = useState<CustomizationLayoutScope>('all');
  const [fxLayoutId, setFxLayoutId] = useState<string>(fallbackLayoutId);
  const [fxKeyScope, setFxKeyScope] = useState<CustomizationKeyScope>('all');
  const [fxSelectedKeyId, setFxSelectedKeyId] = useState<string>('');

  const animTargetLayout =
    state.layouts.find((l) => l.id === (animLayoutScope === 'single' ? animLayoutId : fallbackLayoutId)) ??
    state.layouts[0];
  const animLayoutKeys = animTargetLayout ? animTargetLayout.rows.flatMap((r) => r.keys) : [];
  const effectiveAnimKey =
    animLayoutKeys.find((k) => k.id === animSelectedKeyId) ?? animLayoutKeys[0];
  const effectiveAnimLayoutId = animTargetLayout?.id ?? fallbackLayoutId;

  const fxTargetLayout =
    state.layouts.find((l) => l.id === (fxLayoutScope === 'single' ? fxLayoutId : fallbackLayoutId)) ??
    state.layouts[0];
  const fxLayoutKeys = fxTargetLayout ? fxTargetLayout.rows.flatMap((r) => r.keys) : [];
  const effectiveFxKey =
    fxLayoutKeys.find((k) => k.id === fxSelectedKeyId) ?? fxLayoutKeys[0];
  const effectiveFxLayoutId = fxTargetLayout?.id ?? fallbackLayoutId;

  // Independent show/hide state for each section
  const [openSections, setOpenSections] = useState<Record<EffectTabSectionId, boolean>>({
    sug_bar: false,
    spacebar_melody: false,
    key_hop_trail: false,
    spacebar_aquarium: false,
    keyboard_scenes: false,
    press_anim: false,
    press_fx: false,
    top_shape: false,
    toolbar_outline: false,
    effect_3d: false,
    popup: false,
  });
  const [testPopupActive, setTestPopupActive] = useState<boolean>(true);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const toggleSection = (id: EffectTabSectionId) => {
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const updateEffect = (patch: Partial<EffectSettings>) => {
    onUpdateState((prev) => ({
      ...prev,
      effect: { ...prev.effect, ...patch },
    }));
  };

  const updateSettings = (patch: Partial<TalGolState['settings']>) => {
    onUpdateState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  };

  const updateToolbarOutline = (patch: Partial<ToolbarOutlineConfig>) => {
    onUpdateState((prev) => ({
      ...prev,
      effect: {
        ...prev.effect,
        toolbarOutline: {
          ...DEFAULT_TOOLBAR_OUTLINE_CONFIG,
          ...(prev.effect.toolbarOutline ?? {}),
          ...patch,
        },
      },
    }));
  };

  const updateSuggestionCfg = (patch: Partial<SuggestionBarConfig>) => {
    onUpdateState((prev) => ({
      ...prev,
      effect: {
        ...prev.effect,
        suggestionBarConfig: {
          ...DEFAULT_SUGGESTION_BAR_CONFIG,
          ...(prev.effect.suggestionBarConfig ?? {}),
          ...patch,
        },
      },
    }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      if (result) {
        updateEffect({ popupImageUrl: result });
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const effectivePopupShape = resolveEffectivePopupShape(
    effect.popupShapeStyle,
    activeTheme.keyShape,
    effect.popupEffect
  );

  const popupPresentation = getPopupPresentationConfig(
    effectivePopupShape,
    effect.popupColor || '#0F172A',
    effect.popupScale || 1.15,
    activeTheme.accentColor || '#38BDF8',
    Boolean(effect.popupImageUrl),
    effect.popupPosition || 'above',
    effect.popupOffsetY ?? 0
  );

  const popupAnimClass = getPopupAnimationClass(effect.popupAnimation);

  return (
    <div className="space-y-4 pb-12">
      {/* Horizontal Scrollable Effect Quick-Jump Bar */}
      <div
        data-testid="effect-horizontal-nav"
        className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1"
      >
        {(
          [
            { id: 'keyboard_scenes', label: '🎆 Key Press Scenes' },
            { id: 'spacebar_aquarium', label: '🌊 Pond & Fish' },
            { id: 'key_hop_trail', label: '⚽ Key Hop Trail' },
            { id: 'spacebar_melody', label: '🎵 Melody' },
            { id: 'press_fx', label: '✨ Press FX' },
            { id: 'press_anim', label: '⚡ Press Anim' },
            { id: 'sug_bar', label: '🎨 Sug Bar' },
            { id: 'top_shape', label: '🧩 Top Shape' },
            { id: 'toolbar_outline', label: '🌈 Toolbar Glow' },
            { id: 'effect_3d', label: '🧊 3D' },
            { id: 'popup', label: '💬 Popup' },
          ] as Array<{ id: EffectTabSectionId; label: string }>
        ).map((item) => {
          const isOpen = openSections[item.id];
          return (
            <button
              key={item.id}
              type="button"
              data-testid={`effect-pill-${item.id}`}
              onClick={() => {
                setOpenSections((prev) => ({ ...prev, [item.id]: !prev[item.id] }));
              }}
              className={`px-3 py-1.5 rounded-xl border text-[11.5px] font-bold shrink-0 whitespace-nowrap transition-all ${
                isOpen
                  ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* 0. Suggestion Bar Style & 36 Themes Accordion */}
      <div className="bg-teal-50/45 border border-teal-200 rounded-2xl shadow-xs overflow-hidden transition-colors">
        <button
          type="button"
          onClick={() => toggleSection('sug_bar')}
          className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left bg-gradient-to-r from-teal-50/90 to-white hover:bg-teal-50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-indigo-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Palette className="w-5 h-5" />
            </div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm sm:text-base font-bold text-slate-900">
                Suggestion Bar Styles Themes
              </h2>
              <span className="px-2 py-0.5 rounded-lg bg-teal-100 text-teal-800 text-[10px] font-bold">
                36+ Themes
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/80 border border-teal-200/80 text-teal-800 text-[11px] font-semibold shrink-0">
            <span>{openSections.sug_bar ? 'Hide' : 'Show'}</span>
            {openSections.sug_bar ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </div>
        </button>

        {openSections.sug_bar && (
          <div className="p-4 sm:p-6 border-t border-teal-100 bg-white/75">
            <SuggestionBarThemeSection
              state={state}
              activeTheme={activeTheme}
              sugCfg={sugCfg}
              onUpdateSuggestionCfg={updateSuggestionCfg}
            />
          </div>
        )}
      </div>

      {/* 0.5 Spacebar Word Melody Accordion */}
      <div
        data-testid="effect-spacebar-melody-accordion"
        className="bg-violet-50/45 border border-violet-200 rounded-2xl shadow-xs overflow-hidden transition-colors"
      >
        <button
          type="button"
          onClick={() => toggleSection('spacebar_melody')}
          className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left bg-gradient-to-r from-violet-50/90 to-white hover:bg-violet-50 transition-colors"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Music2 className="w-5 h-5" />
            </div>
            <div className="flex items-center gap-2 min-w-0 flex-wrap">
              <h2 className="text-sm sm:text-base font-bold text-slate-900 truncate">
                Spacebar Word Melody
              </h2>
              <span
                className={`px-2 py-0.5 rounded-lg text-[10px] font-bold shrink-0 ${
                  effect.spacebarMelody?.enabled
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-violet-100 text-violet-800'
                }`}
              >
                {effect.spacebarMelody?.enabled ? 'ON' : 'OFF'}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/80 border border-violet-200/80 text-violet-800 text-[11px] font-semibold shrink-0">
            <span>{openSections.spacebar_melody ? 'Hide' : 'Show'}</span>
            {openSections.spacebar_melody ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </div>
        </button>

        {openSections.spacebar_melody && (
          <div className="p-4 sm:p-6 border-t border-violet-100 bg-white/75">
            <SpacebarMelodySection
              config={effect.spacebarMelody}
              onUpdateConfig={(next) => updateEffect({ spacebarMelody: next })}
            />
          </div>
        )}
      </div>

      {/* 0.6 Spacebar Key Hop Trail Accordion */}
      <div
        data-testid="effect-key-hop-accordion"
        className="bg-emerald-50/45 border border-emerald-200 rounded-2xl shadow-xs overflow-hidden transition-colors"
      >
        <button
          type="button"
          onClick={() => toggleSection('key_hop_trail')}
          className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left bg-gradient-to-r from-emerald-50/90 to-white hover:bg-emerald-50 transition-colors"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Fish className="w-5 h-5" />
            </div>
            <div className="flex items-center gap-2 min-w-0 flex-wrap">
              <h2 className="text-sm sm:text-base font-bold text-slate-900 truncate">
                Key Hop Trail (Ball / Fire / Fish)
              </h2>
              <span
                className={`px-2 py-0.5 rounded-lg text-[10px] font-bold shrink-0 ${
                  effect.keyHopTrail?.enabled
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-slate-100 text-slate-700'
                }`}
              >
                {effect.keyHopTrail?.enabled ? 'ON' : 'OFF'}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/80 border border-emerald-200/80 text-emerald-800 text-[11px] font-semibold shrink-0">
            <span>{openSections.key_hop_trail ? 'Hide' : 'Show'}</span>
            {openSections.key_hop_trail ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </div>
        </button>

        {openSections.key_hop_trail && (
          <div className="p-4 sm:p-6 border-t border-emerald-100 bg-white/75">
            <KeyHopTrailSection
              config={effect.keyHopTrail}
              onUpdateConfig={(next) => updateEffect({ keyHopTrail: next })}
            />
          </div>
        )}
      </div>

      {/* 0.7 Spacebar Water Pond & Jumping Fish Accordion */}
      <div
        data-testid="effect-spacebar-aquarium-accordion"
        className="bg-cyan-50/45 border border-cyan-200 rounded-2xl shadow-xs overflow-hidden transition-colors"
      >
        <button
          type="button"
          onClick={() => toggleSection('spacebar_aquarium')}
          className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left bg-gradient-to-r from-cyan-50/90 to-white hover:bg-cyan-50 transition-colors"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Waves className="w-5 h-5" />
            </div>
            <div className="flex items-center gap-2 min-w-0 flex-wrap">
              <h2 className="text-sm sm:text-base font-bold text-slate-900 truncate">
                Spacebar Water Pond & Fish
              </h2>
              <span
                className={`px-2 py-0.5 rounded-lg text-[10px] font-bold shrink-0 ${
                  effect.spacebarAquarium?.enabled
                    ? 'bg-cyan-100 text-cyan-800'
                    : 'bg-slate-100 text-slate-700'
                }`}
              >
                {effect.spacebarAquarium?.enabled ? 'ON' : 'OFF'}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/80 border border-cyan-200/80 text-cyan-800 text-[11px] font-semibold shrink-0">
            <span>{openSections.spacebar_aquarium ? 'Hide' : 'Show'}</span>
            {openSections.spacebar_aquarium ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </div>
        </button>

        {openSections.spacebar_aquarium && (
          <div className="p-4 sm:p-6 border-t border-cyan-100 bg-white/75">
            <SpacebarAquariumSection
              config={effect.spacebarAquarium}
              onUpdateConfig={(next) => updateEffect({ spacebarAquarium: next })}
            />
          </div>
        )}
      </div>

      {/* 0.8 Full-Keyboard Key Press Scene Effects Accordion */}
      <div
        data-testid="effect-keyboard-scenes-accordion"
        className="bg-indigo-50/45 border border-indigo-200 rounded-2xl shadow-xs overflow-hidden transition-colors"
      >
        <button
          type="button"
          onClick={() => toggleSection('keyboard_scenes')}
          className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left bg-gradient-to-r from-indigo-50/90 to-white hover:bg-indigo-50 transition-colors"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-fuchsia-500 to-amber-500 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="flex items-center gap-2 min-w-0 flex-wrap">
              <h2 className="text-sm sm:text-base font-bold text-slate-900 truncate">
                Key Press Effect Scenes
              </h2>
              <span
                className={`px-2 py-0.5 rounded-lg text-[10px] font-bold shrink-0 ${
                  effect.keyboardSceneEffects?.rules?.length
                    ? 'bg-indigo-100 text-indigo-800'
                    : 'bg-slate-100 text-slate-700'
                }`}
              >
                {effect.keyboardSceneEffects?.rules?.length ?? 0} Rules
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/80 border border-indigo-200/80 text-indigo-800 text-[11px] font-semibold shrink-0">
            <span>{openSections.keyboard_scenes ? 'Hide' : 'Show'}</span>
            {openSections.keyboard_scenes ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </div>
        </button>

        {openSections.keyboard_scenes && (
          <div className="p-4 sm:p-6 border-t border-indigo-100 bg-white/75">
            <KeyboardSceneEffectsSection
              layouts={state.layouts}
              activePreviewLayoutId={activePreviewLayoutId}
              config={effect.keyboardSceneEffects}
              onSelectPreviewLayout={onSelectPreviewLayout}
              onUpdateConfig={(next) => updateEffect({ keyboardSceneEffects: next })}
            />
          </div>
        )}
      </div>

      {/* 1. Key Press Animations Accordion */}
      <div className="bg-sky-50/45 border border-sky-200 rounded-2xl shadow-xs overflow-hidden transition-colors">
        <button
          type="button"
          onClick={() => toggleSection('press_anim')}
          className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left bg-gradient-to-r from-sky-50/90 to-white hover:bg-sky-50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Zap className="w-5 h-5" />
            </div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm sm:text-base font-bold text-slate-900">
                Key Press Animations
              </h2>
              <span className="px-2 py-0.5 rounded-lg bg-blue-100 text-blue-800 text-[10px] font-bold">
                {effect.pressAnimation ?? 'bounce'}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/80 border border-sky-200/80 text-sky-800 text-[11px] font-semibold shrink-0">
            <span>{openSections.press_anim ? 'Hide' : 'Show'}</span>
            {openSections.press_anim ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </div>
        </button>

        {openSections.press_anim && (() => {
          const activeAnimValue =
            animLayoutScope === 'all' && animKeyScope === 'all'
              ? effect.pressAnimation ?? 'bounce'
              : resolveKeyPressAnimation(
                  effect,
                  effectiveAnimLayoutId,
                  animKeyScope === 'key' ? effectiveAnimKey?.id : undefined
                );
          const hasAnimKeyOverride = Boolean(
            animKeyScope === 'key' &&
              effectiveAnimKey &&
              (animLayoutScope === 'single'
                ? effect.perLayoutPerKeyPressAnimations?.[effectiveAnimLayoutId]?.[effectiveAnimKey.id]
                : effect.perKeyPressAnimations?.[effectiveAnimKey.id])
          );

          return (
            <div className="p-4 sm:p-6 border-t border-sky-100 bg-white/75 space-y-4">
              {/* Layout & Key Scope Selector for Key Press Animations */}
              <div
                data-testid="press-anim-scope-controls"
                className="rounded-xl border border-sky-200 bg-sky-50/60 p-3 space-y-3"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {/* Layout Scope */}
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1.5 flex-nowrap overflow-x-auto no-scrollbar">
                      <span className="text-[11px] font-bold text-slate-700 whitespace-nowrap shrink-0">
                        Target Layout
                      </span>
                      <button
                        type="button"
                        onClick={() => setAnimLayoutScope('all')}
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold border whitespace-nowrap shrink-0 transition-colors ${
                          animLayoutScope === 'all'
                            ? 'bg-sky-600 text-white border-sky-600'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        All
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setAnimLayoutScope('single');
                          onSelectPreviewLayout?.(effectiveAnimLayoutId);
                        }}
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold border whitespace-nowrap shrink-0 transition-colors ${
                          animLayoutScope === 'single'
                            ? 'bg-sky-600 text-white border-sky-600'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        Single
                      </button>
                    </div>
                    {animLayoutScope === 'single' && (
                      <select
                        value={effectiveAnimLayoutId}
                        onChange={(e) => {
                          setAnimLayoutId(e.target.value);
                          onSelectPreviewLayout?.(e.target.value);
                        }}
                        aria-label="Key press animation layout"
                        className="w-full rounded-lg border border-sky-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800 focus:outline-none focus:border-sky-500"
                      >
                        {state.layouts.map((lay) => (
                          <option key={lay.id} value={lay.id}>
                            {lay.name}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>

                  {/* Key Scope */}
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1.5 flex-nowrap overflow-x-auto no-scrollbar">
                      <span className="text-[11px] font-bold text-slate-700 whitespace-nowrap shrink-0">
                        Target Key
                      </span>
                      <button
                        type="button"
                        onClick={() => setAnimKeyScope('all')}
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold border whitespace-nowrap shrink-0 transition-colors ${
                          animKeyScope === 'all'
                            ? 'bg-indigo-600 text-white border-indigo-600'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        All Keys
                      </button>
                      <button
                        type="button"
                        onClick={() => setAnimKeyScope('key')}
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold border whitespace-nowrap shrink-0 transition-colors ${
                          animKeyScope === 'key'
                            ? 'bg-indigo-600 text-white border-indigo-600'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        Selected key
                      </button>
                      {hasAnimKeyOverride && effectiveAnimKey && (
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateState((prev) =>
                              clearKeyPressAnimationOverride(
                                prev,
                                animLayoutScope,
                                effectiveAnimLayoutId,
                                effectiveAnimKey.id
                              )
                            )
                          }
                          className="px-2 py-1 rounded-lg border border-rose-200 bg-white hover:bg-rose-50 text-[11px] font-semibold text-rose-700 flex items-center gap-1 whitespace-nowrap shrink-0"
                        >
                          <RotateCcw className="w-3 h-3" />
                          Reset Key
                        </button>
                      )}
                    </div>
                    {animKeyScope === 'key' && effectiveAnimKey && (
                      <div className="text-[11px] font-semibold text-indigo-700">
                        Selected Key: &ldquo;{effectiveAnimKey.label || effectiveAnimKey.id}&rdquo;
                        {hasAnimKeyOverride ? ' (Custom Override)' : ' (Inherited)'}
                      </div>
                    )}
                  </div>
                </div>

                {/* Interactive Mini-Keyboard Key Picker */}
                {animKeyScope === 'key' && animTargetLayout && (
                  <div className="bg-slate-100/90 border border-slate-200 rounded-xl p-2 space-y-1">
                    {animTargetLayout.rows.map((row) => (
                      <div key={row.id} className="flex items-center gap-1">
                        {row.keys.map((k) => {
                          const isSelected = k.id === effectiveAnimKey?.id;
                          const hasCustom = Boolean(
                            animLayoutScope === 'single'
                              ? effect.perLayoutPerKeyPressAnimations?.[effectiveAnimLayoutId]?.[k.id]
                              : effect.perKeyPressAnimations?.[k.id]
                          );
                          return (
                            <button
                              key={k.id}
                              type="button"
                              onClick={() => setAnimSelectedKeyId(k.id)}
                              style={{ flex: `${k.width ?? 1} 1 0%` }}
                              className={`h-7 px-1 rounded-md text-[11px] font-semibold truncate border transition-all relative ${
                                isSelected
                                  ? 'bg-indigo-600 text-white border-indigo-700 shadow-xs'
                                  : hasCustom
                                  ? 'bg-sky-100 text-sky-900 border-sky-400'
                                  : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-50'
                              }`}
                            >
                              {k.label || k.role || k.id}
                              {hasCustom && !isSelected && (
                                <span className="absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full bg-sky-600" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
                {(
                  [
                    { id: 'bounce', title: 'Crisp Bounce', desc: 'Fast tactile press' },
                    { id: 'spring_pop', title: 'Spring Pop', desc: 'Elastic overshoot' },
                    { id: 'jelly', title: 'Jelly Squish', desc: 'Soft fluid wobble' },
                    { id: 'press_sink', title: 'Mechanical Sink', desc: 'Deep travel click' },
                    { id: 'flip_x', title: '3D Flip X', desc: 'Forward tilt snap' },
                    { id: 'pulse_zoom', title: 'Pulse Zoom', desc: 'Quick scale flash' },
                    { id: 'wobble', title: 'Wobble Jiggle', desc: 'Playful side wobble' },
                    { id: 'tilt_snap', title: '3D Tilt Snap', desc: 'Dynamic angle snap' },
                    { id: 'float_lift', title: 'Float Lift', desc: 'Smooth upward rise' },
                    { id: 'ripple_press', title: 'Ripple Press', desc: 'Water-soft press wave' },
                    { id: 'elastic_snap', title: 'Elastic Snap', desc: 'Snappy rubber recoil' },
                    { id: 'pop_rotate', title: 'Pop Rotate', desc: 'Tactile angle pop' },
                    { id: 'squash_stretch', title: 'Squash & Stretch', desc: 'Cartoon elastic squash' },
                    { id: 'shiver_tap', title: 'Micro Shiver', desc: 'Fast horizontal shiver' },
                    { id: 'swing_pendulum', title: 'Swing Pendulum', desc: 'Top-hinge pendulum swing' },
                    { id: 'drop_thud', title: 'Heavy Thud', desc: 'Weighted drop bounce' },
                    { id: 'twist_snap', title: '3D Twist Snap', desc: 'Diagonal 3D twist press' },
                    { id: 'none', title: 'Static', desc: 'No motion' },
                  ] as Array<{ id: PressAnimationType; title: string; desc: string }>
                ).map((item) => {
                  const active = activeAnimValue === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() =>
                        onUpdateState((prev) =>
                          updateScopedPressAnimation(
                            prev,
                            animLayoutScope,
                            effectiveAnimLayoutId,
                            animKeyScope,
                            effectiveAnimKey?.id ?? null,
                            item.id
                          )
                        )
                      }
                      className={`text-left p-3 rounded-xl border transition-all ${
                        active
                          ? 'border-teal-600 bg-teal-50/70 shadow-xs ring-1 ring-teal-500'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <div className="text-xs font-bold text-slate-900">{item.title}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })()}
      </div>

      {/* 2. কী-প্রেস ইফেক্ট (30 Visual Key-Press Effects) Accordion */}
      <div className="bg-cyan-50/45 border border-cyan-200 rounded-2xl shadow-xs overflow-hidden transition-all">
        <button
          type="button"
          onClick={() => toggleSection('press_fx')}
          className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left bg-gradient-to-r from-cyan-50/90 to-white hover:bg-cyan-50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-cyan-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm sm:text-base font-bold text-slate-900">
                Key Press Effects
              </h2>
              <span className={`px-2 py-0.5 rounded-lg text-[10px] font-bold ${
                pressEffectsOn ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'
              }`}>
                {pressEffectsOn ? 'ON' : 'OFF'}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/80 border border-cyan-200/80 text-cyan-800 text-[11px] font-semibold shrink-0">
            <span>{openSections.press_fx ? 'Hide' : 'Show'}</span>
            {openSections.press_fx ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </div>
        </button>

        {openSections.press_fx && (() => {
          const fxTiming =
            fxLayoutScope === 'single'
              ? resolveLayoutEffectTiming(effect, effectiveFxLayoutId)
              : {
                  pressEffectEnabled: effect.pressEffectEnabled !== false,
                  effectSpeed: effect.effectSpeed ?? 1,
                  effectSize: effect.effectSize ?? 1,
                  effectGlowIntensity: effect.effectGlowIntensity ?? 75,
                  animationDurationMs: effect.animationDurationMs ?? 190,
                };
          const activeFxValue =
            fxLayoutScope === 'all' && fxKeyScope === 'all'
              ? effect.pressEffect
              : resolveEffectiveKeyPressEffect(
                  effect,
                  effectiveFxLayoutId,
                  fxKeyScope === 'key' ? effectiveFxKey?.id : undefined,
                  effectiveFxKey?.role
                );
          const hasFxKeyOverride = Boolean(
            fxKeyScope === 'key' &&
              effectiveFxKey &&
              (fxLayoutScope === 'single'
                ? effect.perLayoutPerKeyPressEffects?.[effectiveFxLayoutId]?.[effectiveFxKey.id]
                : effect.perKeyPressEffects?.[effectiveFxKey.id])
          );

          return (
            <div className="p-4 sm:p-6 border-t border-cyan-100 bg-white/75 space-y-5">
              {/* Layout & Key Scope Selector for Key Press Effects */}
              <div
                data-testid="press-fx-scope-controls"
                className="rounded-xl border border-cyan-200 bg-cyan-50/60 p-3 space-y-3"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1.5 flex-nowrap overflow-x-auto no-scrollbar">
                      <span className="text-[11px] font-bold text-slate-700 whitespace-nowrap shrink-0">
                        Target Layout
                      </span>
                      <button
                        type="button"
                        onClick={() => setFxLayoutScope('all')}
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold border whitespace-nowrap shrink-0 transition-colors ${
                          fxLayoutScope === 'all'
                            ? 'bg-cyan-600 text-white border-cyan-600'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        All
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setFxLayoutScope('single');
                          onSelectPreviewLayout?.(effectiveFxLayoutId);
                        }}
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold border whitespace-nowrap shrink-0 transition-colors ${
                          fxLayoutScope === 'single'
                            ? 'bg-cyan-600 text-white border-cyan-600'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        Single
                      </button>
                    </div>
                    {fxLayoutScope === 'single' && (
                      <select
                        value={effectiveFxLayoutId}
                        onChange={(e) => {
                          setFxLayoutId(e.target.value);
                          onSelectPreviewLayout?.(e.target.value);
                        }}
                        aria-label="Key press effect layout"
                        className="w-full rounded-lg border border-cyan-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800 focus:outline-none focus:border-cyan-500"
                      >
                        {state.layouts.map((lay) => (
                          <option key={lay.id} value={lay.id}>
                            {lay.name}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1.5 flex-nowrap overflow-x-auto no-scrollbar">
                      <span className="text-[11px] font-bold text-slate-700 whitespace-nowrap shrink-0">
                        Target Key
                      </span>
                      <button
                        type="button"
                        onClick={() => setFxKeyScope('all')}
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold border whitespace-nowrap shrink-0 transition-colors ${
                          fxKeyScope === 'all'
                            ? 'bg-indigo-600 text-white border-indigo-600'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        All Keys
                      </button>
                      <button
                        type="button"
                        onClick={() => setFxKeyScope('key')}
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold border whitespace-nowrap shrink-0 transition-colors ${
                          fxKeyScope === 'key'
                            ? 'bg-indigo-600 text-white border-indigo-600'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        Selected key
                      </button>
                      {hasFxKeyOverride && effectiveFxKey && (
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateState((prev) =>
                              clearKeyPressEffectOverride(
                                prev,
                                fxLayoutScope,
                                effectiveFxLayoutId,
                                effectiveFxKey.id
                              )
                            )
                          }
                          className="px-2 py-1 rounded-lg border border-rose-200 bg-white hover:bg-rose-50 text-[11px] font-semibold text-rose-700 flex items-center gap-1 whitespace-nowrap shrink-0"
                        >
                          <RotateCcw className="w-3 h-3" />
                          Reset Key
                        </button>
                      )}
                    </div>
                    {fxKeyScope === 'key' && effectiveFxKey && (
                      <div className="text-[11px] font-semibold text-indigo-700">
                        Selected Key: &ldquo;{effectiveFxKey.label || effectiveFxKey.id}&rdquo;
                        {hasFxKeyOverride ? ' (Custom Override)' : ' (Inherited)'}
                      </div>
                    )}
                  </div>
                </div>

                {fxKeyScope === 'key' && fxTargetLayout && (
                  <div className="bg-slate-100/90 border border-slate-200 rounded-xl p-2 space-y-1">
                    {fxTargetLayout.rows.map((row) => (
                      <div key={row.id} className="flex items-center gap-1">
                        {row.keys.map((k) => {
                          const isSelected = k.id === effectiveFxKey?.id;
                          const hasCustom = Boolean(
                            fxLayoutScope === 'single'
                              ? effect.perLayoutPerKeyPressEffects?.[effectiveFxLayoutId]?.[k.id]
                              : effect.perKeyPressEffects?.[k.id]
                          );
                          return (
                            <button
                              key={k.id}
                              type="button"
                              onClick={() => setFxSelectedKeyId(k.id)}
                              style={{ flex: `${k.width ?? 1} 1 0%` }}
                              className={`h-7 px-1 rounded-md text-[11px] font-semibold truncate border transition-all relative ${
                                isSelected
                                  ? 'bg-indigo-600 text-white border-indigo-700 shadow-xs'
                                  : hasCustom
                                  ? 'bg-cyan-100 text-cyan-900 border-cyan-400'
                                  : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-50'
                              }`}
                            >
                              {k.label || k.role || k.id}
                              {hasCustom && !isSelected && (
                                <span className="absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full bg-cyan-600" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-bold text-slate-800">
                  মাস্টার ইফেক্ট অন / অফ সুইচ
                  {fxLayoutScope === 'single' && fxTargetLayout ? ` (${fxTargetLayout.name})` : ''}
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={fxTiming.pressEffectEnabled}
                  onClick={() =>
                    onUpdateState((prev) =>
                      updateScopedPressEffectConfig(prev, fxLayoutScope, effectiveFxLayoutId, {
                        pressEffectEnabled: !fxTiming.pressEffectEnabled,
                      })
                    )
                  }
                  className={`relative inline-flex h-7 w-13 shrink-0 items-center rounded-full transition-colors ${
                    fxTiming.pressEffectEnabled ? 'bg-emerald-600' : 'bg-slate-300'
                  }`}
                >
                  <span
                    className={`inline-block h-5.5 w-5.5 transform rounded-full bg-white shadow transition-transform ${
                      fxTiming.pressEffectEnabled ? 'translate-x-6.5' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {/* 30 Visual Thumbnails */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {(
                  [
                    { id: 'glass_press', title: 'গ্লাস প্রেস', desc: 'স্বচ্ছ কাঁচের আলোর ঝলক' },
                    { id: 'jelly_bounce', title: 'জেলি বাউন্স', desc: 'নরম জেলির মতো বাউন্স ওয়েভ' },
                    { id: 'rubber_pop', title: 'রাবার পপ', desc: 'ইলাস্টিক রাবারের দ্রুত ঝাঁকুনি' },
                    { id: 'chrome_flash', title: 'ক্রোম ফ্ল্যাশ', desc: 'ধাতব মিরর আলোর ফ্ল্যাশ' },
                    { id: 'rainbow_ripple', title: 'রেইনবো রিপল', desc: 'সাতরঙা বৃত্তাকার তরঙ্গ' },
                    { id: 'neon_glow', title: 'নিয়ন গ্লো', desc: 'উজ্জ্বল নিয়ন বর্ডার গ্লো' },
                    { id: 'magic_sparkle', title: 'ম্যাজিক স্পার্কেল', desc: 'ঝিকিমিকি জাদুর তারকা কণা' },
                    { id: 'liquid_splash', title: 'লিকুইড স্প্ল্যাশ', desc: 'তরল রঙের স্প্ল্যাশ ছড়ানো' },
                    { id: 'cartoon_pop', title: 'কার্টুন পপ', desc: 'কমিক-স্টাইল রঙিন পপ' },
                    { id: 'confetti_burst', title: 'কনফেত্তি বাস্ট', desc: 'মাল্টি-কালার উৎসবের কণা' },
                    { id: 'fire_touch', title: 'ফায়ার টাচ', desc: 'ট্যাপে জ্বলন্ত আগুনের স্ফুলিঙ্গ' },
                    { id: 'ice_touch', title: 'আইস টাচ', desc: 'হিমশীতল তুষার-নীল ক্রিস্টাল' },
                    { id: 'heart_pop', title: 'হার্ট পপ', desc: 'ভেসে ওঠা মিষ্টি হার্ট কণা' },
                    { id: 'bubble_pop_fx', title: 'বাবল পপ', desc: 'হালকা স্বচ্ছ বুদবুদ বিস্ফোরণ' },
                    { id: 'electric_shock', title: 'ইলেকট্রিক শক', desc: 'বিদ্যুতের ঝলকানি ও আর্ক' },
                    { id: 'wave_press', title: 'ওয়েভ প্রেস', desc: 'পুরো কিবোর্ডে নীল জলের ঢেউ' },
                    { id: 'pixel_burst', title: 'পিক্সেল বাস্ট', desc: 'ডিজিটাল পিক্সেল ব্লক স্পার্ক' },
                    { id: 'star_explosion', title: 'স্টার এক্সপ্লোশন', desc: 'চারদিকে সোনালি তারকা রশ্মি' },
                    { id: 'flower_bloom', title: 'ফ্লাওয়ার ব্লুম', desc: 'ট্যাপে ফুটে ওঠা ফুলের পাপড়ি' },
                    { id: 'smoke_puff', title: 'স্মোক পাফ', desc: 'মসৃণ ধোঁয়ার হালকা মেঘ' },
                    { id: 'flip_3d_fx', title: '৩ডি ফ্লিপ', desc: 'ত্রিমাত্রিক ঘূর্ণায়মান গ্লো' },
                    { id: 'spring_bounce', title: 'স্প্রিং বাউন্স', desc: 'স্প্রিং রিং ইলাস্টিক পালস' },
                    { id: 'magnetic_pull', title: 'ম্যাগনেটিক পুল', desc: 'চৌম্বকীয় আলোর আকর্ষণ বলয়' },
                    { id: 'laser_flash', title: 'লেজার ফ্ল্যাশ', desc: 'ক্রস লেজার রশ্মির ঝলক' },
                    { id: 'golden_shine', title: 'গোল্ডেন শাইন', desc: 'সোনালি ধাতব শিমার আলো' },
                    { id: 'crystal_shatter', title: 'ক্রিস্টাল শ্যাটার', desc: 'হীরক কণার প্রিজম ঝিলিক' },
                    { id: 'liquid_gel', title: 'লিকুইড জেল', desc: 'মসৃণ জেল গ্লসি ফ্ল্যাশ' },
                    { id: 'shockwave_ring', title: 'শকওয়েভ রিং', desc: 'হাই-স্পিড এনার্জি রিং' },
                    { id: 'rainbow_trail', title: 'রেইনবো ট্রেইল', desc: 'রংধনু গ্লো ওয়েভ ট্রেইল' },
                    { id: 'emoji_burst', title: 'ইমোজি বাস্ট', desc: 'ট্যাপে উড়ে যাওয়া কিউট ইমোজি' },
                  ] as Array<{ id: PressEffectType; title: string; desc: string }>
                ).map((item) => {
                  const active = fxTiming.pressEffectEnabled && activeFxValue === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() =>
                        onUpdateState((prev) =>
                          updateScopedPressEffect(
                            prev,
                            fxLayoutScope,
                            effectiveFxLayoutId,
                            fxKeyScope,
                            effectiveFxKey?.id ?? null,
                            item.id
                          )
                        )
                      }
                      className={`group text-left rounded-xl p-1 transition-all ${
                        active
                          ? 'ring-2 ring-emerald-500 bg-emerald-50/40 shadow-xs'
                          : 'hover:bg-slate-50 border border-slate-100'
                      }`}
                    >
                      <div className="relative">
                        <KeyPressEffectThumbnail type={item.id} />
                        {active && (
                          <span className="absolute inset-0 flex items-center justify-center bg-slate-900/10 rounded-xl">
                            <span className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow">
                              ✓
                            </span>
                          </span>
                        )}
                      </div>
                      <div className="mt-2 text-center">
                        <div className={`text-xs font-bold truncate ${active ? 'text-emerald-700' : 'text-slate-800'}`}>
                          {item.title}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Customizer Sliders */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-3 border-t border-slate-100">
                <label className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-slate-800">
                    <span>Speed</span>
                    <span className="font-mono-tabular text-sky-700">{fxTiming.effectSpeed.toFixed(1)}x</span>
                  </div>
                  <input
                    type="range"
                    min={0.4}
                    max={2.5}
                    step={0.1}
                    value={fxTiming.effectSpeed}
                    onChange={(e) =>
                      onUpdateState((prev) =>
                        updateScopedPressEffectConfig(prev, fxLayoutScope, effectiveFxLayoutId, {
                          effectSpeed: Number(e.target.value),
                        })
                      )
                    }
                    className="w-full accent-sky-600"
                  />
                </label>

                <label className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-slate-800">
                    <span>Size</span>
                    <span className="font-mono-tabular text-sky-700">{fxTiming.effectSize.toFixed(2)}x</span>
                  </div>
                  <input
                    type="range"
                    min={0.6}
                    max={1.8}
                    step={0.05}
                    value={fxTiming.effectSize}
                    onChange={(e) =>
                      onUpdateState((prev) =>
                        updateScopedPressEffectConfig(prev, fxLayoutScope, effectiveFxLayoutId, {
                          effectSize: Number(e.target.value),
                        })
                      )
                    }
                    className="w-full accent-sky-600"
                  />
                </label>

                <label className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-slate-800">
                    <span>Glow Intensity</span>
                    <span className="font-mono-tabular text-sky-700">{fxTiming.effectGlowIntensity}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={fxTiming.effectGlowIntensity}
                    onChange={(e) =>
                      onUpdateState((prev) =>
                        updateScopedPressEffectConfig(prev, fxLayoutScope, effectiveFxLayoutId, {
                          effectGlowIntensity: Number(e.target.value),
                        })
                      )
                    }
                    className="w-full accent-sky-600"
                  />
                </label>

                <label className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-slate-800">
                    <span>Duration</span>
                    <span className="font-mono-tabular text-sky-700">{fxTiming.animationDurationMs} ms</span>
                  </div>
                  <input
                    type="range"
                    min={80}
                    max={500}
                    step={10}
                    value={fxTiming.animationDurationMs}
                    onChange={(e) =>
                      onUpdateState((prev) =>
                        updateScopedPressEffectConfig(prev, fxLayoutScope, effectiveFxLayoutId, {
                          animationDurationMs: Number(e.target.value),
                        })
                      )
                    }
                    className="w-full accent-sky-600"
                  />
                </label>
              </div>
            </div>
          );
        })()}
      </div>

      {/* 3. কিবোর্ডের উপরের অংশের ধরন (Keyboard Top Shape) Accordion */}
      <div className="bg-indigo-50/45 border border-indigo-200 rounded-2xl shadow-xs overflow-hidden transition-all">
        <button
          type="button"
          onClick={() => toggleSection('top_shape')}
          className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left bg-gradient-to-r from-indigo-50/90 to-white hover:bg-indigo-50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Layers className="w-5 h-5" />
            </div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm sm:text-base font-bold text-slate-900">
                Keyboard Top Shape
              </h2>
              <span className="px-2 py-0.5 rounded-lg bg-indigo-100 text-indigo-800 text-[10px] font-bold">
                {topShape}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/80 border border-indigo-200/80 text-indigo-800 text-[11px] font-semibold shrink-0">
            <span>{openSections.top_shape ? 'Hide' : 'Show'}</span>
            {openSections.top_shape ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </div>
        </button>

        {openSections.top_shape && (
          <div className="p-4 sm:p-6 border-t border-indigo-100 bg-white/75 space-y-5">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {(
                [
                  { id: 'default', title: 'ডিফল্ট সমতল', desc: 'সংযুক্ত ক্লাসিক সমতল টুলবার', badge: 'Classic' },
                  { id: 'rounded', title: 'স্মুথ আর্চ রাউন্ডেড', desc: 'উপরের দুই কোণা মসৃণ গোলাকার', badge: 'Smooth' },
                  { id: 'pill_gap', title: 'পিল টুলবার ও ফাঁক', desc: 'আলাদা ভাসমান পিল ও কী-কার্ড', badge: 'Pill Gap' },
                  { id: 'crown_arch', title: 'ক্রাউন ডোম আর্চ', desc: 'মাঝখানে উঁচু রাজকীয় গম্বুজ আর্চ', badge: 'Crown' },
                  { id: 'twin_pods', title: 'টুইন পড ক্যাপসুল', desc: 'বাম ও ডানে দুটি আলাদা ক্যাপসুল পড', badge: 'Twin Pods' },
                  { id: 'bevel_hex', title: 'ডায়মন্ড বেভেল কাট', desc: '৪৫° কৌণিক কাটা জ্যামিতিক প্রান্ত', badge: 'Bevel' },
                  { id: 'floating_ribbon', title: 'ফ্লোটিং রিবন স্ট্রিপ', desc: 'সরু ও মার্জিত ভাসমান রিবন টুলবার', badge: 'Ribbon' },
                  { id: 'stepped_terrace', title: 'স্টেপড টেরেস ডেক', desc: 'দুই ধাপের সিঁড়ির মতো টপ প্ল্যাটফর্ম', badge: 'Terrace' },
                  { id: 'concave_dip', title: 'কনকেভ ওয়েভ ডিপ', desc: 'মাঝখানে মসৃণ U-আকৃতির ভেতরের বাঁক', badge: 'Concave' },
                  { id: 'bracket_wing', title: 'উইং ব্র্যাকেট ফ্রেম', desc: 'দুই পাশে ডানার মতো প্রসারিত প্রান্ত', badge: 'Winged' },
                  { id: 'scallop_lace', title: 'স্ক্যালপ লেস আর্চ', desc: 'মসৃণ পাপড়ি খাঁজকাটা টপ প্রান্ত', badge: 'Scallop' },
                  { id: 'cathedral_arch', title: 'গথিক ক্রিস্টাল আর্চ', desc: 'সুচালো ক্রিস্টাল গম্বুজ আর্চ', badge: 'Gothic' },
                  { id: 'chevron_crown', title: 'শেভরন ক্রাউন কাট', desc: 'মাঝখানে প্রিসম হীরক শীর্ষ প্রান্ত', badge: 'Chevron' },
                  { id: 'notch_capsule', title: 'নচ ক্যাপসুল ফ্রেম', desc: 'সেন্টার নচ ক্যাপসুল ও রিসেস ডেক', badge: 'Notch' },
                  { id: 'wave_crest', title: 'ওয়েভ ক্রেস্ট কার্ভ', desc: 'মসৃণ S-আকৃতির ঢেউ খেলানো টপ', badge: 'Wave' },
                  { id: 'double_bezel', title: 'ডাবল বেজেল ফ্রেম', desc: 'দ্বিস্তর ধাতব চ্যাম্ফার ফ্রেম', badge: 'Bezel' },
                  { id: 'dual_toolbar_bar', title: 'ডুয়াল টুলবার ও সাজেশন', desc: 'উপরে সব টুলস ও নিচে গ্লাস সাজেশন বার', badge: 'Dual Bar' },
                  { id: 'single_dewdrop_bar', title: 'সিঙ্গেল ডিউড্রপ বার', desc: 'একই ক্রিস্টাল বারে টুলস ও সাজেশন শব্দ', badge: 'Single Bar' },
                ] as Array<{ id: KeyboardTopShape; title: string; desc: string; badge: string }>
              ).map((item) => {
                const active = topShape === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => updateEffect({ keyboardTopShape: item.id })}
                    className={`text-left rounded-xl p-1.5 transition-all relative flex flex-col justify-between ${
                      active
                        ? 'border-2 border-indigo-600 bg-indigo-50/40 shadow-sm ring-1 ring-indigo-400'
                        : 'border border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="px-1.5 py-0.5 rounded-md bg-slate-900 text-white text-[9px] font-bold">
                          {item.badge}
                        </span>
                        {active && (
                          <span className="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center text-[10px] font-bold">
                            ✓
                          </span>
                        )}
                      </div>
                      <div className="relative overflow-hidden rounded-xl bg-slate-100/60 p-1">
                        <TopShapeThumbnail shape={item.id} />
                      </div>
                    </div>
                    <div className="mt-2 text-center">
                      <div className={`text-xs font-bold ${active ? 'text-indigo-700' : 'text-slate-800'}`}>
                        {item.title}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Gap and Radius Sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-3 border-t border-slate-100">
              <label className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-1">
                <div className="flex justify-between text-xs font-semibold text-slate-800">
                  <span>টুলবার ও কী ফাঁক</span>
                  <span className="font-mono-tabular text-indigo-700">{effect.topShapeGapPx ?? 8}px</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={20}
                  step={1}
                  value={effect.topShapeGapPx ?? 8}
                  onChange={(e) => updateEffect({ topShapeGapPx: Number(e.target.value) })}
                  className="w-full accent-indigo-600"
                />
              </label>

              <label className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-1">
                <div className="flex justify-between text-xs font-semibold text-slate-800">
                  <span>পাশের ইনসেট</span>
                  <span className="font-mono-tabular text-indigo-700">{effect.topShapeSideInsetPx ?? 8}px</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={40}
                  step={1}
                  value={effect.topShapeSideInsetPx ?? 8}
                  onChange={(e) => updateEffect({ topShapeSideInsetPx: Number(e.target.value) })}
                  className="w-full accent-indigo-600"
                />
              </label>

              <label className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-1">
                <div className="flex justify-between text-xs font-semibold text-slate-800">
                  <span>টুলবার কর্নার রেডিয়াস</span>
                  <span className="font-mono-tabular text-indigo-700">{effect.topShapeRadiusPx ?? 22}px</span>
                </div>
                <input
                  type="range"
                  min={6}
                  max={30}
                  step={1}
                  value={effect.topShapeRadiusPx ?? 22}
                  onChange={(e) => updateEffect({ topShapeRadiusPx: Number(e.target.value) })}
                  className="w-full accent-indigo-600"
                />
              </label>

              <label className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-1">
                <div className="flex justify-between text-xs font-semibold text-slate-800">
                  <span>কী কার্ড কর্নার রেডিয়াস</span>
                  <span className="font-mono-tabular text-indigo-700">{effect.topShapeMatrixRadiusPx ?? 18}px</span>
                </div>
                <input
                  type="range"
                  min={4}
                  max={28}
                  step={1}
                  value={effect.topShapeMatrixRadiusPx ?? 18}
                  onChange={(e) => updateEffect({ topShapeMatrixRadiusPx: Number(e.target.value) })}
                  className="w-full accent-indigo-600"
                />
              </label>
            </div>
          </div>
        )}
      </div>

      {/* 4. টুলবার আউটলাইন কানেক্টর Accordion */}
      <div className="bg-violet-50/45 border border-violet-200 rounded-2xl shadow-xs overflow-hidden transition-all">
        <button
          type="button"
          onClick={() => toggleSection('toolbar_outline')}
          className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left bg-gradient-to-r from-violet-50/90 to-white hover:bg-violet-50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm sm:text-base font-bold text-slate-900">
                Toolbar Outline Connector
              </h2>
              <span className={`px-2 py-0.5 rounded-lg text-[10px] font-bold ${
                outlineCfg.enabled ? 'bg-violet-100 text-violet-800' : 'bg-slate-200 text-slate-600'
              }`}>
                {outlineCfg.enabled ? 'ON' : 'OFF'}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/80 border border-violet-200/80 text-violet-800 text-[11px] font-semibold shrink-0">
            <span>{openSections.toolbar_outline ? 'Hide' : 'Show'}</span>
            {openSections.toolbar_outline ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </div>
        </button>

        {openSections.toolbar_outline && (
          <div className="p-4 sm:p-6 border-t border-violet-100 bg-white/75 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-800">
                টুলবার আউটলাইন অন / অফ
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={outlineCfg.enabled}
                onClick={() => updateToolbarOutline({ enabled: !outlineCfg.enabled })}
                className={`relative inline-flex h-7 w-13 shrink-0 items-center rounded-full transition-colors ${
                  outlineCfg.enabled ? 'bg-emerald-600' : 'bg-slate-300'
                }`}
              >
                <span
                  className={`inline-block h-5.5 w-5.5 transform rounded-full bg-white shadow transition-transform ${
                    outlineCfg.enabled ? 'translate-x-6.5' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {TOOLBAR_OUTLINE_PRESETS.map((preset) => {
                const active = outlineCfg.enabled && outlineCfg.style === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      updateToolbarOutline({
                        enabled: true,
                        style: preset.id,
                        ...(outlineCfg.useCustomColors
                          ? {}
                          : {
                              primaryColor: preset.defaultPrimary,
                              secondaryColor: preset.defaultSecondary,
                            }),
                      });
                    }}
                    className={`text-left rounded-xl p-1 transition-all ${
                      active
                        ? 'ring-2 ring-emerald-500 bg-emerald-50/40'
                        : 'hover:bg-slate-50 border border-slate-100'
                    }`}
                  >
                    <div className="relative">
                      <ToolbarOutlineThumbnail
                        styleId={preset.id}
                        dotColor={preset.dotColor}
                      />
                      {active && (
                        <span className="absolute inset-0 flex items-center justify-center bg-black/20 rounded-xl">
                          <span className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow">
                            ✓
                          </span>
                        </span>
                      )}
                    </div>
                    <div className="mt-2 text-center">
                      <div className={`text-xs font-bold ${active ? 'text-emerald-700' : 'text-slate-800'}`}>
                        {preset.title}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Outline Connector Controls: Thickness, Glow, Alpha & Color Customization */}
            <div className="rounded-2xl border border-violet-200/80 bg-gradient-to-br from-violet-50/50 via-white to-fuchsia-50/30 p-4 sm:p-5 space-y-4 shadow-xs">
              <div className="flex items-center justify-between gap-2 border-b border-violet-100 pb-2.5">
                <div className="flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-violet-600" />
                  <h3 className="text-xs sm:text-sm font-extrabold text-slate-900">
                    Outline Connector Customizer (পুরুত্ব, গ্লো, আলফা ও রঙ)
                  </h3>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-violet-100 text-violet-800">
                  Live Tuning
                </span>
              </div>

              {/* Sliders Grid: Thickness, Glow, Alpha, Speed */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* 1. Outline Connector Thickness Slider */}
                <div className="rounded-xl border border-violet-200/80 bg-white/95 p-3.5 space-y-2 shadow-xs">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <Sliders className="w-3.5 h-3.5 text-violet-600" />
                      <span className="text-xs font-bold text-slate-800">
                        Connector Thickness (পুরুত্ব)
                      </span>
                    </div>
                    <span className="font-mono-tabular text-xs font-extrabold px-2 py-0.5 rounded-lg bg-violet-100 text-violet-800 border border-violet-200">
                      {outlineCfg.thicknessPx ?? 3} px
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={14}
                    step={1}
                    value={outlineCfg.thicknessPx ?? 3}
                    onChange={(e) => updateToolbarOutline({ thicknessPx: Number(e.target.value) })}
                    className="w-full accent-violet-600 cursor-pointer"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-1 pt-0.5 text-[10px]">
                    {[1, 2, 3, 4, 6, 8, 12].map((px) => (
                      <button
                        key={px}
                        type="button"
                        onClick={() => updateToolbarOutline({ thicknessPx: px })}
                        className={`px-2 py-0.5 rounded-md font-semibold transition-all ${
                          (outlineCfg.thicknessPx ?? 3) === px
                            ? 'bg-violet-600 text-white shadow-xs'
                            : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                        }`}
                      >
                        {px}px
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. Glow Intensity Control Slider */}
                <div className="rounded-xl border border-amber-200/80 bg-white/95 p-3.5 space-y-2 shadow-xs">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      <span className="text-xs font-bold text-slate-800">
                        Glow Intensity (গ্লো তীব্রতা)
                      </span>
                    </div>
                    <span className="font-mono-tabular text-xs font-extrabold px-2 py-0.5 rounded-lg bg-amber-100 text-amber-800 border border-amber-200">
                      {outlineCfg.glowIntensity ?? 78}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={1}
                    value={outlineCfg.glowIntensity ?? 78}
                    onChange={(e) => updateToolbarOutline({ glowIntensity: Number(e.target.value) })}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-1 pt-0.5 text-[10px]">
                    {[
                      { label: 'Off', val: 0 },
                      { label: 'Subtle', val: 35 },
                      { label: 'Vivid', val: 75 },
                      { label: 'Max (100%)', val: 100 },
                    ].map((g) => (
                      <button
                        key={g.label}
                        type="button"
                        onClick={() => updateToolbarOutline({ glowIntensity: g.val })}
                        className={`px-2 py-0.5 rounded-md font-semibold transition-all ${
                          (outlineCfg.glowIntensity ?? 78) === g.val
                            ? 'bg-amber-500 text-white shadow-xs'
                            : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                        }`}
                      >
                        {g.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 3. Connector Alpha / Opacity Slider */}
                <div className="rounded-xl border border-sky-200/80 bg-white/95 p-3.5 space-y-2 shadow-xs">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <Eye className="w-3.5 h-3.5 text-sky-600" />
                      <span className="text-xs font-bold text-slate-800">
                        Connector Alpha (স্বচ্ছতা / অপাসিটি)
                      </span>
                    </div>
                    <span className="font-mono-tabular text-xs font-extrabold px-2 py-0.5 rounded-lg bg-sky-100 text-sky-800 border border-sky-200">
                      {Math.round((outlineCfg.alpha ?? 1) * 100)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0.1}
                    max={1}
                    step={0.05}
                    value={outlineCfg.alpha ?? 1}
                    onChange={(e) => updateToolbarOutline({ alpha: Number(e.target.value) })}
                    className="w-full accent-sky-600 cursor-pointer"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-1 pt-0.5 text-[10px]">
                    {[
                      { label: '25%', val: 0.25 },
                      { label: '50%', val: 0.5 },
                      { label: '75%', val: 0.75 },
                      { label: '100%', val: 1 },
                    ].map((a) => (
                      <button
                        key={a.label}
                        type="button"
                        onClick={() => updateToolbarOutline({ alpha: a.val })}
                        className={`px-2 py-0.5 rounded-md font-semibold transition-all ${
                          Math.abs((outlineCfg.alpha ?? 1) - a.val) < 0.03
                            ? 'bg-sky-600 text-white shadow-xs'
                            : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                        }`}
                      >
                        {a.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 4. Animation Flow Speed Slider */}
                <div className="rounded-xl border border-emerald-200/80 bg-white/95 p-3.5 space-y-2 shadow-xs">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-xs font-bold text-slate-800">
                        Flow Speed (প্রবাহ গতি)
                      </span>
                    </div>
                    <span className="font-mono-tabular text-xs font-extrabold px-2 py-0.5 rounded-lg bg-emerald-100 text-emerald-800 border border-emerald-200">
                      {(outlineCfg.speed ?? 1.2).toFixed(1)}x
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0.4}
                    max={2.5}
                    step={0.1}
                    value={outlineCfg.speed ?? 1.2}
                    onChange={(e) => updateToolbarOutline({ speed: Number(e.target.value) })}
                    className="w-full accent-emerald-600 cursor-pointer"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-1 pt-0.5 text-[10px]">
                    {[
                      { label: '0.6x ধীর', val: 0.6 },
                      { label: '1.2x সাধারণ', val: 1.2 },
                      { label: '1.8x দ্রুত', val: 1.8 },
                      { label: '2.4x সর্বোচ্চ', val: 2.4 },
                    ].map((s) => (
                      <button
                        key={s.label}
                        type="button"
                        onClick={() => updateToolbarOutline({ speed: s.val })}
                        className={`px-2 py-0.5 rounded-md font-semibold transition-all ${
                          Math.abs((outlineCfg.speed ?? 1.2) - s.val) < 0.08
                            ? 'bg-emerald-600 text-white shadow-xs'
                            : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Color Customization Panel */}
              <div className="rounded-xl border border-fuchsia-200/80 bg-white/95 p-3.5 space-y-3.5 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Palette className="w-4 h-4 text-fuchsia-600" />
                    <span className="text-xs font-bold text-slate-800">
                      Connector Color Change (কানেক্টর রঙ পরিবর্তন)
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        updateToolbarOutline({ useCustomColors: !outlineCfg.useCustomColors })
                      }
                      className={`px-1.5 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                        outlineCfg.useCustomColors
                          ? 'bg-fuchsia-600 text-white shadow-xs'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      <span>
                        {outlineCfg.useCustomColors ? 'Custom Colors: ON' : 'Preset Colors: Active'}
                      </span>
                    </button>
                    {outlineCfg.useCustomColors && (
                      <button
                        type="button"
                        onClick={() => {
                          const cur = TOOLBAR_OUTLINE_PRESETS.find((p) => p.id === outlineCfg.style);
                          updateToolbarOutline({
                            useCustomColors: false,
                            primaryColor: cur?.defaultPrimary || '#22D3EE',
                            secondaryColor: cur?.defaultSecondary || '#EC4899',
                          });
                        }}
                        className="px-2 py-1 rounded-lg hover:bg-rose-50 text-rose-600 border border-rose-200 text-xs font-semibold flex items-center gap-1 transition-colors"
                        title="Reset to Preset Signature Colors"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>Reset</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Color Pickers Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Primary Color */}
                  <div className="rounded-xl border border-slate-200/90 bg-slate-50/70 p-2.5 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-5 h-5 rounded-full border border-black/10 shrink-0 shadow-xs"
                        style={{ backgroundColor: effectivePrimary }}
                      />
                      <div>
                        <div className="text-[11px] font-bold text-slate-800">
                          Primary Color (প্রধান রঙ)
                        </div>
                        <div className="text-[10px] font-mono uppercase text-slate-500">
                          {effectivePrimary}
                        </div>
                      </div>
                    </div>
                    <input
                      type="color"
                      value={effectivePrimary}
                      onChange={(e) =>
                        updateToolbarOutline({
                          useCustomColors: true,
                          primaryColor: e.target.value,
                        })
                      }
                      className="w-8 h-8 rounded-lg border border-slate-300 cursor-pointer shrink-0 p-0.5 bg-white"
                      title="Choose Primary Color"
                    />
                  </div>

                  {/* Secondary Color */}
                  <div className="rounded-xl border border-slate-200/90 bg-slate-50/70 p-2.5 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-5 h-5 rounded-full border border-black/10 shrink-0 shadow-xs"
                        style={{ backgroundColor: effectiveSecondary }}
                      />
                      <div>
                        <div className="text-[11px] font-bold text-slate-800">
                          Secondary Color (দ্বিতীয় রঙ)
                        </div>
                        <div className="text-[10px] font-mono uppercase text-slate-500">
                          {effectiveSecondary}
                        </div>
                      </div>
                    </div>
                    <input
                      type="color"
                      value={effectiveSecondary}
                      onChange={(e) =>
                        updateToolbarOutline({
                          useCustomColors: true,
                          secondaryColor: e.target.value,
                        })
                      }
                      className="w-8 h-8 rounded-lg border border-slate-300 cursor-pointer shrink-0 p-0.5 bg-white"
                      title="Choose Secondary Color"
                    />
                  </div>
                </div>

                {/* Quick Vibrant Color Palettes */}
                <div className="space-y-1.5 pt-1">
                  <div className="text-[11px] font-bold text-slate-600">
                    Quick Vibrant Color Palettes:
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {OUTLINE_COLOR_PALETTES.map((pal) => {
                      const isSelected =
                        outlineCfg.useCustomColors &&
                        outlineCfg.primaryColor.toLowerCase() === pal.c1.toLowerCase() &&
                        outlineCfg.secondaryColor.toLowerCase() === pal.c2.toLowerCase();
                      return (
                        <button
                          key={pal.name}
                          type="button"
                          onClick={() =>
                            updateToolbarOutline({
                              useCustomColors: true,
                              primaryColor: pal.c1,
                              secondaryColor: pal.c2,
                            })
                          }
                          className={`p-1.5 rounded-xl border text-left flex items-center gap-2 transition-all ${
                            isSelected
                              ? 'border-fuchsia-500 bg-fuchsia-50/70 ring-1 ring-fuchsia-400'
                              : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                          }`}
                        >
                          <span
                            className="w-5 h-5 rounded-lg shrink-0 border border-black/10 shadow-xs"
                            style={{
                              background: `linear-gradient(135deg, ${pal.c1}, ${pal.c2})`,
                            }}
                          />
                          <div className="min-w-0 flex-1">
                            <div className="text-[11px] font-bold text-slate-800 truncate">
                              {pal.name}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Live Miniature Preview Strip */}
                <div className="pt-2">
                  <div className="text-[11px] font-bold text-slate-600 mb-1 flex items-center justify-between">
                    <span>Live Connector Preview:</span>
                    <span className="font-mono text-[10px] text-slate-500">
                      {outlineCfg.thicknessPx ?? 3}px · Glow {outlineCfg.glowIntensity ?? 78}% · Alpha {Math.round((outlineCfg.alpha ?? 1) * 100)}%
                    </span>
                  </div>
                  <div className="rounded-xl bg-slate-900 p-3 overflow-hidden relative border border-slate-800">
                    <div
                      className="w-full rounded-full transition-all"
                      style={{
                        height: `${Math.max(1, outlineCfg.thicknessPx ?? 3)}px`,
                        backgroundImage: `linear-gradient(90deg, ${effectivePrimary}, ${effectiveSecondary}, ${effectivePrimary})`,
                        backgroundSize: '200% 100%',
                        opacity: outlineCfg.alpha ?? 1,
                        boxShadow:
                          (outlineCfg.glowIntensity ?? 78) > 0
                            ? `0 0 ${Math.round((8 + (outlineCfg.thicknessPx ?? 3) * 2) * ((outlineCfg.glowIntensity ?? 78) / 100))}px ${effectivePrimary}`
                            : 'none',
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 5. 3D Keycap & Perspective Effects Accordion */}
      <div className="bg-amber-50/45 border border-amber-200 rounded-2xl shadow-xs overflow-hidden transition-all">
        <button
          type="button"
          onClick={() => toggleSection('effect_3d')}
          className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left bg-gradient-to-r from-amber-50/90 to-white hover:bg-amber-50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Maximize2 className="w-5 h-5" />
            </div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm sm:text-base font-bold text-slate-900">
                3D Keycap &amp; Perspective Effects
              </h2>
              <span className="px-2 py-0.5 rounded-lg bg-amber-100 text-amber-800 text-[10px] font-bold">
                {effect.effect3d ?? 'tactile_keycap'}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/80 border border-amber-200/80 text-amber-800 text-[11px] font-semibold shrink-0">
            <span>{openSections.effect_3d ? 'Hide' : 'Show'}</span>
            {openSections.effect_3d ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </div>
        </button>

        {openSections.effect_3d && (
          <div className="p-4 sm:p-6 border-t border-amber-100 bg-white/75 space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {(
                [
                  { id: 'none', title: 'Flat 2D', desc: 'Clean planar keys' },
                  { id: 'tactile_keycap', title: '3D Tactile Keycap', desc: 'Physical raised bottom lip' },
                  { id: 'tilt_perspective', title: '3D Perspective Tilt', desc: 'Tilted keyboard plane' },
                  { id: 'floating_elevate', title: '3D Floating Lift', desc: 'Keys rise & cast deep shadow' },
                  { id: 'isometric_block', title: 'Isometric 3D Block', desc: 'Sculpted side-wall extrusion' },
                  { id: 'flip_card', title: '3D Card Flip', desc: 'Rotational depth snap' },
                  { id: 'convex_cushion', title: '3D Convex Cushion', desc: 'Puffed glossy pillow keycap' },
                  { id: 'concave_dish', title: '3D Sculpted Dish', desc: 'Ergonomic inward dish keycap' },
                  { id: 'neon_bevel_3d', title: '3D Neon Bevel', desc: 'Luminous 3D accent bevel' },
                  { id: 'layered_deck_3d', title: '3D Layered Deck', desc: 'Multi-step pedestal shadow' },
                  { id: 'tilted_stadium_3d', title: '3D Stadium Curve', desc: 'Deep angled amphitheater plane' },
                  { id: 'arcade_plunger_3d', title: '3D Arcade Plunger', desc: 'Extra-tall chunky push cap' },
                ] as Array<{ id: Effect3DType; title: string; desc: string }>
              ).map((item) => {
                const active = (effect.effect3d ?? 'tactile_keycap') === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => updateEffect({ effect3d: item.id })}
                    className={`text-left p-3.5 rounded-xl border transition-all ${
                      active
                        ? 'border-amber-600 bg-amber-50/70 shadow-xs ring-1 ring-amber-500'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="text-xs font-bold text-slate-900">{item.title}</div>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-100">
              <label className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-1">
                <div className="flex justify-between text-xs font-semibold text-slate-800">
                  <span>3D Keycap Depth</span>
                  <span className="font-mono-tabular text-amber-700">{effect.depth3dPx ?? 4} px</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={12}
                  value={effect.depth3dPx ?? 4}
                  onChange={(e) => updateEffect({ depth3dPx: Number(e.target.value) })}
                  className="w-full accent-amber-600"
                />
              </label>

              <label className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-1">
                <div className="flex justify-between text-xs font-semibold text-slate-800">
                  <span>3D Perspective Distance</span>
                  <span className="font-mono-tabular text-amber-700">{effect.perspective3dPx ?? 750} px</span>
                </div>
                <input
                  type="range"
                  min={350}
                  max={1400}
                  step={50}
                  value={effect.perspective3dPx ?? 750}
                  onChange={(e) => updateEffect({ perspective3dPx: Number(e.target.value) })}
                  className="w-full accent-amber-600"
                />
              </label>
            </div>
          </div>
        )}
      </div>

      {/* 6. Pop-up settings Accordion */}
      <div className="bg-rose-50/45 border border-rose-200 rounded-3xl shadow-sm overflow-hidden transition-all">
        <button
          type="button"
          onClick={() => toggleSection('popup')}
          className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left bg-gradient-to-r from-rose-50/90 via-white to-pink-50/60 hover:bg-rose-50/60 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 via-fuchsia-600 to-pink-500 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Smile className="w-5 h-5" />
            </div>
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              Pop-up Settings
            </h2>
          </div>

          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/85 border border-rose-200 text-rose-800 text-[11px] font-semibold shrink-0">
            <span>{openSections.popup ? 'Hide' : 'Show'}</span>
            {openSections.popup ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </div>
        </button>

        {openSections.popup && (
          <div className="p-4 sm:p-6 border-t border-rose-100 bg-white/75 space-y-6">
            {/* Pop-up Enable Switch & Live Interactive Preview Box */}
            <div className="rounded-2xl border border-indigo-200 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 p-5 text-white shadow-lg space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-bold text-indigo-300">লাইভ পপ-আপ ইন্টারঅ্যাক্টিভ সিমুলেটর</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setTestPopupActive(false);
                      window.setTimeout(() => setTestPopupActive(true), 150);
                    }}
                    className="px-1.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 text-xs font-bold flex items-center gap-1 active:scale-95 transition-all"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>টেস্ট পপ (Pop Now)</span>
                  </button>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={settings.keyPopupPreview}
                    onClick={() => updateSettings({ keyPopupPreview: !settings.keyPopupPreview })}
                    className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${
                      settings.keyPopupPreview ? 'bg-indigo-500' : 'bg-slate-700'
                    }`}
                  >
                    <span
                      className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                        settings.keyPopupPreview ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* Stage Simulation: Simulated Key with Dynamic Pop-up Preview */}
              <div className="relative min-h-[140px] flex items-end justify-center pb-2 select-none">
                <div className="relative">
                  {/* The Simulated Keycap */}
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-b from-slate-800 to-slate-900 border-2 border-indigo-400 flex items-center justify-center font-bold text-xl text-white shadow-lg">
                    ক
                  </div>

                  {/* The Live Popping Bubble */}
                  {settings.keyPopupPreview && testPopupActive && (
                    <div
                      className={`absolute z-30 flex items-center justify-center pointer-events-none ${popupPresentation.positionClass} ${popupPresentation.shapeClass} ${popupAnimClass}`}
                      style={popupPresentation.inlineStyle}
                    >
                      {/* Background Image if set */}
                      {effect.popupImageUrl && (
                        <div className="absolute inset-0 overflow-hidden rounded-[inherit]">
                          <img
                            src={effect.popupImageUrl}
                            alt="Popup BG"
                            className={`w-full h-full pointer-events-none ${
                              effect.popupImageScale === 'fit_center'
                                ? 'object-contain'
                                : effect.popupImageScale === 'center_inside'
                                ? 'object-scale-down'
                                : effect.popupImageScale === 'center_crop'
                                ? 'object-cover'
                                : effect.popupImageScale === 'fit_xy'
                                ? 'object-fill'
                                : 'object-cover'
                            }`}
                          />
                          <div className="absolute inset-0 bg-black/25 backdrop-blur-[0.5px]" />
                        </div>
                      )}

                      <span className="relative z-10 font-bold text-lg text-white drop-shadow">
                        ক
                      </span>

                      {effect.popupStickerStyle && (
                        <span className="absolute -top-1.5 -right-1.5 text-xs drop-shadow">
                          {STICKER_OPTIONS.find((s) => s.id === effect.popupStickerStyle)?.emoji ?? '✨'}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div className="text-center text-[11px] text-slate-400">
                পপ-আপ শেপ: <strong className="text-white">{effectivePopupShape}</strong> | পজিশন:{' '}
                <strong className="text-white">{effect.popupPosition ?? 'above'}</strong> | অ্যানিমেশন:{' '}
                <strong className="text-white">{effect.popupAnimation ?? 'spring_pop'}</strong>
              </div>
            </div>

            {/* 1. Pop-up Showing Position Options */}
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                <Move className="w-3.5 h-3.5 text-indigo-600" />
                <span>পপ-আপ প্রদর্শনের অবস্থান (Popup Showing Position)</span>
              </label>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
                {POPUP_POSITION_OPTIONS.map((pos) => {
                  const active = (effect.popupPosition ?? 'above') === pos.id;
                  return (
                    <button
                      key={pos.id}
                      type="button"
                      onClick={() => updateEffect({ popupPosition: pos.id })}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        active
                          ? 'border-indigo-600 bg-indigo-50/80 shadow-xs ring-1 ring-indigo-500'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="text-base mb-1">{pos.icon}</div>
                      <div className="text-xs font-bold text-slate-900">{pos.label}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Pop-up Shape Styles (17 distinct shapes) */}
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                <span>পপ-আপের আকৃতি ও স্টাইল (Popup Showing Shape - ১৭টি আইটেম)</span>
              </label>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
                {POPUP_SHAPE_OPTIONS.map((shape) => {
                  const active = (effect.popupShapeStyle ?? 'auto') === shape.id;
                  return (
                    <button
                      key={shape.id}
                      type="button"
                      onClick={() =>
                        updateEffect({
                          popupShapeStyle: shape.id,
                          popupEffect:
                            shape.id !== 'auto' && shape.id !== 'normal'
                              ? (shape.id as import('../../types/keyboard').PopupEffectType)
                              : effect.popupEffect,
                        })
                      }
                      className={`p-3 rounded-xl border text-left transition-all relative ${
                        active
                          ? 'border-indigo-600 bg-indigo-50/80 shadow-xs ring-1 ring-indigo-500'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-900">{shape.label}</span>
                        {active && (
                          <span className="w-4 h-4 rounded-full bg-indigo-600 text-white flex items-center justify-center text-[10px]">
                            ✓
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Pop-up Animations & Motion Presets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 block">
                  পপ-আপ এন্ট্রান্স অ্যানিমেশন (Entrance Animation)
                </label>
                <select
                  value={effect.popupAnimation ?? 'spring_pop'}
                  onChange={(e) =>
                    updateEffect({ popupAnimation: e.target.value as PopupAnimationType })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800"
                >
                  {POPUP_ANIMATION_OPTIONS.map((anim) => (
                    <option key={anim.id} value={anim.id}>
                      {anim.label} ({anim.desc})
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 block">
                  পপ-আপ মোশন ইফেক্ট (Motion Preset)
                </label>
                <select
                  value={effect.popupMotionPreset ?? 'scale_up'}
                  onChange={(e) =>
                    updateEffect({ popupMotionPreset: e.target.value as PopupMotionPreset })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800"
                >
                  {POPUP_MOTION_PRESETS.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.label} - {m.desc}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* 4. Pop-up Size, Height Above Key & Color Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50/80 rounded-2xl border border-slate-200 p-4">
              <label className="space-y-1">
                <div className="flex justify-between text-xs font-semibold text-slate-800">
                  <span>Pop-up Size (পপ-আপ সাইজ)</span>
                  <span className="font-mono-tabular text-indigo-700 font-bold">
                    {(effect.popupScale ?? 1.15).toFixed(2)}x
                  </span>
                </div>
                <input
                  type="range"
                  min={0.7}
                  max={2.2}
                  step={0.05}
                  value={effect.popupScale ?? 1.15}
                  onChange={(e) => updateEffect({ popupScale: Number(e.target.value) })}
                  className="w-full accent-indigo-600"
                />
              </label>

              <label className="space-y-1">
                <div className="flex justify-between text-xs font-semibold text-slate-800">
                  <span>Height Above Key (কী থেকে উচ্চতা)</span>
                  <span className="font-mono-tabular text-rose-700 font-bold">
                    {effect.popupOffsetY ?? 0} px
                  </span>
                </div>
                <input
                  type="range"
                  min={-12}
                  max={72}
                  step={2}
                  value={effect.popupOffsetY ?? 0}
                  onChange={(e) => updateEffect({ popupOffsetY: Number(e.target.value) })}
                  className="w-full accent-rose-600"
                />
              </label>

              <label className="flex items-center justify-between gap-2 bg-white rounded-xl border border-slate-200 px-3 py-2">
                <span className="text-xs font-bold text-slate-800">পপ-আপ ব্যাকগ্রাউন্ড কালার</span>
                <input
                  type="color"
                  value={effect.popupColor || '#0F172A'}
                  onChange={(e) => updateEffect({ popupColor: e.target.value })}
                  className="w-9 h-7 rounded-lg border border-slate-200 cursor-pointer"
                />
              </label>

              <div className="flex items-center justify-between gap-2 bg-white rounded-xl border border-slate-200 px-3 py-2">
                <span className="text-xs font-bold text-slate-800">র‍্যান্ডম পপ-আপ ইমোজি</span>
                <button
                  type="button"
                  onClick={() =>
                    updateEffect({ randomPopupEnabled: !effect.randomPopupEnabled })
                  }
                  className={`px-2 py-1 rounded-lg text-xs font-bold transition-colors ${
                    effect.randomPopupEnabled
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {effect.randomPopupEnabled ? 'ON' : 'OFF'}
                </button>
              </div>
            </div>

            {/* 5. Pop-up Key Background Image Upload/Set & Scale */}
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/40 p-4 sm:p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
                    <FileImage className="w-4 h-4" />
                  </div>
                  <h3 className="text-xs sm:text-sm font-bold text-indigo-950">
                    পপ-আপ কী ব্যাকগ্রাউন্ড ইমেজ
                  </h3>
                </div>

                {/* Upload Button */}
                <div className="flex items-center gap-2">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-2 py-0.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Image</span>
                  </button>

                  {effect.popupImageUrl && (
                    <button
                      type="button"
                      onClick={() => updateEffect({ popupImageUrl: undefined })}
                      className="px-2 py-0.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold flex items-center gap-1 border border-rose-200"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Remove</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Image Preview & Scale Options */}
              {effect.popupImageUrl && (
                <div className="flex flex-col sm:flex-row items-center gap-4 bg-white rounded-xl border border-slate-200 p-3.5">
                  <div className="w-20 h-20 rounded-xl overflow-hidden border border-slate-200 shrink-0 bg-slate-100 flex items-center justify-center">
                    <img
                      src={effect.popupImageUrl}
                      alt="Popup preview"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 w-full space-y-2">
                    <span className="text-xs font-bold text-slate-800 block">
                      ইমেজ স্কেল মোড (Image Scale Mode)
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {POPUP_IMAGE_SCALES.map((scale) => {
                        const active = (effect.popupImageScale ?? 'full_cover') === scale.id;
                        return (
                          <button
                            key={scale.id}
                            type="button"
                            onClick={() => updateEffect({ popupImageScale: scale.id })}
                            className={`px-1.5 py-0.5 rounded-lg text-[11px] font-semibold border text-center transition-colors ${
                              active
                                ? 'border-indigo-600 bg-indigo-50 text-indigo-800 font-bold'
                                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            {scale.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
});
