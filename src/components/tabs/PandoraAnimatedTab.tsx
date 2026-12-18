import React, { useState } from 'react';
import { Check, Pause, Play, Sparkles, Wand2, Zap } from 'lucide-react';
import {
  DEFAULT_PANDORA_ANIMATED_CONFIG,
  DEFAULT_SUGGESTION_BAR_CONFIG,
  DEFAULT_TOOLBAR_OUTLINE_CONFIG,
} from '../../data/defaultData';
import {
  LiveWallpaperPreset,
  PandoraAnimatedConfig,
  PandoraParticleEffect,
  PressEffectType,
  SuggestionBarThemeId,
  TalGolState,
  ToolbarOutlineStyle,
} from '../../types/keyboard';
import { PandoraAnimatedOverlay } from '../PandoraAnimatedOverlay';

interface PandoraAnimatedTabProps {
  state: TalGolState;
  onUpdateState: (updater: (prev: TalGolState) => TalGolState) => void;
  onPreviewPreset?: (preset: PandoraWorldPreset) => void;
}

export interface PandoraWorldPreset {
  id: string;
  name: string;
  bnName: string;
  subtitle: string;
  gradientFrom: string;
  gradientTo: string;
  accentColor: string;
  livePreset?: LiveWallpaperPreset;
  particleOverlay: PandoraParticleEffect;
  outlineStyle: ToolbarOutlineStyle;
  pressEffect: PressEffectType;
  sugThemeId: SuggestionBarThemeId;
  keyBg: string;
  keyText: string;
}

