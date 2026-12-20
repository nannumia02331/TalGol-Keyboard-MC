import React, { memo, useMemo, useRef, useState } from 'react';
import { Fish, Play, Sparkles, Waves } from 'lucide-react';
import {
  buildSamplePreviewPoints,
  computeAdaptiveHopTiming,
  getSpacebarAquariumPreset,
  KEY_HOP_VARIANTS,
  KeyHopSpeed,
  KeyHopTrailConfig,
  mergeKeyHopTrailConfig,
  mergeSpacebarAquariumConfig,
  SPACEBAR_AQUARIUM_VARIANTS,
  SpacebarAquariumConfig,
} from '../../utils/spacebarHopEffects';
import { ActiveHopRun, KeyHopTrailOverlay } from '../KeyHopTrailOverlay';
import { SpacebarAquariumLayer } from '../SpacebarAquariumLayer';

const MINI_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['Z', 'X', 'C', 'V', 'B', 'N', 'M'],
];

interface KeyHopTrailSectionProps {
  config?: Partial<KeyHopTrailConfig>;
  onUpdateConfig: (next: KeyHopTrailConfig) => void;
}

export const KeyHopTrailSection: React.FC<KeyHopTrailSectionProps> = memo(
  ({ config, onUpdateConfig }) => {
    const cfg = useMemo(() => mergeKeyHopTrailConfig(config), [config]);
    const [sampleWord, setSampleWord] = useState('convention');
    const [previewRun, setPreviewRun] = useState<ActiveHopRun | null>(null);
    const runIdRef = useRef(0);

    const previewPoints = useMemo(() => buildSamplePreviewPoints(sampleWord), [sampleWord]);
    const timing = useMemo(
      () => computeAdaptiveHopTiming(Math.max(1, previewPoints.length - 1), cfg.speed),
      [previewPoints.length, cfg.speed]
    );

    const update = (patch: Partial<KeyHopTrailConfig>) => {
      onUpdateConfig(mergeKeyHopTrailConfig({ ...cfg, ...patch }));
    };

    const triggerPreview = (variantOverride?: KeyHopTrailConfig['variant'], speedOverride?: KeyHopSpeed) => {
      runIdRef.current += 1;
      setPreviewRun({
        id: runIdRef.current,
        points: previewPoints,
        variant: variantOverride ?? cfg.variant,
        speed: speedOverride ?? cfg.speed,
        size: cfg.size,
      });
    };

    return (
      <div data-testid="key-hop-trail-section" className="space-y-4">
        {/* Enable Toggle Card */}
        <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-gradient-to-r from-emerald-50 to-sky-50 border border-emerald-200/80">
          <div className="min-w-0">
            <p className="text-xs sm:text-sm font-bold text-slate-900">
              Spacebar চাপলেই টাইপ করা Key জুড়ে লাফিয়ে চলবে
            </p>
            <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">
              যেমন <span className="font-semibold">convention</span> টাইপ করে Spacebar চাপলে বল/ফায়ার/মাছ সেই ধারাবাহিকতায় দ্রুত লাফ দেবে।
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={cfg.enabled}
            data-testid="key-hop-trail-toggle"
            onClick={() => update({ enabled: !cfg.enabled })}
            className={`relative w-12 h-7 rounded-full transition-colors shrink-0 ${
              cfg.enabled ? 'bg-emerald-600' : 'bg-slate-300'
            }`}
          >
            <span
              className={`absolute top-1 left-1 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                cfg.enabled ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* 10 Variant Selector Grid */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              Hop Effect Variants
            </span>
            <span className="text-[11px] font-semibold text-emerald-700">
              {KEY_HOP_VARIANTS.length} Styles
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {KEY_HOP_VARIANTS.map((v) => {
              const active = cfg.variant === v.id;
              return (
                <button
                  key={v.id}
                  type="button"
                  data-testid={`key-hop-variant-${v.id}`}
                  onClick={() => {
                    update({ variant: v.id });
                    triggerPreview(v.id);
                  }}
                  className={`p-2.5 rounded-xl border text-left transition-all flex items-center gap-2.5 ${
                    active
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-600 border-emerald-700 text-white shadow-sm'
                      : 'bg-white hover:bg-emerald-50/70 border-slate-200 text-slate-800'
                  }`}
                >
                  <span className="text-lg leading-none shrink-0">{v.icon}</span>
                  <div className="min-w-0">
                    <div className="text-xs font-bold truncate">{v.name}</div>
                    <div
                      className={`text-[10px] truncate ${
                        active ? 'text-emerald-100' : 'text-slate-500'
                      }`}
                    >
                      {v.bnName}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Speed & Size Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-800">Hop Speed</span>
              <span className="font-mono font-bold text-emerald-700">~{timing.totalMs}ms</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  { id: 'ultra_fast', label: 'Ultra' },
                  { id: 'fast', label: 'Fast' },
                  { id: 'smooth', label: 'Smooth' },
                ] as const
              ).map((sp) => (
                <button
                  key={sp.id}
                  type="button"
                  onClick={() => {
                    update({ speed: sp.id });
                    triggerPreview(undefined, sp.id);
                  }}
                  className={`py-1.5 rounded-lg text-[11px] font-bold border transition-colors ${
                    cfg.speed === sp.id
                      ? 'bg-emerald-600 text-white border-emerald-700'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-emerald-50'
                  }`}
                >
                  {sp.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-800">Object Size</span>
              <span className="font-mono font-bold text-emerald-700">
                {Math.round(cfg.size * 100)}%
              </span>
            </div>
            <input
              type="range"
              min={70}
              max={150}
              step={5}
              value={Math.round(cfg.size * 100)}
              onChange={(e) => update({ size: Number(e.target.value) / 100 })}
              className="w-full accent-emerald-600 cursor-pointer"
            />
          </div>
        </div>

        {/* Interactive Mini Keyboard Hop Preview */}
        <div className="space-y-2.5 p-3.5 rounded-xl bg-white border border-slate-200 shadow-2xs">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={sampleWord}
              onChange={(e) => setSampleWord(e.target.value.slice(0, 16))}
              placeholder="convention"
              className="flex-1 min-w-0 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
            />
            <button
              type="button"
              data-testid="key-hop-preview-btn"
              onClick={() => triggerPreview()}
              className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-xs font-bold flex items-center gap-1.5 shrink-0 shadow-xs active:scale-95 transition-transform"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Play Hop</span>
            </button>
          </div>

          <div className="relative rounded-xl bg-slate-900/95 p-2 space-y-1.5 overflow-hidden select-none">
            {MINI_ROWS.map((row, rIdx) => (
              <div
                key={rIdx}
                className="flex items-center justify-center gap-1"
                style={{ paddingLeft: rIdx === 1 ? '6px' : rIdx === 2 ? '16px' : 0, paddingRight: rIdx === 1 ? '6px' : rIdx === 2 ? '16px' : 0 }}
              >
                {row.map((letter) => {
                  const isHit = sampleWord.toLowerCase().includes(letter.toLowerCase());
                  return (
                    <span
                      key={letter}
                      className={`flex-1 h-6 rounded-md text-[10px] font-bold flex items-center justify-center ${
                        isHit
                          ? 'bg-emerald-500/35 text-emerald-100 border border-emerald-400/60'
                          : 'bg-slate-800/90 text-slate-400 border border-slate-700/70'
                      }`}
                    >
                      {letter}
                    </span>
                  );
                })}
              </div>
            ))}
            <KeyHopTrailOverlay run={previewRun} testId="key-hop-preview-overlay" />
          </div>
        </div>
      </div>
    );
  }
);

interface SpacebarAquariumSectionProps {
  config?: Partial<SpacebarAquariumConfig>;
  onUpdateConfig: (next: SpacebarAquariumConfig) => void;
}

export const SpacebarAquariumSection: React.FC<SpacebarAquariumSectionProps> = memo(
  ({ config, onUpdateConfig }) => {
    const cfg = useMemo(() => mergeSpacebarAquariumConfig(config), [config]);
    const preset = useMemo(() => getSpacebarAquariumPreset(cfg.variant), [cfg.variant]);
    const [leapRun, setLeapRun] = useState<ActiveHopRun | null>(null);
    const runIdRef = useRef(0);

    const update = (patch: Partial<SpacebarAquariumConfig>) => {
      onUpdateConfig(mergeSpacebarAquariumConfig({ ...cfg, ...patch }));
    };

    const triggerLeapPreview = (variantOverride?: SpacebarAquariumConfig['variant']) => {
      const targetPreset = getSpacebarAquariumPreset(variantOverride ?? cfg.variant);
      runIdRef.current += 1;
      setLeapRun({
        id: runIdRef.current,
        startPoint: { xPct: 50, yPct: 86, label: 'space' },
        points: buildSamplePreviewPoints('splash'),
        variant: targetPreset.jumperVariant,
        speed: 'fast',
        size: cfg.size,
        fishPalette: targetPreset.fishPalettes[0],
        fishPalettes: targetPreset.fishPalettes,
        together: Boolean(cfg.together),
      });
    };

    return (
      <div data-testid="spacebar-aquarium-section" className="space-y-4">
        {/* Enable Toggle Card */}
        <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-gradient-to-r from-cyan-50 to-blue-50 border border-cyan-200/80">
          <div className="min-w-0">
            <p className="text-xs sm:text-sm font-bold text-slate-900">
              Spacebar-এ রঙিন মাছের পুকুর ও লাফানো মাছ
            </p>
            <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">
              Spacebar-এর ভেতরে পানির ঢেউ ও বাবল সহ মাছ সাঁতরাবে এবং Spacebar চাপলেই একটি মাছ টাইপ করা Key গুলোতে লাফ দিয়ে যাবে।
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={cfg.enabled}
            data-testid="spacebar-aquarium-toggle"
            onClick={() => update({ enabled: !cfg.enabled })}
            className={`relative w-12 h-7 rounded-full transition-colors shrink-0 ${
              cfg.enabled ? 'bg-cyan-600' : 'bg-slate-300'
            }`}
          >
            <span
              className={`absolute top-1 left-1 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                cfg.enabled ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Live Spacebar Habitat Preview + Leap Button */}
        <div className="relative rounded-2xl bg-slate-900 p-2.5 space-y-1.5 overflow-hidden select-none">
          {MINI_ROWS.slice(0, 2).map((row, rIdx) => (
            <div key={rIdx} className="flex items-center justify-center gap-1">
              {row.map((letter) => (
                <span
                  key={letter}
                  className="flex-1 h-6 rounded-md bg-slate-800/90 text-slate-300 border border-slate-700/80 text-[10px] font-bold flex items-center justify-center"
                >
                  {letter}
                </span>
              ))}
            </div>
          ))}
          <div className="flex items-center justify-center gap-1.5 pt-0.5">
            <span className="px-2 h-10 rounded-lg bg-slate-800 text-slate-300 text-[10px] font-bold flex items-center justify-center border border-slate-700">
              ?123
            </span>
            <button
              type="button"
              data-testid="aquarium-preview-btn"
              onClick={() => triggerLeapPreview()}
              className="relative flex-1 h-10 rounded-xl overflow-hidden flex items-center justify-center font-bold text-xs shadow-inner border border-white/30 active:scale-[0.98] transition-transform"
              style={{ color: preset.textColor }}
            >
              <SpacebarAquariumLayer config={{ ...cfg, enabled: true }} />
              <span className="relative z-10 drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)] flex items-center gap-1.5">
                <Waves className="w-3.5 h-3.5" />
                Tap to Leap Fish
              </span>
            </button>
            <span className="px-2.5 h-10 rounded-lg bg-slate-800 text-slate-300 text-[10px] font-bold flex items-center justify-center border border-slate-700">
              ↵
            </span>
          </div>
          <KeyHopTrailOverlay run={leapRun} testId="aquarium-preview-overlay" />
        </div>

        {/* Living Habitat & Pond Variants */}
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5 min-w-0 truncate">
              <Fish className="w-3.5 h-3.5 text-cyan-600 shrink-0" />
              Water, Waterfall, Electric, Neon &amp; Laser
            </span>
            <span className="text-[11px] font-semibold text-cyan-700 shrink-0">
              {SPACEBAR_AQUARIUM_VARIANTS.length} Effects
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {SPACEBAR_AQUARIUM_VARIANTS.map((v) => {
              const active = cfg.variant === v.id;
              return (
                <button
                  key={v.id}
                  type="button"
                  data-testid={`aquarium-variant-${v.id}`}
                  onClick={() => {
                    update({ variant: v.id });
                    triggerLeapPreview(v.id);
                  }}
                  className={`rounded-xl border overflow-hidden text-left transition-all ${
                    active
                      ? 'border-cyan-600 ring-2 ring-cyan-500/35 shadow-sm'
                      : 'border-slate-200 hover:border-cyan-300'
                  }`}
                >
                  <div className="relative h-8 w-full overflow-hidden">
                    <SpacebarAquariumLayer
                      config={{ enabled: true, variant: v.id, fishCount: 2, jumpOnSpace: true, size: 0.9 }}
                      compact
                    />
                  </div>
                  <div
                    className={`px-2.5 py-1.5 ${
                      active ? 'bg-cyan-600 text-white' : 'bg-white text-slate-800'
                    }`}
                  >
                    <div className="text-[11px] font-bold truncate">{v.name}</div>
                    <div
                      className={`text-[9.5px] truncate ${
                        active ? 'text-cyan-100' : 'text-slate-500'
                      }`}
                    >
                      {v.bnName}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sliders & Jump Toggle */}
        <div className="space-y-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-800">Fish Count</span>
                <span className="font-mono font-bold text-cyan-700">{cfg.fishCount}</span>
              </div>
              <input
                type="range"
                min={1}
                max={5}
                step={1}
                value={cfg.fishCount}
                onChange={(e) => update({ fishCount: Number(e.target.value) })}
                className="w-full accent-cyan-600 cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-800">Fish Size</span>
                <span className="font-mono font-bold text-cyan-700">
                  {Math.round(cfg.size * 100)}%
                </span>
              </div>
              <input
                type="range"
                min={80}
                max={140}
                step={5}
                value={Math.round(cfg.size * 100)}
                onChange={(e) => update({ size: Number(e.target.value) / 100 })}
                className="w-full accent-cyan-600 cursor-pointer"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-200/80">
            <span className="text-xs font-bold text-slate-800">
              Jump Fish across typed keys on Spacebar
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={cfg.jumpOnSpace}
              onClick={() => update({ jumpOnSpace: !cfg.jumpOnSpace })}
              className={`relative w-10 h-6 rounded-full transition-colors shrink-0 ${
                cfg.jumpOnSpace ? 'bg-cyan-600' : 'bg-slate-300'
              }`}
            >
              <span
                className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${
                  cfg.jumpOnSpace ? 'translate-x-4' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-200/80">
            <div className="min-w-0">
              <div className="text-xs font-bold text-slate-800">Together</div>
              <div className="text-[10.5px] text-slate-500 leading-snug">
                এক Key থেকে আরেক Key-তে না গিয়ে Spacebar থেকে টাইপ করা প্রতিটি Key-তে একযোগে একই সময়ে লাফ দেবে।
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={Boolean(cfg.together)}
              data-testid="spacebar-aquarium-together-toggle"
              onClick={() => update({ together: !cfg.together })}
              className={`relative w-10 h-6 rounded-full transition-colors shrink-0 ${
                cfg.together ? 'bg-cyan-600' : 'bg-slate-300'
              }`}
            >
              <span
                className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${
                  cfg.together ? 'translate-x-4' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-200/80">
            <div className="min-w-0">
              <div className="text-xs font-bold text-slate-800">Type Key Pond</div>
              <div className="text-[10.5px] text-slate-500 leading-snug">
                যেকোনো Key চাপলে সেটি পুকুর হয়ে যাবে, পরের Key চাপলে আগেরটি স্বাভাবিক হয়ে নতুনটি পুকুর হবে।
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={Boolean(cfg.typeKeyPond)}
              data-testid="type-key-pond-toggle"
              onClick={() => update({ typeKeyPond: !cfg.typeKeyPond })}
              className={`relative w-10 h-6 rounded-full transition-colors shrink-0 ${
                cfg.typeKeyPond ? 'bg-cyan-600' : 'bg-slate-300'
              }`}
            >
              <span
                className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${
                  cfg.typeKeyPond ? 'translate-x-4' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>
      </div>
    );
  }
);
