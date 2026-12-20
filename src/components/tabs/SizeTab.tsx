import React, { useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Grid,
  Layers,
  Maximize2,
  Move,
  Play,
  Sliders,
  Trash2,
  Upload,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  BuiltInSoundProfile,
  CustomSoundAsset,
  KeyboardKey,
  KeyboardLayout,
  SizeSettings,
  SoundSettings,
  TalGolState,
} from '../../types/keyboard';
import {
  assignScopedPerKeySound,
  CustomizationLayoutScope,
  resolveLayoutSizeSettings,
  resolveLayoutSoundSettings,
  updateScopedSizeSettings,
  updateScopedSoundSettings,
} from '../../utils/customizationScopes';
import {
  BUILTIN_SOUND_PROFILES,
  playBuiltInSound,
  playCustomAudioAsset,
} from '../../utils/soundEngine';
import { fileToDataUrl } from '../../utils/storage';
import { PaddingSettingsSection } from './PaddingSettingsSection';

interface SizeTabProps {
  state: TalGolState;
  activePreviewLayoutId: string;
  selectedKeyId: string | null;
  onSelectKeyId: (id: string) => void;
  onSelectPreviewLayout?: (layoutId: string) => void;
  onUpdateState: (updater: (prev: TalGolState) => TalGolState) => void;
}

type SliderAccent = 'teal' | 'amber' | 'violet' | 'sky' | 'emerald' | 'fuchsia';

const SLIDER_ACCENT_CLASSES: Record<
  SliderAccent,
  { accent: string; valueText: string; box: string }
> = {
  teal: {
    accent: 'accent-teal-600',
    valueText: 'text-teal-700',
    box: 'bg-teal-50/45 border-teal-200/80',
  },
  amber: {
    accent: 'accent-amber-600',
    valueText: 'text-amber-700',
    box: 'bg-amber-50/45 border-amber-200/80',
  },
  violet: {
    accent: 'accent-violet-600',
    valueText: 'text-violet-700',
    box: 'bg-violet-50/45 border-violet-200/80',
  },
  sky: {
    accent: 'accent-sky-600',
    valueText: 'text-sky-700',
    box: 'bg-sky-50/45 border-sky-200/80',
  },
  emerald: {
    accent: 'accent-emerald-600',
    valueText: 'text-emerald-700',
    box: 'bg-emerald-50/45 border-emerald-200/80',
  },
  fuchsia: {
    accent: 'accent-fuchsia-600',
    valueText: 'text-fuchsia-700',
    box: 'bg-fuchsia-50/45 border-fuchsia-200/80',
  },
};

interface SliderWithInputProps {
  label: string;
  unit: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  accent?: SliderAccent;
  onChange: (val: number) => void;
}

const SliderWithInput: React.FC<SliderWithInputProps> = ({
  label,
  unit,
  value,
  min,
  max,
  step = 1,
  accent = 'teal',
  onChange,
}) => {
  const palette = SLIDER_ACCENT_CLASSES[accent];
  return (
    <div className={`border rounded-xl p-3.5 space-y-2 ${palette.box}`}>
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-slate-800">{label}</span>
        <span className={`font-mono-tabular font-bold ${palette.valueText}`}>
          {value} {unit}
        </span>
      </div>
      <div className="flex items-center gap-3">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className={`flex-1 cursor-pointer ${palette.accent}`}
        />
        <input
          type="number"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-20 rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs font-mono-tabular text-right"
        />
      </div>
    </div>
  );
};

type SizeTabSectionId =
  | 'dimensions'
  | 'margins'
  | 'per_row'
  | 'per_key'
  | 'sound_volume'
  | 'custom_audio'
  | 'per_key_sound';