export const PANDORA_ANIMATED_PRESETS: PandoraWorldPreset[] = [
  {
    id: 'cyber_neon_pulse',
    name: 'Cyber Neon Pulse',
    bnName: 'সাইবার নিয়ন পালস',
    subtitle: 'Glowing RGB neon rim, Bangla matrix glyphs & electric key flashes',
    gradientFrom: '#090D16',
    gradientTo: '#1E1B4B',
    accentColor: '#22D3EE',
    livePreset: 'matrix_rain',
    particleOverlay: 'matrix_glyphs',
    outlineStyle: 'cyber_pulse_rim',
    pressEffect: 'circuit_pulse',
    sugThemeId: 'neon_pulse',
    keyBg: 'rgba(15, 23, 42, 0.86)',
    keyText: '#E0F2FE',
  },
  {
    id: 'sakura_blossom_breeze',
    name: 'Sakura Blossom Breeze',
    bnName: 'সাকুরা ব্লসম হাওয়া',
    subtitle: 'Soft drifting sakura petals, twilight pink gradient & petal blooms',
    gradientFrom: '#4A1D42',
    gradientTo: '#1E1B3A',
    accentColor: '#F472B6',
    particleOverlay: 'falling_sakura',
    outlineStyle: 'sakura_drift',
    pressEffect: 'petal_bloom',
    sugThemeId: 'sakura_bloom',
    keyBg: 'rgba(255, 241, 242, 0.16)',
    keyText: '#FFF1F2',
  },
  {
    id: 'ocean_aurora_tide',
    name: 'Ocean Aurora Tide',
    bnName: 'সমুদ্র অরোরা তরঙ্গ',
    subtitle: 'Flowing aurora waves, water-flow border & cool aqua splashes',
    gradientFrom: '#042F2E',
    gradientTo: '#0F172A',
    accentColor: '#2DD4BF',
    livePreset: 'aurora_waves',
    particleOverlay: 'aurora_ribbon',
    outlineStyle: 'water_flow',
    pressEffect: 'aqua_splash',
    sugThemeId: 'ocean_wave',
    keyBg: 'rgba(20, 184, 166, 0.22)',
    keyText: '#ECFEFF',
  },
  {
    id: 'starlight_galaxy_drift',
    name: 'Starlight Galaxy Drift',
    bnName: 'তারার গ্যালাক্সি ভ্রমণ',
    subtitle: 'Cosmos starfield canvas, shooting meteors & golden starbursts',
    gradientFrom: '#030712',
    gradientTo: '#312E81',
    accentColor: '#A78BFA',
    livePreset: 'starfield',
    particleOverlay: 'meteor_streaks',
    outlineStyle: 'starlight_meteors',
    pressEffect: 'starburst',
    sugThemeId: 'galaxy_motion',
    keyBg: 'rgba(30, 27, 75, 0.78)',
    keyText: '#F5F3FF',
  },
  {
    id: 'firefly_lantern_night',
    name: 'Firefly Lantern Night',
    bnName: 'জোনাকি ও আতশবাজির রাত',
    subtitle: 'Floating emerald-gold fireflies, fireworks rim & warm key blaze',
    gradientFrom: '#052E16',
    gradientTo: '#0F172A',
    accentColor: '#FACC15',
    livePreset: 'floating_bokeh',
    particleOverlay: 'firefly_orbs',
    outlineStyle: 'fireworks_spark',
    pressEffect: 'key_blaze',
    sugThemeId: 'emerald_luxury',
    keyBg: 'rgba(6, 78, 59, 0.72)',
    keyText: '#FEF9C3',
  },
  {
    id: 'frost_crystal_prism',
    name: 'Frost Crystal Prism',
    bnName: 'তুষার ও স্ফটিক প্রিজম',
    subtitle: 'Soft falling snow, electric lightning rim & ice frost key shatter',
    gradientFrom: '#0C4A6E',
    gradientTo: '#1E293B',
    accentColor: '#7DD3FC',
    particleOverlay: 'snowfall',
    outlineStyle: 'electric_lightning',
    pressEffect: 'frost_crystal',
    sugThemeId: 'frosted_glass',
    keyBg: 'rgba(224, 242, 254, 0.18)',
    keyText: '#F0F9FF',
  },
  {
    id: 'kpop_holographic_stage',
    name: 'K-Pop Music Stage',
    bnName: 'হলোগ্রাফিক মিউজিক স্টেজ',
    subtitle: 'Live music equalizer bars, holographic colors & prism key tiles',
    gradientFrom: '#3B0764',
    gradientTo: '#1E1B4B',
    accentColor: '#E879F9',
    livePreset: 'ripple_grid',
    particleOverlay: 'music_visualizer',
    outlineStyle: 'music_spectrum',
    pressEffect: 'prism_tile',
    sugThemeId: 'holographic_hud',
    keyBg: 'rgba(255, 255, 255, 0.15)',
    keyText: '#FDF4FF',
  },
  {
    id: 'mint_butterfly_meadow',
    name: 'Butterfly Garden',
    bnName: 'প্রজাপতি ও ফুলের বাগান',
    subtitle: 'Fluttering butterflies, flower petals outline & spring bloom keys',
    gradientFrom: '#064E3B',
    gradientTo: '#134E4A',
    accentColor: '#34D399',
    particleOverlay: 'butterfly_garden',
    outlineStyle: 'butterflies_flutter',
    pressEffect: 'aurora_prism',
    sugThemeId: 'tropical_fresh',
    keyBg: 'rgba(236, 253, 245, 0.18)',
    keyText: '#ECFDF5',
  },
  {
    id: 'solar_lava_blaze',
    name: 'Solar Lava Blaze',
    bnName: 'সোলার লাভা অগ্নিশিখা',
    subtitle: 'Molten crimson-gold waves, lava rim glow & plasma spark bursts',
    gradientFrom: '#450A0A',
    gradientTo: '#7C2D12',
    accentColor: '#FB923C',
    particleOverlay: 'firefly_orbs',
    outlineStyle: 'molten_lava',
    pressEffect: 'plasma_arc',
    sugThemeId: 'fire_glow',
    keyBg: 'rgba(67, 20, 7, 0.78)',
    keyText: '#FFEDD5',
  },
  {
    id: 'mint_candy_bubbles',
    name: 'Mint Candy Bubbles',
    bnName: 'বাবল ও ক্যান্ডি ফ্লোট',
    subtitle: 'Translucent floating bubbles, liquid fountain rim & bubbly key pops',
    gradientFrom: '#164E63',
    gradientTo: '#312E81',
    accentColor: '#67E8F9',
    livePreset: 'floating_bokeh',
    particleOverlay: 'bubble_rise',
    outlineStyle: 'liquid_fountain',
    pressEffect: 'bubble_pop_fx',
    sugThemeId: 'bubble_float',
    keyBg: 'rgba(255, 255, 255, 0.18)',
    keyText: '#ECFEFF',
  },
  {
    id: 'velvet_heart_romance',
    name: 'Velvet Heart Bloom',
    bnName: 'ভেলভেট হার্ট ব্লুম',
    subtitle: 'Rising glowing hearts, rose-gold bar shimmer & heart pop keys',
    gradientFrom: '#4C0519',
    gradientTo: '#831843',
    accentColor: '#FB7185',
    particleOverlay: 'floating_hearts',
    outlineStyle: 'flower_petals',
    pressEffect: 'heart_pop',
    sugThemeId: 'rose_gold',
    keyBg: 'rgba(255, 228, 230, 0.16)',
    keyText: '#FFF1F2',
  },
  {
    id: 'golden_royal_wings',
    name: 'Royal Gold & Birds',
    bnName: 'রয়্যাল গোল্ড ও পাখির ডানা',
    subtitle: 'Golden shimmer waves, flying bird outline & royal amber highlights',
    gradientFrom: '#1C1917',
    gradientTo: '#451A03',
    accentColor: '#FBBF24',
    particleOverlay: 'aurora_ribbon',
    outlineStyle: 'bird_flew',
    pressEffect: 'color_wave',
    sugThemeId: 'royal_gold',
    keyBg: 'rgba(28, 25, 23, 0.82)',
    keyText: '#FEF3C7',
  },
];

const PARTICLE_OPTIONS: Array<{ id: PandoraParticleEffect; label: string }> = [
  { id: 'none', label: 'None (বন্ধ)' },
  { id: 'falling_sakura', label: 'Sakura Petals 🌸' },
  { id: 'floating_hearts', label: 'Floating Hearts 💖' },
  { id: 'firefly_orbs', label: 'Firefly Orbs ✨' },
  { id: 'snowfall', label: 'Soft Snowfall ❄️' },
  { id: 'meteor_streaks', label: 'Meteor Streaks ☄️' },
  { id: 'bubble_rise', label: 'Floating Bubbles 🫧' },
  { id: 'aurora_ribbon', label: 'Aurora Ribbons 🌌' },
  { id: 'music_visualizer', label: 'Music Equalizer 🎵' },
  { id: 'butterfly_garden', label: 'Butterflies 🦋' },
  { id: 'matrix_glyphs', label: 'Bangla Matrix ⚡' },
];

export const PandoraAnimatedTab: React.FC<PandoraAnimatedTabProps> = ({
  state,
  onUpdateState,
  onPreviewPreset,
}) => {
  const cfg: PandoraAnimatedConfig = {
    ...DEFAULT_PANDORA_ANIMATED_CONFIG,
    ...(state.effect.pandoraAnimated ?? {}),
  };

  const [notice, setNotice] = useState<string | null>(null);

  const flash = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice((c) => (c === msg ? null : c)), 2400);
  };

  const updateCfg = (patch: Partial<PandoraAnimatedConfig>) => {
    onUpdateState((prev) => ({
      ...prev,
      effect: {
        ...prev.effect,
        pandoraAnimated: {
          ...DEFAULT_PANDORA_ANIMATED_CONFIG,
          ...(prev.effect.pandoraAnimated ?? {}),
          ...patch,
        },
      },
    }));
  };

  const applyAnimatedPreset = (preset: PandoraWorldPreset) => {
    onUpdateState((prev) => {
      const animatedThemeId = `theme-pandora-anim-${preset.id}`;
      const baseTheme = prev.themes.find((t) => t.id === prev.activeThemeId) ?? prev.themes[0];
      const existingAnimTheme = prev.themes.find((t) => t.id === animatedThemeId);

      const builtTheme = {
        ...baseTheme,
        id: animatedThemeId,
        name: `${preset.name} (Animated)`,
        source: 'custom' as const,
        themeVariant: undefined,
        disableVariantStickers: true,
        accentColor: preset.accentColor,
        specialKeyBgColor: preset.accentColor,
        specialKeyTextColor: '#0F172A',
        defaultBackground: preset.livePreset
          ? {
              type: 'live_wallpaper' as const,
              solidColor: preset.gradientFrom,
              gradientFrom: preset.gradientFrom,
              gradientTo: preset.gradientTo,
              gradientAngle: 135,
              livePreset: preset.livePreset,
            }
          : {
              type: 'animation' as const,
              solidColor: preset.gradientFrom,
              gradientFrom: preset.gradientFrom,
              gradientTo: preset.gradientTo,
              gradientAngle: 135,
              animationStyle: 'aurora' as const,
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
    flash(`Applied "${preset.bnName}" Living World!`);
  };

  // Auto-cycle is handled continuously in LiveKeyboardEmulator (both Studio and IME modes)

  return (
    <div className="space-y-6">
      {/* Hero Engine Header */}
      <div className="bg-fuchsia-50/45 border border-fuchsia-200 rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-fuchsia-700">
              <Wand2 className="w-3.5 h-3.5" />
              <span>Pandora Animated Engine</span>
            </div>
            <h1 className="text-xl font-bold text-slate-900 mt-1 text-balance">
              Living Keyboard Worlds
            </h1>
          </div>

          <button
            type="button"
            onClick={() => updateCfg({ enabled: !cfg.enabled })}
            className={`px-2 py-1 rounded-xl text-xs font-semibold flex items-center gap-2 min-h-[28px] transition-colors ${
              cfg.enabled
                ? 'bg-fuchsia-600 hover:bg-fuchsia-700 text-white'
                : 'bg-slate-900 hover:bg-slate-800 text-white'
            }`}
          >
            {cfg.enabled ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {cfg.enabled ? 'Pandora Animated: ON' : 'Enable Pandora Animated'}
          </button>
        </div>

        {notice && (
          <div className="text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 rounded-xl px-3.5 py-2 flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5" />
            <span>{notice}</span>
          </div>
        )}

        {/* Sliders & Live Overlay Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-2 border-t border-slate-100">
          <label>
            <span className="text-xs font-semibold text-slate-700 block mb-1">
              Particle Overlay (ভাসমান ইফেক্ট)
            </span>
            <select
              value={cfg.particleOverlay}
              onChange={(e) =>
                updateCfg({
                  enabled: e.target.value !== 'none' ? true : cfg.enabled,
                  particleOverlay: e.target.value as PandoraParticleEffect,
                })
              }
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium"
            >
              {PARTICLE_OPTIONS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </label>

          <label className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 block">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="font-semibold text-slate-700">Effect Intensity</span>
              <span className="font-mono-tabular font-bold text-fuchsia-700">{cfg.intensity}%</span>
            </div>
            <input
              type="range"
              min={10}
              max={100}
              step={5}
              value={cfg.intensity}
              onChange={(e) => updateCfg({ intensity: Number(e.target.value) })}
              className="w-full accent-fuchsia-600"
            />
          </label>

          <label className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 block">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="font-semibold text-slate-700">Animation Speed</span>
              <span className="font-mono-tabular font-bold text-fuchsia-700">{cfg.speed.toFixed(2)}x</span>
            </div>
            <input
              type="range"
              min={0.5}
              max={2.5}
              step={0.1}
              value={cfg.speed}
              onChange={(e) => updateCfg({ speed: Number(e.target.value) })}
              className="w-full accent-fuchsia-600"
            />
          </label>

          <button
            type="button"
            onClick={() => updateCfg({ reactiveBoost: !cfg.reactiveBoost })}
            className={`px-2 py-1 rounded-xl border text-xs font-semibold flex items-center justify-between ${
              cfg.reactiveBoost
                ? 'border-fuchsia-600 bg-fuchsia-50 text-fuchsia-900'
                : 'border-slate-200 bg-white text-slate-700'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5" />
              Typing Velocity Boost
            </span>
            <span>{cfg.reactiveBoost ? 'ON' : 'OFF'}</span>
          </button>

          <button
            type="button"
            onClick={() => updateCfg({ keyShimmerWave: !cfg.keyShimmerWave })}
            className={`px-2 py-1 rounded-xl border text-xs font-semibold flex items-center justify-between ${
              cfg.keyShimmerWave
                ? 'border-fuchsia-600 bg-fuchsia-50 text-fuchsia-900'
                : 'border-slate-200 bg-white text-slate-700'
            }`}
          >
            <span>Shimmer Light Sweep</span>
            <span>{cfg.keyShimmerWave ? 'ON' : 'OFF'}</span>
          </button>

          <button
            type="button"
            onClick={() => updateCfg({ autoCycleEnabled: !cfg.autoCycleEnabled })}
            className={`px-2 py-1 rounded-xl border text-xs font-semibold flex items-center justify-between ${
              cfg.autoCycleEnabled
                ? 'border-teal-600 bg-teal-50 text-teal-900'
                : 'border-slate-200 bg-white text-slate-700'
            }`}
          >
            <span>Auto-Cycle Worlds ({cfg.autoCycleSeconds}s)</span>
            <span>{cfg.autoCycleEnabled ? 'ON' : 'OFF'}</span>
          </button>
        </div>
      </div>

      {/* 12 Living Animated Pandora Worlds */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {PANDORA_ANIMATED_PRESETS.map((preset) => {
          const isActive = cfg.enabled && cfg.presetId === preset.id;
          return (
            <div
              key={preset.id}
              className={`bg-white rounded-2xl border p-4 flex flex-col justify-between gap-3 transition-all ${
                isActive
                  ? 'border-fuchsia-600 ring-2 ring-fuchsia-500/20'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h2 className="text-sm font-bold text-slate-900">{preset.bnName}</h2>
                  {isActive && (
                    <span className="text-[11px] font-bold text-fuchsia-700 shrink-0">
                      Live
                    </span>
                  )}
                </div>

                {/* Animated Live Thumbnail */}
                <div
                  className="relative h-24 rounded-xl overflow-hidden border border-white/15 p-2 flex flex-col justify-end"
                  style={{
                    background: `linear-gradient(135deg, ${preset.gradientFrom}, ${preset.gradientTo})`,
                  }}
                >
                  <PandoraAnimatedOverlay
                    config={{
                      ...cfg,
                      enabled: true,
                      particleOverlay: preset.particleOverlay,
                      intensity: 75,
                    }}
                  />
                  <div className="relative z-10 grid grid-cols-7 gap-1 opacity-90">
                    {['ক', 'খ', 'গ', 'ঘ', 'ঙ', 'চ', '⌫'].map((k) => (
                      <div
                        key={k}
                        style={{
                          backgroundColor: preset.keyBg,
                          color: preset.keyText,
                          borderColor: `${preset.accentColor}55`,
                        }}
                        className="h-6 rounded-md border text-[10px] font-semibold flex items-center justify-center"
                      >
                        {k}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {onPreviewPreset && (
                  <button
                    type="button"
                    onClick={() => onPreviewPreset(preset)}
                    className="px-2 py-1 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs font-semibold flex items-center justify-center gap-1.5 min-h-[28px] shrink-0 transition-colors"
                  >
                    <Play className="w-3.5 h-3.5" />
                    Preview
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => applyAnimatedPreset(preset)}
                  className={`flex-1 py-1 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 min-h-[28px] transition-colors ${
                    isActive
                      ? 'bg-fuchsia-600 text-white'
                      : 'bg-slate-900 hover:bg-slate-800 text-white'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  {isActive ? 'Active World Applied' : 'Apply'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