export const SizeTab: React.FC<SizeTabProps> = ({
  state,
  activePreviewLayoutId,
  selectedKeyId,
  onSelectKeyId,
  onSelectPreviewLayout,
  onUpdateState,
}) => {
  const [sizeScope, setSizeScope] = useState<CustomizationLayoutScope>('all');
  const [scopedLayoutId, setScopedLayoutId] = useState<string>(activePreviewLayoutId);

  const layout: KeyboardLayout =
    state.layouts.find((l) =>
      l.id === (sizeScope === 'single' ? scopedLayoutId : activePreviewLayoutId)
    ) ||
    state.layouts.find((l) => l.id === activePreviewLayoutId) ||
    state.layouts[0];

  const effectiveSize =
    sizeScope === 'single'
      ? resolveLayoutSizeSettings(state, layout.id)
      : state.size;
  const sound =
    sizeScope === 'single'
      ? resolveLayoutSoundSettings(state, layout.id)
      : state.sound;
  const scopeLabel = sizeScope === 'all' ? 'All Layouts' : layout.name;

  const [openSections, setOpenSections] = useState<Record<SizeTabSectionId, boolean>>({
    dimensions: false,
    margins: false,
    per_row: false,
    per_key: false,
    sound_volume: false,
    custom_audio: false,
    per_key_sound: false,
  });

  const toggleSection = (id: SizeTabSectionId) => {
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const [localKeyId, setLocalKeyId] = useState<string | null>(
    selectedKeyId || layout.rows[0]?.keys[0]?.id || null
  );
  const [soundSelectedKeyId, setSoundSelectedKeyId] = useState<string>(
    layout.rows[0]?.keys[0]?.id || ''
  );
  const audioInputRef = useRef<HTMLInputElement | null>(null);

  const activeKeyId = selectedKeyId || localKeyId;

  const selectedKey: KeyboardKey | undefined = (() => {
    for (const r of layout.rows) {
      const k = r.keys.find((x) => x.id === activeKeyId);
      if (k) return k;
    }
    return layout.rows[0]?.keys[0];
  })();

  const updateSize = (patch: Partial<SizeSettings>) => {
    onUpdateState((prev) => updateScopedSizeSettings(prev, sizeScope, layout.id, patch));
  };

  const updateFontOnActiveTheme = (fontSize: number) => {
    onUpdateState((prev) => {
      const next = updateScopedSizeSettings(prev, sizeScope, layout.id, { fontSizePx: fontSize });
      if (sizeScope === 'single') {
        return next;
      }
      return {
        ...next,
        themes: next.themes.map((t) =>
          t.id === next.activeThemeId
            ? { ...t, keyStyle: { ...t.keyStyle, fontSize } }
            : t
        ),
      };
    });
  };

  const updateRowHeight = (rowId: string, heightPx: number) => {
    onUpdateState((prev) => ({
      ...prev,
      layouts: prev.layouts.map((l) =>
        l.id === layout.id
          ? {
              ...l,
              rows: l.rows.map((r) => (r.id === rowId ? { ...r, heightPx } : r)),
            }
          : l
      ),
    }));
  };

  const updateAllLayoutRowsHeight = (heightPx: number) => {
    const safeHeight = Math.max(28, Math.min(92, Number(heightPx) || 48));
    onUpdateState((prev) => {
      const next = updateScopedSizeSettings(prev, sizeScope, layout.id, {
        rowHeightPx: safeHeight,
      });
      return {
        ...next,
        layouts: next.layouts.map((l) =>
          sizeScope === 'all' || l.id === layout.id
            ? {
                ...l,
                rows: l.rows.map((r) => ({
                  ...r,
                  heightPx: safeHeight,
                  keys: r.keys.map((k) =>
                    k.heightPx !== undefined ? { ...k, heightPx: undefined } : k
                  ),
                })),
              }
            : l
        ),
      };
    });
  };

  const updateAllLayoutRowsHorizontalGap = (gapPx: number) => {
    const safeGap = Math.max(0, Math.min(16, Number.isFinite(gapPx) ? gapPx : 4));
    onUpdateState((prev) => {
      const next = updateScopedSizeSettings(prev, sizeScope, layout.id, {
        horizontalGapPx: safeGap,
      });
      return {
        ...next,
        layouts: next.layouts.map((l) =>
          sizeScope === 'all' || l.id === layout.id
            ? {
                ...l,
                rows: l.rows.map((r) => ({
                  ...r,
                  horizontalGap: safeGap,
                })),
              }
            : l
        ),
        themes:
          sizeScope === 'all'
            ? next.themes.map((t) =>
                t.id === next.activeThemeId && t.keyStyle.horizontalGapOverride !== undefined
                  ? {
                      ...t,
                      keyStyle: { ...t.keyStyle, horizontalGapOverride: undefined },
                    }
                  : t
              )
            : next.themes,
      };
    });
  };

  const updateAllLayoutRowsVerticalGap = (gapPx: number) => {
    const safeGap = Math.max(0, Math.min(20, Number.isFinite(gapPx) ? gapPx : 6));
    onUpdateState((prev) => {
      const next = updateScopedSizeSettings(prev, sizeScope, layout.id, {
        verticalGapPx: safeGap,
      });
      return {
        ...next,
        layouts: next.layouts.map((l) =>
          sizeScope === 'all' || l.id === layout.id
            ? {
                ...l,
                rows: l.rows.map((r) => ({
                  ...r,
                  verticalGap: safeGap,
                })),
              }
            : l
        ),
        themes:
          sizeScope === 'all'
            ? next.themes.map((t) =>
                t.id === next.activeThemeId && t.keyStyle.verticalGapOverride !== undefined
                  ? {
                      ...t,
                      keyStyle: { ...t.keyStyle, verticalGapOverride: undefined },
                    }
                  : t
              )
            : next.themes,
      };
    });
  };

  const updateKeyDimensions = (keyId: string, patch: Partial<KeyboardKey>) => {
    onUpdateState((prev) => ({
      ...prev,
      layouts: prev.layouts.map((l) =>
        l.id === layout.id
          ? {
              ...l,
              rows: l.rows.map((r) => ({
                ...r,
                keys: r.keys.map((k) => (k.id === keyId ? { ...k, ...patch } : k)),
              })),
            }
          : l
      ),
    }));
  };

  const updateSound = (patch: Partial<SoundSettings>) => {
    onUpdateState((prev) => updateScopedSoundSettings(prev, sizeScope, layout.id, patch));
  };

  const handleUploadSoundFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const added: CustomSoundAsset[] = [];
    for (const file of Array.from(files)) {
      const dataUrl = await fileToDataUrl(file);
      const lowerName = file.name.toLowerCase();
      const inferredMime =
        file.type ||
        (lowerName.endsWith('.wav')
          ? 'audio/wav'
          : lowerName.endsWith('.ogg')
          ? 'audio/ogg'
          : 'audio/mpeg');
      added.push({
        id: `snd-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: file.name,
        mimeType: inferredMime,
        dataUrl,
      });
    }

    onUpdateState((prev) => ({
      ...prev,
      customSounds: [...prev.customSounds, ...added],
    }));
    e.target.value = '';
  };

  const assignSoundToKey = (keyId: string, soundId: string) => {
    onUpdateState((prev) =>
      assignScopedPerKeySound(prev, sizeScope, layout.id, keyId, soundId)
    );
  };

  const testSoundById = (soundId: string) => {
    const vol = sound.volume / 100;
    const custom = state.customSounds.find((s) => s.id === soundId);
    if (custom) {
      playCustomAudioAsset(custom, vol);
      return;
    }
    if (BUILTIN_SOUND_PROFILES.some((p) => p.id === soundId)) {
      playBuiltInSound(soundId as BuiltInSoundProfile, vol);
      return;
    }
    playBuiltInSound(sound.defaultProfile, vol);
  };

  const allKeys = layout.rows.flatMap((r) => r.keys);
  const selectedSoundKey = allKeys.find((k) => k.id === soundSelectedKeyId) || allKeys[0];

  return (
    <div className="space-y-4 pb-12">
      {/* Unified Size & Sound Workspace Header */}
      <div className="bg-sky-50/45 border border-sky-200 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center shrink-0">
            <Maximize2 className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-900">Size &amp; Sound Controls</h1>
          </div>
        </div>
        <div className="text-xs font-medium text-slate-600">
          {scopeLabel}: {effectiveSize.rowHeightPx}px Row ·{' '}
          {sound.enabled ? `${sound.volume}% Vol` : 'Muted'}
        </div>
      </div>

      {/* Layout Scope Selector directly above Keyboard Dimensions & Timing */}
      <div
        data-testid="size-layout-scope-bar"
        className="bg-white border border-sky-200 rounded-2xl p-4 shadow-xs space-y-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-bold text-slate-900">Apply Size &amp; Sound To:</span>
            <span className="px-2 py-0.5 rounded-lg bg-sky-50 border border-sky-200 text-[11px] font-bold text-sky-800">
              {sizeScope === 'all'
                ? `All Layouts (${state.layouts.length})`
                : `Single Layout: ${layout.name}`}
            </span>
          </div>
          <div className="inline-flex rounded-xl bg-slate-100 p-1 gap-1">
            <button
              type="button"
              onClick={() => setSizeScope('all')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                sizeScope === 'all'
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              All Layouts
            </button>
            <button
              type="button"
              onClick={() => {
                setScopedLayoutId(layout.id);
                setSizeScope('single');
              }}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                sizeScope === 'single'
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              Single Layout
            </button>
          </div>
        </div>

        {sizeScope === 'single' && (
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
            <label
              htmlFor="size-single-layout-select"
              className="text-xs font-semibold text-slate-700 shrink-0"
            >
              Select Layout:
            </label>
            <select
              id="size-single-layout-select"
              value={layout.id}
              onChange={(e) => {
                setScopedLayoutId(e.target.value);
                onSelectPreviewLayout?.(e.target.value);
              }}
              className="flex-1 min-w-[200px] rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-900"
            >
              {state.layouts.map((lay) => (
                <option key={lay.id} value={lay.id}>
                  {lay.name} ({lay.category})
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Core Dimension Sliders with Direct Numeric Input */}
      <div className="bg-teal-50/45 border border-teal-200 rounded-2xl shadow-xs overflow-hidden transition-all">
        <button
          type="button"
          onClick={() => toggleSection('dimensions')}
          className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left bg-gradient-to-r from-teal-50/90 to-white hover:bg-teal-50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Sliders className="w-5 h-5" />
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-sm sm:text-base font-bold text-slate-900">
                Keyboard Dimensions &amp; Timing
              </h2>
              <span className="px-2 py-0.5 rounded-lg bg-teal-100 text-teal-800 text-[10px] font-bold">
                {scopeLabel}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/80 border border-teal-200/80 text-teal-800 text-[11px] font-semibold shrink-0">
            <span>{openSections.dimensions ? 'Hide' : 'Show'}</span>
            {openSections.dimensions ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </div>
        </button>

        {openSections.dimensions && (
          <div className="p-4 sm:p-6 border-t border-teal-100 bg-white/75 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <SliderWithInput
            label={`Keyboard Row Height (${scopeLabel})`}
            unit="px"
            value={effectiveSize.rowHeightPx}
            min={32}
            max={84}
            accent="teal"
            onChange={updateAllLayoutRowsHeight}
          />
          <SliderWithInput
            label={`Font Size (${scopeLabel})`}
            unit="px"
            value={effectiveSize.fontSizePx}
            min={11}
            max={50}
            accent="teal"
            onChange={(v) =>
              updateFontOnActiveTheme(Math.max(11, Math.min(50, Number.isFinite(v) ? v : 16)))
            }
          />
          <SliderWithInput
            label={`Horizontal Gap (${scopeLabel})`}
            unit="px"
            value={effectiveSize.horizontalGapPx}
            min={0}
            max={16}
            accent="teal"
            onChange={updateAllLayoutRowsHorizontalGap}
          />
          <SliderWithInput
            label={`Vertical Gap (${scopeLabel})`}
            unit="px"
            value={effectiveSize.verticalGapPx}
            min={0}
            max={20}
            accent="teal"
            onChange={updateAllLayoutRowsVerticalGap}
          />
          <SliderWithInput
            label="Suggestion Bar Height"
            unit="px"
            value={effectiveSize.suggestionBarHeightPx}
            min={26}
            max={76}
            accent="teal"
            onChange={(v) =>
              updateSize({
                suggestionBarHeightPx: Math.max(26, Math.min(76, Number.isFinite(v) ? v : 44)),
              })
            }
          />
          <SliderWithInput
            label="Double / Triple Tap Timeframe"
            unit="ms"
            value={effectiveSize.doubleTripleTapWindowMs}
            min={100}
            max={800}
            step={10}
            accent="emerald"
            onChange={(v) =>
              updateSize({
                doubleTripleTapWindowMs: Math.max(100, Math.min(800, Number.isFinite(v) ? v : 320)),
              })
            }
          />
          <SliderWithInput
            label="Long Press Timeframe"
            unit="ms"
            value={state.ruleSettings.longPressDelayMs}
            min={100}
            max={1200}
            step={10}
            accent="emerald"
            onChange={(v) =>
              onUpdateState((prev) => ({
                ...prev,
                ruleSettings: {
                  ...prev.ruleSettings,
                  longPressDelayMs: Math.max(100, Math.min(1200, Number.isFinite(v) ? v : 460)),
                },
              }))
            }
          />
          <SliderWithInput
            label="Repeat Key Timeframe"
            unit="ms"
            value={state.ruleSettings.repeatKeyDelayMs ?? 78}
            min={20}
            max={400}
            step={5}
            accent="emerald"
            onChange={(v) =>
              onUpdateState((prev) => ({
                ...prev,
                ruleSettings: {
                  ...prev.ruleSettings,
                  repeatKeyDelayMs: Math.max(20, Math.min(400, Number.isFinite(v) ? v : 78)),
                },
              }))
            }
          />
        </div>
          </div>
        )}
      </div>

      {/* Keyboard Bottom, Left, Right Margin & Top Row / Suggestion Bar Gap */}
      <div className="bg-amber-50/45 border border-amber-200 rounded-2xl shadow-xs overflow-hidden transition-all">
        <button
          type="button"
          onClick={() => toggleSection('margins')}
          className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left bg-gradient-to-r from-amber-50/90 to-white hover:bg-amber-50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Move className="w-5 h-5" />
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-sm sm:text-base font-bold text-slate-900">Keyboard Margins</h2>
              <span className="px-2 py-0.5 rounded-lg bg-amber-100 text-amber-800 text-[10px] font-bold">
                {scopeLabel}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/80 border border-amber-200/80 text-amber-800 text-[11px] font-semibold shrink-0">
            <span>{openSections.margins ? 'Hide' : 'Show'}</span>
            {openSections.margins ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </div>
        </button>

        {openSections.margins && (
          <div className="p-4 sm:p-6 border-t border-amber-100 bg-white/75 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <SliderWithInput
            label="Top Row & Suggestion Bar Gap"
            unit="px"
            value={effectiveSize.topRowSuggestionGapPx ?? 0}
            min={0}
            max={36}
            accent="amber"
            onChange={(v) =>
              updateSize({
                topRowSuggestionGapPx: Math.max(0, Math.min(36, Number.isFinite(v) ? v : 0)),
              })
            }
          />
          <SliderWithInput
            label="Bottom Margin"
            unit="px"
            value={effectiveSize.marginBottomPx}
            min={0}
            max={48}
            accent="amber"
            onChange={(v) => updateSize({ marginBottomPx: v })}
          />
          <SliderWithInput
            label="Left Margin"
            unit="px"
            value={effectiveSize.marginLeftPx}
            min={0}
            max={36}
            accent="amber"
            onChange={(v) => updateSize({ marginLeftPx: v })}
          />
          <SliderWithInput
            label="Right Margin"
            unit="px"
            value={effectiveSize.marginRightPx}
            min={0}
            max={36}
            accent="amber"
            onChange={(v) => updateSize({ marginRightPx: v })}
          />
        </div>
          </div>
        )}
      </div>

      {/* Individual Per-Row Height Controls */}
      <div className="bg-violet-50/45 border border-violet-200 rounded-2xl shadow-xs overflow-hidden transition-all">
        <button
          type="button"
          onClick={() => toggleSection('per_row')}
          className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left bg-gradient-to-r from-violet-50/90 to-white hover:bg-violet-50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Layers className="w-5 h-5" />
            </div>
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              Per-Row Height ({layout.name})
            </h2>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/80 border border-violet-200/80 text-violet-800 text-[11px] font-semibold shrink-0">
            <span>{openSections.per_row ? 'Hide' : 'Show'}</span>
            {openSections.per_row ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </div>
        </button>

        {openSections.per_row && (
          <div className="p-4 sm:p-6 border-t border-violet-100 bg-white/75 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {layout.rows.map((row, idx) => (
            <SliderWithInput
              key={row.id}
              label={`Row ${idx + 1} Height`}
              unit="px"
              value={row.heightPx ?? effectiveSize.rowHeightPx}
              min={28}
              max={92}
              accent="violet"
              onChange={(v) => updateRowHeight(row.id, v)}
            />
          ))}
        </div>
          </div>
        )}
      </div>

      {/* Tap Any Key to Resize Its Individual Width & Height */}
      <div className="bg-indigo-50/45 border border-indigo-200 rounded-2xl shadow-xs overflow-hidden transition-all">
        <button
          type="button"
          onClick={() => toggleSection('per_key')}
          className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left bg-gradient-to-r from-indigo-50/90 to-white hover:bg-indigo-50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-blue-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Grid className="w-5 h-5" />
            </div>
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              Customize Individual Key Size
            </h2>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/80 border border-indigo-200/80 text-indigo-800 text-[11px] font-semibold shrink-0">
            <span>{openSections.per_key ? 'Hide' : 'Show'}</span>
            {openSections.per_key ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </div>
        </button>

        {openSections.per_key && (
          <div className="p-4 sm:p-6 border-t border-indigo-100 bg-white/75 space-y-4">
        <div className="bg-slate-900 rounded-2xl p-3 space-y-1.5">
          {layout.rows.map((row) => (
            <div key={row.id} className="flex gap-1">
              {row.keys.map((k) => {
                const active = selectedKey?.id === k.id;
                return (
                  <button
                    key={k.id}
                    type="button"
                    onClick={() => {
                      setLocalKeyId(k.id);
                      onSelectKeyId(k.id);
                    }}
                    style={{
                      flex: k.widthPx ? `0 0 ${k.widthPx}px` : `${k.width ?? 1} 1 0%`,
                    }}
                    className={`h-9 rounded-lg text-xs font-semibold transition-all truncate px-1 ${
                      active
                        ? 'bg-teal-600 text-white ring-2 ring-teal-300'
                        : 'bg-slate-700 text-slate-200 hover:bg-slate-600'
                    }`}
                  >
                    {k.label || k.singlePress}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {selectedKey && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
            <SliderWithInput
              label={`"${selectedKey.label}" Width Weight`}
              unit="x"
              value={selectedKey.width ?? 1}
              min={0.4}
              max={5}
              step={0.1}
              accent="sky"
              onChange={(v) => updateKeyDimensions(selectedKey.id, { width: v, widthPx: undefined })}
            />
            <SliderWithInput
              label={`"${selectedKey.label}" Exact Pixel Width (0 = auto)`}
              unit="px"
              value={selectedKey.widthPx ?? 0}
              min={0}
              max={240}
              accent="sky"
              onChange={(v) =>
                updateKeyDimensions(selectedKey.id, { widthPx: v > 0 ? v : undefined })
              }
            />
            <SliderWithInput
              label={`"${selectedKey.label}" Key Left Gap`}
              unit="px"
              value={selectedKey.marginLeft ?? 0}
              min={0}
              max={32}
              accent="sky"
              onChange={(v) =>
                updateKeyDimensions(selectedKey.id, {
                  marginLeft: Math.max(0, Math.min(32, Number.isFinite(v) ? v : 0)),
                })
              }
            />
            <SliderWithInput
              label={`"${selectedKey.label}" Key Right Gap`}
              unit="px"
              value={selectedKey.marginRight ?? 0}
              min={0}
              max={32}
              accent="sky"
              onChange={(v) =>
                updateKeyDimensions(selectedKey.id, {
                  marginRight: Math.max(0, Math.min(32, Number.isFinite(v) ? v : 0)),
                })
              }
            />
            <SliderWithInput
              label={`"${selectedKey.label}" Font Size`}
              unit="px"
              value={selectedKey.fontSizePx ?? effectiveSize.fontSizePx}
              min={9}
              max={50}
              accent="sky"
              onChange={(v) =>
                updateKeyDimensions(selectedKey.id, {
                  fontSizePx: Math.max(9, Math.min(50, Number.isFinite(v) ? v : effectiveSize.fontSizePx)),
                })
              }
            />
            <SliderWithInput
              label={`"${selectedKey.label}" Font Weight`}
              unit=""
              value={selectedKey.fontWeight ?? 500}
              min={300}
              max={900}
              step={100}
              accent="sky"
              onChange={(v) =>
                updateKeyDimensions(selectedKey.id, {
                  fontWeight: Math.max(300, Math.min(900, Number.isFinite(v) ? v : 500)),
                })
              }
            />
          </div>
        )}
          </div>
        )}
      </div>

      {/* Keyboard Border & Key Gap + Keyboard Padding Controls */}
      <PaddingSettingsSection
        state={state}
        effectiveSize={effectiveSize}
        scopeLabel={scopeLabel}
        onPatchSize={updateSize}
        onUpdateState={onUpdateState}
      />

      {/* ===================================================================== */}
      {/* SOUND SETTINGS SECTION (Merged from Sound Tab)                        */}
      {/* ===================================================================== */}

      {/* Master Volume & Default Sound Profile */}
      <div className="bg-fuchsia-50/45 border border-fuchsia-200 rounded-2xl shadow-xs overflow-hidden transition-all">
        <button
          type="button"
          onClick={() => toggleSection('sound_volume')}
          className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left bg-gradient-to-r from-fuchsia-50/90 to-white hover:bg-fuchsia-50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-fuchsia-500 to-rose-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              {sound.enabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-sm sm:text-base font-bold text-slate-900">
                Key Sound &amp; Volume Control
              </h2>
              <span className="px-2 py-0.5 rounded-lg bg-fuchsia-100 text-fuchsia-800 text-[10px] font-bold">
                {scopeLabel} · {sound.enabled ? `${sound.volume}%` : 'Muted'}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/80 border border-fuchsia-200/80 text-fuchsia-800 text-[11px] font-semibold shrink-0">
            <span>{openSections.sound_volume ? 'Hide' : 'Show'}</span>
            {openSections.sound_volume ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </div>
        </button>

        {openSections.sound_volume && (
          <div className="p-4 sm:p-6 border-t border-fuchsia-100 bg-white/75 space-y-5">
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-slate-100">
              <span className="text-sm font-semibold text-slate-900">
                Enable Key Press Sound
              </span>
              <button
                type="button"
                onClick={() => updateSound({ enabled: !sound.enabled })}
                className={`w-12 h-7 rounded-full p-1 transition-colors flex items-center shrink-0 ${
                  sound.enabled ? 'bg-fuchsia-600 justify-end' : 'bg-slate-300 justify-start'
                }`}
              >
                <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
              </button>
            </div>

        <div className="bg-fuchsia-50/50 border border-fuchsia-200/80 rounded-xl p-4 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-800">Master Sound Volume</span>
            <span className="font-mono-tabular font-bold text-fuchsia-700">{sound.volume}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={sound.volume}
            onChange={(e) => updateSound({ volume: Number(e.target.value) })}
            className="w-full accent-fuchsia-600 cursor-pointer"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 block">
            <span className="text-xs font-semibold text-slate-700 block mb-1.5">
              Suggestion Bar Sound
            </span>
            <select
              value={sound.suggestionSoundId}
              onChange={(e) => {
                updateSound({ suggestionSoundId: e.target.value });
                testSoundById(e.target.value);
              }}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-900"
            >
              {BUILTIN_SOUND_PROFILES.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
              {state.customSounds.map((cs) => (
                <option key={cs.id} value={cs.id}>
                  Audio: {cs.name}
                </option>
              ))}
            </select>
          </label>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 flex items-center justify-between gap-3">
            <div className="text-xs font-semibold text-slate-900">Voice Input Cue Sound</div>
            <button
              type="button"
              onClick={() => updateSound({ voiceSoundEnabled: !sound.voiceSoundEnabled })}
              className={`w-12 h-7 rounded-full p-1 transition-colors flex items-center shrink-0 ${
                sound.voiceSoundEnabled ? 'bg-teal-600 justify-end' : 'bg-slate-300 justify-start'
              }`}
            >
              <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
            </button>
          </div>
        </div>

        <div>
          <span className="text-xs font-semibold text-slate-700 block mb-2">
            Default Key Sound Profile ({BUILTIN_SOUND_PROFILES.length} Profiles)
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {BUILTIN_SOUND_PROFILES.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  updateSound({ defaultProfile: p.id });
                  playBuiltInSound(p.id, sound.volume / 100);
                }}
                className={`px-2 py-1 rounded-xl border text-xs font-semibold text-left flex items-center justify-between min-h-[28px] transition-colors ${
                  sound.defaultProfile === p.id
                    ? 'border-teal-600 bg-teal-50 text-teal-800'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span className="truncate pr-2">{p.label}</span>
                <Play className="w-3 h-3 opacity-60 shrink-0" />
              </button>
            ))}
          </div>
        </div>
          </div>
        )}
      </div>

      {/* Custom MP3 / OGG / WAV Audio Library */}
      <div className="bg-emerald-50/45 border border-emerald-200 rounded-2xl shadow-xs overflow-hidden transition-all">
        <button
          type="button"
          onClick={() => toggleSection('custom_audio')}
          className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left bg-gradient-to-r from-emerald-50/90 to-white hover:bg-emerald-50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Upload className="w-5 h-5" />
            </div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm sm:text-base font-bold text-slate-900">
                Custom Audio Files (MP3, OGG, WAV)
              </h2>
              <span className="px-2 py-0.5 rounded-lg bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                {state.customSounds.length}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/80 border border-emerald-200/80 text-emerald-800 text-[11px] font-semibold shrink-0">
            <span>{openSections.custom_audio ? 'Hide' : 'Show'}</span>
            {openSections.custom_audio ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </div>
        </button>

        {openSections.custom_audio && (
          <div className="p-4 sm:p-6 border-t border-emerald-100 bg-white/75 space-y-4">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => audioInputRef.current?.click()}
                className="px-2 py-0.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-1.5 min-h-[28px]"
              >
                <Upload className="w-3.5 h-3.5" />
                Upload MP3 / OGG / WAV
              </button>
              <input
                ref={audioInputRef}
                type="file"
                accept=".mp3,.ogg,.wav,audio/mpeg,audio/ogg,audio/wav,audio/x-wav,audio/*"
                multiple
                onChange={handleUploadSoundFile}
                className="hidden"
              />
            </div>

        {state.customSounds.length === 0 ? (
          <div className="py-6 text-center border border-dashed border-slate-200 rounded-xl text-xs text-slate-500">
            No custom MP3, OGG, or WAV files uploaded yet.
          </div>
        ) : (
          <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
            {state.customSounds.map((asset) => (
              <div key={asset.id} className="px-4 py-2.5 flex items-center justify-between gap-3 bg-white">
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-slate-900 truncate">{asset.name}</div>
                  <div className="text-[11px] text-slate-400">{asset.mimeType}</div>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => playCustomAudioAsset(asset, sound.volume / 100)}
                    className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700"
                    title="Preview sound"
                  >
                    <Play className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateState((prev) => ({
                        ...prev,
                        customSounds: prev.customSounds.filter((s) => s.id !== asset.id),
                      }))
                    }
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600"
                    title="Remove file"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
          </div>
        )}
      </div>

      {/* Per-Key Sound Assignment */}
      <div className="bg-cyan-50/45 border border-cyan-200 rounded-2xl shadow-xs overflow-hidden transition-all">
        <button
          type="button"
          onClick={() => toggleSection('per_key_sound')}
          className="w-full p-4 sm:p-5 flex items-center justify-between gap-3 text-left bg-gradient-to-r from-cyan-50/90 to-white hover:bg-cyan-50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-sky-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Volume2 className="w-5 h-5" />
            </div>
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              Assign Sound Per Key ({layout.name})
            </h2>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/80 border border-cyan-200/80 text-cyan-800 text-[11px] font-semibold shrink-0">
            <span>{openSections.per_key_sound ? 'Hide' : 'Show'}</span>
            {openSections.per_key_sound ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </div>
        </button>

        {openSections.per_key_sound && (
          <div className="p-4 sm:p-6 border-t border-cyan-100 bg-white/75 space-y-4">
        <div className="bg-slate-900 rounded-2xl p-3 space-y-1.5">
          {layout.rows.map((row) => (
            <div key={row.id} className="flex gap-1">
              {row.keys.map((k) => {
                const active = selectedSoundKey?.id === k.id;
                const hasCustom = Boolean(sound.perKeySoundIds[k.id]);
                return (
                  <button
                    key={k.id}
                    type="button"
                    onClick={() => {
                      setSoundSelectedKeyId(k.id);
                      testSoundById(sound.perKeySoundIds[k.id] || '');
                    }}
                    style={{ flex: `${k.width ?? 1} 1 0%` }}
                    className={`h-9 rounded-lg text-xs font-semibold transition-all truncate px-1 ${
                      active
                        ? 'bg-teal-600 text-white ring-2 ring-teal-300'
                        : hasCustom
                        ? 'bg-amber-600/80 text-white'
                        : 'bg-slate-700 text-slate-200 hover:bg-slate-600'
                    }`}
                  >
                    {k.label || k.singlePress}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {selectedSoundKey && (
          <div className="flex flex-wrap items-center gap-3 bg-slate-50 border border-slate-200 rounded-xl p-4">
            <div className="text-xs font-bold text-slate-900">
              Key &ldquo;{selectedSoundKey.label}&rdquo;:
            </div>
            <select
              value={sound.perKeySoundIds[selectedSoundKey.id] ?? ''}
              onChange={(e) => {
                assignSoundToKey(selectedSoundKey.id, e.target.value);
                testSoundById(e.target.value);
              }}
              className="flex-1 min-w-[200px] rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold"
            >
              <option value="">Default ({sound.defaultProfile})</option>
              {BUILTIN_SOUND_PROFILES.map((p) => (
                <option key={p.id} value={p.id}>
                  Preset: {p.label}
                </option>
              ))}
              {state.customSounds.map((cs) => (
                <option key={cs.id} value={cs.id}>
                  Audio File: {cs.name}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => testSoundById(sound.perKeySoundIds[selectedSoundKey.id] || '')}
              className="px-2 py-0.5 rounded-xl bg-slate-900 text-white text-xs font-semibold flex items-center gap-1.5"
            >
              <Play className="w-3.5 h-3.5" />
              Test Key
            </button>
          </div>
        )}
          </div>
        )}
      </div>
    </div>
  );
};
